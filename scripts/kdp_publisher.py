#!/usr/bin/env python3
"""Amazon KDP Publisher readiness CLI for Interactive Library.

Pure Python >=3.12 stdlib. Subcommands:
- audit            Inspect one or all books for KDP Kindle/print readiness & blockers
- package          Build a reproducible EPUB 3.0 dry-run package + checklist/manifest
- validate-log     Validate publishing/release-log.json invariants
- record-revision  Record a new edition revision without touching web_edition
"""

from __future__ import annotations

import argparse
import hashlib
import html as html_mod
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import shutil
import struct
import sys
from typing import Any

if __package__ in (None, ""):
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from scripts.kdp_epub import build_deterministic_epub, verify_epub
from scripts.passage_markdown import parse_passage_markdown

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_RELEASE_LOG = REPO_ROOT / "publishing" / "release-log.json"
DEFAULT_BUILD_TIMESTAMP = "2026-12-25T00:00:00Z"
RELEASE_LOG_SCHEMA = "interactive-library-release-log/v1"
PACKAGE_MANIFEST_SCHEMA = "interactive-library-kdp-package/v1"
ALLOWED_EDITION_STATUSES = {"candidate", "proofed", "ready_for_owner", "published"}
PASSAGE_MARKER_RE = re.compile(r"^##\s+Passage:\s*", re.IGNORECASE | re.MULTILINE)
PRODUCTION_NOTE_RE = re.compile(r"\btarget\s+words\b|\bchapters,\s+about\b", re.IGNORECASE)
IGNORED_MD_NAMES = {"readme.md", "contents_reference.md"}
COVER_MIN_LONG = 1000
COVER_MIN_SHORT = 625
COVER_IDEAL_W = 1600
COVER_IDEAL_H = 2560
COVER_MAX_BYTES = 50 * 1024 * 1024
INTERIOR_LOW_RES_MAX_DIM = 800


def _slugify(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def _rel_path(path: Path, root: Path) -> str:
    try:
        return path.resolve().relative_to(root.resolve()).as_posix()
    except ValueError:
        return path.as_posix()


def _sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def sniff_image(path: Path) -> dict[str, Any]:
    """Detect real image format & dimensions from header bytes (stdlib only)."""
    if not path.is_file():
        return {"exists": False, "format": "MISSING", "width": None, "height": None, "size_bytes": 0, "ext_mismatch": False}
    data = path.read_bytes()
    size = len(data)
    fmt = "UNKNOWN"
    width: int | None = None
    height: int | None = None
    if data.startswith(b"\x89PNG\r\n\x1a\n") and size >= 24:
        fmt = "PNG"
        width, height = struct.unpack(">II", data[16:24])
    elif size >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        fmt = "WEBP"
    elif data.startswith(b"\xff\xd8"):
        fmt = "JPEG"
        i = 2
        while i < size - 9:
            if data[i] != 0xFF:
                i += 1
                continue
            while i < size and data[i] == 0xFF:
                i += 1
            if i >= size:
                break
            marker = data[i]
            i += 1
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                if i + 7 <= size:
                    height, width = struct.unpack(">HH", data[i + 3 : i + 7])
                break
            if marker in (0xD8, 0xD9, 0x01) or (0xD0 <= marker <= 0xD7):
                continue
            if i + 2 > size:
                break
            seg_len = struct.unpack(">H", data[i : i + 2])[0]
            if seg_len < 2:
                break
            i += seg_len
    elif data[:4] in (b"II*\x00", b"MM\x00*"):
        fmt = "TIFF"

    ext = path.suffix.lower()
    expected = {".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG", ".webp": "WEBP", ".tif": "TIFF", ".tiff": "TIFF"}.get(ext)
    ext_mismatch = bool(expected and fmt != "UNKNOWN" and expected != fmt)
    return {
        "exists": True,
        "format": fmt,
        "width": width,
        "height": height,
        "size_bytes": size,
        "ext_mismatch": ext_mismatch,
        "abs_path": path.as_posix(),
    }


def _normalize_whitespace(text: str) -> str:
    return re.sub(r"\s+", " ", html_mod.unescape(text)).strip()


class _BookHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.intro_paragraphs: list[str] = []
        self.chapters: list[dict[str, Any]] = []
        self._current_chapter: dict[str, Any] | None = None
        self._in_heading = False
        self._in_p = False
        self._skip_depth = 0
        self._buf: list[str] = []

    def _flush_heading(self) -> None:
        text = _normalize_whitespace("".join(self._buf))
        self._buf = []
        if text:
            self._current_chapter = {"title": text, "blocks": []}
            self.chapters.append(self._current_chapter)

    def _flush_paragraph(self) -> None:
        text = _normalize_whitespace("".join(self._buf))
        self._buf = []
        if not text:
            return
        if self._current_chapter is None:
            self.intro_paragraphs.append(text)
        else:
            self._current_chapter["blocks"].append({"type": "p", "text": text})

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        if t in ("head", "style", "script"):
            self._skip_depth += 1
            return
        if self._skip_depth > 0:
            return
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        if t == "h1":
            if self._in_p:
                self._flush_paragraph()
                self._in_p = False
            self._in_heading = True
            self._buf = []
        elif t == "p":
            if self._in_p:
                self._flush_paragraph()
            self._in_p = True
            self._buf = []
        elif t == "img":
            src = attr_map.get("src", "").strip()
            alt = _normalize_whitespace(attr_map.get("alt", ""))
            if src and self._current_chapter is not None:
                self._current_chapter["blocks"].append({"type": "img", "src": src, "alt": alt, "caption": ""})

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t in ("head", "style", "script"):
            self._skip_depth = max(0, self._skip_depth - 1)
            return
        if self._skip_depth > 0:
            return
        if t == "h1" and self._in_heading:
            self._flush_heading()
            self._in_heading = False
        elif t == "p" and self._in_p:
            self._flush_paragraph()
            self._in_p = False

    def handle_data(self, data: str) -> None:
        if self._skip_depth > 0:
            return
        if self._in_heading or self._in_p:
            self._buf.append(data)


def _parse_poem_html(poem_path: Path) -> dict[str, Any] | None:
    if not poem_path.is_file():
        return None
    raw = poem_path.read_text(encoding="utf-8", errors="replace")
    title_match = re.search(r"<strong[^>]*>(.*?)</strong>", raw, re.IGNORECASE | re.DOTALL)
    title = _normalize_whitespace(re.sub(r"<[^>]+>", "", title_match.group(1))) if title_match else "Author's Ballad"
    cleaned = re.sub(r"<strong[^>]*>.*?</strong>", "", raw, count=1, flags=re.IGNORECASE | re.DOTALL)
    cleaned = re.sub(r"<br\s*/?>", "\n", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"</p\s*>", "\n\n", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"<[^>]+>", "", cleaned)
    cleaned = html_mod.unescape(cleaned).replace("\r\n", "\n").strip()
    stanzas: list[list[str]] = []
    for block in re.split(r"\n\s*\n", cleaned):
        lines = [ln.strip() for ln in block.splitlines() if ln.strip()]
        if lines:
            stanzas.append(lines)
    return {"title": title, "stanzas": stanzas}


def _find_book_source(book_dir: Path) -> tuple[str, Path] | None:
    for entry in sorted(book_dir.iterdir()):
        if not entry.is_file():
            continue
        lower = entry.name.lower()
        if lower.endswith(".md") and lower not in IGNORED_MD_NAMES:
            head = entry.read_text(encoding="utf-8", errors="replace")[:65536]
            if PASSAGE_MARKER_RE.search(head):
                return ("markdown", entry)
    for entry in sorted(book_dir.iterdir()):
        if entry.is_file() and entry.name.lower().endswith(".html") and entry.name.lower() not in ("index.html", "poem.html"):
            return ("html", entry)
    return None


def _normalize_img_src(book_dir: Path, raw_src: str) -> str:
    src = raw_src.replace("\\", "/").strip()
    if src.lower().endswith(".png"):
        jpg_candidate = src[:-4] + ".jpg"
        if (book_dir / jpg_candidate).is_file():
            return jpg_candidate
    return src


def _discover_book_dirs(repo_root: Path) -> list[Path]:
    books_root = repo_root / "books"
    found: list[Path] = []
    if not books_root.is_dir():
        return found

    def walk(directory: Path) -> None:
        meta_path = directory / "meta.json"
        if _find_book_source(directory) is not None:
            found.append(directory)
            return
        children_order: list[str] = []
        if meta_path.is_file():
            try:
                children_order = json.loads(meta_path.read_text(encoding="utf-8")).get("children_order", [])
            except json.JSONDecodeError:
                children_order = []
        subdirs = [d for d in sorted(directory.iterdir()) if d.is_dir()]
        order_map = {name: i for i, name in enumerate(children_order)}
        subdirs.sort(key=lambda d: (order_map.get(d.name, len(order_map)), d.name))
        for sub in subdirs:
            walk(sub)

    walk(books_root)
    return found


def _series_info(book_dir: Path, repo_root: Path) -> tuple[str | None, int | None]:
    books_root = (repo_root / "books").resolve()
    parent = book_dir.resolve().parent
    if parent == books_root:
        return (None, None)
    parent_meta = parent / "meta.json"
    if not parent_meta.is_file():
        return (None, None)
    data = json.loads(parent_meta.read_text(encoding="utf-8"))
    series_title = data.get("title") or parent.name
    order_list = data.get("children_order", [])
    series_order = order_list.index(book_dir.name) + 1 if book_dir.name in order_list else None
    return (series_title, series_order)


def parse_book_source(book_dir: Path, repo_root: Path = REPO_ROOT) -> dict[str, Any]:
    """Parse a book directory into structured chapters, assets, and metadata."""
    book_dir = book_dir.resolve()
    found = _find_book_source(book_dir)
    if found is None:
        raise FileNotFoundError(f"No source manuscript (.md or .html) found in {book_dir}")
    source_kind, source_path = found

    meta_path = book_dir / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    title = meta.get("title") or book_dir.name.replace("_", " ")
    author = meta.get("author") or "Unknown Author"
    blurb = meta.get("blurb") or ""
    tags = list(meta.get("tags") or [])
    series, series_order = _series_info(book_dir, repo_root)

    beats_by_src: dict[str, dict[str, Any]] = {}
    beats_path = book_dir / "story_beats.json"
    if beats_path.is_file():
        beats_data = json.loads(beats_path.read_text(encoding="utf-8"))
        for plate in beats_data.get("plates", []):
            src = str(plate.get("asset_src", "")).replace("\\", "/").strip()
            if src:
                beats_by_src[src] = plate

    intro_paragraphs: list[str] = []
    chapters: list[dict[str, Any]] = []
    if source_kind == "markdown":
        parsed = parse_passage_markdown(source_path.read_text(encoding="utf-8"))
        intro_paragraphs = list(parsed.intro_paragraphs)
        for ch in parsed.chapters:
            blocks: list[dict[str, Any]] = []
            for passage in ch.passages:
                for para in passage.paragraphs:
                    blocks.append({"type": "p", "text": para})
                norm_src = _normalize_img_src(book_dir, f"images/{passage.slug}.jpg")
                blocks.append({
                    "type": "img",
                    "src": norm_src,
                    "alt": passage.image_brief or passage.summary or passage.title,
                    "caption": passage.title,
                })
            chapters.append({"title": ch.title, "blocks": blocks})
    else:
        raw_html = source_path.read_text(encoding="utf-8", errors="replace")
        parser = _BookHTMLParser()
        parser.feed(raw_html)
        intro_paragraphs = parser.intro_paragraphs
        for ch in parser.chapters:
            norm_blocks: list[dict[str, Any]] = []
            for block in ch["blocks"]:
                if block["type"] == "img":
                    norm_src = _normalize_img_src(book_dir, block["src"])
                    beat = beats_by_src.get(norm_src, {})
                    alt = block["alt"] or str(beat.get("summary") or beat.get("title") or "").strip()
                    caption = str(beat.get("title") or "").strip()
                    norm_blocks.append({"type": "img", "src": norm_src, "alt": alt, "caption": caption})
                else:
                    norm_blocks.append(block)
            chapters.append({"title": ch["title"], "blocks": norm_blocks})

    intro_production_notes = [p for p in intro_paragraphs if PRODUCTION_NOTE_RE.search(p)]
    word_count = sum(
        len(block["text"].split())
        for ch in chapters
        for block in ch["blocks"]
        if block["type"] == "p"
    )

    # Image diagnostics
    total_images = 0
    images_with_alt = 0
    missing_images: list[str] = []
    low_res_images: list[dict[str, Any]] = []
    mismatched_images: list[str] = []
    image_formats: dict[str, str] = {}
    for ch in chapters:
        for block in ch["blocks"]:
            if block["type"] != "img":
                continue
            total_images += 1
            if block.get("alt", "").strip():
                images_with_alt += 1
            img_src = block["src"]
            info = sniff_image(book_dir / img_src)
            image_formats[img_src] = info["format"]
            if not info["exists"]:
                missing_images.append(img_src)
            else:
                if info["ext_mismatch"]:
                    mismatched_images.append(f"{img_src} (actual {info['format']})")
                if info["width"] and info["height"] and max(info["width"], info["height"]) < INTERIOR_LOW_RES_MAX_DIM:
                    low_res_images.append({"src": img_src, "width": info["width"], "height": info["height"]})

    cover = sniff_image(book_dir / "cover.jpg")
    poem = _parse_poem_html(book_dir / "poem.html")
    contents_dir = book_dir / "contents"
    interactive_features = {
        "has_song": (book_dir / "song.mp3").is_file(),
        "has_poem": poem is not None,
        "has_contents_games": contents_dir.is_dir(),
        "has_combat_system": (book_dir / "enemy_metadata.json").is_file(),
        "has_story_beats": beats_path.is_file(),
        "has_reader_review_bundle": (book_dir / "reader_review.js").is_file(),
    }

    return {
        "book_id": _slugify(book_dir.name),
        "book_path": _rel_path(book_dir, repo_root),
        "abs_path": book_dir.as_posix(),
        "source_kind": source_kind,
        "source_file": source_path.name,
        "title": title,
        "author": author,
        "blurb": blurb,
        "tags": tags,
        "series": series,
        "series_order": series_order,
        "intro_paragraphs": intro_paragraphs,
        "intro_production_notes": intro_production_notes,
        "chapters": chapters,
        "word_count": word_count,
        "cover": cover,
        "poem": poem,
        "interactive_features": interactive_features,
        "image_formats": image_formats,
        "image_stats": {
            "total_images": total_images,
            "images_with_alt": images_with_alt,
            "missing_images": sorted(set(missing_images)),
            "low_res_images": low_res_images,
            "mismatched_images": sorted(set(mismatched_images)),
        },
    }


def _evaluate_findings(book: dict[str, Any]) -> tuple[list[dict[str, str]], list[dict[str, str]], list[str]]:
    blockers: list[dict[str, str]] = []
    warnings: list[dict[str, str]] = []
    checks: list[str] = []

    cov = book["cover"]
    if not cov["exists"]:
        blockers.append({"code": "cover_missing", "owner": "illustrator", "message": "cover.jpg is missing."})
    else:
        if cov["format"] not in ("JPEG", "TIFF"):
            blockers.append({
                "code": "cover_format_mismatch" if cov["ext_mismatch"] else "cover_invalid_format",
                "owner": "illustrator",
                "message": f"cover.jpg is {cov['format']} (ext_mismatch={cov['ext_mismatch']}); KDP eBook requires JPEG or TIFF.",
            })
        w, h = cov["width"], cov["height"]
        if w and h:
            short_side, long_side = sorted((w, h))
            if long_side < COVER_MIN_LONG or short_side < COVER_MIN_SHORT:
                blockers.append({
                    "code": "cover_below_minimum",
                    "owner": "illustrator",
                    "message": f"cover.jpg ({w}x{h}) is below KDP eBook minimum ({COVER_MIN_SHORT}x{COVER_MIN_LONG} px).",
                })
            else:
                checks.append(f"Cover meets KDP minimum pixel dimensions ({w}x{h}).")
            if w >= h:
                blockers.append({
                    "code": "cover_not_portrait",
                    "owner": "illustrator",
                    "message": f"cover.jpg ({w}x{h}) is {'square' if w == h else 'landscape'}; KDP eBook recommends portrait 1.6:1 ({COVER_IDEAL_W}x{COVER_IDEAL_H} px).",
                })
            elif w < COVER_IDEAL_W or h < COVER_IDEAL_H:
                warnings.append({
                    "code": "cover_below_ideal",
                    "owner": "illustrator",
                    "message": f"cover.jpg ({w}x{h}) is below ideal KDP portrait size ({COVER_IDEAL_W}x{COVER_IDEAL_H} px).",
                })
        if cov["size_bytes"] >= COVER_MAX_BYTES:
            blockers.append({"code": "cover_too_large", "owner": "illustrator", "message": "cover.jpg exceeds 50 MB KDP limit."})
        warnings.append({
            "code": "cover_typography_review",
            "owner": "illustrator",
            "message": "Web cover.jpg is textless art; add title/author typography (and series label if applicable) before live KDP upload.",
        })

    stats = book["image_stats"]
    if stats["missing_images"]:
        blockers.append({
            "code": "missing_interior_images",
            "owner": "builder",
            "message": f"{len(stats['missing_images'])} referenced interior images are missing on disk.",
        })
    if stats["mismatched_images"]:
        warnings.append({
            "code": "interior_format_mismatch",
            "owner": "illustrator",
            "message": f"{len(stats['mismatched_images'])} interior images have mismatched file extensions.",
        })
    if stats["low_res_images"]:
        warnings.append({
            "code": "interior_low_res",
            "owner": "illustrator",
            "message": f"{len(stats['low_res_images'])} interior images have longest side < {INTERIOR_LOW_RES_MAX_DIM} px.",
        })
    missing_alt = stats["total_images"] - stats["images_with_alt"]
    if stats["total_images"] > 0 and missing_alt > 0:
        warnings.append({
            "code": "missing_alt_text",
            "owner": "editor",
            "message": f"{missing_alt}/{stats['total_images']} interior images lack descriptive alt text for KDP accessibility.",
        })
    elif stats["total_images"] > 0:
        checks.append(f"All {stats['total_images']}/{stats['total_images']} interior images have non-empty alt text.")

    if book["intro_production_notes"]:
        warnings.append({
            "code": "intro_production_note_stripped",
            "owner": "publisher",
            "message": "Source Intro contains studio target-word/production note; KDP packager strips it automatically.",
        })

    if book.get("series") and (book.get("series_order") or 0) > 1:
        blockers.append({
            "code": "series_sequencing",
            "owner": "owner",
            "message": f"Book {book['series_order']} of '{book['series']}'; commercial KDP launch should release books in order starting with Book 1.",
        })

    # Always require explicit owner-only KDP gates before live upload/publish
    blockers.append({
        "code": "owner_ai_disclosure",
        "owner": "owner",
        "message": "Confirm KDP AI-generated content disclosure (text, cover art, interior illustrations).",
    })
    blockers.append({
        "code": "owner_rights_isbn_exclusivity",
        "owner": "owner",
        "message": "Confirm rights, imprint, ISBN choice, and non-exclusivity (do NOT enroll in KDP Select while hosted publicly on web).",
    })
    blockers.append({
        "code": "owner_previewer_signoff",
        "owner": "owner",
        "message": "Verify rendered package in Amazon Kindle Previewer / KDP Online Previewer before authorizing upload.",
    })
    return blockers, warnings, checks


def audit_book(book_dir: Path, repo_root: Path = REPO_ROOT) -> dict[str, Any]:
    """Audit a single book directory for KDP readiness."""
    book = parse_book_source(book_dir, repo_root=repo_root)
    blockers, warnings, checks = _evaluate_findings(book)
    technical_blockers = [b for b in blockers if b["owner"] != "owner"]
    return {
        "book_id": book["book_id"],
        "book_path": book["book_path"],
        "title": book["title"],
        "author": book["author"],
        "series": book["series"],
        "series_order": book["series_order"],
        "source_kind": book["source_kind"],
        "source_file": book["source_file"],
        "chapters": len(book["chapters"]),
        "word_count": book["word_count"],
        "cover": {
            "exists": book["cover"]["exists"],
            "format": book["cover"]["format"],
            "width": book["cover"]["width"],
            "height": book["cover"]["height"],
            "size_bytes": book["cover"]["size_bytes"],
            "ext_mismatch": book["cover"]["ext_mismatch"],
        },
        "images": book["image_stats"],
        "interactive_features": book["interactive_features"],
        "intro_production_notes_count": len(book["intro_production_notes"]),
        "blockers": blockers,
        "warnings": warnings,
        "checks": checks,
        "readiness": "blocked_technical" if technical_blockers else "dry_run_ready_owner_gates_pending",
    }


def _interactive_features_table_md(book: dict[str, Any]) -> str:
    feats = book["interactive_features"]
    return "\n".join([
        "| Feature | Present in Web Edition | Kindle eBook | Paperback Print | Notes |",
        "|---|---|---|---|---|",
        f"| `song.mp3` background audio | {'Yes' if feats['has_song'] else 'No'} | Omitted | Omitted | Unsupported on KDP; companion web note included. |",
        f"| `poem.html` ballad overlay | {'Yes' if feats['has_poem'] else 'No'} | Preserved as chapter | Preserved as chapter | Exported as *Author's Ballad* backmatter chapter. |",
        f"| `contents/` mini-games | {'Yes' if feats['has_contents_games'] else 'No'} | Omitted | Omitted | JS mini-games unsupported on KDP; referenced in companion web note. |",
        f"| `enemy_metadata.json` combat HUD | {'Yes' if feats['has_combat_system'] else 'No'} | Omitted | Omitted | Story reads cleanly standalone without gameplay overlay. |",
        f"| `story_beats.json` fullscreen captions | {'Yes' if feats['has_story_beats'] else 'No'} | Static captions & alt text | Static captions | Converted to `<figure><figcaption>` and `<img alt>`. |",
        "| `reader_review.js` & web Intro notes | Yes (preview/web) | Stripped | Stripped | Removed cleanly during KDP export. |",
    ])


def _render_interactive_features_md(book: dict[str, Any]) -> str:
    return f"# Interactive-Only Feature Disposition — {book['title']}\n\n{_interactive_features_table_md(book)}\n"


def _render_release_checklist_md(
    book: dict[str, Any],
    audit: dict[str, Any],
    *,
    edition: str,
    version: str,
    web_version: str,
    build_timestamp: str,
    epub_info: dict[str, Any],
    verify_info: dict[str, Any],
    previous_version: str | None = None,
    revision_note: str | None = None,
) -> str:
    cov = audit["cover"]
    lines = [
        f"# KDP Release Readiness Checklist — {book['title']}",
        "",
        f"- **Book ID:** `{book['book_id']}`",
        f"- **Edition:** `{edition}`",
        f"- **Candidate Version:** `{version}`",
        f"- **Independent Web Edition:** `{web_version}` (unchanged by KDP revisions)",
        "- **Lifecycle Status:** `candidate` (dry run only — NO KDP upload or live publication)",
        f"- **Deterministic Build Timestamp:** `{build_timestamp}`",
        f"- **EPUB SHA-256:** `{epub_info['epub_sha256']}` ({epub_info['epub_bytes']} bytes)",
        f"- **Verification:** `{'PASSED' if verify_info['ok'] else 'FAILED'}` ({verify_info['chapter_pages']} chapters, {verify_info['interior_images_with_alt']}/{verify_info['interior_images']} alt-text images, ballad={'yes' if verify_info['has_ballad'] else 'no'}, web-note={'yes' if verify_info['has_web_edition_note'] else 'no'})",
        "",
        "## 1. Automated Package Verification",
        f"- [{'x' if verify_info['ok'] else ' '}] Valid EPUB 3.0 structure (`mimetype` first/uncompressed, strict XML, complete manifest/spine)",
        f"- [{'x' if verify_info['interior_images'] == verify_info['interior_images_with_alt'] else ' '}] Interior illustration alt text ({verify_info['interior_images_with_alt']}/{verify_info['interior_images']})",
        "- [x] Zero `<script>`, `<audio>`, `<video>`, `<iframe>`, or `<canvas>` tags in EPUB XHTML",
        "- [x] Zero studio production note leaks (`target words`) in packaged XHTML",
        f"- [ ] Cover meets ideal KDP portrait size (1600x2560 px) & includes title/author typography (current: `{cov['format']} {cov['width']}x{cov['height']}`)",
        "",
        "## 2. Identified Blockers",
    ]
    for b in audit["blockers"]:
        lines.append(f"- [ ] **[{b['owner']}] `{b['code']}`:** {b['message']}")
    lines.extend(["", "## 3. Warnings & Notes"])
    for w in audit["warnings"]:
        lines.append(f"- **[{w['owner']}] `{w['code']}`:** {w['message']}")
    lines.extend([
        "",
        "## 4. Interactive-Only Feature Disposition",
        _interactive_features_table_md(book),
        "",
        "## 5. Owner-Only Stop Gates (Never Automated)",
        "- [ ] Confirm AI-generated content disclosure (text, cover, interior art)",
        "- [ ] Confirm copyright year, imprint, ISBN, and KDP Select **non-enrollment** (web edition remains live)",
        "- [ ] Complete visual & screen-reader check in Amazon Kindle Previewer / KDP Online Previewer",
        "- [ ] Authorize pricing, royalties, upload, and live publication separately",
        "",
        "## 6. Edition Revision Tracking",
        f"- **Previous Revision:** `{previous_version or 'none (initial candidate)'}`",
        f"- **Revision Note:** {revision_note or 'Initial dry-run candidate package for #42 acceptance test.'}",
        "- **How to track the next revision (without bumping `web_edition`):**",
        "```bash",
        f"python3 scripts/kdp_publisher.py record-revision \\",
        f"  --book-id {book['book_id']} --edition {edition} \\",
        f"  --version 0.1.0-rc.2 --status proofed \\",
        '  --note "Add titled 1600x2560 KDP cover and complete Kindle Previewer check"',
        "```",
        "",
        "## 7. Reproducible Rebuild Command",
        "```bash",
        f"python3 scripts/kdp_publisher.py package \\",
        f"  --book {book['book_path']} \\",
        f"  --edition {edition} --version {version} \\",
        f"  --web-version {web_version} --build-timestamp {build_timestamp} \\",
        "  --out-dir dist/kdp",
        "```",
        "",
    ])
    return "\n".join(lines)


def package_book(
    book_dir: Path,
    *,
    edition: str,
    version: str,
    web_version: str = "web-1.0.0",
    build_timestamp: str = DEFAULT_BUILD_TIMESTAMP,
    out_dir: Path,
    report_dir: Path | None = None,
    previous_version: str | None = None,
    revision_note: str | None = None,
    repo_root: Path = REPO_ROOT,
) -> dict[str, Any]:
    """Package a book into a reproducible EPUB 3.0 release bundle."""
    book = parse_book_source(book_dir, repo_root=repo_root)
    audit = audit_book(book_dir, repo_root=repo_root)
    pkg_dir = out_dir / book["book_id"] / edition / f"v{version}"
    pkg_dir.mkdir(parents=True, exist_ok=True)
    epub_name = f"{book['book_id']}-{edition}-v{version}.epub"
    epub_path = pkg_dir / epub_name

    epub_info = build_deterministic_epub(
        book,
        edition=edition,
        version=version,
        web_version=web_version,
        build_timestamp=build_timestamp,
        output_path=epub_path,
    )
    verify_info = verify_epub(epub_path)

    cover_file_name = None
    if book["cover"]["exists"]:
        src_cover = Path(book["cover"]["abs_path"])
        cover_file_name = src_cover.name
        shutil.copyfile(src_cover, pkg_dir / cover_file_name)

    metadata = {
        "book_id": book["book_id"],
        "title": book["title"],
        "author": book["author"],
        "series": book["series"],
        "series_order": book["series_order"],
        "language": "en",
        "blurb": book["blurb"],
        "tags": book["tags"],
        "edition": edition,
        "version": version,
        "web_edition_version": web_version,
        "kdp_select_enrolled": False,
        "ai_disclosure_status": "owner_confirmation_required",
        "isbn": None,
        "pricing_committed": False,
        "live_kdp_upload": False,
    }
    interactive_md = _render_interactive_features_md(book)
    checklist_md = _render_release_checklist_md(
        book,
        audit,
        edition=edition,
        version=version,
        web_version=web_version,
        build_timestamp=build_timestamp,
        epub_info=epub_info,
        verify_info=verify_info,
        previous_version=previous_version,
        revision_note=revision_note,
    )

    (pkg_dir / "metadata.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
    (pkg_dir / "interactive-features.md").write_text(interactive_md, encoding="utf-8")
    (pkg_dir / "release-checklist.md").write_text(checklist_md, encoding="utf-8")

    manifest = {
        "schema": PACKAGE_MANIFEST_SCHEMA,
        "book_id": book["book_id"],
        "title": book["title"],
        "book_path": book["book_path"],
        "source_file": book["source_file"],
        "edition": edition,
        "version": version,
        "web_edition_version": web_version,
        "lifecycle_status": "candidate",
        "build_timestamp": build_timestamp,
        "identifier": epub_info["identifier"],
        "artifact_filename": epub_name,
        "artifact_path": _rel_path(epub_path, repo_root),
        "epub_sha256": epub_info["epub_sha256"],
        "epub_bytes": epub_info["epub_bytes"],
        "cover_filename": cover_file_name,
        "cover": audit["cover"],
        "word_count": book["word_count"],
        "verification": verify_info,
        "blockers": audit["blockers"],
        "warnings": audit["warnings"],
        "previous_version": previous_version,
        "revision_note": revision_note,
        "live_kdp_action_taken": False,
    }
    manifest_text = json.dumps(manifest, indent=2) + "\n"
    (pkg_dir / "package-manifest.json").write_text(manifest_text, encoding="utf-8")

    if report_dir is not None:
        report_dir.mkdir(parents=True, exist_ok=True)
        (report_dir / "package-manifest.json").write_text(manifest_text, encoding="utf-8")
        (report_dir / "metadata.json").write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
        (report_dir / "release-checklist.md").write_text(checklist_md, encoding="utf-8")

    if not verify_info["ok"]:
        raise RuntimeError(f"EPUB verification failed for {epub_path}: {verify_info['errors']}")
    return manifest


def validate_release_log(log_path: Path, repo_root: Path = REPO_ROOT) -> list[str]:
    """Validate publishing/release-log.json invariants. Returns list of errors."""
    errors: list[str] = []
    if not log_path.is_file():
        return [f"release log not found: {log_path}"]
    data = json.loads(log_path.read_text(encoding="utf-8"))
    if data.get("schema") != RELEASE_LOG_SCHEMA:
        errors.append(f"invalid schema: expected {RELEASE_LOG_SCHEMA!r}, got {data.get('schema')!r}")
    books = data.get("books")
    if not isinstance(books, list) or not books:
        errors.append("books must be a non-empty list")
        return errors

    seen_ids: set[str] = set()
    for entry in books:
        bid = entry.get("book_id")
        if not bid or not isinstance(bid, str):
            errors.append("book entry missing string book_id")
            continue
        if bid in seen_ids:
            errors.append(f"duplicate book_id in release log: {bid}")
        seen_ids.add(bid)

        bpath = entry.get("book_path", "")
        if not bpath or not (repo_root / bpath).is_dir():
            errors.append(f"{bid}: book_path does not exist: {bpath!r}")

        web = entry.get("web_edition")
        if not isinstance(web, dict) or not web.get("version"):
            errors.append(f"{bid}: missing independent web_edition.version")

        editions = entry.get("editions")
        if not isinstance(editions, dict) or not editions:
            errors.append(f"{bid}: editions must be a non-empty object")
            continue

        for ed_name, ed in editions.items():
            status = ed.get("status")
            if status not in ALLOWED_EDITION_STATUSES:
                errors.append(f"{bid}/{ed_name}: invalid status {status!r}")
            if status == "published":
                pv = ed.get("published_verification") or {}
                for field in ("verified_at", "asin_or_isbn", "live_url"):
                    if not str(pv.get(field) or "").strip():
                        errors.append(f"{bid}/{ed_name}: status='published' requires published_verification.{field}")

            revs = ed.get("revisions", [])
            if not isinstance(revs, list):
                errors.append(f"{bid}/{ed_name}: revisions must be a list")
                continue
            rev_versions: list[str] = []
            rev_by_ver: dict[str, dict[str, Any]] = {}
            for rev in revs:
                ver = rev.get("version")
                r_status = rev.get("status")
                if not ver or not isinstance(ver, str):
                    errors.append(f"{bid}/{ed_name}: revision missing version")
                    continue
                if ver in rev_by_ver:
                    errors.append(f"{bid}/{ed_name}: duplicate revision version {ver!r}")
                rev_versions.append(ver)
                rev_by_ver[ver] = rev
                if r_status not in ALLOWED_EDITION_STATUSES:
                    errors.append(f"{bid}/{ed_name}@{ver}: invalid revision status {r_status!r}")
                if r_status == "published":
                    pv = rev.get("published_verification") or {}
                    for field in ("verified_at", "asin_or_isbn", "live_url"):
                        if not str(pv.get(field) or "").strip():
                            errors.append(f"{bid}/{ed_name}@{ver}: status='published' requires published_verification.{field}")

            for ver, rev in rev_by_ver.items():
                sup = rev.get("supersedes")
                if sup is not None and sup not in rev_by_ver:
                    errors.append(f"{bid}/{ed_name}@{ver}: supersedes unknown version {sup!r}")
                sup_by = rev.get("superseded_by")
                if sup_by is not None and sup_by not in rev_by_ver:
                    errors.append(f"{bid}/{ed_name}@{ver}: superseded_by unknown version {sup_by!r}")
            if revs and ed.get("current_version") != rev_versions[-1]:
                errors.append(f"{bid}/{ed_name}: current_version {ed.get('current_version')!r} != latest revision {rev_versions[-1]!r}")
    return errors


def record_revision(
    log_path: Path,
    *,
    book_id: str,
    edition: str,
    version: str,
    status: str,
    note: str,
    date: str,
    manifest_path: Path | None = None,
    verified_asin: str | None = None,
    verified_url: str | None = None,
    repo_root: Path = REPO_ROOT,
) -> dict[str, Any]:
    """Append a revision for one book edition without modifying web_edition."""
    if status not in ALLOWED_EDITION_STATUSES:
        raise ValueError(f"Invalid status {status!r}; allowed: {sorted(ALLOWED_EDITION_STATUSES)}")
    if status == "published" and (not verified_asin or not verified_url):
        raise ValueError("status='published' requires both --verified-asin and --verified-url")

    data = json.loads(log_path.read_text(encoding="utf-8"))
    target_book = next((b for b in data.get("books", []) if b.get("book_id") == book_id), None)
    if target_book is None:
        raise KeyError(f"Book {book_id!r} not found in {log_path}")

    editions = target_book.setdefault("editions", {})
    ed = editions.setdefault(edition, {"status": status, "current_version": None, "revisions": []})
    revs: list[dict[str, Any]] = ed.setdefault("revisions", [])
    if any(r.get("version") == version for r in revs):
        raise ValueError(f"Revision {version!r} already exists for {book_id}/{edition}")

    prior_version: str | None = None
    if revs:
        prior = revs[-1]
        prior_version = prior["version"]
        prior["superseded_by"] = version

    new_rev: dict[str, Any] = {
        "version": version,
        "status": status,
        "date": date,
        "note": note,
        "supersedes": prior_version,
        "superseded_by": None,
    }
    if manifest_path is not None:
        m = json.loads(manifest_path.read_text(encoding="utf-8"))
        new_rev["manifest_path"] = _rel_path(manifest_path, repo_root)
        new_rev["manifest_sha256"] = _sha256_file(manifest_path)
        new_rev["epub_sha256"] = m.get("epub_sha256")
        ed["epub_sha256"] = m.get("epub_sha256")
        ed["manifest_path"] = _rel_path(manifest_path, repo_root)

    if status == "published":
        pv = {"verified_at": date, "asin_or_isbn": verified_asin, "live_url": verified_url}
        new_rev["published_verification"] = pv
        ed["published_verification"] = pv

    revs.append(new_rev)
    ed["current_version"] = version
    ed["status"] = status
    log_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    return new_rev


def _print_audit_table(audits: list[dict[str, Any]]) -> None:
    for a in audits:
        cov = a["cover"]
        cov_str = f"{cov['format']} {cov['width']}x{cov['height']}" if cov["exists"] else "MISSING"
        tech_blockers = [b["code"] for b in a["blockers"] if b["owner"] != "owner"]
        feats = [k.replace("has_", "") for k, v in a["interactive_features"].items() if v]
        print(
            f"- {a['book_id']} ({a['title']}): {a['chapters']}ch, {a['word_count']}w, "
            f"cover={cov_str}, imgs={a['images']['total_images']} (alt={a['images']['images_with_alt']}, "
            f"low_res={len(a['images']['low_res_images'])}), "
            f"interactive=[{', '.join(feats)}], "
            f"tech_blockers={tech_blockers or ['none']}, readiness={a['readiness']}"
        )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Interactive Library KDP Publisher CLI")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_audit = sub.add_parser("audit", help="Audit one or all books for KDP readiness")
    p_audit.add_argument("--book", help="Path to a single book directory")
    p_audit.add_argument("--json", action="store_true", help="Emit JSON output")

    p_pkg = sub.add_parser("package", help="Build a reproducible EPUB 3.0 release candidate")
    p_pkg.add_argument("--book", required=True, help="Path to book directory")
    p_pkg.add_argument("--edition", default="kindle-ebook", help="Edition identifier (e.g. kindle-ebook)")
    p_pkg.add_argument("--version", required=True, help="Edition version (e.g. 0.1.0-rc.1)")
    p_pkg.add_argument("--web-version", default="web-1.0.0", help="Independent web edition version")
    p_pkg.add_argument("--build-timestamp", default=DEFAULT_BUILD_TIMESTAMP, help="ISO-8601 UTC timestamp for deterministic dcterms:modified")
    p_pkg.add_argument("--out-dir", default="dist/kdp", help="Output directory for generated EPUB bundle")
    p_pkg.add_argument("--report-dir", help="Optional text-only report directory for committed manifests/checklists")
    p_pkg.add_argument("--previous-version", help="Previous edition revision version, if any")
    p_pkg.add_argument("--revision-note", help="Short note describing this revision")

    p_val = sub.add_parser("validate-log", help="Validate publishing/release-log.json")
    p_val.add_argument("--log", default=str(DEFAULT_RELEASE_LOG), help="Path to release log JSON")

    p_rev = sub.add_parser("record-revision", help="Append an edition revision to release-log.json")
    p_rev.add_argument("--log", default=str(DEFAULT_RELEASE_LOG), help="Path to release log JSON")
    p_rev.add_argument("--book-id", required=True)
    p_rev.add_argument("--edition", required=True)
    p_rev.add_argument("--version", required=True)
    p_rev.add_argument("--status", required=True, choices=sorted(ALLOWED_EDITION_STATUSES))
    p_rev.add_argument("--note", required=True)
    p_rev.add_argument("--date", default="2026-12-25")
    p_rev.add_argument("--manifest", help="Optional path to package-manifest.json")
    p_rev.add_argument("--verified-asin", help="Required if --status published")
    p_rev.add_argument("--verified-url", help="Required if --status published")

    args = parser.parse_args(argv)

    if args.cmd == "audit":
        dirs = [Path(args.book)] if args.book else _discover_book_dirs(REPO_ROOT)
        audits = [audit_book(d, repo_root=REPO_ROOT) for d in dirs]
        if args.json:
            print(json.dumps(audits, indent=2))
        else:
            _print_audit_table(audits)
        return 0

    if args.cmd == "package":
        manifest = package_book(
            Path(args.book),
            edition=args.edition,
            version=args.version,
            web_version=args.web_version,
            build_timestamp=args.build_timestamp,
            out_dir=Path(args.out_dir),
            report_dir=Path(args.report_dir) if args.report_dir else None,
            previous_version=args.previous_version,
            revision_note=args.revision_note,
            repo_root=REPO_ROOT,
        )
        print(json.dumps({
            "artifact_path": manifest["artifact_path"],
            "epub_sha256": manifest["epub_sha256"],
            "epub_bytes": manifest["epub_bytes"],
            "verification": manifest["verification"],
            "blocker_count": len(manifest["blockers"]),
        }, indent=2))
        return 0

    if args.cmd == "validate-log":
        errors = validate_release_log(Path(args.log), repo_root=REPO_ROOT)
        if errors:
            print(f"Release log validation failed ({len(errors)} error(s)):")
            for err in errors:
                print(f"- {err}")
            return 1
        print(f"Release log validation passed: {args.log}")
        return 0

    if args.cmd == "record-revision":
        rev = record_revision(
            Path(args.log),
            book_id=args.book_id,
            edition=args.edition,
            version=args.version,
            status=args.status,
            note=args.note,
            date=args.date,
            manifest_path=Path(args.manifest) if args.manifest else None,
            verified_asin=args.verified_asin,
            verified_url=args.verified_url,
            repo_root=REPO_ROOT,
        )
        print(json.dumps(rev, indent=2))
        return 0

    return 2


if __name__ == "__main__":
    sys.exit(main())

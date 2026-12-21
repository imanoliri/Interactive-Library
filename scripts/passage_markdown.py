import argparse
from dataclasses import dataclass, field
import html
import re
import sys

SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9_-]*$")
META_LINE_RE = re.compile(r"^[-*]\s+(?:\*\*)?([A-Za-z][A-Za-z ]*?)(?::\*\*|\*\*:|:)\s*(.*)$")
BEAT_ITEM_RE = re.compile(r"^\s+[-*]\s+(.*)$")
PASSAGE_HEAD_RE = re.compile(r"^##\s+Passage:\s*(.+?)\s*$", re.IGNORECASE)
CHAPTER_HEAD_RE = re.compile(r"^#\s+(?!Title:)(.+?)\s*$")
TITLE_HEAD_RE = re.compile(r"^#\s+Title:\s*(.+?)\s*$", re.IGNORECASE)


class PassageFormatError(ValueError):
    """Raised when a Passage-First Markdown book violates structural rules."""


@dataclass
class Passage:
    slug: str
    title: str
    location: str
    characters: list[str]
    summary: str
    image_brief: str
    beats: list[str]
    paragraphs: list[str] = field(default_factory=list)
    line_no: int = 0


@dataclass
class Chapter:
    title: str
    passages: list[Passage] = field(default_factory=list)
    line_no: int = 0


@dataclass
class PassageBook:
    title: str
    intro_paragraphs: list[str]
    scale_note: str
    chapters: list[Chapter]


def _normalize_slug(raw_slug: str, line_no: int) -> str:
    slug = raw_slug.strip().strip("`")
    if slug.startswith("images/"):
        slug = slug[len("images/"):]
    for ext in (".jpg", ".jpeg", ".png"):
        if slug.lower().endswith(ext):
            slug = slug[: -len(ext)]
            break
    if not SLUG_RE.match(slug):
        raise PassageFormatError(
            f"Line {line_no}: invalid passage slug '{raw_slug}'. Use lowercase [a-z0-9_-]."
        )
    return slug


def _flush_paragraph(buf: list[str], target: list[str]) -> None:
    if buf:
        joined = " ".join(part.strip() for part in buf if part.strip()).strip()
        if joined:
            target.append(joined)
        buf.clear()


def _finalize_passage(raw: dict, paragraphs: list[str], seen_slugs: set[str], allow_empty_prose: bool) -> Passage:
    slug = raw["slug"]
    line_no = raw["line_no"]
    if slug in seen_slugs:
        raise PassageFormatError(f"Line {line_no}: duplicate passage slug '{slug}'.")
    seen_slugs.add(slug)

    missing = [
        label
        for key, label in (
            ("title", "Title"),
            ("location", "Location"),
            ("characters", "Characters"),
            ("summary", "Summary"),
            ("image", "Image"),
            ("beats", "Beats"),
        )
        if not raw.get(key)
    ]
    if missing:
        raise PassageFormatError(
            f"Line {line_no}: passage '{slug}' is missing required field(s): {', '.join(missing)}."
        )
    if not allow_empty_prose and not paragraphs:
        raise PassageFormatError(
            f"Line {line_no}: passage '{slug}' has no prose paragraphs (pass --blueprint for Level 2 checks)."
        )

    return Passage(
        slug=slug,
        title=raw["title"],
        location=raw["location"],
        characters=raw["characters"],
        summary=raw["summary"],
        image_brief=raw["image"],
        beats=raw["beats"],
        paragraphs=list(paragraphs),
        line_no=line_no,
    )


def parse_passage_markdown(text: str, *, allow_empty_prose: bool = False) -> PassageBook:
    lines = text.splitlines()
    title = ""
    intro_paragraphs: list[str] = []
    scale_note = ""
    chapters: list[Chapter] = []

    current_chapter: Chapter | None = None
    current_raw: dict | None = None
    current_paras: list[str] = []
    para_buf: list[str] = []
    in_meta = False
    in_beats = False
    seen_slugs: set[str] = set()

    def close_current_passage() -> None:
        nonlocal current_raw, in_meta, in_beats
        if current_raw is None or current_chapter is None:
            return
        _flush_paragraph(para_buf, current_paras)
        current_chapter.passages.append(
            _finalize_passage(current_raw, current_paras, seen_slugs, allow_empty_prose)
        )
        current_raw = None
        current_paras.clear()
        in_meta = False
        in_beats = False

    for idx, raw_line in enumerate(lines, start=1):
        line = raw_line.rstrip()
        stripped = line.strip()

        title_match = TITLE_HEAD_RE.match(line)
        if title_match and current_chapter is None and not title:
            title = title_match.group(1).strip()
            continue

        chap_match = CHAPTER_HEAD_RE.match(line)
        if chap_match:
            heading = chap_match.group(1).strip()
            if current_chapter is None and not title and not heading.lower().startswith("chapter "):
                title = heading
                continue
            if current_chapter is None:
                _flush_paragraph(para_buf, intro_paragraphs)
            else:
                close_current_passage()
                if not current_chapter.passages:
                    raise PassageFormatError(
                        f"Line {current_chapter.line_no}: chapter '{current_chapter.title}' has no passages."
                    )
                chapters.append(current_chapter)
            current_chapter = Chapter(title=heading, line_no=idx)
            continue

        if current_chapter is None:
            if not stripped:
                _flush_paragraph(para_buf, intro_paragraphs)
                continue
            meta_match = META_LINE_RE.match(line)
            if meta_match and meta_match.group(1).strip().lower() == "scale":
                _flush_paragraph(para_buf, intro_paragraphs)
                scale_note = meta_match.group(2).strip()
                continue
            para_buf.append(stripped)
            continue

        pass_match = PASSAGE_HEAD_RE.match(line)
        if pass_match:
            close_current_passage()
            slug = _normalize_slug(pass_match.group(1), idx)
            current_raw = {
                "slug": slug,
                "line_no": idx,
                "title": "",
                "location": "",
                "characters": [],
                "summary": "",
                "image": "",
                "beats": [],
            }
            in_meta = True
            in_beats = False
            continue

        if current_raw is None:
            if not stripped:
                continue
            raise PassageFormatError(
                f"Line {idx}: orphan prose inside '{current_chapter.title}' before any '## Passage:' heading."
            )

        if in_meta:
            if not stripped:
                if current_raw["title"] or current_raw["beats"]:
                    in_meta = False
                    in_beats = False
                continue
            if in_beats:
                beat_match = BEAT_ITEM_RE.match(line)
                if beat_match:
                    item = beat_match.group(1).strip()
                    if item:
                        current_raw["beats"].append(item)
                    continue
                if META_LINE_RE.match(line):
                    in_beats = False
                else:
                    in_meta = False
                    in_beats = False
                    para_buf.append(stripped)
                    continue

            meta_match = META_LINE_RE.match(line)
            if meta_match:
                key = meta_match.group(1).strip().lower()
                val = meta_match.group(2).strip()
                if key == "title":
                    current_raw["title"] = val
                elif key == "location":
                    current_raw["location"] = val
                elif key == "characters":
                    current_raw["characters"] = [c.strip() for c in val.split(",") if c.strip()]
                elif key == "summary":
                    current_raw["summary"] = val
                elif key in ("image", "image brief", "img"):
                    current_raw["image"] = val
                elif key == "beats":
                    in_beats = True
                    if val:
                        current_raw["beats"].append(val)
                else:
                    raise PassageFormatError(
                        f"Line {idx}: unknown metadata field '{meta_match.group(1)}' in passage '{current_raw['slug']}'."
                    )
                continue
            in_meta = False

        if not stripped:
            _flush_paragraph(para_buf, current_paras)
        else:
            para_buf.append(stripped)

    if current_chapter is None:
        raise PassageFormatError("No '# Chapter ...' sections found in Passage Markdown.")
    close_current_passage()
    if not current_chapter.passages:
        raise PassageFormatError(
            f"Line {current_chapter.line_no}: chapter '{current_chapter.title}' has no passages."
        )
    chapters.append(current_chapter)

    if not title:
        title = "Untitled Story"
    if not intro_paragraphs:
        intro_paragraphs = [title]

    if not allow_empty_prose:
        try:
            from scripts.validate_prose import check_paragraphs
        except ImportError:
            from validate_prose import check_paragraphs
        for ch in chapters:
            for passage in ch.passages:
                p_errs, _ = check_paragraphs(passage.paragraphs)
                if p_errs:
                    raise PassageFormatError(
                        f"Line {passage.line_no}: passage '{passage.slug}' failed prose rhythm check: {p_errs[0]}"
                    )
            ch_paras = [p for passage in ch.passages for p in passage.paragraphs]
            _, ch_stats = check_paragraphs(ch_paras)
            if ch_stats["narrative"] >= 10 and ch_stats["ratio"] > 0.25:
                raise PassageFormatError(
                    f"Line {ch.line_no}: chapter '{ch.title}' failed prose rhythm check: "
                    f"single-sentence narrative ratio {ch_stats['ratio']:.1%} exceeds 25%"
                )

    return PassageBook(
        title=title,
        intro_paragraphs=intro_paragraphs,
        scale_note=scale_note,
        chapters=chapters,
    )


def _format_inline_html(text: str) -> str:
    escaped = html.escape(text, quote=False)
    escaped = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"(?<!\*)\*([^*]+?)\*(?!\*)", r"<em>\1</em>", escaped)
    return escaped


def render_passage_book_html(book: PassageBook) -> str:
    parts = [
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '<meta charset="utf-8"/>',
        f"<title>{html.escape(book.title)}</title>",
        "</head>",
        "<body>",
        f"<p><strong>{html.escape(book.title)}</strong></p>",
    ]
    for p in book.intro_paragraphs:
        parts.append(f"<p>{_format_inline_html(p)}</p>")
    chap_items = "".join(f"<li>{html.escape(ch.title)}</li>" for ch in book.chapters)
    parts.append(f"<ol>{chap_items}</ol>")
    if book.scale_note:
        parts.append(f"<p>{_format_inline_html(book.scale_note)}</p>")

    for chapter in book.chapters:
        parts.append(f"<h1>{html.escape(chapter.title)}</h1>")
        for passage in chapter.passages:
            for p in passage.paragraphs:
                parts.append(f"<p>{_format_inline_html(p)}</p>")
            esc_alt = html.escape(passage.image_brief, quote=True)
            esc_src = html.escape(f"images/{passage.slug}.jpg", quote=True)
            parts.append(f'<p><img alt="{esc_alt}" src="{esc_src}"/></p>')

    parts.extend(["</body>", "</html>", ""])
    return "\n".join(parts)


def build_story_beats(book: PassageBook, book_slug: str) -> dict:
    plates = []
    for chapter in book.chapters:
        p_cursor = 0
        for passage in chapter.passages:
            start = p_cursor + 1
            count = len(passage.paragraphs)
            end = p_cursor + count if count else start
            p_cursor += count
            plates.append(
                {
                    "asset_src": f"images/{passage.slug}.jpg",
                    "title": passage.title,
                    "location": passage.location,
                    "characters": list(passage.characters),
                    "summary": passage.summary,
                    "beats": list(passage.beats),
                    "image_brief": passage.image_brief,
                    "paragraph_range": f"p{start}-p{end}" if count else "blueprint",
                }
            )
    return {
        "schema": "interactive-library-story-beats/v1",
        "book_slug": book_slug,
        "title": book.title,
        "plates": plates,
    }


def format_shot_list_markdown(book: PassageBook) -> str:
    rows = [
        f"# Shot List — {book.title}",
        "",
        "| Filename | Ch. | Passage Title | Characters & Location | Image Brief |",
        "|---|---:|---|---|---|",
    ]
    for idx, chapter in enumerate(book.chapters, start=1):
        for passage in chapter.passages:
            chars = ", ".join(passage.characters)
            who_where = f"{chars} ({passage.location})"
            brief = passage.image_brief.replace("|", "\\|")
            rows.append(
                f"| `images/{passage.slug}.jpg` | {idx} | {passage.title} | {who_where} | {brief} |"
            )
    return "\n".join(rows)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Validate Passage-First Markdown books and export Illustrator shot lists."
    )
    parser.add_argument("--check", metavar="PATH", help="Validate a Passage Markdown file.")
    parser.add_argument(
        "--blueprint",
        action="store_true",
        help="Allow empty prose paragraphs (for Level 2 Passage Blueprint validation).",
    )
    parser.add_argument("--shot-list", metavar="PATH", help="Print Markdown shot list from a Passage Markdown file.")
    args = parser.parse_args(argv)

    target = args.check or args.shot_list
    if not target:
        parser.print_help()
        return 2

    with open(target, "r", encoding="utf-8") as f:
        content = f.read()

    try:
        book = parse_passage_markdown(
            content, allow_empty_prose=(args.blueprint or bool(args.shot_list))
        )
    except PassageFormatError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.shot_list:
        print(format_shot_list_markdown(book))
        return 0

    total_passages = sum(len(ch.passages) for ch in book.chapters)
    total_words = sum(
        len(p.split())
        for ch in book.chapters
        for passage in ch.passages
        for p in passage.paragraphs
    )
    mode = "blueprint" if args.blueprint else "manuscript"
    print(
        f"OK ({mode}): '{book.title}' — {len(book.chapters)} chapters, "
        f"{total_passages} passages, {total_words} prose words."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

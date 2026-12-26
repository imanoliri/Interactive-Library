#!/usr/bin/env python3
"""Build a self-contained, Issue-#55-safe private interactive HTML book preview.

Guarantees for LifeOS sandboxed iframes and Android WebView:
- Zero <dialog> elements and zero .showModal() calls.
- Zero position: fixed; inset: 0 full-viewport overlays.
- In-flow Poem panel (#poemPanel), Slideshow panel (#slideshowPanel),
  Slideshow Info Mode bar (#modalStoryBar), and optional Map panel (#mapPanel).
- Every localStorage read/write wrapped in try/catch for opaque-origin sandboxes.
- Every image embedded once as a data URI (zero duplicate base64 strings,
  zero external network URLs except optional SVG xmlns).
- Automatic Pillow JPEG budget fitting under --max-bytes (default 1,850,000 B).
"""

from __future__ import annotations

import argparse
import base64
import html
import io
import json
import re
import sys
from pathlib import Path
from typing import Any

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.passage_markdown import parse_passage_markdown  # noqa: E402

DEFAULT_MAX_BYTES = 1_850_000

_REQUIRED_MARKERS = (
    'id="slideshowPanel"',
    'id="modalPrev"',
    'id="modalNext"',
    'id="modalCloseBtn"',
    'id="modalStoryBar"',
    'id="modalStoryToggleBtn"',
    'data-mode="summary"',
    'data-mode="beats"',
    'data-mode="passage"',
)
_SLIDE_WRAP_RE = re.compile(
    r'<div[^>]*class="[^"]*\bslide-img-wrap\b[^"]*"[^>]*>\s*<img[^>]*id="modalImg"[^>]*>\s*</div>',
    re.I | re.S,
)
_CSS_RULE_RE = re.compile(r"([^{}]+)\{([^{}]*)\}")
_VH_UNIT_RE = re.compile(r"\b\d*\.?\d+vh\b", re.I)
_MODAL_HIDDEN_RE = re.compile(
    r"#modalImg\s*\[\s*hidden\s*\][^{]*\{[^}]*display\s*:\s*none\b",
    re.I | re.S,
)
_FIXED_INSET_RE = re.compile(r"position\s*:\s*fixed\s*;\s*inset\s*:\s*0", re.I)
_URL_RE = re.compile(r'https?://[^\s"\'<>\\]+')


def validate_preview_html_static(html_text: str) -> list[str]:
    """Validate Issue-#55 and slideshow iframe-safety invariants statically."""
    errors: list[str] = []
    lower = html_text.lower()

    if "<dialog" in lower:
        errors.append("Found forbidden <dialog> element")
    if ".showmodal(" in lower:
        errors.append("Found forbidden .showModal() call")
    if _FIXED_INSET_RE.search(html_text):
        errors.append("Found forbidden 'position: fixed; inset: 0' overlay rule")

    non_svg_urls = [u for u in _URL_RE.findall(html_text) if u != "http://www.w3.org/2000/svg"]
    if non_svg_urls:
        errors.append(f"Found external URL(s): {', '.join(non_svg_urls[:5])}")

    if not _SLIDE_WRAP_RE.search(html_text):
        errors.append("Missing <div class=\"slide-img-wrap\"> wrapper around <img id=\"modalImg\">")

    if not _MODAL_HIDDEN_RE.search(html_text):
        errors.append("Missing '#modalImg[hidden] { display: none; }' CSS rule")

    for style_block in re.findall(r"<style[^>]*>(.*?)</style>", html_text, re.I | re.S):
        for selector, body in _CSS_RULE_RE.findall(style_block):
            if ("#modalImg" in selector or ".slideshow-stage" in selector) and _VH_UNIT_RE.search(body):
                errors.append(
                    f"Forbidden vh unit in slideshow rule '{selector.strip()}': {body.strip()[:120]}"
                )

    for marker in _REQUIRED_MARKERS:
        if marker not in html_text:
            errors.append(f"Missing required slideshow control marker: {marker}")

    return errors


def _find_book_markdown(book_dir: Path) -> Path:
    candidates = sorted(
        p for p in book_dir.glob("*.md")
        if p.name.lower() not in {"readme.md", "notes.md", "changelog.md"}
    )
    if not candidates:
        raise FileNotFoundError(f"No Passage-First .md manuscript found in {book_dir}")
    for c in candidates:
        if "## Passage:" in c.read_text(encoding="utf-8"):
            return c
    raise ValueError(f"No '## Passage:' headings found in {candidates[0]}")


def _img_to_data_uri(path: Path, max_size: tuple[int, int], quality: int) -> str:
    with Image.open(path) as im:
        rgb = im.convert("RGB")
        rgb.thumbnail(max_size, Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        rgb.save(buf, format="JPEG", quality=quality, optimize=True, progressive=True)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/jpeg;base64,{b64}"


def _json_for_script_tag(payload: Any) -> str:
    return json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def _render_html(
    *,
    book_dir: Path,
    md_path: Path,
    plate_size: tuple[int, int],
    plate_quality: int,
    cover_size: tuple[int, int],
    cover_quality: int,
    badge: str,
    map_svg: str,
    choices_cfg: dict[str, Any] | None,
    actions: list[dict[str, str]],
) -> str:
    book = parse_passage_markdown(md_path.read_text(encoding="utf-8"))
    meta_path = book_dir / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else {}
    title = str(meta.get("title") or book.title)
    author = str(meta.get("author") or "")
    blurb = str(meta.get("blurb") or "")

    poem_path = book_dir / "poem.html"
    poem_html = poem_path.read_text(encoding="utf-8").strip() if poem_path.exists() else ""

    cover_path = book_dir / "cover.jpg"
    cover_uri = _img_to_data_uri(cover_path, cover_size, cover_quality) if cover_path.exists() else ""

    choices_list: list[dict[str, Any]] = list((choices_cfg or {}).get("choices") or [])
    choices_by_after: dict[str, list[dict[str, Any]]] = {}
    for ch in choices_list:
        after_slug = str(ch.get("after_slug") or "")
        if after_slug:
            choices_by_after.setdefault(after_slug, []).append(ch)
    aftermaths: dict[str, Any] = dict((choices_cfg or {}).get("aftermaths") or {})

    images_dir = book_dir / "images"
    assets: list[str] = []
    plates: list[dict[str, Any]] = []
    chapters: list[dict[str, Any]] = [
        {"title": "Intro", "kind": "intro", "html": ""}
    ]
    missing_images: list[str] = []

    for ch_idx, chapter in enumerate(book.chapters, start=1):
        parts: list[str] = [f"<h2>{html.escape(chapter.title)}</h2>"]
        for p in chapter.passages:
            img_path = None
            for ext in (".jpg", ".jpeg", ".png", ".webp"):
                cand = images_dir / f"{p.slug}{ext}"
                if cand.exists():
                    img_path = cand
                    break
            asset_idx = -1
            if img_path is not None:
                asset_idx = len(assets)
                assets.append(_img_to_data_uri(img_path, plate_size, plate_quality))
            else:
                missing_images.append(p.slug)

            plate_idx = len(plates)
            plates.append({
                "slug": p.slug,
                "chapter": chapter.title,
                "title": p.title,
                "location": p.location,
                "characters": p.characters,
                "summary": p.summary,
                "beats": p.beats,
                "passage_paragraphs": p.paragraphs,
                "image_brief": p.image_brief,
                "asset_idx": asset_idx,
            })

            parts.append(f'<section class="passage" data-passage="{html.escape(p.slug)}">')
            if asset_idx >= 0:
                parts.append(
                    f'<figure class="plate-figure">'
                    f'<img class="plate-img" data-plate-idx="{plate_idx}" data-asset-idx="{asset_idx}" '
                    f'alt="{html.escape(p.title)}" loading="lazy">'
                    f'<figcaption>{html.escape(p.title)} — {html.escape(p.location)}</figcaption>'
                    f'</figure>'
                )
            else:
                parts.append(
                    f'<div class="wip-scene-card" data-plate-idx="{plate_idx}">'
                    f'<span class="wip-badge">Illustration pending</span>'
                    f'<h3>{html.escape(p.title)}</h3>'
                    f'<p>{html.escape(p.summary)}</p>'
                    f'</div>'
                )
            for para in p.paragraphs:
                parts.append(f"<p>{html.escape(para)}</p>")
            parts.append("</section>")

            for choice in choices_by_after.get(p.slug, []):
                cid = html.escape(str(choice.get("id") or ""))
                parts.append(f'<div class="voyage-choice-slot" data-choice-id="{cid}"></div>')

        am_key = str(ch_idx)
        if am_key in aftermaths:
            parts.append(f'<div class="dynamic-aftermath" data-aftermath-key="{html.escape(am_key)}"></div>')

        chapters.append({"title": chapter.title, "kind": "chapter", "html": "\n".join(parts)})

    payload = {
        "title": title,
        "author": author,
        "blurb": blurb,
        "badge": badge,
        "chapterCount": len(book.chapters),
        "passageCount": len(plates),
        "illustratedCount": sum(1 for a in assets if a),
        "missingImages": missing_images,
        "cover": cover_uri,
        "poemHtml": poem_html,
        "mapSvg": map_svg,
        "assets": assets,
        "plates": plates,
        "chapters": chapters,
        "choices": choices_list,
        "aftermaths": aftermaths,
        "ledgerLabels": (choices_cfg or {}).get("ledger_labels") or {},
        "storageKey": f"il_private_preview_{book_dir.name.lower()}_v1",
    }

    action_buttons_html = ""
    if actions:
        btns = []
        for a in actions:
            aid = html.escape(str(a.get("id") or ""))
            lbl = html.escape(str(a.get("label") or aid))
            cls = "btn btn-primary" if a.get("tone") == "primary" else "btn"
            btns.append(f'<button type="button" class="{cls}" data-lifeos-decision="{aid}">{lbl}</button>')
        action_buttons_html = (
            '<footer class="review-footer">'
            '<span>Owner-only private review artifact</span>'
            f'<div class="review-actions">{"".join(btns)}</div>'
            '</footer>'
        )

    map_btn_html = '<button id="mapOpenBtn" type="button" class="btn" aria-expanded="false">🗺️ Map</button>' if map_svg else ""
    map_panel_html = (
        '<section id="mapPanel" class="inflow-panel" aria-label="City Map" hidden>'
        '<div class="panel-head">'
        '<strong>Map</strong>'
        '<button id="mapCloseBtn" type="button" class="btn">← Close Map</button>'
        '</div>'
        '<div id="mapContent" class="map-content"></div>'
        '</section>'
    ) if map_svg else ""

    ledger_btn_html = '<button id="toggleLedgerBtn" type="button" class="btn" aria-expanded="true">🧭 Voyage Ledger</button>' if choices_list else ""
    ledger_bar_html = (
        '<section id="ledgerBar" class="ledger-bar" aria-label="Voyage Ledger">'
        '<div id="ledgerPills" class="ledger-pills"></div>'
        '<div class="ledger-meta">'
        '<span id="choicesCount">0/0 choices</span>'
        '<button id="resetVoyageBtn" type="button" class="btn btn-sm">Reset</button>'
        '</div>'
        '</section>'
    ) if choices_list else ""

    poem_btn_html = '<button id="poemOpenBtn" type="button" class="btn" aria-expanded="false">📜 Read the Poem</button>' if poem_html else ""
    badge_html = f'<span class="badge-private">{html.escape(badge)}</span>' if badge else ""
    data_json = _json_for_script_tag(payload)

    return f"""<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{html.escape(title)} — Private Preview</title>
<style>
:root {{
  --bg: #0f1522;
  --surface: #172033;
  --surface-2: #1f2b44;
  --paper: #f6f2e8;
  --ink: #1e2430;
  --text: #edf1f7;
  --muted: #a6b2c7;
  --accent: #d9a05b;
  --accent-2: #3b78b8;
  --ok: #3e966c;
  --warn: #b87c2a;
  --border: rgba(255,255,255,0.14);
  --font-size: 17px;
}}
[data-theme="sepia"] {{
  --bg: #e7dcc6;
  --surface: #efe6d4;
  --surface-2: #e3d6bc;
  --paper: #fbf5e8;
  --ink: #2b2116;
  --text: #2b2116;
  --muted: #66553e;
  --accent: #8e561c;
  --accent-2: #2b5d96;
  --border: rgba(43,33,22,0.18);
}}
[data-theme="light"] {{
  --bg: #eef1f5;
  --surface: #ffffff;
  --surface-2: #e6ebf2;
  --paper: #ffffff;
  --ink: #1a2230;
  --text: #1a2230;
  --muted: #556275;
  --accent: #9a6320;
  --accent-2: #2563eb;
  --border: rgba(26,34,48,0.16);
}}
* {{ box-sizing: border-box; touch-action: manipulation; }}
html, body {{
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.7;
  overflow-x: hidden;
}}
.progress-track {{
  width: 100%;
  height: 4px;
  background: var(--surface-2);
  overflow: hidden;
}}
#readingProgressBar {{
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, var(--accent-2), var(--accent));
  transition: width 0.2s ease;
}}
.app-shell {{
  max-width: 880px;
  margin: 0 auto;
  padding: 12px 12px 36px;
}}
.top-header {{
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  margin-bottom: 10px;
}}
.title-row {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}}
.book-heading {{
  margin: 0;
  font-size: clamp(1.1rem, 3.2vw, 1.55rem);
  line-height: 1.25;
}}
.badge-private {{
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(217,160,91,0.18);
  color: var(--accent);
  border: 1px solid rgba(217,160,91,0.4);
}}
.toolbar {{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}}
.toolbar-spacer {{
  flex: 1 1 auto;
}}
.btn, select {{
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
  font-weight: 600;
  min-height: 38px;
  padding: 6px 11px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  cursor: pointer;
}}
.btn:hover, select:hover {{
  border-color: var(--accent);
}}
.btn:disabled {{
  opacity: 0.45;
  cursor: not-allowed;
}}
.btn-sm {{
  min-height: 32px;
  padding: 4px 9px;
  font-size: 12px;
}}
.btn-primary, .btn.is-active {{
  background: var(--accent-2);
  color: #ffffff;
  border-color: rgba(255,255,255,0.22);
}}
.btn-accent {{
  background: var(--accent);
  color: #161c28;
  border-color: var(--accent);
}}
.ledger-bar {{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  margin-bottom: 10px;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 12.5px;
}}
.ledger-pills {{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}}
.ledger-meta {{
  display: flex;
  gap: 8px;
  align-items: center;
}}
.pill {{
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background: var(--surface-2);
  border: 1px solid var(--border);
}}
.pill.good {{ border-color: var(--ok); color: #8fe2b8; }}
[data-theme="sepia"] .pill.good, [data-theme="light"] .pill.good {{ color: #1f6b47; }}
.pill.tested {{ border-color: var(--warn); color: #f6c97f; }}
[data-theme="sepia"] .pill.tested, [data-theme="light"] .pill.tested {{ color: #8b5514; }}
.inflow-panel {{
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px 14px;
  margin-bottom: 12px;
}}
.inflow-panel[hidden] {{
  display: none;
}}
.panel-head {{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13.5px;
}}
.panel-head-left, .panel-head-right {{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}}
.poem-content {{
  background: var(--paper);
  color: var(--ink);
  border-radius: 10px;
  padding: 18px 20px;
  font-size: var(--font-size);
  line-height: 1.65;
  white-space: pre-wrap;
  max-width: 100%;
  overflow-wrap: break-word;
}}
.poem-content h1, .poem-content h2, .poem-content h3, .poem-content strong {{
  color: var(--ink);
}}
.map-content {{
  background: var(--paper);
  color: var(--ink);
  border-radius: 10px;
  padding: 10px;
  overflow-x: auto;
}}
.map-content svg {{
  width: 100%;
  height: auto;
  display: block;
}}
.slideshow-stage {{
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #0a0f18;
  border-radius: 10px;
  padding: 8px;
  min-height: 180px;
}}
.slide-img-wrap {{
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}}
.slide-img-wrap[hidden] {{
  display: none;
}}
#modalImg {{
  width: 100%;
  height: auto;
  max-width: 100%;
  max-height: 520px;
  object-fit: contain;
  border-radius: 8px;
  display: block;
}}
#modalImg[hidden] {{
  display: none;
}}
.slide-wip {{
  flex: 1 1 auto;
  padding: 18px;
  color: #e8eef7;
  text-align: left;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 14px;
}}
.slide-wip[hidden] {{
  display: none;
}}
.slide-nav-btn {{
  flex: 0 0 auto;
  min-width: 40px;
  min-height: 48px;
  border-radius: 9px;
  border: 1px solid rgba(255,255,255,0.28);
  background: rgba(255,255,255,0.12);
  color: #ffffff;
  font-size: 18px;
  cursor: pointer;
}}
.slide-nav-btn:hover {{
  background: rgba(217,160,91,0.35);
}}
.interval-controls {{
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 12px;
  color: var(--muted);
}}
#modalStoryBar {{
  margin-top: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 11px 13px;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
}}
#modalStoryBar[hidden] {{
  display: none;
}}
.story-bar-head {{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 8px;
}}
.story-meta {{
  color: var(--muted);
  font-size: 12px;
  margin-top: 2px;
}}
.story-modes {{
  display: inline-flex;
  gap: 4px;
  flex-wrap: wrap;
}}
.story-modes button.active {{
  background: var(--accent);
  color: #161c28;
  border-color: var(--accent);
}}
#storyBarBody {{
  font-family: Georgia, serif;
  font-size: 14px;
  line-height: 1.55;
  color: var(--text);
}}
#storyBarBody ul {{
  margin: 4px 0;
  padding-left: 18px;
}}
#storyBarBody p {{
  margin: 0 0 8px;
}}
.tab-selector {{
  display: flex;
  gap: 6px;
  align-items: center;
  margin-bottom: 10px;
}}
#tab-select {{
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
}}
.reader-card {{
  background: var(--paper);
  color: var(--ink);
  border-radius: 14px;
  padding: clamp(14px, 3.5vw, 30px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.18);
  overflow-wrap: break-word;
  font-size: var(--font-size);
}}
.reader-card[hidden] {{
  display: none;
}}
.reader-card h1, .reader-card h2, .reader-card h3 {{
  color: var(--ink);
  line-height: 1.28;
  margin: 0.9em 0 0.45em;
}}
.reader-card h2 {{
  margin-top: 0;
  padding-bottom: 6px;
  border-bottom: 2px solid rgba(30,36,48,0.14);
}}
.reader-card p {{
  margin: 0 0 1em;
}}
.plate-figure {{
  margin: 14px 0 16px;
  text-align: center;
}}
.plate-img {{
  display: block;
  width: 100%;
  height: auto;
  max-width: 100%;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0,0,0,0.2);
}}
.plate-figure figcaption {{
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 12px;
  color: #4f5d70;
  margin-top: 5px;
}}
.wip-scene-card {{
  margin: 14px 0;
  padding: 14px;
  border-radius: 10px;
  background: #ece7dc;
  border: 1px dashed #9b8868;
  color: #2c2519;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
}}
.wip-badge {{
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #7c521c;
  margin-bottom: 4px;
}}
.intro-hero {{
  display: grid;
  grid-template-columns: minmax(160px, 230px) 1fr;
  gap: 18px;
  align-items: start;
}}
.intro-cover {{
  width: 100%;
  height: auto;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0,0,0,0.25);
}}
.intro-meta {{
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 13px;
  color: #4b576b;
  margin-bottom: 8px;
}}
.intro-toc {{
  padding-left: 20px;
  margin: 10px 0 0;
}}
.intro-toc button {{
  background: transparent;
  border: none;
  color: #1f4f88;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 14px;
  font-weight: 600;
  padding: 4px 2px;
  cursor: pointer;
  text-align: left;
}}
.intro-toc button:hover {{
  text-decoration: underline;
}}
.voyage-choice-card {{
  margin: 18px 0;
  padding: 14px;
  border-radius: 12px;
  background: #ece5d5;
  border: 2px solid #b58d52;
  color: #1c2432;
  font-family: system-ui, -apple-system, sans-serif;
}}
.vc-kicker {{
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #7a5827;
  margin-bottom: 4px;
}}
.vc-prompt {{
  font-family: Georgia, serif;
  font-size: 15.5px;
  font-weight: 700;
  margin-bottom: 10px;
}}
.vc-buttons {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}}
.vc-btn {{
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: 8px;
  border: 2px solid rgba(28,36,50,0.18);
  background: #fffdf8;
  color: #1e2430;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}}
.vc-btn.selected {{
  background: #1e3b5c;
  color: #ffffff;
  border-color: #1e3b5c;
}}
.vc-sub {{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}}
.vc-sub button {{
  min-height: 32px;
  padding: 4px 9px;
  border-radius: 7px;
  border: 1px solid rgba(28,36,50,0.22);
  background: #ffffff;
  color: #364152;
  font-size: 12px;
  cursor: pointer;
}}
.vc-outcome {{
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #fffdf8;
  border-left: 4px solid #3c6ea8;
  font-family: Georgia, serif;
  font-size: 14.5px;
  line-height: 1.55;
}}
.dynamic-aftermath {{
  margin-top: 18px;
  padding: 13px 15px;
  border-radius: 10px;
  background: #e5ecf4;
  border-left: 5px solid #2b5d96;
  color: #182334;
  font-family: Georgia, serif;
  font-size: 14.5px;
}}
.da-kicker {{
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #2b5d96;
  margin-bottom: 5px;
}}
.chapter-footer {{
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 12px;
}}
.review-footer {{
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 12.5px;
  color: var(--muted);
}}
.review-actions {{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}}
@media (max-width: 640px) {{
  .intro-hero {{ grid-template-columns: 1fr; }}
  .intro-cover {{ max-width: 240px; margin: 0 auto; }}
  .vc-buttons {{ grid-template-columns: 1fr; }}
  .slideshow-stage {{ padding: 4px; gap: 4px; }}
  .slide-nav-btn {{ min-width: 34px; padding: 4px 6px; }}
  #modalImg {{ max-height: 360px; }}
  .chapter-footer button {{ flex: 1 1 48%; }}
}}
</style>
</head>
<body>
<div class="progress-track"><div id="readingProgressBar"></div></div>
<div class="app-shell">
  <header class="top-header">
    <div class="title-row">
      <h1 class="book-heading" id="bookTitle"></h1>
      {badge_html}
    </div>
    <div class="toolbar">
      <button id="viewReadBtn" type="button" class="btn is-active">📖 Read</button>
      <button id="mainSlideshowBtn" type="button" class="btn" aria-expanded="false">📽️ Slideshow</button>
      {poem_btn_html}
      {map_btn_html}
      {ledger_btn_html}
      <span class="toolbar-spacer"></span>
      <button id="fontDownBtn" type="button" class="btn btn-sm" aria-label="Decrease font size">A-</button>
      <button id="fontUpBtn" type="button" class="btn btn-sm" aria-label="Increase font size">A+</button>
      <select id="themeSelect" aria-label="Theme">
        <option value="dark">Dark</option>
        <option value="sepia">Sepia</option>
        <option value="light">Light</option>
      </select>
    </div>
  </header>

  {ledger_bar_html}

  <section id="poemPanel" class="inflow-panel" aria-label="Book Poem" hidden>
    <div class="panel-head">
      <strong>Poem</strong>
      <button id="poemCloseBtn" type="button" class="btn">← Close Poem</button>
    </div>
    <article id="poemContent" class="poem-content"></article>
  </section>

  {map_panel_html}

  <section id="slideshowPanel" class="inflow-panel" aria-label="Illustrated Slideshow" hidden>
    <div class="panel-head">
      <div class="panel-head-left">
        <span id="modalInfo">Plate 1 / 1</span>
        <button id="modalStoryToggleBtn" type="button" class="btn btn-sm is-active" aria-pressed="true">ⓘ Info: On</button>
        <button id="modalPlayBtn" type="button" class="btn btn-sm">▶ Auto</button>
        <span class="interval-controls">
          <button id="intervalDownBtn" type="button" class="btn btn-sm" aria-label="Decrease slideshow interval">-</button>
          <span id="slideshowIntervalDisplay">6.0s</span>
          <button id="intervalUpBtn" type="button" class="btn btn-sm" aria-label="Increase slideshow interval">+</button>
        </span>
      </div>
      <div class="panel-head-right">
        <button id="modalCloseBtn" type="button" class="btn btn-accent">← Back to Reader</button>
      </div>
    </div>
    <div class="slideshow-stage">
      <button id="modalPrev" class="slide-nav-btn" type="button" aria-label="Previous plate">&#10094;</button>
      <div id="slideImgWrap" class="slide-img-wrap"><img id="modalImg" alt="Scene plate"></div>
      <div id="slideWip" class="slide-wip" hidden></div>
      <button id="modalNext" class="slide-nav-btn" type="button" aria-label="Next plate">&#10095;</button>
    </div>
    <section id="modalStoryBar" aria-live="polite">
      <div class="story-bar-head">
        <div>
          <strong id="storyBarTitle"></strong>
          <div id="storyBarMeta" class="story-meta"></div>
        </div>
        <div class="story-modes" role="tablist" aria-label="Story bar mode">
          <button type="button" class="btn btn-sm active" data-mode="summary" role="tab" aria-selected="true">Summary</button>
          <button type="button" class="btn btn-sm" data-mode="beats" role="tab" aria-selected="false">Beats</button>
          <button type="button" class="btn btn-sm" data-mode="passage" role="tab" aria-selected="false">Passage</button>
        </div>
      </div>
      <div id="storyBarBody"></div>
    </section>
  </section>

  <nav class="tab-selector" id="chapterNavTop" aria-label="Chapter navigation">
    <button id="prevChapTop" type="button" class="btn">&#10094; Prev</button>
    <select id="tab-select" aria-label="Choose chapter"></select>
    <button id="nextChapTop" type="button" class="btn">Next &#10095;</button>
  </nav>

  <main id="chapterView" class="reader-card"></main>

  <div class="chapter-footer" id="chapterNavBtm">
    <button id="prevChapBtm" type="button" class="btn">&#10094; Previous Chapter</button>
    <button id="nextChapBtm" type="button" class="btn">Next Chapter &#10095;</button>
  </div>

  {action_buttons_html}
</div>

<script id="bookPayload" type="application/json">{data_json}</script>
<script>
(() => {{
  const DATA = JSON.parse(document.getElementById('bookPayload').textContent);
  const $ = (id) => document.getElementById(id);

  function safeGet(key, fallback) {{
    try {{
      const v = window.localStorage ? window.localStorage.getItem(key) : null;
      return v === null ? fallback : v;
    }} catch (_e) {{
      return fallback;
    }}
  }}
  function safeSet(key, val) {{
    try {{
      if (window.localStorage) window.localStorage.setItem(key, val);
    }} catch (_e) {{}}
  }}

  const defaultState = () => ({{ chapter: 0, choices: {{}}, skipped: {{}}, ledgerOpen: true, theme: 'dark', fontSize: 17 }});
  let state = defaultState();
  try {{
    const raw = safeGet(DATA.storageKey, '');
    if (raw) {{
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') state = Object.assign(defaultState(), parsed);
    }}
  }} catch (_e) {{}}

  function saveState() {{
    safeSet(DATA.storageKey, JSON.stringify(state));
  }}

  let activeSlide = 0;
  let storyMode = 'summary';
  let storyBarOpen = true;
  let autoTimer = null;
  let slideIntervalSec = 6.0;

  $('bookTitle').textContent = DATA.title;
  if ($('poemContent') && DATA.poemHtml) {{
    $('poemContent').innerHTML = DATA.poemHtml;
  }}
  if ($('mapContent') && DATA.mapSvg) {{
    $('mapContent').innerHTML = DATA.mapSvg;
  }}

  function applyTheme(t) {{
    const val = ['dark', 'sepia', 'light'].includes(t) ? t : 'dark';
    state.theme = val;
    document.documentElement.setAttribute('data-theme', val);
    if ($('themeSelect')) $('themeSelect').value = val;
    saveState();
  }}
  function applyFontSize(sz) {{
    const val = Math.max(13, Math.min(26, Number(sz) || 17));
    state.fontSize = val;
    document.documentElement.style.setProperty('--font-size', val + 'px');
    saveState();
  }}

  const tabSelect = $('tab-select');
  DATA.chapters.forEach((ch, i) => {{
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = ch.title;
    tabSelect.appendChild(opt);
  }});

  function stopAuto() {{
    if (autoTimer) {{
      clearInterval(autoTimer);
      autoTimer = null;
    }}
    const playBtn = $('modalPlayBtn');
    if (playBtn) playBtn.textContent = '▶ Auto';
  }}

  function toggleAuto() {{
    if (autoTimer) {{
      stopAuto();
      return;
    }}
    autoTimer = setInterval(() => showSlide(activeSlide + 1), Math.round(slideIntervalSec * 1000));
    const playBtn = $('modalPlayBtn');
    if (playBtn) playBtn.textContent = '⏸ Pause';
  }}

  function updatePanelButtons() {{
    const slideOpen = !$('slideshowPanel').hidden;
    const poemOpen = !$('poemPanel').hidden;
    const mapPanel = $('mapPanel');
    const mapOpen = Boolean(mapPanel && !mapPanel.hidden);
    $('viewReadBtn').classList.toggle('is-active', !slideOpen && !poemOpen && !mapOpen);
    $('mainSlideshowBtn').classList.toggle('is-active', slideOpen);
    $('mainSlideshowBtn').setAttribute('aria-expanded', slideOpen ? 'true' : 'false');
    if ($('poemOpenBtn')) {{
      $('poemOpenBtn').classList.toggle('is-active', poemOpen);
      $('poemOpenBtn').setAttribute('aria-expanded', poemOpen ? 'true' : 'false');
    }}
    if ($('mapOpenBtn')) {{
      $('mapOpenBtn').classList.toggle('is-active', mapOpen);
      $('mapOpenBtn').setAttribute('aria-expanded', mapOpen ? 'true' : 'false');
    }}
  }}

  function closeAllPanels() {{
    stopAuto();
    $('poemPanel').hidden = true;
    $('slideshowPanel').hidden = true;
    if ($('mapPanel')) $('mapPanel').hidden = true;
    $('chapterView').hidden = false;
    $('chapterNavTop').hidden = false;
    $('chapterNavBtm').hidden = false;
    updatePanelButtons();
  }}

  function openPoemPanel() {{
    const opening = $('poemPanel').hidden;
    closeAllPanels();
    if (opening) {{
      $('poemPanel').hidden = false;
      $('poemPanel').scrollIntoView({{ behavior: 'auto', block: 'nearest' }});
    }}
    updatePanelButtons();
  }}

  function openMapPanel() {{
    const mp = $('mapPanel');
    if (!mp) return;
    const opening = mp.hidden;
    closeAllPanels();
    if (opening) {{
      mp.hidden = false;
      mp.scrollIntoView({{ behavior: 'auto', block: 'nearest' }});
    }}
    updatePanelButtons();
  }}

  function renderStoryBar() {{
    const bar = $('modalStoryBar');
    const toggleBtn = $('modalStoryToggleBtn');
    bar.hidden = !storyBarOpen;
    toggleBtn.setAttribute('aria-pressed', storyBarOpen ? 'true' : 'false');
    toggleBtn.classList.toggle('is-active', storyBarOpen);
    toggleBtn.textContent = storyBarOpen ? 'ⓘ Info: On' : 'ⓘ Info: Off';

    const pl = DATA.plates[activeSlide];
    if (!pl) return;
    $('modalInfo').textContent = `Plate ${{activeSlide + 1}} / ${{DATA.plates.length}}`;
    $('storyBarTitle').textContent = pl.title || '';
    const chars = Array.isArray(pl.characters) ? pl.characters.join(', ') : '';
    $('storyBarMeta').textContent = `📍 ${{pl.location || ''}}${{chars ? ' · ' + chars : ''}}`;

    bar.querySelectorAll('[data-mode]').forEach((b) => {{
      const isAct = b.getAttribute('data-mode') === storyMode;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    }});

    const body = $('storyBarBody');
    body.textContent = '';
    if (storyMode === 'beats') {{
      const ul = document.createElement('ul');
      (pl.beats || []).forEach((item) => {{
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      }});
      body.appendChild(ul);
    }} else if (storyMode === 'passage') {{
      (pl.passage_paragraphs || []).forEach((txt) => {{
        const p = document.createElement('p');
        p.textContent = txt;
        body.appendChild(p);
      }});
    }} else {{
      body.textContent = pl.summary || '';
    }}
  }}

  function showSlide(idx) {{
    if (!DATA.plates.length) return;
    activeSlide = (idx + DATA.plates.length) % DATA.plates.length;
    const pl = DATA.plates[activeSlide];
    const wrapEl = $('slideImgWrap');
    const imgEl = $('modalImg');
    const wipEl = $('slideWip');
    if (pl.asset_idx >= 0 && DATA.assets[pl.asset_idx]) {{
      imgEl.src = DATA.assets[pl.asset_idx];
      imgEl.alt = pl.title || 'Scene illustration';
      if (wrapEl) wrapEl.hidden = false;
      imgEl.hidden = false;
      wipEl.hidden = true;
    }} else {{
      imgEl.removeAttribute('src');
      if (wrapEl) wrapEl.hidden = true;
      imgEl.hidden = true;
      wipEl.textContent = `${{pl.title}} — Illustration pending. ${{pl.image_brief || pl.summary || ''}}`;
      wipEl.hidden = false;
    }}
    renderStoryBar();
  }}

  function openSlideshow(idx) {{
    stopAuto();
    $('poemPanel').hidden = true;
    if ($('mapPanel')) $('mapPanel').hidden = true;
    $('slideshowPanel').hidden = false;
    $('chapterView').hidden = true;
    $('chapterNavTop').hidden = true;
    $('chapterNavBtm').hidden = true;
    showSlide(typeof idx === 'number' ? idx : 0);
    updatePanelButtons();
    $('slideshowPanel').scrollIntoView({{ behavior: 'auto', block: 'nearest' }});
  }}

  function computeLedger() {{
    const sums = {{ hull: 0, crew: 0, favor: 0 }};
    let chosen = 0;
    DATA.choices.forEach((c) => {{
      const pick = state.choices[c.id];
      if (pick === 'a' || pick === 'b') {{
        chosen += 1;
        const opt = c[pick] || {{}};
        sums.hull += Number(opt.hull || 0);
        sums.crew += Number(opt.crew || 0);
        sums.favor += Number(opt.favor || 0);
      }}
    }});
    const hullLabel = sums.hull >= 2 ? 'Shipshape' : (sums.hull <= -2 ? 'Weathered' : 'Sound');
    const crewLabel = sums.crew >= 3 ? 'Rallied' : (sums.crew <= -2 ? 'Wary' : 'Steady');
    const favorLabel = sums.favor >= 3 ? 'Blessed' : (sums.favor <= -2 ? 'Tested' : 'Watching');
    return {{ ...sums, chosen, hullLabel, crewLabel, favorLabel }};
  }}

  function renderLedger() {{
    const bar = $('ledgerBar');
    if (!bar || !DATA.choices.length) return;
    bar.style.display = state.ledgerOpen ? 'flex' : 'none';
    const l = computeLedger();
    const cls = (v) => v >= 2 ? 'good' : (v <= -1 ? 'tested' : '');
    const pills = $('ledgerPills');
    pills.textContent = '';
    [
      [`⛵ Hull & Stores: ${{l.hullLabel}}`, cls(l.hull)],
      [`🛡️ Crew & Allies: ${{l.crewLabel}}`, cls(l.crew)],
      [`✨ Favor of the Gods: ${{l.favorLabel}}`, cls(l.favor)],
    ].forEach(([txt, extra]) => {{
      const sp = document.createElement('span');
      sp.className = 'pill' + (extra ? ' ' + extra : '');
      sp.textContent = txt;
      pills.appendChild(sp);
    }});
    $('choicesCount').textContent = `${{l.chosen}}/${{DATA.choices.length}} choices`;
  }}

  function renderChoiceCard(choice) {{
    const card = document.createElement('section');
    card.className = 'voyage-choice-card';
    card.setAttribute('data-rendered-choice', choice.id);
    const pick = state.choices[choice.id] || '';
    const isSkipped = Boolean(state.skipped[choice.id]) && !pick;

    const kicker = document.createElement('div');
    kicker.className = 'vc-kicker';
    kicker.textContent = 'Voyage Choice · Non-Spreadsheet';
    card.appendChild(kicker);

    const prompt = document.createElement('div');
    prompt.className = 'vc-prompt';
    prompt.textContent = choice.prompt || '';
    card.appendChild(prompt);

    const btns = document.createElement('div');
    btns.className = 'vc-buttons';
    ['a', 'b'].forEach((k) => {{
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'vc-btn' + (pick === k ? ' selected' : '');
      b.textContent = (choice[k] && choice[k].label) || k;
      b.addEventListener('click', () => {{
        state.choices[choice.id] = k;
        delete state.skipped[choice.id];
        saveState();
        renderLedger();
        renderAftermaths();
        card.replaceWith(renderChoiceCard(choice));
      }});
      btns.appendChild(b);
    }});
    card.appendChild(btns);

    const sub = document.createElement('div');
    sub.className = 'vc-sub';
    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.textContent = isSkipped ? 'Canonical path active' : 'Keep canonical path';
    skipBtn.addEventListener('click', () => {{
      delete state.choices[choice.id];
      state.skipped[choice.id] = true;
      saveState();
      renderLedger();
      renderAftermaths();
      card.replaceWith(renderChoiceCard(choice));
    }});
    sub.appendChild(skipBtn);
    if (pick || isSkipped) {{
      const clr = document.createElement('button');
      clr.type = 'button';
      clr.textContent = 'Change choice';
      clr.addEventListener('click', () => {{
        delete state.choices[choice.id];
        delete state.skipped[choice.id];
        saveState();
        renderLedger();
        renderAftermaths();
        card.replaceWith(renderChoiceCard(choice));
      }});
      sub.appendChild(clr);
    }}
    card.appendChild(sub);

    if (pick === 'a' || pick === 'b') {{
      const out = document.createElement('div');
      out.className = 'vc-outcome';
      out.textContent = (choice[pick] && choice[pick].outcome) || '';
      card.appendChild(out);
    }} else if (isSkipped) {{
      const out = document.createElement('div');
      out.className = 'vc-outcome';
      out.textContent = 'Canonical reading path kept — no choice forced. Pick either option above anytime.';
      card.appendChild(out);
    }}
    return card;
  }}

  function renderAftermaths() {{
    const l = computeLedger();
    document.querySelectorAll('.dynamic-aftermath[data-aftermath-key]').forEach((slot) => {{
      const key = slot.getAttribute('data-aftermath-key');
      const cfg = DATA.aftermaths[key];
      if (!cfg) return;
      let text = cfg.default || '';
      let kicker = cfg.kicker_default || 'Dynamic Path';
      if (l.chosen > 0) {{
        if (key === '8') {{
          kicker = `Dynamic Climax · Voyage State (${{l.hullLabel}} · ${{l.crewLabel}} · ${{l.favorLabel}})`;
          if (l.crew >= 2 && l.favor >= 2) text = cfg.high || text;
          else if (l.crew <= -1 && l.favor <= -1) text = cfg.low || text;
          else text = cfg.mixed || text;
        }} else {{
          kicker = `Dynamic Ending · Divine Judgment (${{l.favorLabel}})`;
          if (l.favor >= 2) text = cfg.high || text;
          else if (l.favor <= -1) text = cfg.low || text;
          else text = cfg.mixed || text;
        }}
      }}
      slot.textContent = '';
      const kd = document.createElement('div');
      kd.className = 'da-kicker';
      kd.textContent = kicker;
      const body = document.createElement('div');
      body.textContent = text;
      slot.appendChild(kd);
      slot.appendChild(body);
    }});
  }}

  function buildIntroHtml() {{
    const items = DATA.chapters.slice(1).map((ch, idx) =>
      `<li><button type="button" data-jump="${{idx + 1}}">${{ch.title.replace(/</g, '&lt;')}}</button></li>`
    ).join('');
    const coverHtml = DATA.cover
      ? `<img class="intro-cover" id="introCoverImg" src="${{DATA.cover}}" alt="${{DATA.title.replace(/"/g, '&quot;')}} cover">`
      : '';
    const choiceNote = DATA.choices.length ? ` · ${{DATA.choices.length}} Voyage Choices` : '';
    return `
      <div class="intro-hero">
        ${{coverHtml}}
        <div>
          <h2 style="border:none;padding:0;margin-top:0">${{DATA.title.replace(/</g, '&lt;')}}</h2>
          <div class="intro-meta">${{DATA.author ? 'By ' + DATA.author.replace(/</g, '&lt;') + ' · ' : ''}}${{DATA.chapterCount}} chapters · ${{DATA.illustratedCount}}/${{DATA.passageCount}} plates${{choiceNote}}</div>
          <p>${{DATA.blurb.replace(/</g, '&lt;')}}</p>
          <p><button type="button" class="btn btn-primary" data-jump="1">Start Reading Chapter 1 →</button></p>
        </div>
      </div>
      <h3 style="margin-top:16px">Chapters</h3>
      <ol class="intro-toc">${{items}}</ol>
    `;
  }}

  function showChapter(idx) {{
    const clamped = Math.max(0, Math.min(DATA.chapters.length - 1, idx));
    state.chapter = clamped;
    saveState();
    tabSelect.value = String(clamped);
    $('readingProgressBar').style.width = `${{Math.round(((clamped + 1) / DATA.chapters.length) * 100)}}%`;

    const view = $('chapterView');
    if (clamped === 0) {{
      view.innerHTML = buildIntroHtml();
      view.querySelectorAll('[data-jump]').forEach((b) => {{
        b.addEventListener('click', () => {{
          closeAllPanels();
          showChapter(Number(b.getAttribute('data-jump')));
        }});
      }});
      const coverEl = $('introCoverImg');
      if (coverEl) coverEl.addEventListener('click', () => openSlideshow(0));
    }} else {{
      view.innerHTML = DATA.chapters[clamped].html;
      view.querySelectorAll('img.plate-img[data-asset-idx]').forEach((img) => {{
        const aidx = Number(img.getAttribute('data-asset-idx'));
        if (aidx >= 0 && DATA.assets[aidx]) img.src = DATA.assets[aidx];
        img.addEventListener('click', () => {{
          const pidx = Number(img.getAttribute('data-plate-idx'));
          openSlideshow(Number.isNaN(pidx) ? 0 : pidx);
        }});
      }});
      view.querySelectorAll('.wip-scene-card[data-plate-idx]').forEach((card) => {{
        card.addEventListener('click', () => {{
          openSlideshow(Number(card.getAttribute('data-plate-idx')) || 0);
        }});
      }});
      view.querySelectorAll('.voyage-choice-slot[data-choice-id]').forEach((slot) => {{
        const cid = slot.getAttribute('data-choice-id');
        const c = DATA.choices.find((x) => x.id === cid);
        if (c) slot.replaceWith(renderChoiceCard(c));
      }});
      renderAftermaths();
    }}

    const atStart = clamped === 0;
    const atEnd = clamped === DATA.chapters.length - 1;
    $('prevChapTop').disabled = $('prevChapBtm').disabled = atStart;
    $('nextChapTop').disabled = $('nextChapBtm').disabled = atEnd;
  }}

  // Wire controls
  $('viewReadBtn').addEventListener('click', () => closeAllPanels());
  $('mainSlideshowBtn').addEventListener('click', () => {{
    if ($('slideshowPanel').hidden) openSlideshow(activeSlide);
    else closeAllPanels();
  }});
  $('modalCloseBtn').addEventListener('click', () => closeAllPanels());
  $('modalPrev').addEventListener('click', () => {{ stopAuto(); showSlide(activeSlide - 1); }});
  $('modalNext').addEventListener('click', () => {{ stopAuto(); showSlide(activeSlide + 1); }});
  $('modalPlayBtn').addEventListener('click', toggleAuto);
  $('intervalDownBtn').addEventListener('click', () => {{
    slideIntervalSec = Math.max(2.0, Math.round((slideIntervalSec - 1.0) * 10) / 10);
    $('slideshowIntervalDisplay').textContent = slideIntervalSec.toFixed(1) + 's';
    if (autoTimer) {{ stopAuto(); toggleAuto(); }}
  }});
  $('intervalUpBtn').addEventListener('click', () => {{
    slideIntervalSec = Math.min(30.0, Math.round((slideIntervalSec + 1.0) * 10) / 10);
    $('slideshowIntervalDisplay').textContent = slideIntervalSec.toFixed(1) + 's';
    if (autoTimer) {{ stopAuto(); toggleAuto(); }}
  }});
  $('modalStoryToggleBtn').addEventListener('click', () => {{
    storyBarOpen = !storyBarOpen;
    renderStoryBar();
  }});
  $('modalStoryBar').querySelectorAll('[data-mode]').forEach((b) => {{
    b.addEventListener('click', () => {{
      storyMode = b.getAttribute('data-mode');
      storyBarOpen = true;
      if (storyMode !== 'summary') stopAuto();
      renderStoryBar();
    }});
  }});

  if ($('poemOpenBtn')) $('poemOpenBtn').addEventListener('click', openPoemPanel);
  $('poemCloseBtn').addEventListener('click', () => closeAllPanels());
  if ($('mapOpenBtn')) $('mapOpenBtn').addEventListener('click', openMapPanel);
  if ($('mapCloseBtn')) $('mapCloseBtn').addEventListener('click', () => closeAllPanels());

  if ($('toggleLedgerBtn')) {{
    $('toggleLedgerBtn').addEventListener('click', () => {{
      state.ledgerOpen = !state.ledgerOpen;
      saveState();
      renderLedger();
    }});
  }}
  if ($('resetVoyageBtn')) {{
    $('resetVoyageBtn').addEventListener('click', () => {{
      state.choices = {{}};
      state.skipped = {{}};
      saveState();
      renderLedger();
      showChapter(state.chapter);
    }});
  }}

  $('fontDownBtn').addEventListener('click', () => applyFontSize(state.fontSize - 1));
  $('fontUpBtn').addEventListener('click', () => applyFontSize(state.fontSize + 1));
  $('themeSelect').addEventListener('change', (e) => applyTheme(e.target.value));
  $('prevChapTop').addEventListener('click', () => {{ showChapter(state.chapter - 1); window.scrollTo(0, 0); }});
  $('prevChapBtm').addEventListener('click', () => {{ showChapter(state.chapter - 1); window.scrollTo(0, 0); }});
  $('nextChapTop').addEventListener('click', () => {{ showChapter(state.chapter + 1); window.scrollTo(0, 0); }});
  $('nextChapBtm').addEventListener('click', () => {{ showChapter(state.chapter + 1); window.scrollTo(0, 0); }});
  tabSelect.addEventListener('change', () => {{ showChapter(Number(tabSelect.value)); window.scrollTo(0, 0); }});

  document.addEventListener('keydown', (ev) => {{
    if (ev.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ev.target.tagName)) return;
    const slideOpen = !$('slideshowPanel').hidden;
    if (ev.key === 'Escape') {{
      closeAllPanels();
    }} else if (slideOpen && ev.key === 'ArrowRight') {{
      stopAuto(); showSlide(activeSlide + 1);
    }} else if (slideOpen && ev.key === 'ArrowLeft') {{
      stopAuto(); showSlide(activeSlide - 1);
    }} else if (slideOpen && (ev.key === 'i' || ev.key === 'I')) {{
      storyBarOpen = !storyBarOpen; renderStoryBar();
    }}
  }});

  document.querySelectorAll('[data-lifeos-decision]').forEach((btn) => {{
    btn.addEventListener('click', () => {{
      const actionId = btn.getAttribute('data-lifeos-decision');
      const label = btn.textContent.trim();
      if (window.LifeOSArtifact && typeof window.LifeOSArtifact.submitDecision === 'function') {{
        window.LifeOSArtifact.submitDecision({{ action_id: actionId, label, note: '' }});
      }}
    }});
  }});

  applyTheme(state.theme);
  applyFontSize(state.fontSize);
  renderLedger();
  showChapter(state.chapter);
}})();
</script>
</body>
</html>
"""


def build_private_preview(
    book_dir: Path,
    output_path: Path,
    *,
    max_bytes: int = DEFAULT_MAX_BYTES,
    badge: str = "",
    map_svg_path: Path | None = None,
    choices_json_path: Path | None = None,
    actions_json_path: Path | None = None,
    verify_slideshow: bool = False,
) -> dict[str, Any]:
    book_dir = Path(book_dir).resolve()
    output_path = Path(output_path).resolve()
    output_path.parent.mkdir(parents=True, exist_ok=True)
    md_path = _find_book_markdown(book_dir)

    map_svg = map_svg_path.read_text(encoding="utf-8").strip() if map_svg_path else ""
    choices_cfg = json.loads(choices_json_path.read_text(encoding="utf-8")) if choices_json_path else None
    actions = json.loads(actions_json_path.read_text(encoding="utf-8")) if actions_json_path else []

    presets = [
        ((960, 540), 74, (640, 960), 80),
        ((800, 450), 68, (540, 810), 76),
        ((640, 360), 62, (420, 630), 70),
        ((640, 360), 54, (400, 600), 64),
        ((560, 315), 52, (360, 540), 62),
        ((512, 288), 48, (340, 510), 58),
        ((480, 270), 45, (320, 480), 55),
        ((426, 240), 42, (300, 450), 52),
    ]

    last_html = ""
    chosen_preset = presets[-1]
    for psize, pq, csize, cq in presets:
        candidate = _render_html(
            book_dir=book_dir,
            md_path=md_path,
            plate_size=psize,
            plate_quality=pq,
            cover_size=csize,
            cover_quality=cq,
            badge=badge,
            map_svg=map_svg,
            choices_cfg=choices_cfg,
            actions=actions,
        )
        size = len(candidate.encode("utf-8"))
        last_html = candidate
        chosen_preset = (psize, pq, csize, cq)
        if size <= max_bytes:
            break

    static_errors = validate_preview_html_static(last_html)
    if static_errors:
        raise RuntimeError("Static preview validation failed: " + "; ".join(static_errors))

    output_path.write_text(last_html, encoding="utf-8")
    final_bytes = output_path.stat().st_size
    if final_bytes > max_bytes:
        raise RuntimeError(
            f"Generated preview ({final_bytes:,} bytes) exceeds max_bytes ({max_bytes:,})."
        )
    result: dict[str, Any] = {
        "output": str(output_path),
        "bytes": final_bytes,
        "plate_size": list(chosen_preset[0]),
        "plate_quality": chosen_preset[1],
        "cover_size": list(chosen_preset[2]),
        "cover_quality": chosen_preset[3],
    }
    if verify_slideshow:
        from scripts.verify_private_preview import verify_private_preview_slideshow

        verification = verify_private_preview_slideshow(output_path)
        result["slideshow_verification"] = verification
    return result


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build Issue-#55-safe private interactive HTML book preview.")
    parser.add_argument("--book-dir", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--max-bytes", type=int, default=DEFAULT_MAX_BYTES)
    parser.add_argument("--badge", default="")
    parser.add_argument("--map-svg", type=Path, default=None)
    parser.add_argument("--choices-json", type=Path, default=None)
    parser.add_argument("--actions-json", type=Path, default=None)
    parser.add_argument(
        "--skip-verify",
        action="store_true",
        help="Skip mandatory Playwright slideshow verification preflight.",
    )
    args = parser.parse_args(argv)
    info = build_private_preview(
        args.book_dir,
        args.output,
        max_bytes=args.max_bytes,
        badge=args.badge,
        map_svg_path=args.map_svg,
        choices_json_path=args.choices_json,
        actions_json_path=args.actions_json,
        verify_slideshow=not args.skip_verify,
    )
    print(json.dumps(info))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

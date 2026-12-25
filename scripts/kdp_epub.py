"""Deterministic EPUB 3.0 builder and verifier for Interactive Library KDP packages.

Pure Python >=3.12 standard library. Emits reproducible EPUB 3.0 archives with:
- fixed ZIP entry order, timestamps, and permissions
- EPUB 3 Navigation Document (nav.xhtml) + NCX backward-compat TOC (toc.ncx)
- Accessibility metadata (schema:accessMode*, accessibilityFeature, hazard, summary)
- Reflowable CSS and semantic XHTML (zero <script>, <audio>, <video>, <iframe>, <canvas>)
"""

from __future__ import annotations

import hashlib
import html
import posixpath
import re
from pathlib import Path
from typing import Any
import xml.etree.ElementTree as ET
import zipfile

FIXED_ZIP_DATE = (2020, 1, 1, 0, 0, 0)
FORBIDDEN_TAGS = {"script", "audio", "video", "iframe", "canvas"}
PRODUCTION_LEAK_RE = re.compile(r"\btarget\s+words\b", re.IGNORECASE)

BOOK_CSS = """\
body {
  font-family: Georgia, "Times New Roman", serif;
  line-height: 1.5;
  margin: 0 4%;
  padding: 0;
}
h1, h2 {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: bold;
  line-height: 1.25;
  margin-top: 1.4em;
  margin-bottom: 0.7em;
  page-break-after: avoid;
  break-after: avoid;
}
h1 { font-size: 1.5em; text-align: center; }
h2 { font-size: 1.2em; }
p {
  margin: 0 0 0.75em 0;
  text-indent: 1.2em;
  text-align: left;
}
p.noindent, .title-page p, .copyright-page p, .ballad p, .web-note p {
  text-indent: 0;
}
.title-page {
  margin-top: 15%;
  text-align: center;
}
.title-page .series-label {
  font-size: 0.95em;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.8em;
}
.title-page .book-author {
  font-size: 1.15em;
  font-style: italic;
  margin-bottom: 1.5em;
}
.title-page .book-blurb {
  text-align: left;
  margin-top: 1.5em;
}
figure.plate {
  margin: 1.2em auto;
  text-align: center;
  page-break-inside: avoid;
  break-inside: avoid;
}
figure.plate img {
  max-width: 100%;
  height: auto;
}
figure.plate figcaption {
  font-size: 0.85em;
  font-style: italic;
  margin-top: 0.35em;
}
.ballad-stanza {
  margin: 0 0 1.1em 0;
  page-break-inside: avoid;
  break-inside: avoid;
}
.ballad-stanza p {
  margin: 0;
  text-indent: 0;
}
.cover-wrap {
  margin: 0;
  padding: 0;
  text-align: center;
}
.cover-wrap img {
  max-width: 100%;
  max-height: 100%;
}
.notice-box {
  margin-top: 1em;
  padding: 0.7em 0.9em;
  border: 1px solid #888;
}
.copyright-page p {
  font-size: 0.9em;
  margin-bottom: 0.6em;
}
"""


def _esc(value: str) -> str:
    return html.escape(value, quote=True)


def _xhtml_doc(title: str, body_html: str, *, extra_ns: str = "", css_href: str = "styles/book.css") -> str:
    ns_attr = f" {extra_ns}" if extra_ns else ""
    return (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        "<!DOCTYPE html>\n"
        f'<html xmlns="http://www.w3.org/1999/xhtml"{ns_attr} xml:lang="en" lang="en">\n'
        "<head>\n"
        f"  <title>{_esc(title)}</title>\n"
        f'  <link rel="stylesheet" type="text/css" href="{_esc(css_href)}"/>\n'
        "</head>\n"
        "<body>\n"
        f"{body_html}\n"
        "</body>\n"
        "</html>\n"
    )


def _media_type_for_format(fmt: str, filename: str) -> str:
    if fmt == "JPEG":
        return "image/jpeg"
    if fmt == "PNG":
        return "image/png"
    if fmt == "WEBP":
        return "image/webp"
    lower = filename.lower()
    if lower.endswith((".jpg", ".jpeg")):
        return "image/jpeg"
    if lower.endswith(".png"):
        return "image/png"
    return "application/octet-stream"


def _add_zip_bytes(zf: zipfile.ZipFile, name: str, data: bytes, *, stored: bool = False) -> None:
    info = zipfile.ZipInfo(filename=name, date_time=FIXED_ZIP_DATE)
    info.compress_type = zipfile.ZIP_STORED if stored else zipfile.ZIP_DEFLATED
    info.external_attr = 0o644 << 16
    info.create_system = 3
    zf.writestr(info, data)


def _render_chapter_xhtml(chapter: dict[str, Any], image_map: dict[str, str]) -> str:
    title = chapter["title"]
    parts = [f'<section epub:type="chapter">\n  <h1>{_esc(title)}</h1>']
    first_para = True
    for block in chapter["blocks"]:
        if block["type"] == "p":
            cls = ' class="noindent"' if first_para else ""
            parts.append(f"  <p{cls}>{_esc(block['text'])}</p>")
            first_para = False
        elif block["type"] == "img":
            pkg_name = image_map.get(block["src"])
            if not pkg_name:
                continue
            alt_text = block.get("alt", "").strip()
            caption = block.get("caption", "").strip()
            parts.append('  <figure class="plate">')
            parts.append(f'    <img src="images/{_esc(pkg_name)}" alt="{_esc(alt_text)}"/>')
            if caption:
                parts.append(f"    <figcaption>{_esc(caption)}</figcaption>")
            parts.append("  </figure>")
    parts.append("</section>")
    return _xhtml_doc(
        title,
        "\n".join(parts),
        extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
    )


def _render_title_xhtml(book: dict[str, Any]) -> str:
    series_html = ""
    if book.get("series"):
        order_label = f" (Book {book['series_order']})" if book.get("series_order") else ""
        series_html = f'  <p class="series-label">{_esc(book["series"] + order_label)}</p>\n'
    blurb = book.get("blurb", "").strip()
    blurb_html = f'  <p class="book-blurb">{_esc(blurb)}</p>\n' if blurb else ""
    body = (
        '<section class="title-page" epub:type="titlepage">\n'
        f"{series_html}"
        f'  <h1>{_esc(book["title"])}</h1>\n'
        f'  <p class="book-author">by {_esc(book["author"])}</p>\n'
        f"{blurb_html}"
        "</section>"
    )
    return _xhtml_doc(
        book["title"],
        body,
        extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
    )


def _render_copyright_xhtml(
    book: dict[str, Any],
    *,
    edition: str,
    version: str,
    web_version: str,
) -> str:
    body = (
        '<section class="copyright-page" epub:type="copyright-page">\n'
        "  <h1>Edition &amp; Rights Notice</h1>\n"
        f'  <p><strong>{_esc(book["title"])}</strong></p>\n'
        f'  <p>Author: {_esc(book["author"])}</p>\n'
        f'  <p>Edition Package: {_esc(edition)} v{_esc(version)} (candidate dry run; not published to KDP)</p>\n'
        f'  <p>Independent Web Edition: {_esc(web_version)} (versioned separately; do not enroll in KDP Select while hosted publicly)</p>\n'
        '  <div class="notice-box">\n'
        "    <p><strong>[OWNER CONFIRMATION REQUIRED]</strong> Copyright year, imprint name, and ISBN assignment.</p>\n"
        "    <p><strong>[OWNER CONFIRMATION REQUIRED]</strong> Amazon KDP AI-generated content disclosure for text, cover art, and interior illustrations.</p>\n"
        "  </div>\n"
        "</section>"
    )
    return _xhtml_doc(
        "Edition & Rights Notice",
        body,
        extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
    )


def _render_ballad_xhtml(poem: dict[str, Any]) -> str:
    title = poem.get("title") or "Author's Ballad"
    parts = ['<section class="ballad" epub:type="afterword">', f"  <h1>Author&#8217;s Ballad: {_esc(title)}</h1>"]
    for stanza in poem.get("stanzas", []):
        parts.append('  <div class="ballad-stanza">')
        for line in stanza:
            parts.append(f"    <p>{_esc(line)}</p>")
        parts.append("  </div>")
    parts.append("</section>")
    return _xhtml_doc(
        f"Author's Ballad: {title}",
        "\n".join(parts),
        extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
    )


def _render_web_edition_xhtml(book: dict[str, Any], *, web_version: str) -> str:
    feats = book["interactive_features"]
    items = []
    if feats.get("has_song"):
        items.append("Background ballad audio (song.mp3) is omitted in Kindle/print editions because static e-books do not play background music.")
    if feats.get("has_poem"):
        items.append("The interactive ballad overlay (poem.html) is preserved in this edition as the Author's Ballad chapter above.")
    if feats.get("has_contents_games"):
        items.append("Standalone interactive mini-games and tactical battle modules (contents/) are web-only and omitted here.")
    if feats.get("has_combat_system"):
        items.append("The interactive Magic Circle combat system (enemy_metadata.json) is web-only; the story prose reads cleanly without it.")
    if feats.get("has_story_beats"):
        items.append("Fullscreen Visual Story Mode captions (story_beats.json) are converted into static image captions and accessibility alt text.")
    if not items:
        items.append("All supported narrative content is included directly in this edition.")
    li_html = "\n".join(f"    <li>{_esc(item)}</li>" for item in items)
    body = (
        '<section class="web-note" epub:type="afterword">\n'
        "  <h1>About the Interactive Web Edition</h1>\n"
        f'  <p>This book is also maintained as an independent Interactive Library web edition ({_esc(web_version)}).</p>\n'
        "  <p>How interactive-only features are adapted for this edition:</p>\n"
        f"  <ul>\n{li_html}\n  </ul>\n"
        "</section>"
    )
    return _xhtml_doc(
        "About the Interactive Web Edition",
        body,
        extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
    )


def build_deterministic_epub(
    book: dict[str, Any],
    *,
    edition: str,
    version: str,
    web_version: str,
    build_timestamp: str,
    output_path: Path,
) -> dict[str, Any]:
    """Write a deterministic EPUB 3.0 archive to output_path and return summary stats."""
    output_path.parent.mkdir(parents=True, exist_ok=True)
    book_dir = Path(book["abs_path"])
    identifier = f"urn:interactive-library:{book['book_id']}:{edition}:v{version}"

    manifest_items: list[tuple[str, str, str, str]] = []  # (id, href, media_type, properties)
    spine_ids: list[str] = []
    toc_entries: list[tuple[str, str]] = []  # (label, href)
    files_to_write: list[tuple[str, bytes]] = []

    manifest_items.append(("css", "styles/book.css", "text/css", ""))
    files_to_write.append(("OEBPS/styles/book.css", BOOK_CSS.encode("utf-8")))

    # Cover image + cover XHTML page
    cover = book.get("cover")
    cover_img_id = ""
    if cover and cover.get("exists"):
        cover_src = Path(cover["abs_path"])
        ext = cover_src.suffix.lower() or ".jpg"
        cover_pkg = f"images/cover{ext}"
        cover_mt = _media_type_for_format(cover.get("format", ""), cover_src.name)
        cover_img_id = "cover-image"
        manifest_items.append((cover_img_id, cover_pkg, cover_mt, "cover-image"))
        files_to_write.append((f"OEBPS/{cover_pkg}", cover_src.read_bytes()))
        cover_xhtml = _xhtml_doc(
            "Cover",
            f'<div class="cover-wrap" epub:type="cover"><img src="{_esc(cover_pkg)}" alt="{_esc(book["title"] + " cover")}"/></div>',
            extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
        )
        manifest_items.append(("cover-page", "cover.xhtml", "application/xhtml+xml", ""))
        spine_ids.append("cover-page")
        files_to_write.append(("OEBPS/cover.xhtml", cover_xhtml.encode("utf-8")))

    # Title & copyright pages
    manifest_items.append(("title-page", "title.xhtml", "application/xhtml+xml", ""))
    spine_ids.append("title-page")
    toc_entries.append(("Title Page", "title.xhtml"))
    files_to_write.append(("OEBPS/title.xhtml", _render_title_xhtml(book).encode("utf-8")))

    manifest_items.append(("copyright-page", "copyright.xhtml", "application/xhtml+xml", ""))
    spine_ids.append("copyright-page")
    files_to_write.append((
        "OEBPS/copyright.xhtml",
        _render_copyright_xhtml(book, edition=edition, version=version, web_version=web_version).encode("utf-8"),
    ))

    # Map referenced existing interior images in deterministic sorted order
    referenced_srcs: list[str] = []
    seen_srcs: set[str] = set()
    for ch in book["chapters"]:
        for block in ch["blocks"]:
            if block["type"] == "img" and block["src"] not in seen_srcs:
                img_path = book_dir / block["src"]
                if img_path.is_file():
                    seen_srcs.add(block["src"])
                    referenced_srcs.append(block["src"])

    image_map: dict[str, str] = {}
    used_names: set[str] = set()
    if cover and cover.get("exists"):
        used_names.add(f"cover{(Path(cover['abs_path']).suffix.lower() or '.jpg')}")
    for idx, rel_src in enumerate(sorted(referenced_srcs), start=1):
        img_path = book_dir / rel_src
        base_name = img_path.name
        pkg_name = base_name if base_name not in used_names else f"plate_{idx:03d}_{base_name}"
        used_names.add(pkg_name)
        image_map[rel_src] = pkg_name
        mt = _media_type_for_format(book["image_formats"].get(rel_src, ""), pkg_name)
        manifest_items.append((f"img-{idx:03d}", f"images/{pkg_name}", mt, ""))
        files_to_write.append((f"OEBPS/images/{pkg_name}", img_path.read_bytes()))

    # Chapters
    for idx, ch in enumerate(book["chapters"], start=1):
        href = f"ch{idx:02d}.xhtml"
        item_id = f"ch-{idx:02d}"
        manifest_items.append((item_id, href, "application/xhtml+xml", ""))
        spine_ids.append(item_id)
        toc_entries.append((ch["title"], href))
        files_to_write.append((f"OEBPS/{href}", _render_chapter_xhtml(ch, image_map).encode("utf-8")))

    # Optional Author's Ballad from poem.html
    if book.get("poem") and book["poem"].get("stanzas"):
        manifest_items.append(("ballad", "ballad.xhtml", "application/xhtml+xml", ""))
        spine_ids.append("ballad")
        toc_entries.append(("Author's Ballad", "ballad.xhtml"))
        files_to_write.append(("OEBPS/ballad.xhtml", _render_ballad_xhtml(book["poem"]).encode("utf-8")))

    # Interactive Web Edition companion note
    manifest_items.append(("web-edition", "web-edition.xhtml", "application/xhtml+xml", ""))
    spine_ids.append("web-edition")
    toc_entries.append(("About the Interactive Web Edition", "web-edition.xhtml"))
    files_to_write.append((
        "OEBPS/web-edition.xhtml",
        _render_web_edition_xhtml(book, web_version=web_version).encode("utf-8"),
    ))

    # EPUB 3 Navigation Document (nav.xhtml)
    nav_li = "\n".join(f'      <li><a href="{_esc(href)}">{_esc(label)}</a></li>' for label, href in toc_entries)
    nav_xhtml = _xhtml_doc(
        "Table of Contents",
        f'<nav epub:type="toc" id="toc">\n  <h1>Table of Contents</h1>\n  <ol>\n{nav_li}\n  </ol>\n</nav>',
        extra_ns='xmlns:epub="http://www.idpf.org/2007/ops"',
    )
    manifest_items.append(("nav", "nav.xhtml", "application/xhtml+xml", "nav"))
    files_to_write.append(("OEBPS/nav.xhtml", nav_xhtml.encode("utf-8")))

    # NCX for Kindle compatibility
    ncx_points = []
    for play_order, (label, href) in enumerate(toc_entries, start=1):
        ncx_points.append(
            f'    <navPoint id="np-{play_order}" playOrder="{play_order}">\n'
            f"      <navLabel><text>{_esc(label)}</text></navLabel>\n"
            f'      <content src="{_esc(href)}"/>\n'
            "    </navPoint>"
        )
    toc_ncx = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">\n'
        "  <head>\n"
        f'    <meta name="dtb:uid" content="{_esc(identifier)}"/>\n'
        '    <meta name="dtb:depth" content="1"/>\n'
        '    <meta name="dtb:totalPageCount" content="0"/>\n'
        '    <meta name="dtb:maxPageNumber" content="0"/>\n'
        "  </head>\n"
        f'  <docTitle><text>{_esc(book["title"])}</text></docTitle>\n'
        "  <navMap>\n"
        + "\n".join(ncx_points)
        + "\n  </navMap>\n</ncx>\n"
    )
    manifest_items.append(("ncx", "toc.ncx", "application/x-dtbncx+xml", ""))
    files_to_write.append(("OEBPS/toc.ncx", toc_ncx.encode("utf-8")))

    # Accessibility metadata
    all_alt_present = book["image_stats"]["total_images"] > 0 and (
        book["image_stats"]["images_with_alt"] == book["image_stats"]["total_images"]
    )
    a11y_features = ["tableOfContents", "readingOrder", "structuralNavigation"]
    if all_alt_present:
        a11y_features.append("alternativeText")
    a11y_summary = (
        "Reflowable EPUB 3 edition with semantic chapter headings, table of contents, "
        + ("and descriptive alt text for all interior illustrations." if all_alt_present else "and pending alt text review for some interior illustrations.")
    )

    manifest_xml = "\n".join(
        f'    <item id="{_esc(i)}" href="{_esc(h)}" media-type="{_esc(mt)}"'
        + (f' properties="{_esc(prop)}"' if prop else "")
        + "/>"
        for i, h, mt, prop in manifest_items
    )
    spine_xml = "\n".join(f'    <itemref idref="{_esc(i)}"/>' for i in spine_ids)
    cover_meta = f'\n    <meta name="cover" content="{cover_img_id}"/>' if cover_img_id else ""
    a11y_xml = "\n".join(
        f'    <meta property="schema:accessibilityFeature">{_esc(feat)}</meta>' for feat in a11y_features
    )
    desc_xml = f'\n    <dc:description>{_esc(book.get("blurb", ""))}</dc:description>' if book.get("blurb") else ""
    series_xml = ""
    if book.get("series"):
        series_xml = f'\n    <meta property="belongs-to-collection" id="series">{_esc(book["series"])}</meta>\n    <meta refines="#series" property="collection-type">series</meta>'
        if book.get("series_order"):
            series_xml += f'\n    <meta refines="#series" property="group-position">{book["series_order"]}</meta>'

    content_opf = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid">\n'
        '  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">\n'
        f'    <dc:identifier id="bookid">{_esc(identifier)}</dc:identifier>\n'
        f'    <dc:title>{_esc(book["title"])}</dc:title>\n'
        f'    <dc:creator>{_esc(book["author"])}</dc:creator>\n'
        "    <dc:language>en</dc:language>"
        f"{desc_xml}\n"
        f'    <meta property="dcterms:modified">{_esc(build_timestamp)}</meta>'
        f"{cover_meta}"
        f"{series_xml}\n"
        '    <meta property="schema:accessMode">textual</meta>\n'
        '    <meta property="schema:accessMode">visual</meta>\n'
        '    <meta property="schema:accessModeSufficient">textual</meta>\n'
        f"{a11y_xml}\n"
        '    <meta property="schema:accessibilityHazard">none</meta>\n'
        f'    <meta property="schema:accessibilitySummary">{_esc(a11y_summary)}</meta>\n'
        "  </metadata>\n"
        "  <manifest>\n"
        f"{manifest_xml}\n"
        "  </manifest>\n"
        '  <spine toc="ncx">\n'
        f"{spine_xml}\n"
        "  </spine>\n"
        "</package>\n"
    )
    container_xml = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">\n'
        "  <rootfiles>\n"
        '    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>\n'
        "  </rootfiles>\n"
        "</container>\n"
    )

    with zipfile.ZipFile(output_path, "w") as zf:
        _add_zip_bytes(zf, "mimetype", b"application/epub+zip", stored=True)
        _add_zip_bytes(zf, "META-INF/container.xml", container_xml.encode("utf-8"))
        _add_zip_bytes(zf, "OEBPS/content.opf", content_opf.encode("utf-8"))
        for entry_name, payload in sorted(files_to_write, key=lambda pair: pair[0]):
            _add_zip_bytes(zf, entry_name, payload)

    digest = hashlib.sha256(output_path.read_bytes()).hexdigest()
    return {
        "identifier": identifier,
        "epub_sha256": digest,
        "epub_bytes": output_path.stat().st_size,
        "packaged_chapters": len(book["chapters"]),
        "packaged_images": len(image_map),
        "has_ballad": bool(book.get("poem") and book["poem"].get("stanzas")),
    }


def _strip_ns(tag: str) -> str:
    return tag.split("}", 1)[1] if "}" in tag else tag


def verify_epub(epub_path: Path) -> dict[str, Any]:
    """Verify structural, XML, accessibility, and KDP safety invariants on an EPUB."""
    errors: list[str] = []
    total_images = 0
    images_with_alt = 0
    xhtml_count = 0
    chapter_pages = 0
    has_ballad = False
    has_web_note = False

    with zipfile.ZipFile(epub_path, "r") as zf:
        infos = zf.infolist()
        names = [i.filename for i in infos]
        name_set = set(names)

        if not infos or infos[0].filename != "mimetype":
            errors.append("mimetype must be the first entry in the EPUB archive")
        else:
            if infos[0].compress_type != zipfile.ZIP_STORED:
                errors.append("mimetype entry must be stored uncompressed (ZIP_STORED)")
            if zf.read("mimetype") != b"application/epub+zip":
                errors.append("mimetype entry must equal 'application/epub+zip'")

        for required in ("META-INF/container.xml", "OEBPS/content.opf", "OEBPS/nav.xhtml", "OEBPS/toc.ncx"):
            if required not in name_set:
                errors.append(f"missing required EPUB file: {required}")

        if "META-INF/container.xml" in name_set:
            try:
                ET.fromstring(zf.read("META-INF/container.xml"))
            except ET.ParseError as exc:
                errors.append(f"META-INF/container.xml XML error: {exc}")

        manifest_hrefs: dict[str, str] = {}
        if "OEBPS/content.opf" in name_set:
            try:
                opf_root = ET.fromstring(zf.read("OEBPS/content.opf"))
                for elem in opf_root.iter():
                    tag = _strip_ns(elem.tag)
                    if tag == "item":
                        item_id = elem.attrib.get("id", "")
                        href = elem.attrib.get("href", "")
                        manifest_hrefs[item_id] = href
                        full_path = posixpath.normpath(posixpath.join("OEBPS", href))
                        if full_path not in name_set:
                            errors.append(f"manifest item missing from archive: {full_path}")
                    elif tag == "itemref":
                        idref = elem.attrib.get("idref", "")
                        if idref not in manifest_hrefs:
                            errors.append(f"spine itemref missing from manifest: {idref}")
            except ET.ParseError as exc:
                errors.append(f"OEBPS/content.opf XML error: {exc}")

        if "OEBPS/toc.ncx" in name_set:
            try:
                ET.fromstring(zf.read("OEBPS/toc.ncx"))
            except ET.ParseError as exc:
                errors.append(f"OEBPS/toc.ncx XML error: {exc}")

        for entry in sorted(n for n in names if n.endswith(".xhtml")):
            xhtml_count += 1
            base = posixpath.basename(entry)
            if re.match(r"^ch\d+\.xhtml$", base):
                chapter_pages += 1
            elif base == "ballad.xhtml":
                has_ballad = True
            elif base == "web-edition.xhtml":
                has_web_note = True

            raw = zf.read(entry)
            text = raw.decode("utf-8", errors="replace")
            if PRODUCTION_LEAK_RE.search(text):
                errors.append(f"production note leak ('target words') found in {entry}")
            try:
                root = ET.fromstring(raw)
            except ET.ParseError as exc:
                errors.append(f"{entry} XML error: {exc}")
                continue
            parent_dir = posixpath.dirname(entry)
            for elem in root.iter():
                tag = _strip_ns(elem.tag).lower()
                if tag in FORBIDDEN_TAGS:
                    errors.append(f"forbidden KDP tag <{tag}> found in {entry}")
                if tag == "img":
                    src = elem.attrib.get("src", "")
                    resolved = posixpath.normpath(posixpath.join(parent_dir, src))
                    if resolved not in name_set:
                        errors.append(f"broken image reference in {entry}: {resolved}")
                    if base != "cover.xhtml":
                        total_images += 1
                        if elem.attrib.get("alt", "").strip():
                            images_with_alt += 1

    return {
        "ok": len(errors) == 0,
        "errors": errors,
        "xhtml_files": xhtml_count,
        "chapter_pages": chapter_pages,
        "has_ballad": has_ballad,
        "has_web_edition_note": has_web_note,
        "interior_images": total_images,
        "interior_images_with_alt": images_with_alt,
    }

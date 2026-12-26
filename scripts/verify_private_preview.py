#!/usr/bin/env python3
"""Headless Playwright slideshow regression gate for private book previews.

Mounts a generated preview HTML inside a sandboxed iframe matching LifeOS
SANDBOX_INTERACTIVE_CSP across desktop, mobile, and short/auto-height iframe
regimes, verifying zero vh-collapse, non-zero loaded image dimensions,
Next/Prev navigation, Info/Beats/Passage toggles, clean close, and zero
console or page errors.
"""

from __future__ import annotations

import argparse
import http.server
import json
import re
import socketserver
import sys
import threading
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.private_book_preview import validate_preview_html_static  # noqa: E402

SANDBOX_INTERACTIVE_CSP = (
    "sandbox allow-scripts allow-forms; default-src 'none'; "
    "style-src 'unsafe-inline'; script-src 'unsafe-inline'; "
    "img-src data:; font-src data:; connect-src 'none'; "
    "form-action 'none'; base-uri 'none'; frame-ancestors 'self'"
)

# (name, viewport_w, viewport_h, iframe_w, iframe_h, expected_max_height_px)
IFRAME_REGIMES = (
    ("desktop", 1280, 800, 1280, 800, 520),
    ("mobile", 390, 844, 390, 844, 360),
    ("short_iframe", 390, 640, 390, 150, 360),
)

_PLATE_INFO_RE = re.compile(r"(\d+)\s*/\s*(\d+)")


def _make_handler(html_bytes: bytes):
    class _PreviewHandler(http.server.BaseHTTPRequestHandler):
        def do_GET(self) -> None:  # noqa: N802
            path = self.path.split("?", 1)[0]
            if path == "/host":
                from urllib.parse import parse_qs, urlparse

                qs = parse_qs(urlparse(self.path).query)
                fr_w = int(qs.get("w", ["1100"])[0])
                fr_h = int(qs.get("h", ["720"])[0])
                wrapper = (
                    "<!doctype html><html><body style='margin:0;background:#111;'>"
                    "<iframe id='hostFrame' sandbox='allow-scripts allow-forms' src='/preview.html' "
                    f"style='width:{fr_w}px;height:{fr_h}px;border:0;display:block;'></iframe>"
                    "</body></html>"
                ).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(wrapper)))
                self.end_headers()
                self.wfile.write(wrapper)
                return
            if path != "/preview.html":
                self.send_response(404)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Security-Policy", SANDBOX_INTERACTIVE_CSP)
            self.send_header("Content-Length", str(len(html_bytes)))
            self.end_headers()
            self.wfile.write(html_bytes)

        def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
            pass

    return _PreviewHandler


def _start_preview_server(html_bytes: bytes):
    server = socketserver.TCPServer(("127.0.0.1", 0), _make_handler(html_bytes))
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}"


def _parse_plate_count(info_text: str) -> tuple[int, int]:
    match = _PLATE_INFO_RE.search(info_text)
    if not match:
        return 0, 0
    return int(match.group(1)), int(match.group(2))


def _check_modal_img(frame) -> dict[str, Any]:
    return frame.locator("#modalImg").evaluate(
        """el => {
            const rect = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            const parent = el.parentElement;
            return {
                wrapped: Boolean(parent && parent.classList.contains('slide-img-wrap')),
                complete: el.complete,
                naturalWidth: el.naturalWidth,
                naturalHeight: el.naturalHeight,
                width: rect.width,
                height: rect.height,
                maxHeight: cs.maxHeight,
                display: cs.display,
            };
        }"""
    )


def _img_ok(img: dict[str, Any], expected_max_h: int) -> bool:
    if not (
        img["wrapped"]
        and img["complete"]
        and img["naturalWidth"] > 0
        and img["naturalHeight"] > 0
        and img["width"] >= 120
        and img["height"] >= 100
        and img["maxHeight"] == f"{expected_max_h}px"
    ):
        return False
    if img["height"] < expected_max_h - 1:
        natural_ratio = img["naturalWidth"] / img["naturalHeight"]
        rendered_ratio = img["width"] / img["height"]
        if abs(rendered_ratio - natural_ratio) > 0.15:
            return False
    return True


def verify_private_preview_slideshow(
    html_path: Path,
    *,
    expected_plates: int = 0,
    skip_static: bool = False,
    raise_on_fail: bool = True,
) -> dict[str, Any]:
    from playwright.sync_api import sync_playwright

    html_path = Path(html_path).resolve()
    html_text = html_path.read_text(encoding="utf-8")
    html_bytes = html_text.encode("utf-8")

    static_errors = [] if skip_static else validate_preview_html_static(html_text)
    if static_errors:
        result: dict[str, Any] = {
            "html_path": str(html_path),
            "bytes": len(html_bytes),
            "static_errors": static_errors,
            "regimes": [],
            "passed": False,
        }
        if raise_on_fail:
            raise RuntimeError("Private preview static gate failed:\n" + json.dumps(result, indent=2))
        return result

    server, base_url = _start_preview_server(html_bytes)
    regimes: list[dict[str, Any]] = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            try:
                for name, vp_w, vp_h, fr_w, fr_h, expected_max_h in IFRAME_REGIMES:
                    context = browser.new_context(viewport={"width": vp_w, "height": vp_h})
                    page = context.new_page()
                    console_errors: list[str] = []
                    page_errors: list[str] = []
                    page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                    page.on("pageerror", lambda e: page_errors.append(str(e)))

                    page.goto(f"{base_url}/host?w={fr_w}&h={fr_h}", wait_until="load", timeout=30000)
                    frame = page.frame_locator("#hostFrame")
                    frame.locator("#bookTitle").wait_for(state="visible", timeout=15000)
                    page.wait_for_timeout(200)

                    dialog_count = frame.locator("dialog").count()
                    overflow_intro = frame.locator("html").evaluate("el => el.scrollWidth - window.innerWidth")

                    frame.locator("#mainSlideshowBtn").click()
                    page.wait_for_timeout(200)
                    slide_open = frame.locator("#slideshowPanel").is_visible()
                    chapter_hidden = not frame.locator("#chapterView").is_visible()
                    overflow_slide = frame.locator("html").evaluate("el => el.scrollWidth - window.innerWidth")
                    img_initial = _check_modal_img(frame)
                    info_initial = (frame.locator("#modalInfo").text_content() or "").strip()
                    _, plate_total = _parse_plate_count(info_initial)

                    nav_next_ok = True
                    nav_prev_ok = True
                    img_next = img_initial
                    img_prev = img_initial
                    if plate_total >= 2:
                        frame.locator("#modalNext").click()
                        page.wait_for_timeout(150)
                        info_next = (frame.locator("#modalInfo").text_content() or "").strip()
                        img_next = _check_modal_img(frame)
                        nav_next_ok = (info_next != info_initial) and _img_ok(img_next, expected_max_h)

                        frame.locator("#modalPrev").click()
                        page.wait_for_timeout(150)
                        info_prev = (frame.locator("#modalInfo").text_content() or "").strip()
                        img_prev = _check_modal_img(frame)
                        nav_prev_ok = (info_prev == info_initial) and _img_ok(img_prev, expected_max_h)

                    # Story bar modes & Info toggle
                    story_bar = frame.locator("#modalStoryBar")
                    story_visible_default = story_bar.is_visible()
                    summary_txt = (frame.locator("#storyBarBody").text_content() or "").strip()

                    frame.locator('#modalStoryBar [data-mode="beats"]').click()
                    page.wait_for_timeout(100)
                    beats_selected = frame.locator('#modalStoryBar [data-mode="beats"]').get_attribute("aria-selected") == "true"
                    beats_li_count = frame.locator("#storyBarBody li").count()
                    beats_txt = (frame.locator("#storyBarBody").text_content() or "").strip()

                    frame.locator('#modalStoryBar [data-mode="passage"]').click()
                    page.wait_for_timeout(100)
                    passage_selected = frame.locator('#modalStoryBar [data-mode="passage"]').get_attribute("aria-selected") == "true"
                    passage_p_count = frame.locator("#storyBarBody p").count()
                    passage_txt = (frame.locator("#storyBarBody").text_content() or "").strip()

                    frame.locator('#modalStoryBar [data-mode="summary"]').click()
                    page.wait_for_timeout(100)
                    summary_selected = frame.locator('#modalStoryBar [data-mode="summary"]').get_attribute("aria-selected") == "true"
                    summary_txt_after = (frame.locator("#storyBarBody").text_content() or "").strip()

                    frame.locator("#modalStoryToggleBtn").click()
                    page.wait_for_timeout(100)
                    info_off_ok = (
                        not story_bar.is_visible()
                        and frame.locator("#modalStoryToggleBtn").get_attribute("aria-pressed") == "false"
                    )
                    frame.locator("#modalStoryToggleBtn").click()
                    page.wait_for_timeout(100)
                    info_on_ok = (
                        story_bar.is_visible()
                        and frame.locator("#modalStoryToggleBtn").get_attribute("aria-pressed") == "true"
                    )

                    frame.locator("#modalCloseBtn").click()
                    page.wait_for_timeout(150)
                    close_ok = (not frame.locator("#slideshowPanel").is_visible()) and frame.locator("#chapterView").is_visible()

                    plate_count_ok = expected_plates <= 0 or plate_total == expected_plates
                    story_ok = (
                        story_visible_default
                        and bool(summary_txt)
                        and beats_selected
                        and beats_li_count >= 1
                        and bool(beats_txt)
                        and passage_selected
                        and passage_p_count >= 1
                        and bool(passage_txt)
                        and summary_selected
                        and bool(summary_txt_after)
                        and info_off_ok
                        and info_on_ok
                    )
                    regime_passed = (
                        dialog_count == 0
                        and overflow_intro <= 1
                        and overflow_slide <= 1
                        and slide_open
                        and chapter_hidden
                        and _img_ok(img_initial, expected_max_h)
                        and nav_next_ok
                        and nav_prev_ok
                        and plate_count_ok
                        and story_ok
                        and close_ok
                        and not console_errors
                        and not page_errors
                    )
                    regimes.append({
                        "regime": name,
                        "iframe": f"{fr_w}x{fr_h}",
                        "expected_max_height_px": expected_max_h,
                        "dialog_count": dialog_count,
                        "overflow_intro_px": overflow_intro,
                        "overflow_slide_px": overflow_slide,
                        "slide_open": slide_open,
                        "chapter_hidden": chapter_hidden,
                        "plate_total": plate_total,
                        "plate_count_ok": plate_count_ok,
                        "img_initial": img_initial,
                        "nav_next_ok": nav_next_ok,
                        "nav_prev_ok": nav_prev_ok,
                        "story_ok": story_ok,
                        "close_ok": close_ok,
                        "console_errors": console_errors,
                        "page_errors": page_errors,
                        "passed": regime_passed,
                    })
                    context.close()
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()

    overall_passed = bool(regimes) and all(r["passed"] for r in regimes)
    result = {
        "html_path": str(html_path),
        "bytes": len(html_bytes),
        "static_errors": static_errors,
        "regimes": regimes,
        "passed": overall_passed,
    }
    if not overall_passed and raise_on_fail:
        raise RuntimeError("Private preview Playwright slideshow gate failed:\n" + json.dumps(result, indent=2))
    return result


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Verify private book preview slideshow in sandboxed iframes via Playwright."
    )
    parser.add_argument("html_path", nargs="?", type=Path, help="Path to preview HTML file.")
    parser.add_argument("--html-file", type=Path, default=None, help="Path to preview HTML file.")
    parser.add_argument("--expected-plates", type=int, default=0)
    parser.add_argument("--skip-static", action="store_true")
    args = parser.parse_args(argv)
    target = args.html_file or args.html_path
    if target is None:
        parser.error("Provide an HTML file path positionally or via --html-file.")
    result = verify_private_preview_slideshow(
        target,
        expected_plates=args.expected_plates,
        skip_static=args.skip_static,
        raise_on_fail=False,
    )
    print(json.dumps(result, indent=2))
    return 0 if result["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

"""Regression & multi-viewport Playwright tests for Interactive Library (#113):
Nano Banana art & gameplay overhaul on public companion minigames
(Colony Command & Runecaster).
"""

from __future__ import annotations

import functools
import http.server
import re
import socketserver
import struct
import threading
import unittest
from pathlib import Path

from scripts.build_minigame_artifact import (
    ASSET_KEYS as CC_ASSET_KEYS,
    build_standalone_artifact as build_colony_artifact,
    validate_issue_55_safe as validate_colony_artifact,
)
from scripts.build_public_minigames_overhaul_artifact import (
    build_consolidated_artifact,
    validate_consolidated_artifact,
)
from scripts.build_runecaster_artifact import (
    ASSET_KEYS as RC_ASSET_KEYS,
    build_runecaster_artifact,
    validate_runecaster_artifact,
)
from scripts.verify_private_preview import SANDBOX_INTERACTIVE_CSP

REPO_ROOT = Path(__file__).resolve().parent.parent
CC_DIR = REPO_ROOT / "books" / "Settlers_of_Planet_XXXXX" / "game"
RC_DIR = REPO_ROOT / "books" / "Paths_of_Magic" / "game"

WATER_WAYPOINTS = [
    (0.12, 0.34),
    (0.31, 0.75),
    (0.50, 0.32),
    (0.69, 0.75),
    (0.88, 0.34),
]


def _img_size(path: Path) -> tuple[str, int, int]:
    b = path.read_bytes()
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        chunk = b[12:16]
        if chunk == b"VP8X":
            return "WEBP", 1 + int.from_bytes(b[24:27], "little"), 1 + int.from_bytes(b[27:30], "little")
        if chunk == b"VP8L":
            bits = int.from_bytes(b[21:25], "little")
            return "WEBP", 1 + (bits & 16383), 1 + ((bits >> 14) & 16383)
        if chunk == b"VP8 ":
            w, h = struct.unpack_from("<HH", b, 26)
            return "WEBP", w & 16383, h & 16383
    if b.startswith(b"\xff\xd8"):
        pos = 2
        while pos + 9 <= len(b) and b[pos] == 255:
            marker = b[pos + 1]
            if marker == 255:
                pos += 1
                continue
            size = int.from_bytes(b[pos + 2 : pos + 4], "big")
            if marker in (192, 193, 194):
                h, w = struct.unpack_from(">HH", b, pos + 5)
                return "JPEG", w, h
            pos += 2 + size
    raise AssertionError(f"Unsupported image format: {path}")


def _start_server(root: Path, artifact_bytes: bytes):
    class _Handler(http.server.SimpleHTTPRequestHandler):
        def do_GET(self) -> None:  # noqa: N802
            path = self.path.split("?", 1)[0]
            if path == "/__host":
                from urllib.parse import parse_qs, urlparse

                qs = parse_qs(urlparse(self.path).query)
                w = int(qs.get("w", ["1280"])[0])
                h = int(qs.get("h", ["800"])[0])
                body = (
                    "<!doctype html><html><body style='margin:0;background:#090c14;'>"
                    "<iframe id='hostFrame' sandbox='allow-scripts allow-forms' src='/__artifact.html' "
                    f"style='width:{w}px;height:{h}px;border:0;display:block;'></iframe>"
                    "</body></html>"
                ).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            if path == "/__artifact.html":
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Security-Policy", SANDBOX_INTERACTIVE_CSP)
                self.send_header("Content-Length", str(len(artifact_bytes)))
                self.end_headers()
                self.wfile.write(artifact_bytes)
                return
            super().do_GET()

        def log_message(self, format: str, *args) -> None:  # noqa: A002
            pass

    handler = functools.partial(_Handler, directory=str(root))
    server = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}"


def _drag_norm_path(page, canvas_locator, waypoints, steps_per_seg=8):
    canvas_locator.scroll_into_view_if_needed()
    box = canvas_locator.bounding_box()
    assert box and box["width"] >= 200 and box["height"] >= 200, f"Invalid canvas box: {box}"
    min_side = min(box["width"], box["height"])
    pad = min_side * 0.11
    span = min_side - pad * 2
    ox = box["x"] + (box["width"] - span) / 2
    oy = box["y"] + (box["height"] - span) / 2

    def to_xy(pt):
        return ox + pt[0] * span, oy + pt[1] * span

    sx, sy = to_xy(waypoints[0])
    page.mouse.move(sx, sy)
    page.mouse.down()
    for i in range(1, len(waypoints)):
        x0, y0 = to_xy(waypoints[i - 1])
        x1, y1 = to_xy(waypoints[i])
        for s in range(1, steps_per_seg + 1):
            t = s / steps_per_seg
            page.mouse.move(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)
    page.mouse.up()
    page.wait_for_timeout(150)


class PublicMinigamesOverhaulTests(unittest.TestCase):
    def test_all_nano_banana_assets_valid(self) -> None:
        fmt, w, h = _img_size(CC_DIR / "colony_map.jpg")
        self.assertEqual((fmt, w, h), ("JPEG", 1248, 832))
        fmt, w, h = _img_size(RC_DIR / "runecaster_altar.jpg")
        self.assertEqual((fmt, w, h), ("JPEG", 1024, 1024))

        for key in CC_ASSET_KEYS:
            fmt, w, h = _img_size(CC_DIR / "tokens" / f"{key}.webp")
            self.assertEqual((fmt, w, h), ("WEBP", 192, 192), msg=f"Colony token {key}")
        for key in RC_ASSET_KEYS:
            fmt, w, h = _img_size(RC_DIR / "tokens" / f"{key}.webp")
            self.assertEqual((fmt, w, h), ("WEBP", 192, 192), msg=f"Runecaster token {key}")

    def test_all_three_artifacts_pass_issue_55_checks(self) -> None:
        cc_html = build_colony_artifact(CC_DIR)
        validate_colony_artifact(cc_html)
        rc_html = build_runecaster_artifact(RC_DIR)
        validate_runecaster_artifact(rc_html)
        ov_html = build_consolidated_artifact(CC_DIR, RC_DIR)
        validate_consolidated_artifact(ov_html)
        self.assertIn("data:image/jpeg;base64,", ov_html)
        self.assertIn("data:image/webp;base64,", ov_html)
        # No duplicate IDs anywhere in consolidated markup
        markup = re.sub(r"<script\b[^>]*>[\s\S]*?</script>", "", ov_html, flags=re.IGNORECASE)
        ids = re.findall(r'\bid="([^"]+)"', markup)
        self.assertEqual(len(ids), len(set(ids)), "Duplicate HTML IDs found")

    def test_playwright_standalone_and_sandboxed_consolidated_artifact(self) -> None:
        from playwright.sync_api import sync_playwright

        ov_html = build_consolidated_artifact(CC_DIR, RC_DIR)
        server, base_url = _start_server(REPO_ROOT, ov_html.encode("utf-8"))
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                try:
                    for vp in ({"width": 1280, "height": 800}, {"width": 390, "height": 844}):
                        ctx = browser.new_context(viewport=vp)
                        page = ctx.new_page()
                        console_errors = []
                        page_errors = []
                        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
                        page.on("pageerror", lambda e: page_errors.append(str(e)))

                        # 1. Standalone Colony Command
                        page.goto(f"{base_url}/books/Settlers_of_Planet_XXXXX/game/index.html", wait_until="load")
                        page.wait_for_timeout(200)
                        overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                        self.assertLessEqual(overflow, 1, f"CC overflow at {vp}: {overflow}")
                        broken = page.evaluate(
                            "Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0).length"
                        )
                        self.assertEqual(broken, 0, f"CC broken images at {vp}")
                        page.locator('[data-sector-node="mine"]').click()
                        page.wait_for_timeout(100)
                        self.assertIn("AP 1 / 2", page.locator("#hudAp").inner_text())

                        # 2. Standalone Runecaster
                        page.goto(f"{base_url}/books/Paths_of_Magic/game/index.html", wait_until="load")
                        page.wait_for_timeout(200)
                        overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                        self.assertLessEqual(overflow, 1, f"RC overflow at {vp}: {overflow}")
                        broken = page.evaluate(
                            "Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0).length"
                        )
                        self.assertEqual(broken, 0, f"RC broken images at {vp}")

                        # 3. Consolidated artifact inside SANDBOX_INTERACTIVE_CSP iframe
                        page.goto(f"{base_url}/__host?w={vp['width']}&h={vp['height']}", wait_until="load")
                        frame = page.frame_locator("#hostFrame")
                        frame.locator('[data-sector-node="mine"]').wait_for(state="visible", timeout=10000)
                        page.wait_for_timeout(200)

                        self.assertEqual(frame.locator("dialog").count(), 0)
                        overflow = frame.locator("html").evaluate("el => el.scrollWidth - window.innerWidth")
                        self.assertLessEqual(overflow, 1, f"OV overflow at {vp}: {overflow}")

                        # Colony Command pin interaction
                        frame.locator('[data-sector-node="mine"]').click()
                        page.wait_for_timeout(100)
                        self.assertIn("AP 1 / 2", frame.locator("#cc_hudAp").inner_text())

                        # Switch to Runecaster tab and trace Water rune on rails
                        frame.locator('[data-ov-tab="runecaster"]').click()
                        page.wait_for_timeout(250)
                        canvas = frame.locator("#runePadCanvas")
                        box = canvas.bounding_box()
                        self.assertIsNotNone(box)
                        self.assertGreaterEqual(box["width"], 200)
                        self.assertGreaterEqual(box["height"], 200)
                        _drag_norm_path(page, canvas, WATER_WAYPOINTS)
                        self.assertIn("Flame Spire", frame.locator("#padModeLabel").inner_text())

                        # Switch to Gallery tab and verify all 34 assets loaded
                        frame.locator('[data-ov-tab="gallery"]').click()
                        page.wait_for_timeout(200)
                        gal_stats = frame.locator("#panel-gallery img").evaluate_all(
                            "imgs => ({ total: imgs.length, ok: imgs.filter(i => i.complete && i.naturalWidth > 0).length })"
                        )
                        self.assertEqual(gal_stats, {"total": 34, "ok": 34})

                        # Decision button check
                        frame.locator('[data-lifeos-decision="approve_and_ship"]').click()
                        page.wait_for_timeout(80)
                        self.assertIn("Approve & Ship", frame.locator("#decFeedback").inner_text())

                        self.assertEqual(console_errors, [], f"Console errors at {vp}: {console_errors}")
                        self.assertEqual(page_errors, [], f"Page errors at {vp}: {page_errors}")
                        ctx.close()
                finally:
                    browser.close()
        finally:
            server.shutdown()
            server.server_close()


if __name__ == "__main__":
    unittest.main()

import functools
import http.server
import re
import socketserver
import threading
import unittest
from pathlib import Path

from scripts.build_runecaster_artifact import build_runecaster_artifact, validate_runecaster_artifact
from scripts.verify_private_preview import IFRAME_REGIMES, SANDBOX_INTERACTIVE_CSP

REPO_ROOT = Path(__file__).resolve().parent.parent

WATER_WAYPOINTS = [
    (0.12, 0.34),
    (0.31, 0.75),
    (0.50, 0.32),
    (0.69, 0.75),
    (0.88, 0.34),
]
FIRE_WAYPOINTS = [
    (0.18, 0.78),
    (0.50, 0.16),
    (0.82, 0.78),
]


def _start_static_and_artifact_server(root: Path, artifact_bytes: bytes):
    class _Handler(http.server.SimpleHTTPRequestHandler):
        def do_GET(self) -> None:  # noqa: N802
            path = self.path.split("?", 1)[0]
            if path == "/__artifact_host":
                from urllib.parse import parse_qs, urlparse

                qs = parse_qs(urlparse(self.path).query)
                w = int(qs.get("w", ["1280"])[0])
                h = int(qs.get("h", ["800"])[0])
                body = (
                    "<!doctype html><html><body style='margin:0;background:#111;'>"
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
    page.wait_for_timeout(120)


class RunecasterSmokeTests(unittest.TestCase):
    def test_hub_reader_book_game_and_sandbox_artifact_smoke(self) -> None:
        from playwright.sync_api import sync_playwright

        artifact_html = build_runecaster_artifact(REPO_ROOT / "books" / "Paths_of_Magic" / "game")
        validate_runecaster_artifact(artifact_html)
        server, base_url = _start_static_and_artifact_server(REPO_ROOT, artifact_html.encode("utf-8"))
        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()
                try:
                    # 1. Library hub + reader launch + full game flow (desktop & mobile)
                    for vp in ({"width": 1280, "height": 800}, {"width": 390, "height": 844}):
                        ctx = browser.new_context(viewport=vp)
                        page = ctx.new_page()
                        console_errors = []
                        page_errors = []
                        page.on(
                            "console",
                            lambda m: console_errors.append(m.text) if m.type == "error" else None,
                        )
                        page.on("pageerror", lambda e: page_errors.append(str(e)))

                        page.goto(f"{base_url}/index.html", wait_until="load", timeout=30000)
                        page.wait_for_timeout(200)
                        hub_text = page.locator("body").inner_text()
                        self.assertIn("Runecaster", hub_text)
                        overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                        self.assertLessEqual(overflow, 1, f"Hub overflow at {vp}: {overflow}")

                        page.goto(
                            f"{base_url}/books/Paths_of_Magic/index.html",
                            wait_until="load",
                            timeout=30000,
                        )
                        btn = page.locator("#playMiniGameBtn")
                        btn.wait_for(state="visible", timeout=10000)
                        btn.click()
                        page.wait_for_url("**/books/Paths_of_Magic/game/index.html", timeout=10000)
                        page.locator("#runePadCanvas").wait_for(state="visible", timeout=10000)
                        page.wait_for_timeout(150)

                        # Fresh player starts on rails for Tide Wave (water)
                        self.assertIn("Tide Wave", page.locator("#padModeLabel").inner_text())
                        game_overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                        self.assertLessEqual(game_overflow, 1, f"Game overflow at {vp}: {game_overflow}")

                        _drag_norm_path(page, page.locator("#runePadCanvas"), WATER_WAYPOINTS)
                        self.assertIn("Flame Spire", page.locator("#padModeLabel").inner_text())

                        _drag_norm_path(page, page.locator("#runePadCanvas"), FIRE_WAYPOINTS)
                        self.assertIn("Fire Elemental", page.locator("#statusContent").inner_text())

                        # Defeat Encounter 1 (Fire Elemental) with freehand Tide Wave cast
                        _drag_norm_path(page, page.locator("#runePadCanvas"), WATER_WAYPOINTS)
                        status_txt = page.locator("#statusContent").inner_text()
                        self.assertIn("Walking Tree", status_txt)
                        score_match = re.search(r"Score\s+(\d+)", status_txt)
                        self.assertIsNotNone(score_match)
                        self.assertGreater(int(score_match.group(1)), 0)
                        self.assertIn("Streak 1", status_txt)

                        # Switch to Grimoire & Practice and test freehand recognition
                        page.locator("#modePracticeBtn").click()
                        page.wait_for_timeout(100)
                        _drag_norm_path(page, page.locator("#runePadCanvas"), FIRE_WAYPOINTS)
                        self.assertIn("Flame Spire", page.locator("#castFeedback").inner_text())

                        # Reload and verify localStorage persistence skipped starter rails
                        page.reload(wait_until="load", timeout=15000)
                        page.wait_for_timeout(150)
                        self.assertIn("Fire Elemental", page.locator("#statusContent").inner_text())
                        self.assertIn("2 / 7 Learned", page.locator("#grimoireCount").inner_text())

                        self.assertEqual(console_errors, [], f"Console errors at {vp}: {console_errors}")
                        self.assertEqual(page_errors, [], f"Page errors at {vp}: {page_errors}")
                        ctx.close()

                    # 2. Standalone artifact inside SANDBOX_INTERACTIVE_CSP iframe
                    for name, vp_w, vp_h, fr_w, fr_h, _max_h in IFRAME_REGIMES:
                        ctx = browser.new_context(viewport={"width": vp_w, "height": vp_h})
                        page = ctx.new_page()
                        console_errors = []
                        page_errors = []
                        page.on(
                            "console",
                            lambda m: console_errors.append(m.text) if m.type == "error" else None,
                        )
                        page.on("pageerror", lambda e: page_errors.append(str(e)))

                        page.goto(f"{base_url}/__artifact_host?w={fr_w}&h={fr_h}", wait_until="load", timeout=30000)
                        frame = page.frame_locator("#hostFrame")
                        frame.locator("#runePadCanvas").wait_for(state="visible", timeout=10000)
                        page.wait_for_timeout(150)

                        self.assertEqual(frame.locator("dialog").count(), 0, msg=f"Dialog found in {name}")
                        overflow = frame.locator("html").evaluate("el => el.scrollWidth - window.innerWidth")
                        self.assertLessEqual(overflow, 1, msg=f"Artifact overflow in {name}: {overflow}")

                        canvas_loc = frame.locator("#runePadCanvas")
                        cbox = canvas_loc.bounding_box()
                        self.assertIsNotNone(cbox)
                        self.assertGreaterEqual(cbox["width"], 200)
                        self.assertGreaterEqual(cbox["height"], 200)

                        # Complete on-rails Tide Wave drag inside sandboxed iframe
                        _drag_norm_path(page, canvas_loc, WATER_WAYPOINTS)
                        self.assertIn("Flame Spire", frame.locator("#padModeLabel").inner_text())

                        # Test decision button
                        frame.locator('[data-lifeos-decision="approve_runecaster"]').click()
                        page.wait_for_timeout(80)
                        self.assertIn("Selected:", frame.locator("#decFeedback").inner_text())

                        self.assertEqual(console_errors, [], f"Artifact console errors in {name}: {console_errors}")
                        self.assertEqual(page_errors, [], f"Artifact page errors in {name}: {page_errors}")
                        ctx.close()
                finally:
                    browser.close()
        finally:
            server.shutdown()
            server.server_close()


if __name__ == "__main__":
    unittest.main()

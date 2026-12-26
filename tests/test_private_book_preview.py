import json
from pathlib import Path
import re
import tempfile
import unittest

from PIL import Image

from scripts.private_book_preview import build_private_preview, validate_preview_html_static
from scripts.verify_private_preview import verify_private_preview_slideshow


def _make_jpg(path: Path, size: tuple[int, int], color: tuple[int, int, int]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    Image.new("RGB", size, color).save(path, format="JPEG", quality=85)


def _create_sample_fixture(root: Path) -> tuple[Path, Path, Path, Path]:
    md = """# Title: Sample Preview Book

Intro paragraph for the sample book.

# Chapter 1: First Gate

## Passage: ch01_gate
- **Title:** The Iron Gate
- **Location:** North Bridge
- **Characters:** Tomas, Ines
- **Summary:** Two scouts watch the flat river crossing at dawn.
- **Image:** Painterly RPG illustration of a flat river bridge at dawn.
- **Beats:**
  - Dawn mist clears over the bridge.
  - Tomas spots lantern smoke ahead.

Dawn mist lifted cleanly off the flat river cobbles as Tomas checked the latch.

## Passage: ch01_yard
- **Title:** The Quiet Yard
- **Location:** Millwright's Court
- **Characters:** Tomas, Marta
- **Summary:** Neighbors gather inside the walled stone patio.
- **Image:** Painterly RPG illustration of a closed stone courtyard.
- **Beats:**
  - Marta checks the cistern barrel.
  - The oak bar drops neatly into place.

Inside the courtyard, Marta strained fresh ash from the cistern barrel and nodded once.
"""
    choices_payload = {
        "choices": [
            {
                "id": "ch01_pick",
                "chapter_index": 1,
                "after_slug": "ch01_gate",
                "prompt": "How should they cross the bridge?",
                "a": {"label": "Check the arches", "hull": 1, "crew": 1, "favor": 1, "outcome": "They find a dry plank."},
                "b": {"label": "Run across fast", "hull": -1, "crew": -1, "favor": 0, "outcome": "Boots splash loudly."},
            }
        ],
        "aftermaths": {
            "1": {
                "default": "Default ending.",
                "high": "High ending.",
                "mixed": "Mixed ending.",
                "low": "Low ending.",
            }
        },
    }
    actions = [
        {"id": "approve_sample", "label": "Approve", "tone": "primary"},
        {"id": "hold_sample", "label": "Hold", "tone": "secondary"},
    ]
    svg_map = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#eee"/></svg>'

    bdir = root / "Sample_Book"
    _make_jpg(bdir / "cover.jpg", (600, 900), (40, 70, 110))
    _make_jpg(bdir / "images" / "ch01_gate.jpg", (960, 540), (120, 90, 60))
    _make_jpg(bdir / "images" / "ch01_yard.jpg", (960, 540), (70, 110, 80))
    (bdir / "Sample_Book.md").write_text(md, encoding="utf-8")
    (bdir / "poem.html").write_text("<p>Over flat water the dawn bells ring.</p>", encoding="utf-8")
    (bdir / "meta.json").write_text(
        json.dumps({"title": "Sample Preview Book", "author": "Test Author", "blurb": "A short test."}),
        encoding="utf-8",
    )
    choices_path = root / "choices.json"
    choices_path.write_text(json.dumps(choices_payload), encoding="utf-8")
    actions_path = root / "actions.json"
    actions_path.write_text(json.dumps(actions), encoding="utf-8")
    map_path = root / "map.svg"
    map_path.write_text(svg_map, encoding="utf-8")
    return bdir, map_path, choices_path, actions_path


class PrivateBookPreviewTests(unittest.TestCase):
    def test_inflow_issue_55_safe_html_and_budget(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            bdir, map_path, choices_path, actions_path = _create_sample_fixture(root)

            out_html = root / "preview.html"
            info = build_private_preview(
                bdir,
                out_html,
                max_bytes=400_000,
                badge="Private Preview",
                map_svg_path=map_path,
                choices_json_path=choices_path,
                actions_json_path=actions_path,
            )
            self.assertLessEqual(info["bytes"], 400_000)
            html_text = out_html.read_text(encoding="utf-8")

            # Issue #55 invariants: no <dialog>, no showModal, no full-screen fixed overlays
            self.assertNotIn("<dialog", html_text.lower())
            self.assertNotIn(".showmodal(", html_text.lower())
            self.assertIsNone(re.search(r"position\s*:\s*fixed\s*;\s*inset\s*:\s*0", html_text, re.I))

            # Required in-flow panels, slideshow wrapper, and controls
            for marker in [
                'id="poemPanel"',
                'id="slideshowPanel"',
                'id="slideImgWrap"',
                '.slide-img-wrap',
                '#modalImg[hidden]',
                'max-height: 520px;',
                'max-height: 360px;',
                'id="modalStoryBar"',
                'id="modalStoryToggleBtn"',
                'data-mode="summary"',
                'data-mode="beats"',
                'data-mode="passage"',
                'id="mapPanel"',
                'id="ledgerBar"',
                'data-lifeos-decision="approve_sample"',
                "data:image/jpeg;base64,",
                "try {",
                "catch (_e)",
            ]:
                self.assertIn(marker, html_text)

            # Static validator passes clean output and rejects #71 regressions
            self.assertEqual(validate_preview_html_static(html_text), [])
            mutated_vh = html_text.replace("max-height: 520px;", "max-height: min(62vh, 520px);")
            self.assertTrue(any("vh" in err for err in validate_preview_html_static(mutated_vh)))
            mutated_unwrap = html_text.replace(
                '<div id="slideImgWrap" class="slide-img-wrap"><img id="modalImg" alt="Scene plate"></div>',
                '<img id="modalImg" alt="Scene plate">',
            )
            self.assertTrue(any("slide-img-wrap" in err for err in validate_preview_html_static(mutated_unwrap)))

            # No external http/https URLs besides SVG xmlns
            urls = re.findall(r'https?://[^\s"\'<>\\]+', html_text)
            non_svg = [u for u in urls if u != "http://www.w3.org/2000/svg"]
            self.assertEqual(non_svg, [])

            # No duplicate base64 asset strings in the HTML
            b64_matches = re.findall(r"data:image/jpeg;base64,[A-Za-z0-9+/=]{40,}", html_text)
            self.assertEqual(len(b64_matches), 3)  # cover + 2 plates, each stored once
            self.assertEqual(len(set(b64_matches)), 3)

    def test_playwright_slideshow_gate_passes_and_catches_vh_regression(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            bdir, map_path, choices_path, actions_path = _create_sample_fixture(root)
            out_html = root / "preview.html"
            info = build_private_preview(
                bdir,
                out_html,
                max_bytes=400_000,
                badge="Private Preview",
                map_svg_path=map_path,
                choices_json_path=choices_path,
                actions_json_path=actions_path,
                verify_slideshow=True,
            )
            ver = info["slideshow_verification"]
            self.assertTrue(ver["passed"])
            self.assertEqual([r["regime"] for r in ver["regimes"]], ["desktop", "mobile", "short_iframe"])
            for r in ver["regimes"]:
                self.assertTrue(r["passed"], msg=f"Regime failed: {r}")
                self.assertEqual(r["console_errors"], [])
                self.assertEqual(r["page_errors"], [])

            # Re-introduce the art-2799ac53 vh-collapse + unwrapped-img bug
            broken_html = (
                out_html.read_text(encoding="utf-8")
                .replace("max-height: 360px;", "max-height: min(52vh, 360px);")
                .replace(
                    '<div id="slideImgWrap" class="slide-img-wrap"><img id="modalImg" alt="Scene plate"></div>',
                    '<img id="modalImg" alt="Scene plate">',
                )
            )
            broken_path = root / "broken.html"
            broken_path.write_text(broken_html, encoding="utf-8")
            broken_res = verify_private_preview_slideshow(
                broken_path,
                skip_static=True,
                raise_on_fail=False,
            )
            self.assertFalse(broken_res["passed"])
            short_regime = next(r for r in broken_res["regimes"] if r["regime"] == "short_iframe")
            self.assertFalse(short_regime["passed"])
            self.assertFalse(short_regime["img_initial"]["wrapped"])
            self.assertLess(short_regime["img_initial"]["height"], 100)
            self.assertNotEqual(short_regime["img_initial"]["maxHeight"], "360px")


if __name__ == "__main__":
    unittest.main()

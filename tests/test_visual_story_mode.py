import json
from pathlib import Path
import tempfile
import unittest

from scripts.interactive_book_from_html import (
    generate_interactive_book_from_html,
    load_story_beats,
)

REPO_ROOT = Path(__file__).resolve().parent.parent


class VisualStoryModeTests(unittest.TestCase):
    def test_build_with_story_beats_embeds_json_and_streamlined_bar(self) -> None:
        html_src = """<!DOCTYPE html>
<html><body>
<p>Intro premise.</p>
<h1>Chapter 1: Arrival</h1>
<p>Gaston handed Alaric the royal letter.</p>
<img src="images/ch01_letter.jpg" alt="Herald offering letter" />
</body></html>"""
        beats_payload = {
            "schema": "interactive-library-story-beats/v1",
            "book_slug": "Test_Book",
            "plates": [
                {
                    "asset_src": "images/ch01_letter.jpg",
                    "title": "Royal Invitation",
                    "location": "Castle Tarn",
                    "characters": ["Alaric", "Gaston"],
                    "summary": "Gaston delivers the invitation.",
                    "beats": [
                        "Herald Gaston arrives at Castle Tarn.",
                        "He presents King Charles's letter.",
                    ],
                    "paragraph_range": "p1-p1",
                }
            ],
        }
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Test_Book"
            (bdir / "images").mkdir(parents=True)
            (bdir / "contents").mkdir()
            (bdir / "images" / "ch01_letter.jpg").write_bytes(b"fakejpg")
            (bdir / "story_beats.json").write_text(
                json.dumps(beats_payload), encoding="utf-8"
            )
            src_path = bdir / "Test_Book.html"
            src_path.write_text(html_src, encoding="utf-8")

            generate_interactive_book_from_html(
                str(bdir).replace("\\", "/"), str(src_path).replace("\\", "/")
            )
            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-has-story-beats="1"', built)
            self.assertIn('id="storyBeatsData"', built)
            self.assertIn('id="modalStoryBar"', built)
            self.assertIn('id="modalStoryToggleBtn"', built)
            self.assertNotIn('id="readerModeToggle"', built)
            self.assertNotIn('id="modalCaptionBar"', built)
            self.assertNotIn('id="modalStorySheet"', built)
            self.assertIn("Royal Invitation", built)

    def test_build_without_story_beats_sets_flag_zero(self) -> None:
        html_src = """<!DOCTYPE html>
<html><body>
<p>Intro.</p>
<h1>Chapter 1: Gate</h1>
<p>Prose line.</p>
<img src="images/ch01_gate.jpg" alt="Iron gate" />
</body></html>"""
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Legacy_Book"
            (bdir / "images").mkdir(parents=True)
            (bdir / "contents").mkdir()
            (bdir / "images" / "ch01_gate.jpg").write_bytes(b"fakejpg")
            src_path = bdir / "Legacy_Book.html"
            src_path.write_text(html_src, encoding="utf-8")

            generate_interactive_book_from_html(
                str(bdir).replace("\\", "/"), str(src_path).replace("\\", "/")
            )
            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-has-story-beats="0"', built)
            self.assertNotIn('id="storyBeatsData"', built)
            self.assertIn('id="modalStoryBar"', built)
            self.assertNotIn('id="readerModeToggle"', built)

    def test_story_beats_escapes_closing_script_tag(self) -> None:
        html_src = """<!DOCTYPE html>
<html><body>
<p>Intro.</p>
<h1>Chapter 1: Escape</h1>
<p>Prose.</p>
<img src="images/ch01_a.jpg" alt="Scene" />
</body></html>"""
        beats_payload = {
            "schema": "interactive-library-story-beats/v1",
            "plates": [
                {
                    "asset_src": "images/ch01_a.jpg",
                    "title": "Test </script><script>alert(1)</script>",
                    "location": "Hall",
                    "characters": ["Alaric"],
                    "summary": "Safe JSON embed.",
                    "beats": ["Beat 1."],
                }
            ],
        }
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Escape_Book"
            (bdir / "images").mkdir(parents=True)
            (bdir / "contents").mkdir()
            (bdir / "images" / "ch01_a.jpg").write_bytes(b"fakejpg")
            (bdir / "story_beats.json").write_text(
                json.dumps(beats_payload), encoding="utf-8"
            )
            src_path = bdir / "Escape_Book.html"
            src_path.write_text(html_src, encoding="utf-8")

            loaded = load_story_beats(str(bdir))
            self.assertIsNotNone(loaded)
            generate_interactive_book_from_html(
                str(bdir).replace("\\", "/"), str(src_path).replace("\\", "/")
            )
            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn(r"<\/script>", built)
            self.assertNotIn("</script><script>alert(1)</script>", built)

    def test_interactive_book_js_defines_three_way_selector_and_combat_guard(self) -> None:
        js = (REPO_ROOT / "scripts" / "interactive_book.js").read_text(encoding="utf-8")
        combat_idx = js.index("if (isCombatOpen)")
        i_key_idx = js.index('e.key.toLowerCase() === "i"')
        self.assertLess(combat_idx, i_key_idx)
        self.assertIn("setStoryViewMode,", js)
        self.assertIn("toggleStoryBar,", js)
        self.assertIn("['summary', 'beats', 'passage']", js)
        self.assertNotIn("picture-mode", js)
        self.assertIn("pauseModalAutoHide", js)
        self.assertIn("modalStoryBar.offsetHeight", js)

    def test_interactive_book_css_preserves_mobile_pwa_sizing(self) -> None:
        css = (REPO_ROOT / "scripts" / "interactive_book.css").read_text(encoding="utf-8")
        banner_start = css.index(".song-banner {")
        banner_end = css.index("}", banner_start)
        banner_block = css[banner_start:banner_end]
        self.assertIn("flex-wrap: wrap;", banner_block)
        self.assertIn("max-width: 100%;", banner_block)
        self.assertIn("box-sizing: border-box;", banner_block)
        self.assertIn("width: min(75ch, 100%);", banner_block)
        self.assertIn("max-width: calc(100vw - 1.5rem);", css)
        self.assertIn("@media (max-width: 699px)", css)
        tpl = (REPO_ROOT / "scripts" / "book_template.py").read_text(encoding="utf-8")
        self.assertIn('name="viewport"', tpl)

    def test_multi_image_slot_compilation_and_reader_support(self) -> None:
        html_src = """<!DOCTYPE html>
<html><body>
<p>Intro.</p>
<h1>Chapter 1: Twin Plates</h1>
<p>Shared passage paragraph before multiple plates.</p>
<p><span><img src="images/slot1.jpg" alt="Beat (1/2)" /></span><span><img src="images/slot1_b.jpg" alt="Beat (2/2)" /></span></p>
<p><span><img src="images/slot1_c.jpg" alt="Beat (3/3)" /></span></p>
</body></html>"""
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Multi_Book"
            (bdir / "images").mkdir(parents=True)
            (bdir / "contents").mkdir()
            for fname in ("slot1.jpg", "slot1_b.jpg", "slot1_c.jpg"):
                (bdir / "images" / fname).write_bytes(b"fakejpg")
            src_path = bdir / "Multi_Book.html"
            src_path.write_text(html_src, encoding="utf-8")

            generate_interactive_book_from_html(
                str(bdir).replace("\\", "/"), str(src_path).replace("\\", "/")
            )
            built = (bdir / "index.html").read_text(encoding="utf-8")
            idx1 = built.index('data-asset-src="images/slot1.jpg"')
            idx2 = built.index('data-asset-src="images/slot1_b.jpg"')
            idx3 = built.index('data-asset-src="images/slot1_c.jpg"')
            self.assertLess(idx1, idx2)
            self.assertLess(idx2, idx3)

        css = (REPO_ROOT / "scripts" / "interactive_book.css").read_text(encoding="utf-8")
        self.assertIn("img + img", css)
        js = (REPO_ROOT / "scripts" / "interactive_book.js").read_text(encoding="utf-8")
        self.assertIn("let groupStart = targetPos;", js)


if __name__ == "__main__":
    unittest.main()

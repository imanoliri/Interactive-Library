import os
from pathlib import Path
import shutil
import tempfile
import unittest

from scripts.interactive_book_from_html import (
    generate_interactive_book_from_html,
    parse_html_book,
)

REPO_ROOT = Path(__file__).resolve().parent.parent


class ReaderReviewBuildTests(unittest.TestCase):
    def test_wip_book_renders_placeholder_without_song_or_poem(self) -> None:
        html_src = """<!DOCTYPE html>
<html><body>
<p>Intro premise for WIP manuscript.</p>
<h1>Chapter 1: Dawn</h1>
<p>First paragraph of the WIP chapter.</p>
<img src="images/ch01_dawn.png" alt="Hero standing on stone ridge at dawn" />
</body></html>"""
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "WIP_Test"
            bdir.mkdir(parents=True)
            src_path = bdir / "WIP_Test.html"
            src_path.write_text(html_src, encoding="utf-8")
            (bdir / "contents").mkdir()

            chapters, tabs = parse_html_book(html_src, bookdir=str(bdir))
            self.assertEqual(tabs, ["Intro", "Chapter 1: Dawn"])
            self.assertIn('class="wip-scene-card"', chapters[1])
            self.assertIn('data-asset-src="images/ch01_dawn.jpg"', chapters[1])
            self.assertIn("Hero standing on stone ridge at dawn", chapters[1])
            self.assertNotIn("<img ", chapters[1])

            generate_interactive_book_from_html(str(bdir).replace("\\", "/"), str(src_path).replace("\\", "/"))
            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-book-slug="WIP_Test"', built)
            self.assertIn('data-has-song="0"', built)
            self.assertIn('data-has-poem="0"', built)
            self.assertIn('data-has-cover="0"', built)
            self.assertNotIn('id="songPlayPause"', built)
            self.assertNotIn('class="poem-btn"', built)
            self.assertIn('src="reader_review.js"', built)

    def test_illustrated_book_keeps_img_and_adds_asset_src(self) -> None:
        html_src = """<!DOCTYPE html>
<html><body>
<p>Intro.</p>
<h1>Chapter 1: Gate</h1>
<p>Prose line.</p>
<img src="images/ch01_gate.jpg" alt="Iron gate in moonlight" />
</body></html>"""
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Series" / "Illustrated_Book"
            (bdir / "images").mkdir(parents=True)
            (bdir / "contents").mkdir()
            (bdir / "images" / "ch01_gate.jpg").write_bytes(b"fakejpg")
            (bdir / "song.mp3").write_bytes(b"fakemp3")
            (bdir / "poem.html").write_text("<strong>Poem</strong>", encoding="utf-8")
            (bdir / "cover.jpg").write_bytes(b"fakecover")
            src_path = bdir / "Illustrated_Book.html"
            src_path.write_text(html_src, encoding="utf-8")

            generate_interactive_book_from_html(str(bdir).replace("\\", "/"), str(src_path).replace("\\", "/"))
            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-book-slug="Series/Illustrated_Book"', built)
            self.assertIn('data-has-song="1"', built)
            self.assertIn('data-has-poem="1"', built)
            self.assertIn('data-has-cover="1"', built)
            self.assertIn('data-asset-src="images/ch01_gate.jpg"', built)
            self.assertIn('id="songPlayPause"', built)
            self.assertNotIn('class="wip-scene-card"', built)

    def test_reader_review_script_gates_production_hosts(self) -> None:
        js = (REPO_ROOT / "scripts" / "reader_review.js").read_text(encoding="utf-8")
        self.assertIn("deploy-preview-", js)
        self.assertIn("reviewParam === '0'", js)
        self.assertIn("lifeos-review-feedback/v1", js)
        self.assertIn("character-lock", js)


if __name__ == "__main__":
    unittest.main()

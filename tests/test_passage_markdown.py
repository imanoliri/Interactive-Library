import json
from pathlib import Path
import tempfile
import unittest

import generate_books
from scripts.interactive_book_from_html import generate_interactive_book_from_markdown
from scripts.passage_markdown import (
    PassageFormatError,
    build_story_beats,
    format_shot_list_markdown,
    main as passage_cli_main,
    parse_passage_markdown,
)

BLUEPRINT_MD = """# Title: Dragon Envoy

A short premise about an envoy riding west.

- **Scale:** 2 chapters, ~200 words, accessible 3rd person.

# Chapter 1: Dawn Gate

## Passage: ch01_gate
- **Title:** Arrival at the Gate
- **Location:** Castle Tarn · Gatehouse
- **Characters:** Alaric, Gaston
- **Summary:** Gaston reaches Castle Tarn at sunrise.
- **Image:** Painterly RPG illustration of a herald arriving at a stone gatehouse at dawn, no text.
- **Beats:**
  - Dawn breaks over Castle Tarn.
  - Gaston rides up with a blue-wax letter.

# Chapter 2: Open Sky

## Passage: ch02_flight
- **Title:** Taking Wing
- **Location:** Western Ridge
- **Characters:** Alaric, Vaelor
- **Summary:** Alaric and Vaelor launch above the pine ridge.
- **Image:** Wide daylight painting of a sapphire dragon flying over pine ridges, no text.
- **Beats:**
  - Saddles are buckled at the yard.
  - Vaelor leaps skyward into crisp morning air.
"""

FULL_MD = """# Title: Dragon Envoy

A short premise about **courage** and *trust*.

- **Scale:** 2 chapters, accessible 3rd person.

# Chapter 1: Dawn Gate

## Passage: ch01_gate
- **Title:** Arrival at the Gate
- **Location:** Castle Tarn · Gatehouse
- **Characters:** Alaric, Gaston
- **Summary:** Gaston reaches Castle Tarn at sunrise.
- **Image:** Painterly RPG illustration of a herald arriving at a stone gatehouse at dawn, no text.
- **Beats:**
  - Dawn breaks over Castle Tarn.
  - Gaston rides up with a blue-wax letter.

Morning mist drifted across the stones as **Alaric** leaned over the battlement.

Below, a rider in *deep blue* raised a sealed parchment <script>alert(1)</script> toward the guardhouse.

## Passage: ch01_hall
- **Title:** Breaking the Seal
- **Location:** Castle Tarn · Great Hall
- **Characters:** Alaric, Gaston, Gawain
- **Summary:** Alaric reads King Charles's letter aloud before the knights.
- **Image:** Torchlit stone hall with knights gathered around a sealed letter, no text.
- **Beats:**
  - Alaric welcomes Gaston into the hall.
  - The knights inspect the royal lily seal.

Alaric broke the blue wax and read the invitation twice.

# Chapter 2: Open Sky

## Passage: ch02_flight
- **Title:** Taking Wing
- **Location:** Western Ridge
- **Characters:** Alaric, Vaelor
- **Summary:** Alaric and Vaelor launch above the pine ridge.
- **Image:** Wide daylight painting of a sapphire dragon flying over pine ridges, no text.
- **Beats:**
  - Saddles are buckled at the yard.
  - Vaelor leaps skyward into crisp morning air.

Vaelor spread his sapphire wings and rose smoothly above the pines.
"""


class PassageMarkdownTests(unittest.TestCase):
    def test_blueprint_validation_and_shot_list_cli(self) -> None:
        book = parse_passage_markdown(BLUEPRINT_MD, allow_empty_prose=True)
        self.assertEqual(book.title, "Dragon Envoy")
        self.assertEqual(len(book.chapters), 2)
        shot_list = format_shot_list_markdown(book)
        self.assertIn("`images/ch01_gate.jpg`", shot_list)
        self.assertIn("`images/ch02_flight.jpg`", shot_list)
        self.assertIn("Alaric, Gaston (Castle Tarn · Gatehouse)", shot_list)

        with tempfile.TemporaryDirectory() as tmp:
            md_path = Path(tmp) / "Dragon_Envoy.md"
            md_path.write_text(BLUEPRINT_MD, encoding="utf-8")
            self.assertEqual(passage_cli_main(["--check", str(md_path), "--blueprint"]), 0)
            self.assertEqual(passage_cli_main(["--check", str(md_path)]), 1)
            self.assertEqual(passage_cli_main(["--shot-list", str(md_path)]), 0)

    def test_strict_validation_rejects_orphan_prose_missing_fields_and_dupes(self) -> None:
        orphan = """# Title: Bad
Premise.
# Chapter 1: Start
Some orphan text before any passage.
## Passage: ch01_a
- **Title:** T
- **Location:** L
- **Characters:** A
- **Summary:** S
- **Image:** I
- **Beats:**
  - B
Body.
"""
        with self.assertRaises(PassageFormatError) as ctx1:
            parse_passage_markdown(orphan)
        self.assertIn("orphan prose", str(ctx1.exception))

        missing_meta = """# Title: Bad
# Chapter 1: Start
## Passage: ch01_a
- **Title:** T
- **Beats:**
  - B
Body.
"""
        with self.assertRaises(PassageFormatError) as ctx2:
            parse_passage_markdown(missing_meta)
        self.assertIn("Location", str(ctx2.exception))
        self.assertIn("Characters", str(ctx2.exception))
        self.assertIn("Image", str(ctx2.exception))

        dupe = """# Title: Bad
# Chapter 1: Start
## Passage: ch01_same
- **Title:** A
- **Location:** L
- **Characters:** A
- **Summary:** S
- **Image:** I
- **Beats:**
  - B
Body 1.

## Passage: ch01_same
- **Title:** B
- **Location:** L
- **Characters:** A
- **Summary:** S
- **Image:** I
- **Beats:**
  - B
Body 2.
"""
        with self.assertRaises(PassageFormatError) as ctx3:
            parse_passage_markdown(dupe)
        self.assertIn("duplicate passage slug", str(ctx3.exception))

    def test_end_to_end_markdown_compilation_builds_beats_and_reader(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Valley_of_Dragons" / "Dragon_Envoy"
            (bdir / "images").mkdir(parents=True)
            (bdir / "contents").mkdir()
            (bdir / "images" / "ch01_gate.jpg").write_bytes(b"fake1")
            (bdir / "images" / "ch02_flight.jpg").write_bytes(b"fake2")
            # Intentionally omit ch01_hall.jpg to verify WIP card fallback on missing image
            md_path = bdir / "Dragon_Envoy.md"
            md_path.write_text(FULL_MD, encoding="utf-8")

            generate_interactive_book_from_markdown(
                str(bdir).replace("\\", "/"), str(md_path).replace("\\", "/")
            )

            beats = json.loads((bdir / "story_beats.json").read_text(encoding="utf-8"))
            self.assertEqual(beats["schema"], "interactive-library-story-beats/v1")
            self.assertEqual(beats["book_slug"], "Valley_of_Dragons/Dragon_Envoy")
            self.assertEqual(
                [p["asset_src"] for p in beats["plates"]],
                ["images/ch01_gate.jpg", "images/ch01_hall.jpg", "images/ch02_flight.jpg"],
            )
            self.assertEqual(
                [p["paragraph_range"] for p in beats["plates"]],
                ["p1-p2", "p3-p3", "p1-p1"],
            )

            chapters = json.loads((bdir / "story_by_chapters.json").read_text(encoding="utf-8"))
            self.assertEqual(list(chapters.keys()), ["Chapter 1: Dawn Gate", "Chapter 2: Open Sky"])

            imgs = json.loads((bdir / "interactive_book_images.json").read_text(encoding="utf-8"))
            self.assertEqual(imgs, ["images/ch01_gate.jpg", "images/ch01_hall.jpg", "images/ch02_flight.jpg"])

            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-has-story-beats="1"', built)
            self.assertIn('id="storyBeatsData"', built)
            self.assertIn('id="modalStoryBar"', built)
            self.assertIn("<strong>Alaric</strong>", built)
            self.assertIn("<em>deep blue</em>", built)
            self.assertNotIn("<script>alert(1)</script>", built)
            self.assertIn("&lt;script&gt;alert(1)&lt;/script&gt;", built)
            self.assertIn('class="wip-scene-card"', built)
            self.assertIn('data-asset-src="images/ch01_hall.jpg"', built)

    def test_find_book_source_prefers_passage_md_and_falls_back_to_html(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "BookA"
            bdir.mkdir()
            (bdir / "README.md").write_text("# Notes\n## Passage: ignored\n", encoding="utf-8")
            (bdir / "Notes.md").write_text("# Plain notes without passages\n", encoding="utf-8")
            (bdir / "Legacy.html").write_text("<html><body></body></html>", encoding="utf-8")
            self.assertEqual(generate_books.find_book_source(str(bdir)), ("html", "Legacy.html"))

            (bdir / "BookA.md").write_text(FULL_MD, encoding="utf-8")
            self.assertEqual(generate_books.find_book_source(str(bdir)), ("markdown", "BookA.md"))


if __name__ == "__main__":
    unittest.main()

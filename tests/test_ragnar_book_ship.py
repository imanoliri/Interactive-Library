"""Regression tests for Ragnar the Viking I: The Uncut Arm-Ring (#52)."""

from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

from scripts.passage_markdown import parse_passage_markdown

REPO_ROOT = Path(__file__).resolve().parent.parent
BOOK_DIR = REPO_ROOT / "books" / "Ragnar_the_Viking" / "The_Uncut_Arm_Ring"
GAME_DIR = BOOK_DIR / "game"
MANIFEST_PATH = REPO_ROOT / "books" / "manifest.json"


def _find_node(nodes: list[dict], name: str) -> dict | None:
    for node in nodes:
        if node.get("name") == name:
            return node
        found = _find_node(node.get("children", []), name)
        if found is not None:
            return found
    return None


class RagnarBookShipTests(unittest.TestCase):
    def test_manifest_registers_ragnar_series_and_minigame_slot(self) -> None:
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        children = manifest if isinstance(manifest, list) else manifest.get("children", [])
        series = _find_node(children, "Ragnar_the_Viking")
        self.assertIsNotNone(series, "Missing 'Ragnar_the_Viking' in books/manifest.json")
        book = _find_node(series.get("children", []), "The_Uncut_Arm_Ring")
        self.assertIsNotNone(book, "Missing Book I node under Ragnar_the_Viking")
        self.assertEqual(book["meta"]["title"], "Ragnar the Viking I: The Uncut Arm-Ring")
        self.assertEqual(book["mini_game"]["entry"], "game/index.html")
        self.assertEqual(book["mini_game"]["id"], "skaldvik-war-table")

    def test_compiled_book_has_nine_plates_zero_wip_and_minigame_button(self) -> None:
        built = (BOOK_DIR / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="playMiniGameBtn"', built)
        self.assertIn('data-has-story-beats="1"', built)
        self.assertNotIn("wip-scene-card", built)
        beats = json.loads((BOOK_DIR / "story_beats.json").read_text(encoding="utf-8"))
        self.assertEqual(len(beats["plates"]), 9)
        for plate in beats["plates"]:
            img_path = BOOK_DIR / plate["asset_src"]
            self.assertTrue(img_path.is_file(), f"Missing plate image: {img_path}")
            self.assertIn(plate["asset_src"], built)

    def test_passage_markdown_valid_with_full_prose(self) -> None:
        md = (BOOK_DIR / "The_Uncut_Arm_Ring.md").read_text(encoding="utf-8")
        parsed = parse_passage_markdown(md)
        self.assertEqual(len(parsed.chapters), 9)
        total_words = sum(len(p.split()) for ch in parsed.chapters for pa in ch.passages for p in pa.paragraphs)
        self.assertGreaterEqual(total_words, 8000)

    def test_companion_game_assets_and_issue_55_safety(self) -> None:
        self.assertTrue((GAME_DIR / "wartable_fjord_board.jpg").is_file())
        for tok in ["knarr", "faering", "raider", "beacon", "shield", "storm"]:
            self.assertTrue((GAME_DIR / "tokens" / f"tok_{tok}.webp").is_file(), f"Missing token {tok}")

        html = (GAME_DIR / "index.html").read_text(encoding="utf-8")
        css = (GAME_DIR / "styles.css").read_text(encoding="utf-8")
        js = (GAME_DIR / "main.js").read_text(encoding="utf-8")
        bundle = html + "\n" + css + "\n" + js

        self.assertNotIn("<dialog", html.lower())
        self.assertNotIn(".showmodal(", bundle.lower())
        self.assertNotRegex(css, r"position\s*:\s*fixed")
        self.assertNotRegex(bundle, r'https?://')

        wt_section = re.search(r'<section[^>]*id="tab-wartable"[^>]*>(.*?)</section>', html, flags=re.S)
        self.assertIsNotNone(wt_section)
        self.assertIsNone(re.search(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", wt_section.group(1)))


if __name__ == "__main__":
    unittest.main()

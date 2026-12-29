import json
from pathlib import Path
import tempfile
import unittest

from scripts.build_minigame_artifact import build_standalone_artifact, validate_issue_55_safe
from scripts.build_runecaster_artifact import build_runecaster_artifact, validate_runecaster_artifact
from scripts.generate_manifest import build_tree
from scripts.interactive_book_from_html import generate_interactive_book_from_html
from scripts.mini_game_slot import resolve_book_mini_game

REPO_ROOT = Path(__file__).resolve().parent.parent


class BookMiniGameSlotTests(unittest.TestCase):
    def test_resolve_explicit_and_autodiscovery_and_traversal_guard(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "My_Book"
            (bdir / "game").mkdir(parents=True)
            (bdir / "game" / "index.html").write_text("<html></html>", encoding="utf-8")
            (bdir / "game" / "game.json").write_text(
                json.dumps({"id": "my-game", "title": "Orbit Run", "badge": "Orbit Run"}),
                encoding="utf-8",
            )
            discovered = resolve_book_mini_game(str(bdir))
            self.assertEqual(
                discovered,
                {
                    "id": "my-game",
                    "title": "Orbit Run",
                    "subtitle": "",
                    "entry": "game/index.html",
                    "badge": "Orbit Run",
                },
            )

            # Explicit meta.json overrides title/badge
            (bdir / "meta.json").write_text(
                json.dumps({"mini_game": {"title": "Orbital Siege", "entry": "game/index.html"}}),
                encoding="utf-8",
            )
            overridden = resolve_book_mini_game(str(bdir))
            self.assertEqual(overridden["title"], "Orbital Siege")

            # Path traversal rejected
            (bdir / "meta.json").write_text(
                json.dumps({"mini_game": {"title": "Bad", "entry": "../escape.html"}}),
                encoding="utf-8",
            )
            self.assertIsNone(resolve_book_mini_game(str(bdir)))

            # Book without game returns None
            plain = Path(tmp) / "Plain_Book"
            plain.mkdir()
            self.assertIsNone(resolve_book_mini_game(str(plain)))

    def test_book_build_injects_play_button_only_when_mini_game_present(self) -> None:
        html_src = """<!DOCTYPE html><html><body>
<p>Intro.</p>
<h1>Chapter 1: One</h1>
<p>Story paragraph.</p>
</body></html>"""
        with tempfile.TemporaryDirectory() as tmp:
            bdir = Path(tmp) / "books" / "Game_Book"
            (bdir / "contents").mkdir(parents=True)
            (bdir / "game").mkdir(parents=True)
            (bdir / "game" / "index.html").write_text("<html><body>game</body></html>", encoding="utf-8")
            (bdir / "meta.json").write_text(
                json.dumps({"mini_game": {"id": "demo", "title": "Demo Game", "entry": "game/index.html"}}),
                encoding="utf-8",
            )
            src = bdir / "Game_Book.html"
            src.write_text(html_src, encoding="utf-8")

            generate_interactive_book_from_html(str(bdir).replace("\\", "/"), str(src).replace("\\", "/"))
            built = (bdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-has-mini-game="1"', built)
            self.assertIn('id="playMiniGameBtn"', built)
            self.assertIn('href="game/index.html"', built)
            self.assertIn("companion-game-card", built)

            pdir = Path(tmp) / "books" / "No_Game_Book"
            (pdir / "contents").mkdir(parents=True)
            psrc = pdir / "No_Game_Book.html"
            psrc.write_text(html_src, encoding="utf-8")
            generate_interactive_book_from_html(str(pdir).replace("\\", "/"), str(psrc).replace("\\", "/"))
            pbuilt = (pdir / "index.html").read_text(encoding="utf-8")
            self.assertIn('data-has-mini-game="0"', pbuilt)
            self.assertNotIn('id="playMiniGameBtn"', pbuilt)

    def test_settlers_manifest_and_issue_55_safe_game_and_artifact(self) -> None:
        manifest = json.loads((REPO_ROOT / "books" / "manifest.json").read_text(encoding="utf-8"))
        settlers = next((c for c in manifest["children"] if c["name"] == "Settlers_of_Planet_XXXXX"), None)
        self.assertIsNotNone(settlers)
        self.assertEqual(settlers["mini_game"]["entry"], "game/index.html")
        self.assertEqual(settlers["mini_game"]["id"], "colony-command")
        self.assertFalse(any(c["name"] == "game" for c in manifest["children"]))

        # Verify build_tree also ignores game/ inside a book folder
        game_dir = REPO_ROOT / "books" / "Settlers_of_Planet_XXXXX" / "game"
        for f in ("index.html", "styles.css", "canon_data.js", "engine.js", "colony_map.js", "main.js"):
            text = (game_dir / f).read_text(encoding="utf-8").lower()
            self.assertNotIn("<dialog", text, msg=f"{f} contains <dialog>")
            self.assertNotIn("position: fixed", text, msg=f"{f} contains position: fixed")
            self.assertNotIn("position:fixed", text, msg=f"{f} contains position:fixed")
            self.assertNotIn("http://", text, msg=f"{f} contains http://")
            self.assertNotIn("https://", text, msg=f"{f} contains https://")

        artifact_html = build_standalone_artifact(game_dir)
        validate_issue_55_safe(artifact_html)
        self.assertIn("Settlers of Planet XXXXX: Colony Command", artifact_html)
        self.assertNotIn("../index.html", artifact_html)

    def test_paths_of_magic_runecaster_manifest_safety_and_artifact(self) -> None:
        manifest = json.loads((REPO_ROOT / "books" / "manifest.json").read_text(encoding="utf-8"))
        pom = next((c for c in manifest["children"] if c["name"] == "Paths_of_Magic"), None)
        self.assertIsNotNone(pom)
        self.assertEqual(pom["mini_game"]["entry"], "game/index.html")
        self.assertEqual(pom["mini_game"]["id"], "runecaster")

        book_html = (REPO_ROOT / "books" / "Paths_of_Magic" / "index.html").read_text(encoding="utf-8")
        self.assertIn('data-has-mini-game="1"', book_html)
        self.assertIn('id="playMiniGameBtn"', book_html)
        self.assertIn('href="game/index.html"', book_html)
        self.assertIn("companion-game-card", book_html)

        game_dir = REPO_ROOT / "books" / "Paths_of_Magic" / "game"
        import re

        vh_re = re.compile(r"\d+(?:\.\d+)?(?:d|l|s)?vh\b", re.IGNORECASE)
        round_rect_re = re.compile(r"\broundrect\s*\(", re.IGNORECASE)
        for f in (
            "index.html",
            "styles.css",
            "runes_data.js",
            "recognizer.js",
            "engine.js",
            "sfx.js",
            "pad.js",
            "main.js",
        ):
            raw = (game_dir / f).read_text(encoding="utf-8")
            text = raw.lower()
            self.assertNotIn("<dialog", text, msg=f"{f} contains <dialog>")
            self.assertNotIn("position: fixed", text, msg=f"{f} contains position: fixed")
            self.assertNotIn("position:fixed", text, msg=f"{f} contains position:fixed")
            self.assertIsNone(vh_re.search(raw), msg=f"{f} contains forbidden vh/dvh unit")
            self.assertIsNone(round_rect_re.search(raw), msg=f"{f} contains forbidden roundRect() call")
            self.assertNotIn("http://", text, msg=f"{f} contains http://")
            self.assertNotIn("https://", text, msg=f"{f} contains https://")

        artifact_html = build_runecaster_artifact(game_dir)
        validate_runecaster_artifact(artifact_html)
        self.assertIn("Runecaster", artifact_html)
        self.assertNotIn("../index.html", artifact_html)


if __name__ == "__main__":
    unittest.main()

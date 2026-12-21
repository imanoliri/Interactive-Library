import unittest
from pathlib import Path

from scripts.validate_prose import check_paragraphs, validate_repo

REPO_ROOT = Path(__file__).resolve().parent.parent


class ProseRhythmTests(unittest.TestCase):
    def test_rejects_three_consecutive_single_sentence_narrative_paragraphs(self) -> None:
        choppy = [
            "Alaric looked at the ground.",
            "Four horses had left the stable yard at speed.",
            "One carried more weight than the others.",
            "The tracks turned east.",
        ]
        errors, stats = check_paragraphs(choppy)
        self.assertTrue(errors)
        self.assertEqual(stats["max_run"], 4)

    def test_allows_cohesive_narrative_with_dialogue_and_rare_beat(self) -> None:
        clean = [
            "Alaric looked at the ground. Four horses had left the stable yard at speed, and one carried more weight than the others.",
            "Gaston spread a map across a stable door. A royal scout traced the roads to the wooded hills.",
            "“Close every road,” Charles said.",
            "“Already done, Your Majesty,” replied the captain.",
            "Then the horn sounded.",
            "The Dragon Riders were ready within minutes. They wore Bretonnian riding gear over their armor and rode east before dawn.",
        ]
        errors, stats = check_paragraphs(clean)
        self.assertEqual(errors, [])
        self.assertEqual(stats["max_run"], 1)

    def test_all_published_books_pass_prose_rhythm(self) -> None:
        self.assertEqual(validate_repo(REPO_ROOT), 0)


if __name__ == "__main__":
    unittest.main()

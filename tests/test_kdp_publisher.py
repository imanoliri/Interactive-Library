import json
from pathlib import Path
import shutil
import tempfile
import unittest

from scripts.kdp_epub import verify_epub
from scripts.kdp_publisher import (
    DEFAULT_BUILD_TIMESTAMP,
    DEFAULT_RELEASE_LOG,
    REPO_ROOT,
    _discover_book_dirs,
    audit_book,
    package_book,
    record_revision,
    validate_release_log,
)

DRY_RUN_MANIFEST_PATH = (
    REPO_ROOT
    / "publishing"
    / "candidates"
    / "land-of-chivalry"
    / "kindle-ebook"
    / "v0.1.0-rc.1"
    / "package-manifest.json"
)


class KdpPublisherTests(unittest.TestCase):
    def test_audit_detects_real_catalog_issues(self) -> None:
        by_id = {audit_book(d, repo_root=REPO_ROOT)["book_id"]: audit_book(d, repo_root=REPO_ROOT) for d in _discover_book_dirs(REPO_ROOT)}
        self.assertEqual(
            set(by_id.keys()),
            {
                "paths-of-magic",
                "attack-of-the-dark-god",
                "winter-of-wolves",
                "clash-under-the-mountain",
                "land-of-chivalry",
                "settlers-of-planet-xxxxx",
                "sons-of-the-fjord",
                "war-of-crowns",
                "dead-city",
                "the-uncut-arm-ring",
            },
        )

        # VoD II cover.jpg is actually PNG bytes and below KDP minimum
        wow_codes = {b["code"] for b in by_id["winter-of-wolves"]["blockers"]}
        self.assertIn("cover_format_mismatch", wow_codes)
        self.assertIn("cover_below_minimum", wow_codes)

        # VoD I cover.jpg is 540x360 landscape
        aotdg_codes = {b["code"] for b in by_id["attack-of-the-dark-god"]["blockers"]}
        self.assertIn("cover_below_minimum", aotdg_codes)
        self.assertIn("cover_not_portrait", aotdg_codes)

        # Paths of Magic now has an 832x1248 portrait cover (clears cover_not_portrait / minimum blockers,
        # warns cover_below_ideal) and 112 chapter interior plates with story_beats alt text
        pom = by_id["paths-of-magic"]
        pom_codes = {b["code"] for b in pom["blockers"]}
        self.assertNotIn("cover_not_portrait", pom_codes)
        self.assertNotIn("cover_below_minimum", pom_codes)
        self.assertIn("cover_below_ideal", {w["code"] for w in pom["warnings"]})
        self.assertEqual(pom["readiness"], "dry_run_ready_owner_gates_pending")
        self.assertEqual(pom["images"]["total_images"], 112)
        self.assertEqual(pom["images"]["images_with_alt"], 112)

        # VoD V passes technical checks, flags Intro target-word line + series order + owner gates
        loc = by_id["land-of-chivalry"]
        self.assertEqual(loc["readiness"], "dry_run_ready_owner_gates_pending")
        self.assertEqual(loc["images"]["total_images"], 57)
        self.assertEqual(loc["images"]["images_with_alt"], 57)
        self.assertEqual(loc["series_order"], 5)
        self.assertIn("intro_production_note_stripped", {w["code"] for w in loc["warnings"]})
        self.assertIn("series_sequencing", {b["code"] for b in loc["blockers"]})
        self.assertIn("owner_ai_disclosure", {b["code"] for b in loc["blockers"]})

        # Settlers of Planet XXXXX passes all technical KDP checks (10 chapters, 20 alt-tagged plates)
        spx = by_id["settlers-of-planet-xxxxx"]
        self.assertEqual(spx["readiness"], "dry_run_ready_owner_gates_pending")
        self.assertEqual(spx["chapters"], 10)
        self.assertEqual(spx["images"]["total_images"], 20)
        self.assertEqual(spx["images"]["images_with_alt"], 20)

        # Valley of Dragons IV: Sons of the Fjord passes technical KDP checks (9 chapters, 36 alt-tagged plates)
        sotf = by_id["sons-of-the-fjord"]
        self.assertEqual(sotf["readiness"], "dry_run_ready_owner_gates_pending")
        self.assertEqual(sotf["chapters"], 9)
        self.assertEqual(sotf["series_order"], 4)
        self.assertEqual(sotf["images"]["total_images"], 36)
        self.assertEqual(sotf["images"]["images_with_alt"], 36)

        # Valley of Dragons VI: War of Crowns passes technical KDP checks (10 chapters, 31 alt-tagged plates)
        woc = by_id["war-of-crowns"]
        self.assertEqual(woc["readiness"], "dry_run_ready_owner_gates_pending")
        self.assertEqual(woc["chapters"], 10)
        self.assertEqual(woc["series_order"], 6)
        self.assertEqual(woc["images"]["total_images"], 31)
        self.assertEqual(woc["images"]["images_with_alt"], 31)

        # Dead City passes all technical KDP checks (10 chapters, 20 alt-tagged plates)
        dc = by_id["dead-city"]
        self.assertEqual(dc["readiness"], "dry_run_ready_owner_gates_pending")
        self.assertEqual(dc["chapters"], 10)
        self.assertEqual(dc["images"]["total_images"], 20)
        self.assertEqual(dc["images"]["images_with_alt"], 20)

    def test_deterministic_epub_packaging_matches_committed_manifest(self) -> None:
        committed = json.loads(DRY_RUN_MANIFEST_PATH.read_text(encoding="utf-8"))
        book_dir = REPO_ROOT / "books" / "Valley_of_Dragons" / "Land_of_Chivalry"
        with tempfile.TemporaryDirectory() as tmp_a, tempfile.TemporaryDirectory() as tmp_b:
            m1 = package_book(
                book_dir,
                edition="kindle-ebook",
                version="0.1.0-rc.1",
                web_version="web-1.0.0",
                build_timestamp=DEFAULT_BUILD_TIMESTAMP,
                out_dir=Path(tmp_a),
                repo_root=REPO_ROOT,
            )
            m2 = package_book(
                book_dir,
                edition="kindle-ebook",
                version="0.1.0-rc.1",
                web_version="web-1.0.0",
                build_timestamp=DEFAULT_BUILD_TIMESTAMP,
                out_dir=Path(tmp_b),
                repo_root=REPO_ROOT,
            )
            self.assertEqual(m1["epub_sha256"], m2["epub_sha256"])
            self.assertEqual(m1["epub_sha256"], committed["epub_sha256"])
            self.assertEqual(m1["epub_bytes"], committed["epub_bytes"])

            epub_path = (
                Path(tmp_a)
                / "land-of-chivalry"
                / "kindle-ebook"
                / "v0.1.0-rc.1"
                / "land-of-chivalry-kindle-ebook-v0.1.0-rc.1.epub"
            )
            verify = verify_epub(epub_path)
            self.assertTrue(verify["ok"], msg=f"EPUB verify errors: {verify['errors']}")
            self.assertEqual(verify["chapter_pages"], 11)
            self.assertTrue(verify["has_ballad"])
            self.assertTrue(verify["has_web_edition_note"])
            self.assertEqual(verify["interior_images"], 57)
            self.assertEqual(verify["interior_images_with_alt"], 57)

    def test_release_log_validation_and_verified_published_guard(self) -> None:
        self.assertEqual(validate_release_log(DEFAULT_RELEASE_LOG, repo_root=REPO_ROOT), [])

        with tempfile.TemporaryDirectory() as tmp:
            bad_log = Path(tmp) / "release-log.json"
            data = json.loads(DEFAULT_RELEASE_LOG.read_text(encoding="utf-8"))
            data["books"][0]["editions"]["kindle-ebook"]["status"] = "published"
            bad_log.write_text(json.dumps(data), encoding="utf-8")
            errors = validate_release_log(bad_log, repo_root=REPO_ROOT)
            self.assertTrue(any("published_verification" in e for e in errors))

            # Duplicate revision versions rejected
            data2 = json.loads(DEFAULT_RELEASE_LOG.read_text(encoding="utf-8"))
            loc_entry = next(b for b in data2["books"] if b["book_id"] == "land-of-chivalry")
            revs = loc_entry["editions"]["kindle-ebook"]["revisions"]
            revs.append(dict(revs[0]))
            bad_log.write_text(json.dumps(data2), encoding="utf-8")
            errors2 = validate_release_log(bad_log, repo_root=REPO_ROOT)
            self.assertTrue(any("duplicate revision version" in e for e in errors2))

    def test_record_revision_tracks_edition_independently_of_web(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            temp_log = Path(tmp) / "release-log.json"
            shutil.copyfile(DEFAULT_RELEASE_LOG, temp_log)

            # Published transition without verification fails
            with self.assertRaises(ValueError):
                record_revision(
                    temp_log,
                    book_id="land-of-chivalry",
                    edition="kindle-ebook",
                    version="1.0.0",
                    status="published",
                    note="Attempt unverified publish",
                    date="2026-12-26",
                    repo_root=REPO_ROOT,
                )

            rev = record_revision(
                temp_log,
                book_id="land-of-chivalry",
                edition="kindle-ebook",
                version="0.1.0-rc.2",
                status="proofed",
                note="Add titled 1600x2560 KDP cover and Kindle Previewer check",
                date="2026-12-26",
                repo_root=REPO_ROOT,
            )
            self.assertEqual(rev["supersedes"], "0.1.0-rc.1")
            updated = json.loads(temp_log.read_text(encoding="utf-8"))
            loc = next(b for b in updated["books"] if b["book_id"] == "land-of-chivalry")
            self.assertEqual(loc["web_edition"]["version"], "web-1.0.0")
            ed = loc["editions"]["kindle-ebook"]
            self.assertEqual(ed["current_version"], "0.1.0-rc.2")
            self.assertEqual(ed["status"], "proofed")
            self.assertEqual(ed["revisions"][0]["superseded_by"], "0.1.0-rc.2")
            self.assertEqual(validate_release_log(temp_log, repo_root=REPO_ROOT), [])


if __name__ == "__main__":
    unittest.main()

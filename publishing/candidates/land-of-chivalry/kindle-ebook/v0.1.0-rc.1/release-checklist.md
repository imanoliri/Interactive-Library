# KDP Release Readiness Checklist — Valley of Dragons IV: Land of Chivalry

- **Book ID:** `land-of-chivalry`
- **Edition:** `kindle-ebook`
- **Candidate Version:** `0.1.0-rc.1`
- **Independent Web Edition:** `web-1.0.0` (unchanged by KDP revisions)
- **Lifecycle Status:** `candidate` (dry run only — NO KDP upload or live publication)
- **Deterministic Build Timestamp:** `2026-12-25T00:00:00Z`
- **EPUB SHA-256:** `ff28433a61122af702c2380abefbd290dc1f8bf28de687ed36b53e911f620bc2` (16367076 bytes)
- **Verification:** `PASSED` (11 chapters, 49/49 alt-text images, ballad=yes, web-note=yes)

## 1. Automated Package Verification
- [x] Valid EPUB 3.0 structure (`mimetype` first/uncompressed, strict XML, complete manifest/spine)
- [x] Interior illustration alt text (49/49)
- [x] Zero `<script>`, `<audio>`, `<video>`, `<iframe>`, or `<canvas>` tags in EPUB XHTML
- [x] Zero studio production note leaks (`target words`) in packaged XHTML
- [ ] Cover meets ideal KDP portrait size (1600x2560 px) & includes title/author typography (current: `JPEG 1024x1536`)

## 2. Identified Blockers
- [ ] **[owner] `series_sequencing`:** Book 4 of 'Valley of Dragons'; commercial KDP launch should release books in order starting with Book 1.
- [ ] **[owner] `owner_ai_disclosure`:** Confirm KDP AI-generated content disclosure (text, cover art, interior illustrations).
- [ ] **[owner] `owner_rights_isbn_exclusivity`:** Confirm rights, imprint, ISBN choice, and non-exclusivity (do NOT enroll in KDP Select while hosted publicly on web).
- [ ] **[owner] `owner_previewer_signoff`:** Verify rendered package in Amazon Kindle Previewer / KDP Online Previewer before authorizing upload.

## 3. Warnings & Notes
- **[illustrator] `cover_below_ideal`:** cover.jpg (1024x1536) is below ideal KDP portrait size (1600x2560 px).
- **[illustrator] `cover_typography_review`:** Web cover.jpg is textless art; add title/author typography (and series label if applicable) before live KDP upload.
- **[publisher] `intro_production_note_stripped`:** Source Intro contains studio target-word/production note; KDP packager strips it automatically.

## 4. Interactive-Only Feature Disposition
| Feature | Present in Web Edition | Kindle eBook | Paperback Print | Notes |
|---|---|---|---|---|
| `song.mp3` background audio | No | Omitted | Omitted | Unsupported on KDP; companion web note included. |
| `poem.html` ballad overlay | Yes | Preserved as chapter | Preserved as chapter | Exported as *Author's Ballad* backmatter chapter. |
| `contents/` mini-games | Yes | Omitted | Omitted | JS mini-games unsupported on KDP; referenced in companion web note. |
| `enemy_metadata.json` combat HUD | No | Omitted | Omitted | Story reads cleanly standalone without gameplay overlay. |
| `story_beats.json` fullscreen captions | Yes | Static captions & alt text | Static captions | Converted to `<figure><figcaption>` and `<img alt>`. |
| `reader_review.js` & web Intro notes | Yes (preview/web) | Stripped | Stripped | Removed cleanly during KDP export. |

## 5. Owner-Only Stop Gates (Never Automated)
- [ ] Confirm AI-generated content disclosure (text, cover, interior art)
- [ ] Confirm copyright year, imprint, ISBN, and KDP Select **non-enrollment** (web edition remains live)
- [ ] Complete visual & screen-reader check in Amazon Kindle Previewer / KDP Online Previewer
- [ ] Authorize pricing, royalties, upload, and live publication separately

## 6. Edition Revision Tracking
- **Previous Revision:** `none (initial candidate)`
- **Revision Note:** Initial dry-run candidate package for #42 acceptance test.
- **How to track the next revision (without bumping `web_edition`):**
```bash
python3 scripts/kdp_publisher.py record-revision \
  --book-id land-of-chivalry --edition kindle-ebook \
  --version 0.1.0-rc.2 --status proofed \
  --note "Add titled 1600x2560 KDP cover and complete Kindle Previewer check"
```

## 7. Reproducible Rebuild Command
```bash
python3 scripts/kdp_publisher.py package \
  --book books/Valley_of_Dragons/Land_of_Chivalry \
  --edition kindle-ebook --version 0.1.0-rc.1 \
  --web-version web-1.0.0 --build-timestamp 2026-12-25T00:00:00Z \
  --out-dir dist/kdp
```

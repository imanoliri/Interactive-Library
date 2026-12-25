# KDP Release Readiness Checklist Template

> **Owner:** `publisher` (readiness audit, packaging, verification, release log) + **Owner** (rights, AI disclosure, preview sign-off, pricing, upload, live publication)

## 1. Edition & Provenance
- [ ] Book ID & Title: `<book_id>` — `<title>`
- [ ] Source Revision / Commit: `<sha>` (`books/<Book_Dir>/`)
- [ ] Target Edition: `kindle-ebook` | `paperback-print`
- [ ] Edition Version: `<semver>` (previous: `<prior_version or none>`)
- [ ] Independent Web Edition Version: `<web-X.Y.Z>` (unchanged by KDP edition revisions)
- [ ] Lifecycle Status: `candidate` | `proofed` | `ready_for_owner` | `published` (verified only)

## 2. Manuscript & Export Checks
- [ ] Reflowable EPUB 3.0 generated via `scripts/kdp_publisher.py package` (or print PDF for paperback)
- [ ] Reproducibility check: second build with identical `--build-timestamp` yields identical SHA-256
- [ ] `mimetype` is entry 0 and uncompressed (`ZIP_STORED`), XML well-formed, manifest & spine complete
- [ ] Zero `<script>`, `<audio>`, `<video>`, `<iframe>`, or `<canvas>` elements in EPUB XHTML
- [ ] Web-only Intro production notes (e.g., target word counts / studio notes) stripped from exported chapters
- [ ] Chapters 1 through N present with zero dropped opening chapter

## 3. Cover Readiness
- [ ] **Kindle eBook:** True JPEG or TIFF (RGB, `< 50 MB`), minimum `625 x 1000` px, ideal `1600 x 2560` px (`1.6:1` portrait)
- [ ] **Paperback Print:** Single flattened 300 DPI CMYK PDF wrap (back + spine + front + `0.125"` bleed on all 4 outer edges) sized from KDP Cover Calculator after final page count & paper selection
- [ ] Title, author name, and series label (if applicable) legible at thumbnail size (note: web `cover.jpg` files are typically textless)

## 4. KDP Metadata
- [ ] Title, subtitle, and series/volume number verified against `meta.json` and `knowledge/`
- [ ] Blurb/description edited for storefront clarity (no internal workflow references)
- [ ] BISAC/store categories, keywords, reading age/grade range, and language confirmed by owner

## 5. Interactive-Only Feature Disposition
| Feature | Disposition in This Edition | Verified? |
|---|---|---|
| `song.mp3` background audio | Omitted; companion web note included | [ ] |
| `poem.html` ballad overlay | Preserved as *Author's Ballad* backmatter chapter | [ ] |
| `contents/` mini-games | Omitted; referenced in companion web note | [ ] |
| `enemy_metadata.json` combat HUD | Omitted (prose reads cleanly standalone) | [ ] |
| `story_beats.json` fullscreen captions | Converted to static `<figure><figcaption>` + `<img alt>` | [ ] |
| `reader_review.js` / progress bar | Stripped during export | [ ] |

## 6. Accessibility & Previewer Checks
- [ ] Meaningful `alt` text present for all interior illustrations (`N/N`)
- [ ] EPUB 3 `schema:accessMode*`, `schema:accessibilityFeature`, `schema:accessibilityHazard`, and `schema:accessibilitySummary` populated
- [ ] Tested in Amazon **Kindle Previewer** (desktop) and/or **KDP Online Previewer** across reflow, dark/sepia themes, TOC links, and screen reader landmarks
- [ ] For paperback: physical proof copy inspected before approving general distribution

## 7. Rights, Exclusivity & AI Disclosure (Owner-Only)
- [ ] Copyright holder, year, imprint, and ISBN decision confirmed
- [ ] **KDP Select:** Confirmed **NOT enrolled** while web edition remains freely hosted online
- [ ] **AI-Generated Content Disclosure** declared accurately for:
  - [ ] Text (`AI-generated` vs `AI-assisted` / human-written)
  - [ ] Cover art (`AI-generated` vs human-created)
  - [ ] Interior illustrations (`AI-generated` vs human-created)

## 8. Known Issues & Blockers
- List every unresolved technical or editorial blocker with owner and resolution criteria.

## 9. Edition Revision Tracking & Live Verification
- [ ] Candidate logged in `publishing/release-log.json` via `scripts/kdp_publisher.py record-revision`
- [ ] Status transitions to `published` **only** after verified live `asin_or_isbn`, `live_url`, and `verified_at` timestamp are recorded

## 10. Owner Sign-Off Gate
- [ ] Separate explicit owner approval obtained before upload, pricing commitment, account changes, or live publication.

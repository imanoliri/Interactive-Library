# Amazon KDP Publishing Playbook

> **Owner:** `publisher` (`.agents/skills/kdp-publishing-readiness/SKILL.md`)
> **Last verified against official Amazon KDP guidance:** `2026-12-25`
> **Standing guardrail:** No KDP upload, ISBN assignment, pricing/royalty commitment, KDP Select enrollment, account change, or live publication occurs without separate explicit owner authorization.

## 1. Official Amazon KDP Format & Compliance Baseline

### Kindle eBook (Reflowable EPUB 3 / KPF)
- **Recommended format:** Reflowable **EPUB 3** (or KPF compiled via Kindle Create) using valid XHTML, semantic `<h1>` chapter headings, EPUB 3 Navigation Document (`nav.xhtml`), NCX fallback (`toc.ncx`), reflowable CSS without fixed-pixel font hacks, and embedded JPEG illustrations with descriptive `alt` text.
- **Cover specifications:** True **JPEG** or **TIFF** (`.jpg`/`.jpeg`/`.tif`/`.tiff`), RGB color profile, under **50 MB**. Minimum `625 x 1000` px; ideal **`1600 x 2560` px** (`1.6:1` portrait aspect ratio). Storefront covers must include legible title, author, and series typography at thumbnail size.

### Paperback Print (Fixed-Layout PDF)
- **Interior manuscript:** Print-ready **PDF** with embedded fonts, 300 DPI images, standard trim size (e.g., `6" x 9"` or `5.5" x 8.5"`), **`0.125"` (3.2 mm)** bleed on top, bottom, and outside edges whenever artwork bleeds, and page-count-dependent inner gutter margins.
- **Full-wrap cover:** Single flattened **300 DPI CMYK PDF** spanning back cover, spine, and front cover plus `0.125"` bleed on all four outer edges, sized via the official **KDP Cover Calculator** only after final page count and paper type are locked.

### Accessibility & Preview Verification
- KDP supports eBook accessibility metadata and screen-reader navigation in the Online Previewer.
- Every packaged EPUB 3 populates `schema:accessMode`, `schema:accessModeSufficient`, `schema:accessibilityFeature`, `schema:accessibilityHazard`, and `schema:accessibilitySummary`.
- Before authorizing any live upload, run the rendered file through **Amazon Kindle Previewer** (desktop) and/or **KDP Online Previewer** across reflow sizes, dark/sepia themes, TOC links, image rendering, and screen-reader landmarks.

### Rights, Exclusivity & AI-Generated Content Disclosure
- **AI disclosure (mandatory internal compliance declaration):** KDP requires declaring **AI-generated** text, images (cover or interior), or translations created directly by an AI tool even if subsequently edited. Purely **AI-assisted** brainstorming, outlining, or grammar checks do not require disclosure. This declaration is internal to Amazon compliance and is not displayed as a public badge.
- **Exclusivity (`KDP Select`):** **Do NOT enroll in KDP Select** (90-day digital exclusivity) while the web edition remains freely hosted online.
- **Independent edition versioning:** Keep the static web edition (`web-1.0.0`), Kindle eBook (`kindle-ebook`), and Paperback (`paperback-print`) versioned independently.

---

## 2. Interactive-Only Feature Adaptation Matrix

KDP eBooks and printed books do not execute JavaScript, audio, or interactive reader chrome. The Publisher never assumes KDP supports web-only features:

| Feature | Web Edition (`books/`) | Kindle eBook (`kindle-ebook`) | Paperback Print (`paperback-print`) |
|---|---|---|---|
| `song.mp3` background audio | Inline audio player | **Omitted** (companion web note) | **Omitted** (companion web note) |
| `poem.html` ballad overlay | Modal overlay | **Preserved** as *Author's Ballad* backmatter chapter | **Preserved** as *Author's Ballad* backmatter chapter |
| `contents/` mini-games & battles | Playable HTML/JS modules | **Omitted** (referenced in companion web note) | **Omitted** (referenced in companion web note) |
| `enemy_metadata.json` Magic Circle HUD | Interactive combat HUD | **Omitted** (prose reads cleanly standalone; optional static appendix plate later if approved) | **Omitted** (optional static appendix plate later if approved) |
| `story_beats.json` Visual Story Mode | Fullscreen caption bar | Static `<figure><figcaption>` + `<img alt="...">` accessibility text | Static interior plates with captions |
| `reader_review.js`, progress bar & web Intro production notes (e.g. `"target words"`) | Preview/web chrome | **Stripped** cleanly during export | **Stripped** cleanly during export |

---

## 3. Catalog Readiness Audit (`main` @ `8dcc4b8`, audited `2026-12-25`)

All metrics below are generated directly by `python3 scripts/kdp_publisher.py audit`:

| Book | Chapters | Words | Cover (true bytes) | Interior Plates | Alt Text | Low-Res (`<800px`) | Technical Blockers |
|---|---:|---:|---|---:|---:|---:|---|
| *The Paths of Magic* | 9 | 9,452 | JPEG `1080x1080` | 83 | 9/83 | 26 | `cover_not_portrait` |
| *Valley of Dragons I: Attack of the Dark God* | 10 | 7,283 | JPEG `540x360` | 36 | 2/36 | 13 | `cover_below_minimum`, `cover_not_portrait` |
| *Valley of Dragons II: Winter of Wolves* | 10 | 8,153 | **PNG** `446x650` (mislabeled `.jpg`) | 29 | 0/29 | 5 | `cover_format_mismatch`, `cover_below_minimum` |
| *Valley of Dragons III: Clash Under the Mountain* | 8 | 7,176 | JPEG `1999x1999` | 23 | 0/23 | 0 | `cover_not_portrait` |
| *Valley of Dragons V: Land of Chivalry* | 11 | 10,666 | JPEG `1024x1536` | 49 | **49/49** | 0 | **None** (dry-run ready; owner & series gates pending) |

---

## 4. Recommended Launch Order & Publication Windows

1. **Technical Dry-Run Candidate (Now — #42 Acceptance Test):**
   - **Title & format:** *Valley of Dragons V: Land of Chivalry* (`kindle-ebook` `v0.1.0-rc.1`).
   - **Why selected for dry run:** Only title on `main` with a portrait JPEG cover meeting KDP minimums (`1024x1536`), uniform high-resolution child-safe plates (49/49), complete `story_beats.json` accessibility alt text, and verified prose rhythm.
   - **Dry-run blockers surfaced:** Series sequencing (`Book 5` of *Valley of Dragons*), textless cover & ideal `1600x2560` upgrade, web Intro production-note stripping (automated), and owner-only gates (AI disclosure, rights/ISBN/non-exclusivity, Kindle Previewer sign-off).
2. **Commercial Window 1 — Standalone First (*The Paths of Magic*):**
   - **Sequence:** Kindle eBook first (no series prerequisite), followed by Paperback once Kindle proofs cleanly.
   - **Prerequisites:** Portrait `1600x2560` titled KDP cover, review/upscale 26 low-res interior plates, add descriptive `alt` text for 74 missing images, owner AI-disclosure/rights/ISBN/Previewer sign-off.
3. **Commercial Window 2 — Series Launch in Order (*Valley of Dragons* I → II → III → IV → V):**
   - **Sequence:** Strictly **I → II → III → IV → V** (Kindle eBooks + Amazon Series Page first, then Paperback / optional Omnibus).
   - **Prerequisites:** Cohesive portrait `1600x2560` titled series covers for Books I–V, replace VoD I `540x360` landscape cover and VoD II mislabeled PNG `446x650` cover, upgrade low-res interiors on Books I–II, author `alt` text for Books I–III.

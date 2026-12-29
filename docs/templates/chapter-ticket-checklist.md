# Per-Chapter Production Checklist (`storybook-chapter-pipeline`)

Copy this checklist into every per-chapter ticket (e.g., *Armagedón* `#88`–`#108` and future Interactive Library books) executed under LifeOS V2 workflow **`storybook-chapter-pipeline`**.

- **Book / Universe:** `<book title>`
- **Chapter:** `<chapter number & title>`
- **Workflow:** `storybook-chapter-pipeline` (Studio: `storybook-studio`)
- **Privacy Mode:** `private-review_only` | `public-preview` *(default `review_only` for unpublished/private works)*

---

## 1. Refine Chapter & Scenes (`🔒 Owner Gate` — `editor`, `refine_chapter_scenes`)
- [ ] Pull existing author notes, scenes, and canon from authoritative source (`knowledge/` or local private canonical manuscript).
- [ ] Propose chapter outline, contiguous scene/passage beats, illustration beats, and mini-game/extra-content concept.
- [ ] Flag any unresolved canon or continuity questions explicitly (never invent missing canon silently).
- [ ] Publish Issue-#55-safe inline HTML refinement brief with owner decision buttons and record owner approval before drafting.

## 2. Prose & Audio Draft (`writer`, `prose_audio_draft`)
- [ ] Draft chapter prose faithfully to the approved outline and scene beats (and narration/audio draft where applicable).
- [ ] Run canon continuity check and prose-rhythm check (avoid choppy single-sentence narrative runs).
- [ ] Hand off clean text/beat alignment for chapter illustrations and mini-game integration.

## 3. Chapter Images (`🔒 Owner Gate` — `illustrator`, `chapter_illustrations_gate`, `image_gen`)
- [ ] Confirm locked character, faction, prop, and location visual canon before generating plates.
- [ ] Generate Nano Banana scene plates for the chapter under quota-aware `image_gen` (pause/resume cleanly on HTTP 429).
- [ ] Visually inspect every generated plate for canon consistency, anatomy, framing, and Heroic Storybook Safety (zero gore/horror glitches).
- [ ] Publish Issue-#55-safe inline HTML image preview with owner decision buttons and record owner approval.

## 4. Chapter Mini-Game & Extra Content (`🔒 Owner Gate` — `minigames-extra`, `chapter_minigame_extra_gate`)
- [ ] Build the chapter-embedded tactile mini-game tied directly to the chapter's approved events (deterministic core logic, desktop + mobile touch with `touch-action: manipulation`).
- [ ] Build any chapter-tied extra lore, dossiers, or interactive codex content (zero external network URLs/CDNs).
- [ ] Verify Issue `#55` inline HTML compliance: **no `<dialog>.showModal()`** and **no clipped `position: fixed` full-viewport overlays** (use inline/in-flow collapsible drawers or tab-switched panels).
- [ ] Run deterministic game-logic unit checks and verify reset/win/loss/edge states.
- [ ] Publish Issue-#55-safe inline HTML mini-game & extra-content preview with owner decision buttons and record owner approval.

## 5. QA, Assembly & Safety (`builder` + `reviewer`, `qa_assembly`)
- [ ] Run static validation checks (plus `generate_books.py` / `validate_knowledge.py` / `validate_prose.py` for public repo builds; never edit built `books/*/index.html` manually).
- [ ] Run Playwright desktop and mobile QA in both **portrait** and **landscape** viewports (zero console errors, zero horizontal overflow, controls reachable inside iframe).
- [ ] Publish a single self-contained review artifact adhering to Issue `#55` inline-panel rules.
- [ ] **Private-Manuscript Safety Check (`review_only`):** Confirm zero private prose, author notes, dossiers, or draft images leaked into public GitHub issues, branches, PRs, or Netlify deploys.

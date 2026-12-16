# Interactive Library — Story Bible & Storybook Studio Contract

This document defines canonical story boundaries, story presets, authentic craft benchmarks, and the **Storybook Studio** production workflow for adding new books to `Interactive-Library`.

## 1. Source-of-Truth & Canon Hierarchy

Follow `knowledge/AGENTS.md` and `curator/SKILL.md` strictly when resolving universe facts:

1. **Published books (`books/`)** — Accepted `.html` source manuscripts, `story_by_chapters.json`, `poem.html`, and book `meta.json` files are authoritative.
2. **Structured Canon (`knowledge/`)** — Universes, series, characters, locations, magic rules, timelines, and unresolved continuity `TODO` entries under `knowledge/universes/<universe>/`.
3. **Production Metadata (`docs/templates/`, outlines, breakdowns, variant matrices)** — Non-canonical working blueprints. Never treat an unbuilt outline or alternate variant as canonical fact until published or recorded as an accepted canon decision.
4. **Never invent missing canon silently** — If chronology, lineage, or world rules are unestablished, check `knowledge/` first, record an open question for the Team Lead (`editor`), and preserve existing continuity.

---

## 2. Active Story Universes & Series

### Valley of Dragons (`books/Valley_of_Dragons/`, `knowledge/universes/valley-of-dragons/`)
- **Published order (`books/Valley_of_Dragons/meta.json` `children_order`):**
  1. `Attack_of_the_Dark_God` (*Valley of Dragons I: Attack of the Dark God*)
  2. `Winter_of_Wolves` (*Valley of Dragons II: Winter of Wolves*)
  3. `Clash_Under_the_Mountain` (*Valley of Dragons III: Clash Under the Mountain*)
- **Core world & tone:** Humans, elves, dragons, and allied realms (including the dwarven Kingdom of Khazad-Throm) coexisting as free peoples; Dragon Rider Knights sworn to defend freedom, legitimate authority by consent, honor, tactical courage, and lasting diplomacy.
- **Adding installments:** Append the new folder slug to `books/Valley_of_Dragons/meta.json` `children_order` *before* running `generate_books.py`; standalone tales belong directly under `books/<Book_Slug>/`.

### The Paths of Magic (`books/Paths_of_Magic/`, `knowledge/universes/paths-of-magic/`)
- **Core magic principle:** Deeper mastery and observation of an element's real essence and natural laws unlock stronger magic (seven core paths studied by Magnus: Water, Trees, Earth, Sun, Wind, Fire, Lightning).
- **10-Node Combat Magic Circle (`scripts/magic_combat_system.js`):**
  - Exact invariant order: `['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`.
  - **Never reorder these 10 nodes** or alter `magic_combat_system.js` vector geometry; per-book encounters configure only `enemy_metadata.json`.

---

## 3. Extensible Story Presets (`ideas-brief-template.md`)

Every new book declares a **Story Preset** in `Ideas & Concept Brief` (`ideas`). Start from one of the calibrated presets below or define a new named saga preset in the brief using the same 7 columns so all downstream roles stay aligned:

| Preset ID | Chapters & Words | Prose & Dialogue Voice | Theme / Educational Spine | Visual Style & Plates | Music Genre (`song.mp3`) | Combat (`enemy_metadata.json`) |
|---|---|---|---|---|---|---|
| `heroic-saga` | `8–11` ch · `8,000–12,000` words (`~750–1,200` w/ch + extra budget for battles/climaxes) | Accessible simple/medium 3rd-person; crisp purposeful dialogue (`30–45%` of paras); short punchy beats at turns; tactical & political clarity | Explicit **Commandment**, **Metaphysical Rule**, and **Message**; civic/cultural/military depth (alliances, logistics, crafts, diplomacy) | Painterly high-fantasy RPG illustration (**Child-Safe Heroic Adventure** tone); dramatic torch/crystal/forge/sun lighting; iconic cover + `4–6` plates/ch (`~36–55` total, zero-gap visual spine) | Epic symphonic / melodic power-metal fantasy anthem (war drums, guitars, brass, baritone + war choir) | Usually `skip` (or `enable` for key bosses) |
| `elemental-wonder` | `8–10` ch · `8,000–10,000` words (`~900–1,100` w/ch + special scene budget) | Wonder-driven 3rd-person chronicle; observation & discovery; light dialogue (`5–15%`) | Curiosity, observation & mastery through understanding; real-world natural phenomena woven into magic | Painterly high-fantasy RPG / arcane discovery plates; glowing artifacts & creatures; `4–8` plates/ch (`40–80` total) | Mystical bardic harp / Celtic-fantasy folk ballad (plucked harp, strings, clear tenor) | Often `enable` (`enemy_metadata.json` elemental roster) |
| `shorter-kids-tale` | `4–6` ch · `2,500–4,500` words (`~500–750` w/ch) | Simple warm read-aloud 3rd-person; clear emotional arc and dialogue (`25–40%`); triumphant or cozy resolution | Gentle moral takeaway, curiosity, teamwork, hopeful resolution | Painterly storybook illustration or soft gouache/watercolor; `2–3` plates/ch (`10–15` total) | Warm acoustic storybook folk / gentle lullaby (fingerpicked guitar, celesta, flute) | `skip` (or friendly non-lethal trials) |
| `civic-chronicle` | `6–8` ch anthology / `8–10` ch full · `5,200–8,500` words (`~700–850` w/ch + climax budget) | Medium 3rd-person civic realism; tactile craft & trade detail; dialogue (`25–40%`); earned civic/personal peace resolution | Everyday virtue (endurance, pardon, honest enterprise, law over vengeance) | Painterly low-fantasy historical RPG illustration; cobblestone burgs, harbors, workshops; `2–4` plates/ch (`14–30` total) | Grounded medieval tavern & chamber folk (lute, fiddle, hurdy-gurdy, frame drum, `96–108 BPM`) | Usually `skip` |
| `archmage-inquiry` | `9–10` ch · `8,500–9,500` words (`~850–950` w/ch + climax proof budget) | Medium observational 3rd-person; natural-philosophy dialogue (`20–35%`); triumphant empirical proof & open-horizon ending | Scientific revolutions in magic: observation & honest measurement over dogma | Painterly arcane RPG / observatory plates; brass instruments, glass optics, starlit stone; `3–5` plates/ch (`30–40` total) | Atmospheric Celtic-arcane chamber ballad (plucked harp, cello, strings, clear tenor, `92–96 BPM`) | Usually `skip` (or optional) |
| `scifi-frontier` | `9–12` ch · `8,000–11,000` words (`~800–950` w/ch + crisis budget) | Medium crisp accessible 3rd-person; practical crew/engineer dialogue (`30–40%`); triumphant frontier resolution | Stewardship, engineering honesty over panic, solidarity across distance | Painterly grounded sci-fi RPG illustration; sunlit domes, weathered hulls, amber panels vs. starlight; `2–4` plates/ch (`20–36` total) | Expansive synth-orchestral frontier anthem (warm analog pads, French horn, steady pulse, `104 BPM`) | Usually `skip` (or optional) |
| `maritime-expedition` | `9–10` ch · `8,000–9,500` words (`~800–900` w/ch + storm/boarding climax) | Simple/medium brisk tactile 3rd-person; quarterdeck & port-council dialogue (`30–45%`); triumphant expedition resolution | Reading nature's real winds & currents; crew trust, cartography, fair trade | Painterly maritime oil painting (salt spray, brass astrolabes, canvas sails, lantern cabins); `2–4` plates/ch (`20–32` total) | Stirring nautical folk-orchestral shanty anthem (accordion, fiddle, bodhrán, brass swells, `112 BPM`) | Optional (`skip` or `enable`) |

### Registering Future Saga Presets
When launching a new series or tone (e.g., maritime/pirate swashbuckling, Nordic sea voyage, frontier mystery), `editor` adds a new row to the Ideas Brief and `STORY_BIBLE.md` specifying:
1. Chapter count, word budget per chapter, and climax extra word allowance.
2. Language register (`simple` or `medium`), dialogue target, and ending type (`triumphant resolution` or `open continuation`).
3. Moral spine (`Commandment`, `Metaphysical Rule`, `Message`) + educational/cultural focus.
4. Art direction lock, plate density, and Suno/Lyria music genre tags.

---

## 4. Signature Craft DNA (Calibrated to Published Books)

1. **Moral & Thematic Spine:** Stories feel grounded when driven by a crisp **Commandment** (e.g., *"Help good people"*, *"Resist tyranny"*), a **Metaphysical Rule** (e.g., *"True authority comes from consent of the governed"*), and a lived **Message** proven through action rather than speeches.
2. **Cultural, Civic & Tactical Authenticity:** Ground scenes in how worlds actually work — river trade, smithing, logistics, map-table strategy, chokepoint defenses, terrain constraints (e.g., dragons adapting to caverns), alliances, and post-victory treaties.
3. **Earned Emotion & Unhurried Climaxes:** Pair tactical plot progression with brief character reflection, camaraderie, and genuine back-and-forth struggle in decisive duels — never rush an endgame battle into two summary paragraphs.
4. **HTML Reader Parser Requirement (`scripts/interactive_book_from_html.py`):**
   - Always place a brief **Intro block** (Title + premise paragraph + numbered `<ol>` chapter list + target scale/tone line) *before* the first `<h1>Chapter 1: ...</h1>` tag so `parse_html_book()` creates the `Intro` tab and maps `Chapter 1..N` cleanly into `story_by_chapters.json` without dropping Chapter 1.
5. **Heroic Ballad (`poem.html`) + Verbatim Song (`song.mp3`):**
   - Write `poem.html` as `<strong>Title</strong>` followed by `5–6` four-line rhyming stanzas (`AABB` or `AABB`/`ABAB` ballad meter) retelling the entire story from opening peace to climax and final triumph.
   - `song.mp3` adapts `poem.html` verbatim into Suno / Lyria lyrics so reader music and poem match seamlessly.
6. **Heroic Storybook Safety (All Presets):**
   - Tension and peril must read as **classic heroic adventure**, never horror or gore. Even in `heroic-saga` battles or conspiracies, keep faces resolute rather than snarling/terrified close-ups, avoid wet dark dungeon terror, keep spiders/monsters at wide architectural distance behind hero shields, and show **zero blood or gore** on weapons, armor, or clothing.
7. **Zero-Gap Visual Spine & `story_beats.json` (`interactive-library-story-beats/v1`):**
   - A reader flipping purely through the book's images (`🖼️ Picture Mode` or Fullscreen `ⓘ Story Info`) must be able to follow the complete plot with zero missing turning points or nameless strangers:
     - **Target density:** `4–6` plates per standard chapter (`3–5` for short opening/epilogue chapters).
     - **Character-Intro Rule:** Every major named actor (monarch, ally, mentor, key antagonist) must appear in an illustration within `1` scene of their prose introduction.
     - **Chapter-Title Payoff Rule:** Every named chapter milestone (e.g., a knighting, rescue, council, or reunion) must have its own dedicated plate.
   - Ship `books/<Book_Dir>/story_beats.json` (`schema: "interactive-library-story-beats/v1"`) listing every `images/*.jpg` plate in reading order with `title`, `location`, `characters[]`, `summary`, `beats[]` (2–3 concise sentences bridging all events since the prior plate), and `paragraph_range`.

---

## 5. Storybook Studio 6-Role Team & Skills Map

| Role | ID | Access | Skill (`SKILL.md`) | Responsibility |
|---|---|---|---|---|
| **Editor (Lead)** | `editor` | Read/Write (`docs`, `books`, `knowledge`) | `.agents/skills/story-direction/SKILL.md`, `curator/SKILL.md` | Owns `Ideas & Concept Brief`, presets, moral spine, variant testing, canon/continuity checks, Lead-only operator checkpoints, and Gate G6 sign-off. |
| **Writer** | `writer` | Read/Write (`books`) | `.agents/skills/heroic-fantasy-prose/SKILL.md` | Drafts `1. Outline` → `2. Chapter Breakdown` → `3. Final Prose` (`<Book>.html`, `poem.html`, `meta.json`) chapter-by-chapter to preset word budgets. |
| **Reviewer** | `reviewer` | **Read-Only** | `.agents/skills/story-chapter-critique/SKILL.md`, `curator/SKILL.md` | Scores Outline, Breakdown, and Prose on the 6–7 dimension rubric (1–10), audits `knowledge/` continuity, and catches rushed pacing without editing files. |
| **Illustrator** | `illustrator` | Read/Write (`books`) | `.agents/skills/fantasy-art-direction/SKILL.md` | Locks character/faction/world visuals, creates 2–3 cover candidates (`cover.jpg`), and renders cohesive painterly RPG scene plates (`images/*.jpg`). |
| **Music & Games** | `music-games` | Read/Write (`books`) | `.agents/skills/ballad-music-combat/SKILL.md` | Outputs structured `Style:` + verbatim `poem.html` lyrics for Suno / Lyria (`song.mp3`) and optional `enemy_metadata.json` encounters. |
| **Book Builder** | `builder` | Read/Write (`books`, `scripts`) | `.agents/skills/interactive-book-build/SKILL.md` | Runs `generate_books.py`, `scripts/generate_manifest.py`, and `scripts/validate_knowledge.py`; verifies mobile UX, assets, and Draft PR preview build; never edits `books/*/index.html`. |

---

## 6. Preview-First Loop & Targeted Revisions (`v1` → `v2`)

1. **`v1` Preview Build (`preview_first`):** `editor`, `writer`, `reviewer`, `illustrator`, `music-games`, and `builder` complete prose, internal read-only critique, illustrations (or styled `.wip-scene-card` placeholders for pre-art Level 3 previews), and `generate_books.py` compilation autonomously without intermediate blocking mockup gates, then push a non-`main` branch and open a **Draft PR** for live Netlify Deploy Preview inspection.
2. **In-Context Reader Review (`reader_review.js`):** On Netlify deploy previews / `?review=1` / localhost (inert on production `main`), the reader leaves inline image, WIP scene, paragraph, poem, or cover notes (`lifeos-review-feedback/v1`) and submits them via clipboard JSON or PR comment sync into LifeOS.
3. **`v2` Targeted Revision (`feedback_revision`):** When LifeOS launches a revision run against the preview branch, specialists edit or regenerate **only** the flagged `target_ref` assets/paragraphs (leaving untouched chapters and plates intact), re-run `generate_books.py`, and update the same Draft PR. Keep un-illustrated WIP manuscripts strictly on preview branches until ready to merge to `main`.

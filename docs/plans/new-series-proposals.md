# New Series & Existing-Universe Entry Proposals

> **Status:** Non-canonical production pitch deck for Operator Gate #3. None of these presets, timelines, or installments become canonical in `knowledge/` or `docs/STORY_BIBLE.md` until approved.

This proposal deck expands `Interactive-Library` in two complementary directions:
1. **Five new standalone/multi-book series** (each with a proposed `STORY_BIBLE.md` 7-column Saga Preset row, moral/educational spine, visual lock, music direction, and interactive-game fit).
2. **Three new entries for existing universes** (*Valley of Dragons* and *Paths of Magic*), designed to extend canon cleanly while filling thematic, age-range, and natural-philosophy gaps.

---

## Part I — Five New Series Proposals

### 1. Chronicles of Montreia (`montreia-chronicles`)
- **Premise & Scope:** Low-magic grounded medieval anthology set across Montreia and neighboring Auzoryland (built to pair naturally with the world geography, trade routes, burgs, and states simulated in the sibling world-building atlas). Each book follows an ordinary civic archetype—Farmer, Craftsman, Trader, Fisherman, Pilgrim/Churchman, Hunter—facing real economic, legal, moral, and survival dilemmas rather than apocalyptic dark gods.
- **Why It Fits the Library:** Bridges your world-map simulations directly into character-driven stories with strong civic, economic, and ethical lessons (*work as service, revenge vs. lawful justice, resilience after failure, tradition vs. adaptation*).
- **Proposed `STORY_BIBLE.md` Preset (`civic-chronicle`):**

| Preset ID | Chapters & Words | Prose & Dialogue Voice | Theme / Educational Spine | Visual Style & Plates | Music Genre (`song.mp3`) | Combat (`enemy_metadata.json`) |
|---|---|---|---|---|---|---|
| `civic-chronicle` | `8–10` ch · `6,500–8,500` words (`~700–850` w/ch + extra climax budget) | Medium 3rd-person; warm concrete craft & trade detail; purposeful dialogue (`30–40%`); triumphant or reflective civic resolution | Civic duty, lawful justice vs. vengeance, craft & commerce stewardship, quiet endurance | Painterly historical-fantasy oil; lively guild halls, ports, farms, medieval maps; `2–4` plates/ch (`18–30` total) | Warm medieval tavern & chamber folk (lute, fiddle, hurdy-gurdy, frame drum, earnest baritone, `96–108 BPM`) | Usually `skip` (or `enable` for bandit/sea-storm trials; fits `order_images` / `writing_table`) |

---

### 2. Paths of Magic: Archmage Chronicles (`archmage-chronicles`)
- **Premise & Scope:** A direct continuation set in Elysia after the Mage Tower enters a new era of inquiry. Rather than repeating a student checklist through remaining Magic Circle combat nodes (`Life`/`Darkness`/`Undead`), the protagonist is **already an Archmage** (either **Magnus** as Master of the Mage Tower or a **new Mage Tower scholar**—kept open in the Variants/Gate matrix) pushing the Tower's frontier of **natural philosophy**. Each book translates a real **scientific revolution** into magical discovery: beginning with *The Sunken Observatory* (Copernicus & Galileo echo—grinding quartz lenses, spotting moons and planetary phases, proving heliocentric orbits, and defending observation against fearful dogma), with future installments exploring alchemy and atomic matter, microscopy and unseen medicine, geomagnetism, or thermodynamics.
- **Why It Fits the Library:** Preserves the observational soul of *The Paths of Magic* ("understanding the essence of nature unlocks deeper magic") while evolving from elemental apprenticeship into mature scientific mystery. Combat (`enemy_metadata.json`) remains strictly optional (`skip` or `enable` without distorting the inquiry plot).
- **Proposed `STORY_BIBLE.md` Preset (`archmage-inquiry`):**

| Preset ID | Chapters & Words | Prose & Dialogue Voice | Theme / Educational Spine | Visual Style & Plates | Music Genre (`song.mp3`) | Combat (`enemy_metadata.json`) |
|---|---|---|---|---|---|---|
| `archmage-inquiry` | `9–10` ch · `8,500–9,500` words (`~850–950` w/ch + extra climax budget) | Medium wonder-driven 3rd-person chronicle with scholarly debate & workshop dialogue (`15–25%`); triumphant proof & wider horizon | Intellectual honesty, repeatable observation over comforting dogma, craft precision, humility before nature | Painterly arcane-scientific RPG plates; brass astrolabes, ground-glass telescopes, tidal ruins, warm lantern light vs. starlit domes; `3–5` plates/ch (`30–45` total) | Atmospheric celestial-folk & chamber strings (Celtic harp, cello, glass chimes, clear tenor, `92 BPM`) | Optional (`skip` by default, or `enable` for coastal/construct hazards without distorting the mystery) |

---

### 3. Horizon Frontier (`horizon-frontier`)
- **Premise & Scope:** An optimistic, engineering-grounded hard-sci-fi saga uniting your four Drive sci-fi concepts—**Book I: *Ark*** (leaving dying Earth), **Book II: *Settlers*** (Cadox building & repairing colony life), **Book III: *Open Space*** (frontier ship crew taking contracts), and **Book IV: *Contact*** (meeting an alien intelligence with restraint and curiosity)—into one coherent multi-century human expansion arc.
- **Why It Fits the Library:** Opens a brand-new genre shelf in `Interactive-Library` with strong STEM, systems-thinking, and ethics pillars (life support, orbital mechanics, logistics, first-contact linguistics), while keeping the hopeful, problem-solving tone of your fantasy works.
- **Proposed `STORY_BIBLE.md` Preset (`scifi-frontier`):**

| Preset ID | Chapters & Words | Prose & Dialogue Voice | Theme / Educational Spine | Visual Style & Plates | Music Genre (`song.mp3`) | Combat (`enemy_metadata.json`) |
|---|---|---|---|---|---|---|
| `scifi-frontier` | `9–12` ch · `8,000–11,000` words (`~800–950` w/ch + extra crisis budget) | Medium crisp accessible 3rd-person; practical crew/engineer banter (`30–40%` dialogue); triumphant resolution or open frontier continuation | Stewardship, engineering honesty over panic, solidarity across distance, restraint with the unknown | Painterly retro-futuristic / grounded sci-fi RPG illustration; sunlit domes, weathered hulls, amber instrument glow vs. deep starlight (no neon clichés); `2–4` plates/ch (`20–36` total) | Expansive cinematic synth-orchestral frontier anthem (warm analog pads, French horn, driving pulse, clear vocal, `104 BPM`) | Optional (`enable` for drone/pirate/hazard encounters mapped to elements, or `skip`) |

---

### 4. Age of Compasses (`age-of-compasses`)
- **Premise & Scope:** High-craft Age-of-Sail exploration, navigation, and island diplomacy inspired by real maritime history (paired spiritually with your *Elcano* sailing-simulation project and *The Trials of Hadon*). Heroes do not simply draw straight lines on a map: they read prevailing trade winds, ocean currents, dead reckoning, provisioning, scurvy/storm risk, and honest diplomacy with distant port cultures.
- **Why It Fits the Library:** Turns geography and seamanship into thrilling adventure drama—ideal for interactive map/route mini-games in `contents/` and crisp maritime ballads.
- **Proposed `STORY_BIBLE.md` Preset (`maritime-expedition`):**

| Preset ID | Chapters & Words | Prose & Dialogue Voice | Theme / Educational Spine | Visual Style & Plates | Music Genre (`song.mp3`) | Combat (`enemy_metadata.json`) |
|---|---|---|---|---|---|---|
| `maritime-expedition` | `9–10` ch · `8,000–9,500` words (`~800–900` w/ch + storm/boarding climax) | Simple/medium brisk, tactile 3rd-person; crisp quarterdeck & port-council dialogue (`30–45%`); triumphant expedition resolution | Reading nature's real currents rather than forcing straight lines; crew trust, navigation science, fair trade | Painterly maritime oil painting (salt spray, brass astrolabes, canvas sails, warm lantern cabins vs. slate ocean swells); `2–4` plates/ch (`20–32` total) | Stirring nautical folk-orchestral shanty anthem (accordion, fiddle, bodhrán, brass swells, rich baritone + crew chorus, `112 BPM`) | Optional (`enable` for sea-monster/storm trials or `skip`) |

---

### 5. Hearth & Mountain Tales (`hearth-and-mountain`)
- **Premise & Scope:** A cozy, read-aloud `shorter-kids-tale` series (`4–6` chapters, `2,500–4,000` words each) rooted in pastoral mountain valleys, Basque-inspired timber-and-stone homesteads (`etxeak`), seasonal livestock/harvest rhythms, clever mountain animals, and gentle folklore mysteries. Designed for shorter evening reading sessions without losing authentic craft.
- **Why It Fits the Library:** Uses the under-utilized `shorter-kids-tale` preset in `docs/STORY_BIBLE.md` directly, giving younger readers or quick reading sessions a dedicated series alongside the longer sagas.
- **Proposed `STORY_BIBLE.md` Preset:** Uses existing **`shorter-kids-tale`** (`4–6` ch · `2,500–4,500` words · warm gouache/painterly storybook plates · acoustic folk ballad · non-lethal trials or `skip`).

---

## Part II — Three New Entries for Existing Universes

### 1. *Valley of Dragons (Mainline / Frontier Pitch): Beyond the Western Sea* (Provisional Slot `VoD VIII`, contingent on `VoD IV–VII`)
- **Hook:** Taking the *"diplomacy & defending misunderstood peaceful peoples against warmongers"* moral reversal into a brand-new maritime frontier, **Alaric** and **Vaelor** sail west beyond charted waters into a vast forested continent of **New World / Indigenous Nations** (with a **Northern / Viking Frontier** fallback in the Variants Matrix). When a profit-hungry chartered trading company accuses the local Woodland Confederacy of unprovoked raids to justify seizing timber and river-gold, Alaric refuses to accept biased dispatches at face value—crossing council fires to hear the confederacy's side, uncover staged provocations, and defend peaceful stewards against colonial warmongers.
- **Why It Works:** Moves the moral reversal out of previously explored dwarven caverns and desert tropes into rich council-belt diplomacy, forest watershed stewardship, and an ethical test of Dragon Rider neutrality against greed dressed up as "civilization."
- **Preset & Spine:** `heroic-saga` (`10` ch, `~9,200` words) · **Commandment:** *"Hear both sides before you draw steel."* · **Metaphysical Rule:** *"Stewardship gives a people rightful root in the land; greed disguised as civilization forfeits honor before heaven and earth."*

### 2. *Valley of Dragons — Young Readers: Fledgling of Castle Tarn* (`shorter-kids-tale` Entry)
- **Hook:** A warm `5`-chapter (`~3,200` words) read-aloud tale about a young dragon fledgling and a Castle Tarn stable-apprentice learning patience, wind currents, and fire safety together while rescuing lost mountain sheep before the first autumn snow.
- **Why It Works:** Gives *Valley of Dragons* an approachable entry point for younger readers using the `shorter-kids-tale` preset without altering main saga pacing.
- **Preset & Spine:** `shorter-kids-tale` (`5` ch) · **Commandment:** *"Watch carefully before you act."* · **Message:** *"Strength becomes helpful only when paired with patience and care."*

### 3. *Paths of Magic: Archmage Chronicles — The Sunken Observatory* (Launch Entry for `archmage-chronicles`)
- **Hook:** Set after the Tower's foundational era, an already-established Archmage (either **Magnus** or a **new Mage Tower scholar**—selected at Gate G1) investigates why coastal tide tables are failing and journeys to a half-submerged ancient observatory. Grinding rock-crystal lenses to echo **Copernicus and Galileo**, the Archmage spots orbiting moons and planetary phases that shatter comfortable geocentric dogma—and must use real astronomical math and tidal prediction to outwit fearful guild saboteurs and rescue the coastal town when an extreme conjunction tide rises.
- **Why It Works:** Anchors the series in real scientific revolutions translated into magic (`Sun` optics, `Water` tidal harmonics, `Earth` quartz glasscraft) without forcing a student combat-element checklist, keeping `enemy_metadata.json` cleanly optional (`skip` or `enable`).
- **Preset & Spine:** `archmage-inquiry` / `elemental-wonder` (`10` ch, `~9,000` words) · **Commandment:** *"Look closely, measure honestly, and never fear what the sky reveals."* · **Metaphysical Rule:** *"Magic bows not to comforting dogma, but to the true order of nature—even when that truth humbles our place in the heavens."*

---

## Part III — Gate #3 Selection Matrix

At **LifeOS Gate #3**, you can vote directly on:
1. **Top New Series to Promote First** (`Chronicles of Montreia`, `Paths of Magic: Archmage Chronicles`, `Horizon Frontier`, `Age of Compasses`, or `Hearth & Mountain Tales`).
2. **Existing-Universe Priority Entry** (`VoD VIII: Beyond the Western Sea`, `Paths of Magic: Archmage Chronicles — The Sunken Observatory`, or `Fledgling of Castle Tarn`).
3. **Preset Updates to `docs/STORY_BIBLE.md`** (Promote approved new Saga Preset rows—such as `archmage-inquiry`—now, or wait until first Level 1 Outlines are approved).

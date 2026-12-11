# Settlers of Planet [Name TBD] — Concept Brief & Level 1 Outline

> **Status:** Non-canonical production blueprint only.  
> **Owner:** `editor` (Part I) · `writer` (Part II) · **Read-Only Evaluator:** `reviewer`  
> **Source Provenance:** `Writing Ideas` sheet (`Settlers of Planet XXXXX`, Sci-Fi / System scope, 10-chapter plan).

---

## Part I · Ideas & Concept Brief

### 1. Story Identity & Preset
- **Story Preset:** `scifi-frontier` *(new Saga Preset proposed below for registration in `docs/STORY_BIBLE.md`)*
- **Working Title:** *Settlers of Planet [Name TBD]*
- **Folder Slug (`books/`):** `books/Settlers_of_Planet_<Slug>/` *(or under a future `books/Unified_SciFi/` series folder if the Unified Timeline option is chosen)*
- **Universe / Series:** `Standalone` *(or Unified Sci-Fi Timeline — Era 2, post-`Ark`)*
- **Series Order (`children_order`):** `standalone` *(or book 2 after `Ark` if unified)*
- **Chapter & Word Budget:** `10 chapters · ~850–1,050 words/ch + 1,200 extra climax crisis words (~9,800 words total)`
- **Language & Ending:** Accessible medium 3rd-person English; grounded engineering & civic dialogue (`30–40%` of paragraphs); hopeful, earned triumph of stewardship and second-generation belonging.

#### Proposed `scifi-frontier` Saga Preset (7-Column Spec for `docs/STORY_BIBLE.md`)

| Preset ID | Chapters & Words | Prose & Dialogue Voice | Theme / Educational Spine | Visual Style & Plates | Music Genre (`song.mp3`) | Combat (`enemy_metadata.json`) |
|---|---|---|---|---|---|---|
| `scifi-frontier` | `9–12` ch · `8,500–12,000` words (`~800–1,050` w/ch + `1,000–1,500` extra crisis/climax words) | Accessible medium 3rd-person; crisp operational & council dialogue (`25–40%` of paras); tactile hardware, geology, and telemetry beats | Explicit **Commandment**, **Metaphysical Rule**, and **Message**; closed-loop ecology, systems engineering, geology, and civic stewardship | Painterly hard-sci-fi frontier illustration; warm tungsten/amber colony interiors vs. harsh mineral/starlit exteriors; iconic cover + `2–4` plates/ch (`20–40` total) | Atmospheric synth-folk / frontier ambient rock (warm analog pads, acoustic & clean electric guitar, steady pulse percussion, clear baritone/tenor ballad vocals, `96–116` BPM) | Usually `skip` *(or `enable` only if hostile drones/creatures are selected)* |

#### Planet Name Candidates (For Gate G1 Selection)
1. **Vespera** — Lyrical, easy to remember, fits dusk-amber mineral horizons and `poem.html` ballad meter naturally; signals a hard-won evening sanctuary.
2. **Kestrel-4** *(Colony nickname: **Redrock**)* — Grounds the story in realistic astronomical survey nomenclature paired with practical miner/settler slang.
3. **Oakhaven Reach** *(Survey ID: **Kepler-412b**)* — Emphasizes the generational longing for Earth's lost forests juxtaposed against a raw, unforgiving world.

### 2. Moral & Thematic Spine
- **Commandment:** *"Mend what sustains life, and never abandon the ground that feeds your neighbors."*
- **Metaphysical Rule:** *"A frontier colony survives not by lone heroics, but by the unseen integrity of every shared system and the people who know how each piece connects."*
- **Message:** Maintenance, curiosity, and humble stewardship of unglamorous infrastructure are the true acts of courage that turn a fragile outpost into a lasting human home.

### 3. Educational & Cultural Pillars
- **Closed-Loop Colony Engineering:** How a self-contained settlement links power generation (`solar arrays`, `nuclear reactor`), air/water recovery (`atmospheric processors`, `life support systems`), and food (`hydroponics`) so a failure in one node cascades across all others.
- **Field Geology & Resource Cycles:** Subsurface fault mapping, core sampling in the `mine`, ore refinement in `materials processing`, and balancing extraction against geological stability.
- **Second-Generation Civic Culture:** Life in a small dome-and-corridor town (`quarters`, `nursery`, `school`, `recreation`, `command center`, `workshop`, `garage`, `drone station`, `lab`, `maintenance`, `landing pad`) where children grow up never having felt open Earth rain, yet inherit responsibility for every seal and gasket.

### 4. Premise & Narrative Arc
- **Opening Hook:** Cadox—a young second-generation settler serving as explorer, geologist, and field repairman—runs routine dust-seal and array maintenance across the colony when an unexpected micro-quake tilts the outer solar trackers and spikes seismic telemetry near the mine.
- **Escalation & Turning Point:** What looks like a minor tremor reveals a fractured deep-fault network beneath the colony's foundations, threatening coolant lines to the nuclear reactor, choking the atmospheric processors with sulfur ash, and splitting the Command Center between evacuating Sector B or risking a coordinated deep-vent stabilization.
- **Climax & Aftermath:** During a roaring mineral dust storm, Cadox leads a rover-and-drone team across the ridge to manually bridge a jammed atmospheric intake and trigger controlled pressure vents while the reactor team holds thermal equilibrium—securing the colony's future and earning the second generation's right to call the planet home.

### 5. Variants Matrix

| Variant | Framing / Timeline Choice | Major Narrative Difference | Decision (`chosen` / `open-g1`) |
|---|---|---|---|
| **Variant A (Default)** | Standalone frontier colony (Era-neutral) | Focuses purely on human ingenuity, geology, and all 18 colony systems under natural planetary crisis; zero external antagonists needed. | `chosen` (baseline) |
| **Variant B (Unified Sci-Fi Timeline)** | **Era 2** directly following *Ark* (`ark.md`) | Cadox is the grandchild of *Ark* founders; the landing pad holds the original descent cradle, and the deep mine reveals an early-survey probe or buried Ark seed-vault marker. | `open-g1` (compatible hook built into Ch 3 & Ch 5) |
| **Variant C (Alien Trace Mystery)** | Frontier geology + subtle precursor ruin | Deep below the mine seam, Cadox's geological probe hits non-terrestrial masonry regulating geothermal vents (bridges naturally toward *Contact*). | `rejected` (keep focus on pure colony craft unless Gate G1 requests mystery twist) |

### 6. Canon Anchors (`knowledge/`) & Open Questions for Editor Gate (Gate G1)
- **Canon Anchors:** `"Original standalone realm"` *(no existing sci-fi entries in `knowledge/` yet; do not modify `knowledge/` until Gate G1 approval)*.
- **Open Questions for Gate G1:**
  1. Which **Planet Name** candidate (`Vespera`, `Kestrel-4 / Redrock`, or `Oakhaven Reach`) should be locked?
  2. Should *Settlers* link explicitly as **Era 2** of a Unified Sci-Fi Timeline (`Ark` → `Settlers` → `Open Space` → `Contact`), or remain a standalone title?
  3. Should Cadox's antagonist remain purely natural/systemic (fault line, sulfur ash, resource triage), or include a small human negligence cover-up (e.g., an administrator who suppressed earlier mine warnings)?

### 7. Production Switches
- **Combat Mini-Game (`enemy_metadata.json`):** `skip`
- **Music Mode (`song.mp3`):** `suno` *(verbatim `poem.html` lyrics + `scifi-frontier` style tags at Gate G5)*
- **Music Style Preset:** `scifi-frontier` (`atmospheric synth-folk frontier ballad, warm analog synth pads, clean acoustic and electric guitar, steady pulse percussion, clear expressive baritone vocals, 104 BPM`)

---

## Part II · Level 1 · Book Outline

> **Status:** Production blueprint only (non-canonical until final prose is accepted).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer`

### Book Metadata & Budget
- **Title:** *Settlers of Planet [Name TBD]*
- **Story Preset:** `scifi-frontier`
- **Word Budget:** `10 chapters · ~850–1,050 words/ch + 1,200 extra climax crisis words (~9,800 words total)`
- **Language, POV & Tone:** Accessible medium 3rd-person · Grounded, resourceful, warm civic camaraderie · Hopeful stewardship resolution
- **Commandment / Rule / Message:** Mend what sustains life; a colony lives by the shared integrity of every connected system and neighbor.

### Chapter-by-Chapter Layout (All 18 Colony Facilities Mapped)

1. **Chapter 1 — *Dust on the Glass* (`~850 words`):**
   - *Facilities:* `quarters`, `nursery`, `school`, `recreation`, `workshop`, `solar arrays`.
   - *Beats:* Open in the living ring as Cadox wakes in `quarters`, passes the `nursery` dome and `school` lessons on Earth crops, and grabs morning tea in the `recreation` hub where elders debate dust season. In the `workshop`, Cadox machines a custom seal ring, then walks the outer catwalk to the `solar arrays`—catching an unscheduled tilt tremor that shears two tracker bolts.
2. **Chapter 2 — *The Hollow Echo* (`~850 words`):**
   - *Facilities:* `garage`, `drone station`, `mine`, `materials processing`.
   - *Beats:* Cadox outfits a pressurized rover in the `garage` and coordinates recon flyers from the `drone station` to trace the tremor's epicenter. At the `mine` headframe and `materials processing` crusher, raw slag shows fresh hairline fractures; Cadox logs anomalous low-frequency echoes from below the permitted excavation depth.
3. **Chapter 3 — *The Overdue Pad* (`~900 words`):**
   - *Facilities:* `landing pad`, `command center`, `atmospheric processors`.
   - *Beats:* An orbital cargo drop (or inter-outpost relay drone) misses its approach vector over the `landing pad` due to ionized dust interference. Inside the `command center`, the colony director blames weather, but Cadox compares telemetry and hikes to the `atmospheric processors` on the north ridge, discovering corrosive sulfur gas venting from a newly cracked basalt fissure.
4. **Chapter 4 — *Green Air, Thin Water* (`~950 words`):**
   - *Facilities:* `hydroponics`, `life support systems`, `lab`.
   - *Beats:* Sulfur particulates bypass the primary filters and trigger warning alarms across `life support systems`, wilting tender shoots in `hydroponics`. Working with the colony botanist and chemist in the `lab`, Cadox proves the gas originates from a pressurized subsurface pocket breached by deep drilling—meaning the whole dome grid sits over a volatile thermal seam.
5. **Chapter 5 — *Into the Deep Seam* (`~1,000 words`):**
   - *Facilities:* `mine`, `drone station`, `garage`.
   - *Beats:* Cadox leads a cramped, tense descent down the lower `mine` shafts with tethered `drone station` scouts and portable seismic thumpers from the `garage`. He maps a cavern of crystalline brine and trapped gas expanding toward the colony's bedrock anchors—and rescues a trapped surveyor when a ceiling shelf calves (*optional Unified Timeline hook: sighting the buried descent beacon from the founding generation*).
6. **Chapter 6 — *Cold Coolant* (`~1,000 words`):**
   - *Facilities:* `nuclear reactor`, `maintenance`, `materials processing`, `workshop`.
   - *Beats:* A second, sharper quake shifts the foundation between `materials processing` and the `nuclear reactor`, pinching a secondary coolant main. `Maintenance` crews race to hold pressure while Cadox sprints to the `workshop` to braze an emergency expansion collar, preventing an automated SCRAM that would plunge `quarters` and `nursery` into freezing dark.
7. **Chapter 7 — *Council of the Dome* (`~950 words`):**
   - *Facilities:* `command center`, `recreation`, `school`.
   - *Beats:* Emergency assembly spanning the `command center` and `recreation` hall: half the council wants to seal Sector B (abandoning `hydroponics` expansion and moving `school` children to cramped `quarters`) until an orbital relief ship arrives in years. Cadox lays out his geological map and proposes a daring dual-site pressure bleed using the `atmospheric processors` and controlled borehole vents.
8. **Chapter 8 — *The Ridge Convoy* (`~1,050 words`):**
   - *Facilities:* `garage`, `drone station`, `landing pad`.
   - *Beats:* As an electrical dust storm grounds routine flights at the `landing pad`, Cadox drives a heavy rig out of the `garage` with two `maintenance` specialists and `drone station` relay sleds. Navigating zero-visibility basalt gullies by ground-penetrating radar, they plant seismic relief charges at the ridge vents while static arcs across the rover hull.
9. **Chapter 9 — *Breath of the Planet (Climax)* (`~1,300 words`):**
   - *Facilities:* `atmospheric processors`, `nuclear reactor`, `life support systems`, `command center`.
   - *Beats:* Multi-front climax (`extra climax budget`): the relief blast opens the fissure, flooding the `atmospheric processors` with high-heat vapor that spikes turbine load and threatens `life support systems` pressure backfeed. While engineers at the `nuclear reactor` manually balance steam bypasses and `command center` routes every spare kilowatt, Cadox climbs the exposed processor gantry in the storm to clear a jammed intake louver by hand, stabilizing the pressure curve across all domes.
10. **Chapter 10 — *Roots in New Stone* (`~850 words`):**
    - *Facilities:* `hydroponics`, `nursery`, `school`, `landing pad`, `recreation`.
    - *Beats:* Dawn clears over the repaired `solar arrays`. `Hydroponics` recovers; `school` students log Cadox's new fault map into the permanent planetary atlas; the `landing pad` safely receives the delayed supply glider; and in the `recreation` hall, elders and second-generation kids alike raise mugs to a world they no longer merely camp on—they maintain it as home.

### Level 1 Continuity & Scale Check (`reviewer`)
- [ ] Matches `docs/STORY_BIBLE.md` (`scifi-frontier` 7-column preset) and `Ideas & Concept Brief` word budget (`~9,800` words across 10 chapters; Ch 9 protected with `1,300` words)
- [ ] Every one of the 18 colony facilities from `Writing Ideas` (`landing pad` through `atmospheric processors`) appears organically with real operational purpose
- [ ] Mandatory HTML `<Intro>` block (Title + premise `<p>` + numbered `<ol>` chapter list + scale/tone line) planned before `<h1>Chapter 1: ...</h1>`
- [ ] Ending supports a cohesive 5–6 stanza `poem.html` ballad celebrating infrastructure, teamwork, and frontier belonging

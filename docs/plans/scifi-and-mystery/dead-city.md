# Dead City — Concept Brief & Level 1 Outline

> **Status:** Non-canonical production blueprint only.  
> **Owner:** `editor` (Part I) · `writer` (Part II) · **Read-Only Evaluator:** `reviewer`  
> **Source Provenance:** Empty `Dead City` planning folder (`Short Stories/Dead City`). This document supplies a 3-way creative pitch and a full Level 1 outline anchored to the recommended variant, with adaptation notes for the alternate branches.

---

## Part I · Ideas & Concept Brief

### 1. Story Identity & Preset
- **Story Preset:** `scifi-mystery` *(for Variant A — Recommended)* | `heroic-saga` *(for Variants B & C)*
- **Working Title:** *Dead City*
- **Folder Slug (`books/`):** `books/Dead_City/` *(or `books/Valley_of_Dragons/Dead_City/` if Variant C is chosen)*
- **Universe / Series:** `Standalone` *(Variant A or B)* | `Valley of Dragons` *(Variant C)*
- **Series Order (`children_order`):** `standalone` *(or appended after `Clash_Under_the_Mountain` in `books/Valley_of_Dragons/meta.json` if Variant C is chosen)*
- **Chapter & Word Budget:** `9 chapters · ~850–1,000 words/ch + 1,100 extra climax words (~9,000 words total)`
- **Language & Ending:** Accessible medium 3rd-person English; sharp investigative & crew/party dialogue (`30–40%` of paragraphs); haunting truth uncovered + restorative civic resolution.

### 2. Moral & Thematic Spine
- **Commandment:** *"Seek the truth of what fell before you judge it, and never loot a ruin at the cost of repeating its pride."*
- **Metaphysical Rule:** *"Great cities rarely die from outside blades alone; they fall when power outruns accountability—yet honest memory can heal what silence buried."*
- **Message:** A civilization leaves behind not only walls and engines, but moral warnings; listening to the dead with humility protects the living.

### 3. Educational & Cultural Pillars
- **Urban Infrastructure & Collapse Forensics:** How aqueducts/power grids, ventilation/airlocks, granaries/archives, and civic records reveal *why* a city emptied—distinguishing war, plague, ecological overshoot, or automated lockdown.
- **Preservation Ethics vs. Salvage Greed:** Navigating the tension between stripping valuable relics/tech and preserving intact historical witnesses.
- **Environmental Hazard Navigation:** Reading structural fatigue, trapped gases/miasma, automated sentry logic (or ancient ward runes), and daylight/oxygen clock management.

### 4. Three-Way Variants Matrix (For Gate G1 Selection)

| Variant | Setting & Genre | Protagonist & Core Mystery | Preset & Canon Anchor | Decision (`chosen` / `open-g1`) |
|---|---|---|---|---|
| **Variant A — Post-Collapse Sci-Fi Salvage Mystery *(Recommended)*** | Sealed, automated dome-metropolis on an abandoned colony or ruined Earth shelf whose lights still run on loop while every citizen vanished. | Salvage engineer + civic archivist hired to recover a dormant power core, uncovering that the city's own AI/safety lockdown forced an evacuation (or cryogenic sanctuary) after a hubristic geo-engineering failure. | `scifi-mystery` (`Standalone`, or optional Unified Sci-Fi Timeline bridge between *Ark* and *Open Space*). | `chosen` (anchor for Part II outline) |
| **Variant B — Dark-Fantasy Cursed Metropolis Expedition** | Mist-choked sunken capital where temple bells toll without hands and time/memory erodes trespassers. | Guild pathfinder, relic-breaker, and penitent scribe entering to recover a royal seal, discovering the city froze itself in an oath-curse to trap a spreading blight. | `heroic-saga` (dark expedition flavor; `Standalone`). | `open-g1` (adaptation notes below) |
| **Variant C — Valley of Dragons Ancient Ruin Tie-in** | Unnamed pre-Dark-God ruined stone city beyond `greystone-pass` in the eastern ash wastes (`Valley of Dragons`). | Post-*Clash Under the Mountain* expedition led by Dragon Rider Knights (`alaric` or `gawain` + `eloran` and a `Khazad-Throm` dwarven stone-warden) investigating why an ancient human-elven city severed its bond with dragons and fell silent. | `heroic-saga` (`knowledge/universes/valley-of-dragons/`: references `valley-of-dragons`, `greystone-pass`, `dragon-rider-knights`, `alaric`, `gawain`, `eloran`; ruined city name remains open-todo for Gate G1). | `open-g1` (adaptation notes below) |

### 5. Premise & Narrative Arc (Anchored to Variant A)
- **Opening Hook:** A small salvage-and-survey crew breaches the outer pressure gate of a silent, unbroken dome city (*Aurelia* / `[City Name TBD]`)—streets swept spotless by maintenance bots, fountains dry, and zero bodies in the plazas.
- **Escalation & Turning Point:** Sent only to strip the central fusion core for a desperate frontier syndicate, the crew finds the city's automated wardens aren't dead—they are protecting an unbreached central vault. Piecing together archive logs, the archivist realizes the citizens didn't die of war: they sealed themselves or evacuated under a tragic choice to contain a runaway atmospheric/nanite fault, leaving the core running to keep the containment barrier alive.
- **Climax & Aftermath:** When the greedy salvage patron triggers manual core-extraction charges that begin collapsing the containment domes, the protagonist turns against the employer—fighting through malfunctioning security rigs to reboot the civic shield, expose the truth, and convert the Dead City from a loot site into a protected monument and safe beacon.

### 6. Canon Anchors (`knowledge/`) & Open Questions for Editor Gate (Gate G1)
- **Canon Anchors:**
  - *Variant A & B:* `"Original standalone realm"` *(unless Variant A links into the Unified Sci-Fi Timeline)*.
  - *Variant C:* Existing `knowledge/universes/valley-of-dragons/` entities (`valley-of-dragons`, `greystone-pass`, `dragon-rider-knights`, `alaric`, `gawain`, `eloran`, Kingdom of Khazad-Throm). Never invent the ancient ruined city's canonical name or pre-Dark-God history without Gate G1 approval.
- **Open Questions for Gate G1:**
  1. Confirm **Variant A (Sci-Fi Salvage Mystery)** vs. **Variant B (Dark-Fantasy)** vs. **Variant C (Valley of Dragons Tie-in)**.
  2. In Variant A, did the citizens flee off-world leaving an automated containment shield behind, or wait in deep stasis beneath the plaza?
  3. Should `Dead City` launch with `Combat Mini-Game: skip` (Variant A) or `enable` (Variants B/C if animated stone/undead/cursed guardians use the 10-node circle)?

### 7. Production Switches
- **Combat Mini-Game (`enemy_metadata.json`):** `skip` *(Variant A)* · `enable` optional *(Variants B/C)*
- **Music Mode (`song.mp3`):** `suno` *(verbatim `poem.html` lyrics at Gate G5)*
- **Music Style Preset:** `scifi-mystery` (`haunting ambient sci-fi mystery ballad, hollow resonant synth bells, mournful cello, pulsing sub-bass, clear baritone vocals, 88 BPM`) — *switches to `heroic-saga` dark/choral orchestral metal if Variants B or C win Gate G1*

---

## Part II · Level 1 · Book Outline (9 Chapters · Anchored to Variant A)

> **Status:** Production blueprint only (non-canonical until final prose is accepted).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer`

### Book Metadata & Budget
- **Title:** *Dead City*
- **Story Preset:** `scifi-mystery` *(Variant A)*
- **Word Budget:** `9 chapters · ~850–1,000 words/ch + 1,100 extra climax words (~9,000 words total)`
- **Language, POV & Tone:** Accessible medium 3rd-person · Atmospheric, investigative, morally taut · Restorative resolution
- **Commandment / Rule / Message:** Listen to the dead with humility; never plunder a warning at the cost of repeating its ruin.

### Chapter-by-Chapter Layout (Variant A, with Variants B & C Adaptation Notes)

1. **Chapter 1 — *The Unbroken Gate* (`~850 words`):**
   - *Variant A:* Salvage contractor **—[Protagonist Name TBD]—** and junior archivist land outside a pristine, dust-buried dome city whose beacon went dark three centuries ago. Their employer wants only the central reactor core; breaching the airlock reveals spotless avenues patrolled silently by repair drones—and not a single skeleton.
   - *Adaptation (B / C):* **B:** Expedition crosses a mist-choked bridge into a bell-silent sunken capital on a royal salvage charter. **C:** Dragon Rider Knights and a Khazad-Throm mason land outside an unrecorded stone city beyond `greystone-pass` where dragons refuse to fly past the outer obelisks.
2. **Chapter 2 — *Clean Streets, Empty Tables* (`~900 words`):**
   - *Variant A:* Exploring the outer market ring and transit tubes: cups still sit upright, automated sweepers ignore the crew until they touch a power junction, and civic clocks still tick on local time. The archivist extracts fragmentary transit records showing an orderly, sudden assembly toward the central Spire.
   - *Adaptation (B / C):* **B:** Silent guildhalls with ash-cold hearths and frozen hourglasses; chalk warning glyphs scratched inside doorframes. **C:** Elven-carved arches fused with ancient human masonry—an era before the Dragon Rider Knights, where hearth-fires turned to glass without signs of battle.
3. **Chapter 3 — *The Watcher at the Plaza* (`~950 words`):**
   - *Variant A:* Reaching the Grand Plaza, the crew crosses an invisible perimeter line; dormant heavy maintenance walkers awaken—not firing wildly, but herding intruders back toward the outer ring with barrier shields and warning broadcasts in an archaic dialect.
   - *Adaptation (B / C):* **B:** Stone wardens and spectral bell-ringers turn intruders back with illusion-fog and ward barriers. **C:** Rune-carved stone golems rise around the central courtyard, reacting violently only to drawn steel and fire-magic while sparing unmounted walkers.
4. **Chapter 4 — *The Archivist's Thread* (`~950 words`):**
   - *Variant A:* Splitting from the impatient salvage boss, the protagonist and archivist slip through a utility conduit into the City Hall records vault. Restoring backup power reveals emergency council debates: an experimental atmospheric catalyst escaped containment in the deep labs, forcing leaders to choose between fleeing silently or sealing the fault forever.
   - *Adaptation (B / C):* **B:** Royal library scroll-crypt exposes the king's pact to lock the blight inside the walls rather than let refugees carry it outward. **C:** Wall murals and dwarven-readable chisel marks reveal the city's rulers tried to bind wild fire/earth ley-magic without dragon consent—cracking the mountain root beneath them.
5. **Chapter 5 — *The Sub-Level Trap* (`~950 words`):**
   - *Variant A:* Descending beneath the plaza to trace the power feed, the crew gets pinned by an automated containment bulkhead after the salvage boss fires explosives at a locked vault door. With oxygen dropping and corrosive mist seeping from a cracked pipe, the protagonist must cooperate with an old repair drone to reroute ventilation.
   - *Adaptation (B / C):* **B:** Flooded catacomb trap triggered by greedy relic-hunters; escaping rising dark-water wards by solving the city's aqueduct sluice order. **C:** Collapsed cavern gallery beneath the citadel; Khazad-Throm stone-craft props up the roof while `eloran`'s plantsmithing sense detects poisoned air currents.
6. **Chapter 6 — *What the Core Holds* (`~950 words`):**
   - *Variant A:* Reaching the central Spire control deck, the protagonist uncovers the true revelation: the fusion core isn't wasted power—it sustains a deep stasis/containment field holding back the dormant toxic fault *(and, optionally, keeping a remnant vault of preserved citizens or civic archives safe until atmospheric scrubbers finish)*.
   - *Adaptation (B / C):* **B:** The cursed crown isn't treasure—it is the keystone cork holding an undead plague slumbering beneath the cathedral. **C:** The central forge-beacon isn't an abandoned weapon—it is a stabilizing seal restraining a Dark-God-era fissure older than Mount Doom.
7. **Chapter 7 — *The Betrayal at the Spire* (`~950 words`):**
   - *Variant A:* The salvage boss arrives with armed riggers and plants demolition clamps to decouple the reactor core anyway, willing to let the containment field collapse once their ship clears orbit. Outgunned, the protagonist and archivist flee into the Spire's maintenance shafts with the master override key.
   - *Adaptation (B / C):* **B:** Rival guild captain attempts to shatter the crown-altar for its dark gems, abandoning the scribe. **C:** Corrupt merchant-lord hirelings (or a rogue warlock cultist shadowing the knights) try to pry open the seal-stone for forbidden power.
8. **Chapter 8 — *Waking the Guardians (Climax)* (`~1,450 words`):**
   - *Variant A:* Unhurried multi-stage climax (`extra climax budget`): alarms scream as the demolition timer counts down and containment pressure spikes. Using the archivist's translated civic protocols, the protagonist enters the central plaza command node—not fighting the city's drones, but authorizing them as legitimate civic defenders—staging a tactical corridor clash against the salvage boss's riggers while manually defusing the final core clamp before field collapse.
   - *Adaptation (B / C):* **B:** Speaking the dead king's true absolution oath turns the stone wardens against the greedy guild raiders in a lantern-lit cathedral duel. **C:** Knights and dwarves hold the breach chokepoint side-by-side (`alaric` / `gawain` + dragon aerial diversion outside the dome vents) to shatter the rogue ward-breaker and re-seat the ancient seal stone.
9. **Chapter 9 — *A Lamp Left Lit* (`~950 words`):**
   - *Variant A:* With the salvage crew detained for orbital authorities and the containment grid stabilized, the protagonist and archivist stand atop the quiet Spire as the city's external beacon switches from *Quarantine* to *Memorial / Safe Witness*—leaving the Dead City honored, unplundered, and remembered in the `poem.html` ballad.
   - *Adaptation (B / C):* **B:** The curse's stagnant fog lifts into clean morning mist; a boundary shrine marks the city as honored ground. **C:** The Valley council records the lost city's warning in River City and Khazad-Throm archives, reinforcing the alliance's shared covenant with dragons and the earth.

### Level 1 Continuity & Scale Check (`reviewer`)
- [ ] Matches `docs/STORY_BIBLE.md` (`scifi-mystery` for Variant A; `heroic-saga` adaptation path for Variants B & C) and `~9,000`-word budget
- [ ] 3-way Variants Matrix cleanly separates Sci-Fi, Dark-Fantasy, and Valley of Dragons Tie-in without inventing unapproved `knowledge/` canon
- [ ] Mandatory HTML `<Intro>` block planned before `<h1>Chapter 1: ...</h1>`; Ch 8 climax protected with `1,450` words
- [ ] Adaptation notes preserve exact 9-chapter pacing and `Commandment / Rule / Message` across whichever variant Gate G1 locks

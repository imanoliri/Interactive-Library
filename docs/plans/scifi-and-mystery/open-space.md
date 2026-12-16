# Open Space — Concept Brief & Level 1 Outline

> **Status:** Non-canonical production blueprint only.  
> **Owner:** `editor` (Part I) · `writer` (Part II) · **Read-Only Evaluator:** `reviewer`  
> **Source Provenance:** `Writing Ideas` sheet (`Open Space`, Sci-Fi / Galactic scope, 6 core contract beats, 12-chapter / 36,000-word novella note).

---

## Part I · Ideas & Concept Brief

### 1. Story Identity & Preset
- **Story Preset:** `scifi-frontier` *(using the Sci-Fi Saga Preset defined in `settlers-of-planet-xxxx.md` for interactive book mode, or multi-part novella mode per Variants Matrix)*
- **Working Title:** *Open Space*
- **Folder Slug (`books/`):** `books/Open_Space/` *(or `books/Open_Space/Part_I..III` if the 36,000-word multi-part novella variant is chosen)*
- **Universe / Series:** `Standalone` *(or Unified Sci-Fi Timeline — Era 3, centuries after `Settlers`)*
- **Series Order (`children_order`):** `standalone` *(or 3-part series if expanded)*
- **Chapter & Word Budget:**
  - **Chosen Interactive Book Scale:** `12 chapters · ~800–950 words/ch + 1,100 extra boarding climax words (~10,800 words total)`
  - **Optional Multi-Part Novella Scale (Spreadsheet Reference):** `3 parts × 12 chapters (36,000 words total, ~3,000 words/chapter equivalent)`
- **Language & Ending:** Crisp, accessible medium 3rd-person English; sharp crew banter & negotiation dialogue (`35–45%` of paragraphs); triumphant, honorable "next horizon" crew ending.

### 2. Moral & Thematic Spine
- **Commandment:** *"Honor your word, protect the defenseless on the rim, and never sell your ship's conscience for a quick credit."*
- **Metaphysical Rule:** *"In lawless space, reputation and crew trust are the only armor that holds when fuel runs low and treaties fail."*
- **Message:** A scrappy working crew grows from chasing survival rewards to defending the civic fabric of the frontier—proving integrity is worth more than safe neutrality.

### 3. Educational & Cultural Pillars
- **Orbital Mechanics & Zero-G Craft:** Delta-v fuel budgeting, ballistic coasting, docking blind spots, heat signatures against cosmic background, and EVA tether safety during salvage.
- **Frontier Economics & Trade Lanes:** Why outer-rim mining villages, orbital trade satellites, and independent freighters form a fragile supply chain vulnerable to piracy and cartel hoarding.
- **Tactical Boarding & Asymmetric Deterrence:** Using decoy capacitors, sensor spoofing, bulkhead isolation, and non-lethal containment rather than brute firepower.

### 4. Premise & Narrative Arc
- **Opening Hook:** Heavily in debt for reactor overhaul and dock fees, the independent utility corvette *—[Ship Name TBD]—* takes a humble village contract to locate missing asteroid miners—only to find illegal seismic charges and a pattern of disappearing frontier crews.
- **Escalation & Turning Point:** Successive contracts—clearing energy-draining *power wolves* from a relay grid, defending trade satellites from raiders, hauling a suspicious sealed parcel to the Outer Rim, and salvaging a sheared-open derelict—expose a covert smuggling ring backed by a rogue Federation faction.
- **Climax & Aftermath:** Offered amnesty and full payout if they slip through a frigate's sensor blind spot for the Federation, the crew breaches and disables the rogue flagship in an unhurried multi-deck boarding battle—clearing their ledger and winning open-space independence.

### 5. Variants Matrix (Format Scale & Timeline Framing)

| Variant | Format & Scale | Structure & Pacing | Trade-Offs | Decision (`chosen` / `rejected` / `open-g1`) |
|---|---|---|---|---|
| **Variant A (Interactive Book — Recommended)** | `10–12 chapters · ~9,500–11,000 words` | Braids all 6 contract beats into one tightly escalating 12-chapter arc (`1–2` chapters per contract), culminating in the Federation boarding climax. | Fits `Interactive-Library` mobile reading time (`~35–45 min`), `25–40` plates, and `poem.html` ballad without fatigue. | `chosen` (default blueprint) |
| **Variant B (Multi-Part Novella)** | `36,000 words` (`3 books × 12 ch` or `12 long ch × 3,000 w`, matching `130.9` spreadsheet pages) | Splits into **Vol. I: *Rim Contracts*** (Miners, Power Wolves, Pirates), **Vol. II: *Outer Drift*** (Outer-Rim Delivery, Shipwreck Salvage), and **Vol. III: *Federation Warrant*** (Boarding & Conspiracy). | Gives each job deep character side-plots, but triples art/music/QA workload and breaks single-sitting reader pacing if packed into 1 HTML file. | `open-g1` (supported as 3-volume expansion path) |
| **Variant C (Unified Sci-Fi Timeline)** | Shared universe (`Ark` → `Settlers` → `Open Space` → `Contact`) | The mining village orbits a colony settled during the *Settlers* era; Federation trade relays trace back to *Ark* descendants. | Adds deep multi-story resonance without forcing prequel spoilers. | `open-g1` (light lore bridge ready) |

### 6. Canon Anchors (`knowledge/`) & Open Questions for Editor Gate (Gate G1)
- **Canon Anchors:** `"Original standalone realm"` *(until sci-fi universe files are approved in `knowledge/`)*.
- **Open Questions for Gate G1:**
  1. Lock **Variant A (`~10,800` words, 12 ch)** as the initial production book, or greenlight **Variant B (3 × `~12,000`-word trilogy)**?
  2. Name the **ship, captain, and core crew** (e.g., 4-person crew: Captain/Pilot, Chief Engineer, Tactical/EVA Specialist, Medic/Comms)?
  3. Define **Power Wolves**: bio-engineered frontier fauna feeding on plasma/magnetic leaks, or semi-organic electromagnetic scavengers native to outer asteroid belts?
  4. **Combat Mini-Game (`enemy_metadata.json`):** Keep `skip` (pure interactive narrative), or design a future sci-fi tactical board separate from the 10-node fantasy magic circle?

### 7. Production Switches
- **Combat Mini-Game (`enemy_metadata.json`):** `skip` *(unless a future non-magic-circle encounter system is built)*
- **Music Mode (`song.mp3`):** `suno` *(verbatim `poem.html` lyrics at Gate G5)*
- **Music Style Preset:** `scifi-frontier` (`driving frontier space-rock ballad, gritty acoustic and clean electric guitars, warm analog synth bass, steady drum groove, confident baritone lead + crew chorus, 118 BPM`)

---

## Part II · Level 1 · Book Outline (12-Chapter Interactive Book, ~10,800 Words)

> **Status:** Production blueprint only (non-canonical until final prose is accepted).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer`

### Book Metadata & Budget
- **Title:** *Open Space*
- **Story Preset:** `scifi-frontier`
- **Word Budget:** `12 chapters · ~800–950 words/ch + 1,100 extra climax boarding words (~10,800 words total)` *(Note: In Variant B 36,000-word novella mode, each chapter expands ~3× into 3 distinct sub-scenes or 3 twelve-chapter volumes.)*
- **Language, POV & Tone:** Crisp medium 3rd-person · Tactical, witty, brotherhood-of-the-void · Triumphant frontier horizon
- **Commandment / Rule / Message:** Honor your word, protect the defenseless, and build trust worth more than credits.

### Chapter-by-Chapter Layout (All 6 Contracts Woven into One Escalating Arc)

1. **Chapter 1 — *Empty Tank, Open Board* (`~800 words`):**
   - Establish the battered utility corvette at a dusty orbital waystation, overdue thruster parts, and tight crew camaraderie. The village envoy posts a modest reward to **find missing miners**—no military escort will take it, so the crew signs on.
2. **Chapter 2 — *Cold Shafts* (`~900 words` · Contract 1: Missing Miners):**
   - Coasting silently into a fractured belt cluster, the crew tracks faint helmet beacons into a depressurized shaft. They rescue three starving miners pinned behind a collapsed ore lock and recover unlogged military-grade seismic charges planted by someone who wanted the vein abandoned.
3. **Chapter 3 — *Teeth on the Grid* (`~950 words` · Contract 2: Power Wolves):**
   - Returning the miners, the village's perimeter relay towers flicker out—besieged by **power wolves**, sleek silicon-plated predators drawn to high-voltage conduits. Rather than wasting scarce hull ammo, the crew rigs an overcharged capacitor sled as bait and drops a stun-arc net across the gorge, clearing the pack and restoring town power.
4. **Chapter 4 — *Static Over the Relay* (`~950 words` · Contract 3: Trade Satellites vs. Pirates):**
   - With their reputation spreading, the Merchant Guild hires the crew to **protect two orbital trade satellites** from fast pirate skiffs. Using ballistic drift and cold thrusters inside solar glare, the crew ambushes the raiders, disables the lead skiff's grappling rig, and pulls an encrypted pirate transponder matching the mining charges.
5. **Chapter 5 — *The Sealed Manifest* (`~850 words` · Contract 4: Outer-Rim Delivery, Part I):**
   - A shadowy broker offers triple standard rates to **deliver a locked cryo-crate to the Outer Rim**—no questions asked. Mid-transit, the engineer notices trace radiation and registry stamps linking the crate to the same syndicate behind the pirate raids.
6. **Chapter 6 — *Rimward Crossing* (`~900 words` · Contract 4: Outer-Rim Delivery, Part II):**
   - Running an ion-reef shortcut to dodge patrol cutters, the crew confronts the ethical line: deliver a weapon/stolen core to criminals, or hand it over empty-handed? Reaching the Outer Rim depot, they fulfill the letter of safe passage while covertly tagging the crate's buyer network—forcing a narrow escape under blaster fire.
7. **Chapter 7 — *Ghost Hull in the Drift* (`~950 words` · Contract 5: Shipwreck Salvage):**
   - Following their tagged beacon into a graveyard orbit, the crew spots a sheared-open cargo frigate—**a fresh shipwreck**. Donning EVA suits, they tether across rotating girders, fight suit-heater failure, and extract the black-box core before the wreck tumbles into a gas giant's upper cloud deck.
8. **Chapter 8 — *The Federation Warrant* (`~850 words`):**
   - A Federation patrol cruiser intercepts their corvette and impounds the black box—confirming a rogue Federation logistics commander has been selling stripped colony gear to pirates. Rather than risk a loud fleet battle, the honest Federation captain drafts the crew as deniable specialists to **board the rogue enemy vessel** using their small freighter's smuggling silhouette.
9. **Chapter 9 — *Before the Breach* (`~800 words`):**
   - Quiet shipboard council over shared rations: the crew has enough salvage credit to walk away clean, yet leaving the syndicate intact condemns the mining village and outer relays. They vote unanimously to take the boarding contract—customizing mag-boots, arc cutters, and jamming decoys.
10. **Chapter 10 — *Blind-Spot Approach* (`~1,300 words` · Contract 6: Board Enemy Vessel, Part I):**
    - Thrusters cut to zero, coasting in the rogue warship's sensor shadow; grappling clamp bite and airlock plasma-cut. Deck-by-deck zero-G/corridor breach against security drones and panicked mercenaries, fighting to isolate internal comms before the bridge seals off.
11. **Chapter 11 — *Bridge of Ash (Climax)* (`~1,500 words` · Contract 6: Board Enemy Vessel, Part II):**
    - Unhurried multi-stage climax: when the rogue commander threatens to vent the cargo hold (holding abducted miners and salvage prisoners), the crew splits—pilot overriding cargo-bay bulkhead locks from engineering while captain and tactical specialist duel the commander's armored guard on the tilted command deck, locking down the ship for Federation capture.
12. **Chapter 12 — *Clear Skies, Open Ledger* (`~850 words`):**
    - Paid in full at central dock with reactor repairs gleaming; the village sends fresh ore and gratitude across the trade net. The crew casts off once more—free, solvent, and bound for open space, ready for the `poem.html` ballad.

### Level 1 Continuity & Scale Check (`reviewer`)
- [ ] All 6 contract beats from `Writing Ideas` are explicitly delivered and causally linked
- [ ] Variants Matrix clearly resolves `~10,800`-word interactive book vs. `36,000`-word novella expansion without silently overwriting the spreadsheet's 36k note
- [ ] Mandatory HTML `<Intro>` block planned before `<h1>Chapter 1: ...</h1>`; Ch 10–11 boarding climax protected with `2,800` words combined
- [ ] Dialogue target (`35–45%`), orbital craft pillars, and `Commandment / Rule / Message` woven organically across every turn

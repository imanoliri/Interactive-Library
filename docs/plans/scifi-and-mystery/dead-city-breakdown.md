# Dead City — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (`docs/plans/`).  
> **Title & Slug:** *Dead City* (`books/Dead_City/`, or `books/Valley_of_Dragons/Dead_City/` if Gate G1 selects Variant C)  
> **Story Preset:** `scifi-mystery` *(anchored to recommended Variant A; `heroic-saga` adaptation path preserved for Variants B & C)*  
> **Word & Chapter Budget:** `9` chapters · `8,900` words exact sum (matches `~9,000`-word outline target · Ch 8 climax protected at `1,450` words)  
> **Production Switches:** `enemy_metadata.json: skip` *(default for Variant A)* · `song.mp3: suno` (verbatim `poem.html` ballad, `88 BPM` haunting ambient sci-fi mystery)  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer`

---

## Visual Lock Summary (`Illustrator` & `Writer` Anchor)

*All working names below (`Corin Mercer`, `Selene Mensah`, `Darius Falk`, `Aurelia`) are blueprint anchors for Variant A pending Gate G1 sign-off.*

- **Protagonist / Expedition Lead — Corin Mercer (~36, Salvage Engineer & Reluctant Investigator):** Lean, weathered posture; slate-grey insulated vac-coat over charcoal pressure coveralls, brass-buckled leather-and-webbing diagnostic harness, scuffed amber visor helmet hanging at the hip, warm brass inspection lantern, and cracked ceramic wrist-slate.
- **Junior Civic Archivist — Selene Mensah (~26, Data Forensics & Municipal Historian):** Compact, observant build; olive-drab storm parka over slate utility trousers, cross-body leather satchel carrying optical crystal readers, brass-rimmed folding jeweler's loupe, and dark braided hair tucked beneath a knitted watch cap.
- **Antagonist Patron — Darius Falk (~49, Frontier Syndicate Foreman) & Riggers (`Briggs`, `Koster`):** Broad-shouldered in charcoal armored salvage plating with matte-crimson syndicate shoulder stripes, twin magnetic grapple packs, arc-cutters, and cold glare-shielded visors.
- **Silent Empty City Architecture — *Aurelia* (Dome Sector IV):** Monumental sealed geodesic dome metropolis of pale travertine plazas, dry tiered marble fountains, elevated glass-and-steel skybridges, and a towering central Fusion Spire rising into dim atmospheric mist—immaculately swept yet utterly devoid of corpses or battle scars.
- **Lighting & Chiaroscuro Spine:** Painterly mystery/noir atmospheric oil aesthetic anchored in **cool slate-blue twilight, drifting condensation fog, and deep charcoal shadow** broken by **looping amber streetlights, pale cyan custodian-drone optical slits, warm brass hand-lanterns, and emergency crimson strobes** during Chapters 7–8, resolving into **soft pewter-and-gold dawn** in Chapter 9.
- **Forensic Mystery Objects & Clues:**
  - Upright, unchipped ceramic coffee cups and folded newspapers on dry café tables (Ch 2).
  - Synchronized plaza brass-and-glass chronometers still ticking to local dome time (Ch 2).
  - Fractured transit-gate data crystal showing a single orderly nocturnal convergence toward the Spire (Ch 2).
  - Heavy slate-and-copper **Plaza Wardens** projecting translucent amber barrier shields and archaic dialect acoustic chimes (Ch 3).
  - Cracked emergency council holo-reel and corroded deep-lab catalyst valve logs (Ch 4).
  - Dented four-legged brass-and-ceramic **Unit 7-B ("Mender")** repair drone and sheared sub-level ventilation manifold (Ch 5).
  - Deep stasis-containment ring pulsing beneath the Spire core deck (Ch 6).
  - Falk's crimson magnetic core-extraction clamps and the bronze-and-crystal **Master Civic Override Key** (Ch 7–8).

---

## `enemy_metadata.json` Hook Notes (`Music & Games`)

- **Default Mode (`Variant A — scifi-mystery`):** `enemy_metadata.json: skip`. Tension in *Dead City* stems from forensic deduction, environmental hazards (corrosive vapor, falling oxygen, sealed bulkheads), and human betrayal rather than monster combat.
- **Optional Activation Hooks (if Gate G1 flips `Combat Mini-Game: enable` or selects Variants B / C):** Never edit `scripts/magic_combat_system.js` or reorder its invariant 10-node circle (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`). Map strictly to existing rendered interior plates:
  1. `images/ch03_plaza_wardens.jpg` — *Early Encounter:* Plaza Sentinel Walkers (or Variant B/C Stone Wardens); `magicType: "Earth"` (or `["Earth", "Storm"]`), `physicality: "Medium"`, `lives: 1`.
  2. `images/ch05_corrosive_mist.jpg` — *Mid-Book Hazard:* Sub-Level Containment Surge (or Variant B Flooded Catacomb Wraiths); `magicType: ["Water", "Darkness"]`, `physicality: "Light"`, with `magicConfig` weaknesses to `Wind` / `Sun`.
  3. `images/ch08_awakened_sentinels.jpg` — *Climax Encounter:* Rogue Security Rig / Heavy Warden Breach (or Variant B/C Cursed Cathedral Duel); `magicType: ["Storm", "Fire"]` (or `["Undead", "Darkness"]` for Variant B), `physicality: "Heavy"`, `lives: 2`, `powerBonus: 1`.

---

## Word Budget & Plate Count Summary

| Ch | Title | Target Words | Primary Forensic Clue / Narrative Turn | IMG Plates |
|---:|---|---:|---|---:|
| 1 | *The Unbroken Gate* | `850` | Intact airlock, swept dustless avenues, zero bodies, active custodian drones | 3 |
| 2 | *Clean Streets, Empty Tables* | `900` | Upright coffee cups, ticking clocks, orderly one-way transit log to the Spire | 3 |
| 3 | *The Watcher at the Plaza* | `950` | Plaza Wardens herd intruders back non-lethally with archaic warning chimes | 3 |
| 4 | *The Archivist's Thread* | `950` | Council holo-reel reveals escaped atmospheric catalyst & deliberate lockdown | 3 |
| 5 | *The Sub-Level Trap* | `950` | Falk blasts a vault bulkhead; Corin teams with Unit 7-B to survive corrosive mist | 3 |
| 6 | *What the Core Holds* | `950` | Reactor isn't abandoned waste—it powers the containment & stasis barrier | 3 |
| 7 | *The Betrayal at the Spire* | `950` | Falk plants extraction clamps to steal the core regardless of dome collapse | 3 |
| 8 | *Waking the Guardians* *(Climax)* | `1,450` | Corin authorizes civic wardens via old protocol, beats riggers, defuses final clamp | 4 |
| 9 | *A Lamp Left Lit* | `950` | Riggers detained, grid stabilized, Spire beacon shifts from *Quarantine* to *Witness* | 3 |
| **Total** | **9 Chapters** | **`8,900`** | **Exact outline sum (`~9,000` target); Ch 8 protected at `1,450` words** | **28** |

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Unbroken Gate
- **Target Words:** `850 words`
- **Locations:** Outer wind-scoured ash shelf, the towering sealed pressure gate of *Aurelia*, and the fog-veiled outer colonnade just inside Airlock Nine.
- **Relevant Characters:**
  - **Corin Mercer** — Salvage engineer hired to crack the outer seal and locate the central fusion core; immediately unsettled by how intact the locks and hinges are.
  - **Selene Mensah** — Junior civic archivist insisting on logging seal pressure, dust strata, and municipal inscriptions before cutting a single bolt.
  - **Darius Falk** — Impatient syndicate foreman eyeing salvage tonnage, flanked by cutters **Briggs** and **Koster**.
- **Key Events:**
  1. Beneath a bruised slate-twilight sky, Corin Mercer's survey skimmer settles outside *Aurelia*'s buried outer dome wall, whose distress beacon fell dark three hundred years ago.
  2. Expecting blast scars or looted hatches, Corin finds the outer airlock seals unbroken and interior pressure still holding thin, stale breathable air.
  3. Stepping past the cycling threshold with brass lamps raised, the crew enters an immaculate colonnade of pale travertine: puddles are dry, streetlamps glow on faint amber backup loops, and **zero skeletons or signs of violence** mar the stone.
  4. **Forensic Clue & Complication:** A quiet whirring echoes through the mist as a four-legged brass-and-ceramic sweeper drone glides across the avenue, methodically brushing phantom ash off an already spotless curb while ignoring the humans entirely.
- **Tactical / Cultural / Thematic Beats:**
  - *Collapse Forensics:* An unbroken seal combined with active maintenance loops rules out bombardment or riot—pointing immediately toward an internal civic command.
  - *Salvage Ethics vs. Witness:* Falk sees unguarded metal; Selene and Corin recognize a paused civilization demanding respect before interference.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_outer_airlock.jpg | Painterly mystery-noir atmospheric oil painting of a colossal weathered steel airlock door set into a fog-shrouded geodesic dome cliff at blue twilight, Corin Mercer in a slate vac-coat raising a warm brass inspection lantern beside Selene Mensah and two armored salvage riggers, no text]`
  - `[IMG: ch01_spotless_avenue.jpg | Wide atmospheric oil painting of an eerie empty sci-fi boulevard beneath a high glass dome veiled in drifting mist, pale travertine arcades, dry marble fountains, and glowing amber streetlamps casting long chiaroscuro shadows with zero people or debris, no text]`
  - `[IMG: ch01_sweeper_drone.jpg | Close painterly mystery-noir oil scene of a low four-legged brass-and-ceramic civic sweeper drone with a soft cyan optical slit polishing spotless wet-looking basalt curbstone in drifting fog while Corin Mercer watches warily from shadow, no text]`

---

### Chapter 2: Clean Streets, Empty Tables
- **Target Words:** `900 words`
- **Locations:** The Outer Market Ring arcade, an untouched glass-fronted corner café, elevated monorail concourse, and the Municipal Clock Tower base.
- **Relevant Characters:**
  - **Selene Mensah** — Reads the city like a crime scene through small domestic artifacts and municipal schedules.
  - **Corin Mercer** — Inspects mechanical power junctions and learns the drones only stir when someone tampers with live grid hardware.
  - **Darius Falk** — Grows irritable at the lack of easy scrap and pushes aggressively toward the center.
- **Key Events:**
  1. Moving along the silent Market Ring, Selene peers into a glass-fronted café: **upright ceramic coffee cups**, folded cloth napkins, and untouched brass sugar bowls still sit aligned along dry tables—proof that nobody fled in panic.
  2. Overhead, the great Municipal Clock Tower chimes softly on the half-hour, its gears still tracking local dome shifts while street-level sweeper drones freeze and turn their cyan lenses toward Briggs when he pries open a sidewalk power junction.
  3. Inside the elevated monorail concourse, Selene uses her optical crystal reader on a cracked boarding kiosk and extracts fragmentary transit logs from the final night of active service.
  4. **Forensic Clue & Grounded Deduction:** Every outbound cargo gate sealed at midnight, yet every passenger train ran **one-way inward** toward the Grand Plaza and central Spire—an orderly, city-wide assembly with no return trips recorded.
- **Tactical / Cultural / Thematic Beats:**
  - *Reading Material Culture:* Domestic stillness (upright cups, unransacked shops, synchronized clocks) differentiates disciplined civic evacuation or assembly from sudden catastrophe.
  - *Grid Discipline:* Touching live infrastructure awakens passive city systems—a vital warning Corin files away while Falk ignores it.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_empty_cafe.jpg | Painterly noir oil painting looking through tall misty glass windows into a silent empty café inside a dead sci-fi city, upright ceramic coffee cups and neatly folded napkins resting on dark wood tables under soft amber sconce chiaroscuro, no text]`
  - `[IMG: ch02_clockwork_tower.jpg | Dramatic low-angle painterly mystery oil illustration of a tall travertine and copper civic clock tower rising through drifting dome fog, warm amber dial glowing softly above empty colonnades as a lone figure checks a sidewalk junction below, no text]`
  - `[IMG: ch02_transit_concourse.jpg | Moody atmospheric oil painting of a vaulted steel-and-glass monorail platform shrouded in blue twilight mist, Selene Mensah kneeling beside a dimly glowing amber terminal crystal while Corin Mercer holds a lantern over motionless streamlined train cars, no text]`

---

### Chapter 3: The Watcher at the Plaza
- **Target Words:** `950 words`
- **Locations:** Approach bridge into the Grand Plaza, ringed by dry terraced basins, stone planters holding petrified ornamental trees, and the towering threshold of the central Spire.
- **Relevant Characters:**
  - **Corin Mercer** — Observes behavior patterns rather than shooting blindly; deduces the sentinels' rules of engagement.
  - **Selene Mensah** — Recognizes the warning broadcasts as formal civic liturgy in an archaic colonial dialect.
  - **Darius Falk** — Orders Briggs to draw heavy kinetic cutters, nearly provoking lethal escalation before Corin intervenes.
- **Key Events:**
  1. Crossing the broad marble bridge into the Grand Plaza, the crew steps across a recessed brass perimeter strip inlaid into the stone pavement.
  2. Tall alcoves around the plaza hiss open; three heavy slate-and-copper **Plaza Wardens** step into the fog on silent articulated legs, raising broad translucent amber barrier shields.
  3. **Rising Tension:** Falk raises his magnetic rifle and orders Briggs to prep shaped cutters, but the Wardens do not open fire—they advance in a synchronized crescent, pulsing warm warning tones and projecting non-lethal repulsion fields to herd the intruders back toward the Market Ring.
  4. **Forensic Clue & Explanation:** Selene records the rhythmic acoustic chimes through her slate and catches repeating archaic roots—*"Quarantine... Civic Sanctuary... Do Not Unseal."* Corin realizes the machines aren't mindless murder-bots; they are still obeying municipal peace protocols designed to keep trespassers out without shedding blood.
- **Tactical / Cultural / Thematic Beats:**
  - *Rules of Engagement:* Distinguishing perimeter containment from lethal combat; matching force against a non-lethal guardian would trigger lethal escalation unnecessarily.
  - *Linguistic Forensics:* Shifting dialect cadence across three centuries shows how old *Aurelia*'s isolation truly is.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_plaza_threshold.jpg | Wide painterly chiaroscuro oil painting of a vast fog-draped marble plaza ringed by shadowy colonnades and the soaring silhouette of a central Spire, five tiny lantern-lit figures crossing an inlaid brass threshold strip on the damp stone, no text]`
  - `[IMG: ch03_plaza_wardens.jpg | Dramatic painterly sci-fi noir oil illustration of three tall slate-and-copper articulated sentinel walkers emerging from blue twilight mist with glowing translucent amber barrier shields raised in a protective crescent before Corin Mercer and his crew, no text]`
  - `[IMG: ch03_dialect_chime.jpg | Close evocative oil painting of Selene Mensah holding a brass-rimmed loupe and acoustic recorder toward an amber-lit stone speaker plinth etched with worn civic emblems while fog curls around her parka, no text]`

---

### Chapter 4: The Archivist's Thread
- **Target Words:** `950 words`
- **Locations:** Sub-pavement municipal utility conduit, City Hall Annex, and the sunken hexagonal Records Vault lined with brass-framed glass archive racks.
- **Relevant Characters:**
  - **Corin Mercer** — Splits quietly from Falk's impatient camp with Selene, using maintenance blueprints to bypass the Plaza Wardens cleanly.
  - **Selene Mensah** — Restores backup cell power to the municipal vault and faces the emotional weight of reading a doomed city's final minutes.
- **Key Events:**
  1. Leaving Falk arguing over breaching charges at the Market Ring perimeter, Corin spots a recessed storm-drain inspection plate and guides Selene down a dry utility conduit beneath the plaza, slipping cleanly under the Wardens' surface perimeter.
  2. Emerging inside the dustless City Hall Records Vault, Corin jumpers an auxiliary capacitor bank to bring the central archive console online in dim amber light.
  3. Selene unlocks the final week of emergency council minutes and plays a fractured holographic recording: senior engineers standing beside a corroded deep-lab pressure diagram, voices taut and exhausted rather than frantic.
  4. **Forensic Revelation:** An experimental atmospheric catalyst—designed to scrub and enrich dome air indefinitely—ruptured containment in the deep labs beneath the city. Unable to vent the toxin into the fragile outside air or evacuate safely through ruined orbital lanes without spreading the blight, *Aurelia*'s council voted unanimously to seal the city forever and keep the core running.
- **Tactical / Cultural / Thematic Beats:**
  - *Accountability vs. Hubris:* The council caused the fault through reckless geo-chemistry, yet refused to export their poison onto neighboring settlements.
  - *Stealth Through Craft:* Knowing how storm drains and auxiliary buses work solves what Falk's brute force could not.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_utility_conduit.jpg | Atmospheric noir oil painting inside a narrow vaulted concrete utility tunnel lined with copper pipes and condensation puddles, Corin Mercer and Selene Mensah crouching beneath pale blue grate light spilling down from the plaza above, no text]`
  - `[IMG: ch04_archive_vault.jpg | Painterly mystery oil illustration of a sunken hexagonal municipal records vault filled with tall brass-and-glass archive racks rising into shadowed ceiling arches, warm lantern light catching dustless crystal canisters, no text]`
  - `[IMG: ch04_council_holoreel.jpg | Intimate dramatic oil painting of Selene Mensah and Corin Mercer leaning over a flickering amber holographic projection of long-dead city councilors debating beside a schematic of deep underground labs, deep indigo chiaroscuro, no text]`

---

### Chapter 5: The Sub-Level Trap
- **Target Words:** `950 words`
- **Locations:** Deep service gallery beneath the Grand Plaza, tangled thermal manifolds, cracked catalyst coolant lines, and a sealing pressure bulkhead.
- **Relevant Characters:**
  - **Corin Mercer** — Forced into a life-or-death engineering triage; must trust an aging city machine instead of human backup.
  - **Selene Mensah** — Tracks oxygen pressure and reads corroded pipe tags to guide the bypass sequence.
  - **Darius Falk & Riggers** — Trigger the catastrophe from behind by blasting a locked service bulkhead with shaped thermite.
  - **Unit 7-B ("Mender")** — Battered four-legged repair drone trapped in the same sealed section that recognizes Corin's non-hostile patch work.
- **Key Events:**
  1. Tracing the main power bus from City Hall toward the Spire's sub-foundation, Corin and Selene find Falk, Briggs, and Koster already descending a cargo stairwell—having tracked their tapped conduit power draw.
  2. Ignoring Corin's warning about containment seals, Falk slaps a shaped charge onto a heavy yellow-striped vault door; the blast blows the hatch inward, trips automatic lockdown shutters across the gallery, and cracks an overhead high-pressure return pipe.
  3. **Rising Tension & Survival:** Falk's team scrambles back up the stairwell before the outer shutter slams shut, leaving Corin and Selene sealed inside as green-tinged corrosive mist hisses from the sheared pipe and oxygen drops fast.
  4. **Tactical Cooperation:** Spotting a pinned repair drone—**Unit 7-B**—crushed beneath fallen conduit grating, Corin jacks the frame free and speaks simple maintenance calibration inputs via his wrist slate; together, engineer and battered machine weld a bypass collar and reroute exhaust louvers just before the mist reaches lethal saturation.
- **Tactical / Cultural / Thematic Beats:**
  - *Environmental Hazard Engineering:* Positive vs. negative pressure differentials—sealing a leak requires bleeding downstream backpressure before clamping, or the patch blows out.
  - *Trust Earned Across Species/Design:* Treating Unit 7-B as a coworker rather than scrap turns an automated city asset into an ally.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_bulkhead_blast.jpg | Dynamic painterly sci-fi noir oil painting of heavy yellow-striped steel containment bulkheads slamming shut through blinding orange sparks and smoke as armed salvage riggers retreat up an iron stairwell in the background, no text]`
  - `[IMG: ch05_corrosive_mist.jpg | Tense chiaroscuro oil painting inside a cramped subterranean pipe gallery filling with low drifting pale-green chemical mist, red emergency beacons flashing against wet steel walls while Selene Mensah checks an oxygen gauge beside Corin Mercer, no text]`
  - `[IMG: ch05_mender_vent.jpg | Close painterly oil illustration of Corin Mercer kneeling shoulder-to-shoulder with a dented brass-and-ceramic four-legged repair drone, wrapping a glowing weld-seal collar onto a hissing overhead ventilation manifold, no text]`

---

### Chapter 6: What the Core Holds
- **Target Words:** `950 words`
- **Locations:** The lower Spire elevator shaft, a ring-shaped Observation Gallery overlooking the central Fusion Core, and the frosted glass perimeter of the Deep Sanctuary Ring.
- **Relevant Characters:**
  - **Corin Mercer** — Discovers the moral center of the entire mission; confronts the gap between a lucrative paycheck and mass murder.
  - **Selene Mensah** — Decodes the Deep Sanctuary ledger and witnesses the quiet dignity of *Aurelia*'s final choice.
- **Key Events:**
  1. Guided up an unguarded maintenance lift by Unit 7-B, Corin and Selene emerge onto the Spire's suspended observation ring—looking down upon a majestic, softly humming fusion core suspended inside concentric magnetic containment rings.
  2. Expecting a silent, wasted engine burning power for empty streets, Corin traces the heavy superconducting feeder cables downward rather than upward: **ninety-four percent** of the reactor's output doesn't light the streets—it drives a massive subterranean cryo-containment and scrubber field.
  3. **The Central Revelation:** Through frosted observation slits along the Deep Sanctuary Ring, Selene's lantern reveals rows of frost-rimmed bio-stasis chambers still glowing faintly emerald—thousands of *Aurelia*'s citizens sleeping in deep suspension alongside the locked atmospheric catalyst vault, waiting for centuries-long catalytic scrubbers to finish purifying the deep stone.
  4. Pulling the reactor core wouldn't merely darken an empty monument; it would drop both the stasis life-support grid and the toxin barrier simultaneously, killing every sleeper and venting the dormant catalyst across the surrounding basin.
- **Tactical / Cultural / Thematic Beats:**
  - *Truth Before Judgment:* Proving the Commandment—what looked like foolish vanity (a dead city burning fuel for ghosts) was actually a selfless vigil keeping both neighbors safe and citizens alive.
  - *Quiet Awe:* Pausing the chase for one hushed beat so Corin and Selene feel the solemnity of three hundred years of silent sacrifice.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_spire_catwalk.jpg | Sweeping painterly sci-fi oil painting of a narrow steel catwalk curving high inside a cavernous shadowy Spire chamber, Corin Mercer and Selene Mensah silhouetted in lantern light above a towering luminous amber-and-blue fusion core, no text]`
  - `[IMG: ch06_containment_ring.jpg | Dramatic wide atmospheric oil painting showing thick superconducting conduits plunging downward from the fusion core into a deep frost-rimmed subterranean containment ring bathed in cool cyan and amber chiaroscuro, no text]`
  - `[IMG: ch06_stasis_seal.jpg | Poignant close painterly mystery oil scene of Selene Mensah pressing her gloved hand near a frost-dusted glass observation port revealing softly glowing emerald stasis cradles disappearing into quiet subterranean mist, no text]`

---

### Chapter 7: The Betrayal at the Spire
- **Target Words:** `950 words`
- **Locations:** Spire Control Deck, magnetic gantry catwalks, and the narrow vertical maintenance flue leading back toward the Grand Plaza node.
- **Relevant Characters:**
  - **Darius Falk** — Drops all pretense of salvage legitimacy; willing to vent the sanctuary and abandon the sleepers once his shuttle clears orbit.
  - **Briggs & Koster** — Follow orders with cold efficiency, rigging core-extraction clamps onto the primary stabilizer pylons.
  - **Corin Mercer & Selene Mensah** — Outnumbered and unarmed; forced to abandon the control deck with only the Master Civic Override Key.
- **Key Events:**
  1. Heavy blast doors blow open on the Spire Control Deck as Falk, Briggs, and Koster march in via the freight elevator, having cut through the upper plaza locks with industrial plasma lances.
  2. Corin blocks the console and lays out the truth: the stasis vaults beneath them hold living sleepers, and the deep seam still holds active catalyst toxin.
  3. **Moral Rupture:** Falk doesn't blink—his syndicate contract pays on core mass delivered to orbit, not dead colonists' promises. Briggs and Koster lock heavy crimson **magnetic core-extraction clamps** onto the fusion pylons, starting a twenty-minute magnetic decoupling sequence.
  4. Corin yanks the bronze-and-crystal **Master Civic Override Key** from the main console—preventing an instant remote dump—and drags Selene into a narrow vertical maintenance flue under whining kinetic fire as crimson containment sirens begin to wail across the dome.
- **Tactical / Cultural / Thematic Beats:**
  - *Greed Repeating Hubris:* Falk mirrors the ancient lab hubris that broke *Aurelia*—treating power and profit as weightless while others pay the physical cost.
  - *Controlled Retreat:* Securing the physical Override Key rather than dying heroically in an unwinnable corridor firefight keeps the city's survival possible.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_extraction_clamps.jpg | Tense dramatic oil painting inside the Spire control deck bathed in flashing crimson warning light, armored salvage riggers locking heavy crimson magnetic extraction clamps onto gleaming copper reactor pylons under Darius Falk's cold watch, no text]`
  - `[IMG: ch07_override_escape.jpg | Action-charged painterly noir oil scene of Corin Mercer snatching a glowing bronze-and-crystal override key from a sparking control console while pulling Selene Mensah toward a dark maintenance hatch amid drifting smoke, no text]`
  - `[IMG: ch07_maintenance_shaft.jpg | Claustrophobic chiaroscuro oil painting looking down a tall vertical steel service shaft lit by red emergency strobes and a swaying brass lantern as two figures descend rungs above swirling steam, no text]`

---

### Chapter 8: Waking the Guardians *(Climax — Protected Budget)*
- **Target Words:** `1,450 words` *(expanded climax budget so the plaza authorization, multi-corridor tactical clash, and manual clamp defusal unfold cleanly without compression)*
- **Locations:** Grand Plaza Central Command Node, the mist-filled Spire base concourse, and the shuddering Fusion Core decoupling pylons.
- **Relevant Characters:**
  - **Corin Mercer** — Refuses to fight alone with brute steel; uses civic trust and mechanical precision to turn *Aurelia*'s own defenses against Falk's theft.
  - **Selene Mensah** — Translates and inputs the three-part archaic civic authorization cadence while sheltering beside the Command Node under crossfire.
  - **Darius Falk, Briggs & Koster** — Press forward with plasma cutters and kinetic rifles to protect their extraction timer.
  - **Plaza Wardens & Unit 7-B** — Awakened from passive perimeter patrol into active civic defense.
- **Key Events:**
  1. **Countdown & Plaza Run:** Alarms thunder through *Aurelia*'s dome as magnetic containment pressure spikes and frost begins flaking off the lower sanctuary vents. Racing out of the maintenance flue into the Grand Plaza, Corin and Selene sprint through drifting fog toward the central stone Command Node while Briggs and Koster descend to cut them off.
  2. **Authorizing the Guardians:** Instead of fighting the city's guardians, Corin slots the Master Override Key into the plaza plinth while Selene speaks and keys the archaic three-fold council authorization phrase—reclassifying Falk's riggers from *unregistered trespassers* to *active core saboteurs*.
  3. **Tactical Corridor Clash:** Heavy **Plaza Wardens** stride out of the mist in full golden-amber resonance—no longer herding passively, but locking interlocking barrier shields across the Spire bridge to pin Koster and Briggs inside a narrow cross-corridor while Unit 7-B fires arc-suppressant foam over their plasma cutters.
  4. **The Duel at the Pylons:** Falk breaks clear onto the Spire core catwalk with a manual bypass detonator, determined to shear the final stabilizer clamp even if it cracks the reactor housing. Corin intercepts him on the vibrating gantry—using his heavy brass lantern hook, harness tether, and familiarity with pressure valves to slam Falk into an insulated steam vent and pry his fingers off the detonator.
  5. **Defusing the Final Clamp:** With forty seconds left before magnetic decoupling crosses the point of no return, Corin hangs harnessed over the humming reactor pit, manually bleeds the hydraulic lock pins on Clamp Three with his torque bar, and watches the crimson clamps release cleanly as the containment field snaps back into green-amber equilibrium.
  6. **Calm After the Surge:** The sirens soften to a steady low chime; Plaza Wardens lower their shields to rest posture beside the bound riggers while the deep cryo-scrubbers hum smoothly onward below.
- **Tactical / Cultural / Thematic Beats:**
  - *Legitimate Authority:* The city's guardians obey lawful stewardship (`Override Key` + `Civic Protocol`), proving the Metaphysical Rule that rightful order answers to duty, not force.
  - *Unhurried Mechanical Climax:* Winning requires both moral authorization (waking the Wardens) and physical craft (manually bleeding the seized hydraulic clamp under thermal stress).
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_command_node.jpg | Dramatic painterly sci-fi noir oil illustration in the fog-drenched Grand Plaza, Corin Mercer inserting a glowing bronze-and-crystal key into an ancient stone plinth beside Selene Mensah as crimson storm sirens wash over pale marble pillars, no text]`
  - `[IMG: ch08_awakened_sentinels.jpg | Sweeping dramatic oil painting of towering slate-and-copper Plaza Wardens striding out of indigo fog with blazing golden-amber energy shields locked in formation across a mist-wrapped bridge, no text]`
  - `[IMG: ch08_corridor_standoff.jpg | Tense painterly action oil scene inside a narrow glass-and-steel Spire concourse, sentinel shields trapping armored syndicate riggers in amber crosslight while a small brass repair drone sprays foam over sparking plasma cutters, no text]`
  - `[IMG: ch08_core_defusal.jpg | Iconic heroic oil painting of Corin Mercer harnessed over a luminous blue-amber fusion pit inside the shuddering Spire, straining with a steel torque bar to bleed a massive crimson extraction clamp free amid rising steam and chiaroscuro sparks, no text]`

---

### Chapter 9: A Lamp Left Lit
- **Target Words:** `950 words`
- **Locations:** Spire Upper Skywalk overlooking the entire geodesic dome, the Grand Plaza, and the outer Airlock Nine mooring shelf at cool pewter-and-gold dawn.
- **Relevant Characters:**
  - **Corin Mercer** — Turns down blood-money salvage; transitions from hired breaker to sworn witness and guardian of the site.
  - **Selene Mensah** — Archives the complete council holo-reel and atmospheric telemetry for orbital heritage authorities.
  - **Darius Falk** — Secured under guard inside the outer airlock hold to answer orbital tribunal charges.
- **Key Events:**
  1. Dawn breaks pale pewter and soft gold beyond *Aurelia*'s misty dome ribs; Corin and Selene lock Falk and his two subdued riggers inside the outer skimmer's brig bay and transmit full authenticated telemetry—council logs, catalyst diagnostics, and stasis readings—to the nearest orbital patrol beacon.
  2. Returning to the Spire's upper skywalk alongside Unit 7-B, Corin inspects the stabilized scrubber gauges: deep-stone atmospheric toxicity is already ninety-two percent cleared, less than a generation away from safe awakening.
  3. At the central console, Selene and Corin formally update *Aurelia*'s external lighthouse broadcast—switching the three-century distress frequency from **Quarantine / Do Not Approach** to **Protected Sanctuary / Safe Witness**.
  4. Walking back out across the quiet Grand Plaza, Corin pauses beside the untouched café cups one last time before stepping through Airlock Nine—leaving the Dead City unplundered, honored, and softly lit against the twilight until its sleepers wake.
- **Tactical / Cultural / Thematic Beats:**
  - *Restorative Resolution:* Proving the Message—listening to the dead with humility protects both the living outside and the sleepers within.
  - *Ballad Closure:* Sets up the 6-stanza `poem.html` elegy and `88 BPM` haunting ambient cello/synth ballad.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_beacon_shift.jpg | Luminous painterly sci-fi oil illustration high on the Spire skywalk as pale pewter-and-gold dawn filters through geodesic dome glass, Corin Mercer and Selene Mensah watching an external lighthouse beam turn from pulsing warning red to steady warm gold, no text]`
  - `[IMG: ch09_quiet_plaza_dawn.jpg | Serene atmospheric oil painting of Aurelia's Grand Plaza washed in soft morning mist and golden dawn rays, silent Plaza Wardens standing motionless at respectful guard beside dry marble fountains and clean travertine arcades, no text]`
  - `[IMG: ch09_spire_watch.jpg | Poignant wide closing oil painting from outside the unbroken outer airlock of Dead City at dawn, Corin Mercer and Selene Mensah walking back toward their survey skimmer while the distant central Spire glows like a quiet lamp inside the mist-filled dome, no text]`

---

## Downstream Handoff Notes (`Writer`, `Music & Games`, `Builder`)

- **HTML Reader Contract (`scripts/interactive_book_from_html.py`):** Begin the manuscript with a dedicated `<Intro>` block (Title *Dead City*, concise premise paragraph, numbered `<ol>` 9-chapter list, and target scale/tone line) **before** `<h1>Chapter 1: The Unbroken Gate</h1>`.
- **Ballad Target (`poem.html` & `song.mp3`):** 6 four-line rhyming stanzas (`AABB` or `ABAB`, `scifi-mystery` `88 BPM` haunting ambient synth bells, mournful cello, pulsing sub-bass, clear baritone vocals) tracing: (1) unbroken gate & spotless streets, (2) upright cups & one-way transit logs, (3) non-lethal Plaza Wardens & council holo-reel, (4) Falk's sub-level breach & Unit 7-B's vent repair, (5) stasis sleepers & Ch 8 waking the guardians to defuse the clamp, and (6) the warm lighthouse witness left lit at dawn.
- **Variants B & C Preservation (`Gate G1`):** If Gate G1 chooses Variant B (Cursed Metropolis) or Variant C (*Valley of Dragons* ancient ruin beyond `greystone-pass`), keep the exact 9-chapter cadence and `8,900`-word budget (`1,450` Ch 8 climax), swapping sci-fi domes/drones/stasis for mist-choked stone bridges, royal seal-crypts/golems, and `heroic-saga` chiaroscuro plates + optional `enemy_metadata.json`.

---

## Level 2 Review Checklist (`reviewer`)
- [x] **Outline Word & Chapter Match:** Exactly `9` chapters summing to `8,900` words (`850 + 900 + 950×6 + 1,450`), matching `docs/plans/scifi-and-mystery/dead-city.md` per-chapter budgets and `~9,000`-word scale, with Ch 8 climax protected at `1,450` words.
- [x] **Visual Lock Summary Included:** Defines protagonist detective/expedition lead (`Corin Mercer`), archivist (`Selene Mensah`), antagonist (`Darius Falk`), silent empty dome architecture (`Aurelia`), twilight/fog chiaroscuro palette, and recurring forensic clues.
- [x] **`enemy_metadata.json` Hook Notes Included:** Explicitly defaults to `skip` for Variant A while mapping 3 optional 10-node Magic Circle encounters if Gate G1 enables combat or switches to Variants B/C.
- [x] **Every Chapter Complete (`28` Unique Plates):** Chapters 1–9 each explicitly list `Target Words`, `Locations`, `Relevant Characters`, `Key Events`, `Tactical / Cultural / Thematic Beats`, and `3–4` unique lowercase `chNN_slug.jpg` `[IMG:]` painterly mystery/noir oil cues ending in `no text` (`0` duplicates).
- [x] **Privacy & Canon Clean:** Zero emails, local user paths, Drive URLs, or tokens; working Variant A names explicitly flagged as non-canonical pending Gate G1 confirmation.

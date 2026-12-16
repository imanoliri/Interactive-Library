# Valley of Dragons VIII: Beyond the Western Sea — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (Gate G2 breakdown before Level 3 prose; `knowledge/` untouched).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer` · **Series:** `Valley of Dragons` (provisional Book VIII, folder `Valley_of_Dragons/Beyond_the_Western_Sea`)  
> **Preset & Scale:** `heroic-saga` *(frontier diplomacy, council-belt stewardship & ocean-crossing accent)* · `10` chapters · `9,250` exact chapter sum (`~9,200` target budget) · `31` unique scene plates · 3rd-person accessible heroic-diplomatic tone

---

## Locked Gate #2A Decisions & Canon Alignment

- **Official Title:** *Valley of Dragons VIII: Beyond the Western Sea*
- **Setting Variant Locked:** **Variant A** (*Forested Western Continent & Indigenous Confederacy Diplomacy Reversal* — **Whispering Pines Confederacy** vs. **Western Meridian Trading Company**). Zero Cathar/crusade/heresy tropes and zero recycled Elven isolationist-citadel tropes.
- **Lirien Continuity:** **Lirien** sails alongside Alaric and Vaelor as a practical elven **plantsmith-envoy** (grounded in `knowledge/universes/valley-of-dragons/` `elven-society` and `plantsmithing` craft—shaping living roots and reading timber health, never acting as an aloof high-magic mage).
- **Halstead's Vessel & Return Voyage:** **Captain Halstead** commands a three-masted ocean-going **caravel** (*The Western Gull*) capable of both open-ocean crossings and shallow coastal estuaries; after his release from Port Merrick's brig, Halstead helps defend Cedar-Bend and commands the return voyage carrying Alaric, Lirien, and remanded prisoners eastward.
- **Company Arms & Black-Powder Realism:** Company enforcers carry **matchlock muskets** (wooden stocks, powder bandoliers, smoldering slow-match cords), crossbows, and **brass river-mortars** mounted on flat-bottomed **armored river-barges**—forcing grounded tactical counters (mist, water-dousing, canopy cover, submerged booms).
- **Combat Mode (`enemy_metadata.json`):** `skip` *(human trading-company factors, matchlock mercenaries, and armored river-barges—fits `heroic-saga` default `skip`; optional hook notes provided below)*.

---

## Visual Lock Summary (`Illustrator` Reference)

Painterly high-fantasy RPG oil illustration throughout: crisp silhouettes, authentic steel, wool, velvet, boiled leather, birchbark, tarred oak, black-powder smoke, and damp temperate old-growth forest under dramatic chiaroscuro (amber hearthlight, campfire glow, and warm match-sparks against coastal pine mist, slate river water, and golden woodland shafts). **No lettering, signatures, watermarks, or modern objects.**

| Subject | Locked Visual Design |
|---|---|
| **Alaric** | Lean, square-jawed adult human knight, short brown hair, light stubble, worn silver plate over mail, salt-weathered dark sea-cloak, Order's small red dragon badge on armor, simple crossguard sword (*Sword of the Dawn* sheathed at hip), deep-blue personal shield bearing one silver dragon wing above one silver wavy bar. |
| **Vaelor** | Lean sapphire-blue dragon, blue eyes, swept horns, two broad leathery wings with darker blue membranes, long tapered tail, warm orange fire (used sparingly with strict restraint), dark leather saddle. **Sole dragon in all western scenes.** |
| **Lirien (Elven Plantsmith-Envoy)** | Slender elf with keen hazel-green eyes, dark chestnut hair braided back with ash-twigs, forest-moss wool tunic under an oiled bark-brown leather traveler's coat, soft field-boots, woven willow-twine satchel holding pruning knife and seed-pouches. Practical forester silhouette—no gold crowns or glowing staves. |
| **Captain Halstead & Loyal Sailors** | Broad-shouldered human ship-master in late forties, salt-and-pepper beard, sun-creased bronze skin, brass-buttoned navy wool coat over coarse linen shirt, tarred sea-boots, brass astrolabe and dividers on a leather lanyard. Crew in striped wool jerseys, tarred canvas coats, and belaying pins. |
| **Master Gervase & Company Forces** | **Master Gervase**: crisp mid-forties factor in plum-and-charcoal velvet doublet, fur-trimmed mantle, gold signet ring, polished riding boots, locked oak ledger cases. **Mercenary Captain**: blackened half-plate, buff coat, plumed burgonet helm, broadsword. **Matchlock Gunners**: buff leather coats, wide-brimmed felt hats or iron morions, wooden powder-charge bandoliers, wooden-stocked matchlock muskets with glowing slow-match cords. |
| **Whispering Pines Confederacy** | **Kestrel-Speaker** (elder): silver-streaked dark hair with ash-wood beads, cedar-bark and tanned deerskin mantle edged with geometric indigo-and-white shell trim, carved wooden council speaker's staff. **Tahoe** (scout): agile youth in fringed buckskin tunic, oiled moccasins, spruce-root quiver, cedar canoe paddle. Warriors & townsfolk in practical woven bark-cloth, deerskin, and cedar rain-capes. |
| **Halstead's Caravel (*The Western Gull*)** | Ocean-going `~75 ft` oak caravel with high forecastle, stern lantern cabin, square foresail and mainsail plus triangular lateen mizzen sail for coastal tacking, tarred hemp ratlines, brass deck compass, and salt-stained timber gunwales. |
| **Armored River-Barges** | Two flat-bottomed oak river-barges reinforced with spiked timber bulwarks, iron-strapped prows, sweeping setting poles, sandbagged decks, crates of black-powder kegs, and squat brass-barrel swivel mortars. |
| **Port Merrick & Cedar-Bend** | **Port Merrick**: raw timber-and-palisade colonial harbor at a wide river mouth—wharf cranes, stacked fresh-sawn pine planks, sawdust mounds, cooperage sheds, counting-house, and heavy-timber harbor brig. **Cedar-Bend & Five Hearths**: sun-dappled forest clearing beneath towering red cedar and hemlock—barrel-roofed elm-and-cedar longhouses with smoke-vents, terraced maize fields, woven hazel salmon weirs, sleek birchbark canoes, and the **Two-Wing Treaty Belt** (two parallel lines of white river-shell beads on indigo cedar cord). |

---

## Combat Mode & `enemy_metadata.json` Hook Notes (`music-games` Reference)

Per `docs/plans/valley-of-dragons/vod-8-beyond-the-western-sea.md` and the `heroic-saga` preset default, **`enemy_metadata.json` remains `skip`** because all antagonists are human trading-company factors, matchlock mercenaries, and armored river-barges rather than elemental or supernatural monsters. Should the Editor elect to activate optional non-supernatural tactical encounters at Gate G5 against the invariant 10-node Magic Circle (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`), these two human-tactical plates are clean candidates:

| Plate Key | Enemy Name | `magicType` | `physicality` | Encounter Role |
|---|---|---|---|---|
| `images/ch05_twin_rapids_chute.jpg` | `Company Chain-Ambushers` | `"Earth"` | `Medium` | Mercenary ambushers anchoring iron river-chains across the Twin Rapids chute. |
| `images/ch09_flagship_deck_duel.jpg` | `Company Mercenary Captain` | `"Fire"` | `Heavy` | Iron-armored mercenary captain commanding the matchlock & mortar flagship barge. |

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Western Charter
- **Target Words:** `800 words`
- **Locations:**
  - **Open Western Ocean & Coastal Shelf:** Long green Atlantic-style swells rolling under gray-gold dawn cloud; a mist-veiled forested coastline rising in unbroken dark pine ridges.
  - **Port Merrick Harbor & Company Counting-Hall:** Raw split-pine timber palisades, tar-smelling plank quays, sawdust-dusted yards, and Master Gervase's lantern-lit timber hall hung with gilded trade maps and surveyor's chains.
- **Relevant Characters:**
  - **Alaric** — Seasoned Paladin of the Order; weary from weeks at sea, grounded by duty to investigate fairly before passing judgment.
  - **Vaelor** — Sapphire-blue dragon; restless for firm rock after crossing open water from sea-mount to sea-mount alongside the caravel.
  - **Lirien** — Elven plantsmith-envoy; quietly uneasy at the smell of fresh pine-sap and raw clear-cut stumps ringing the harbor.
  - **Captain Halstead** — Steady veteran ship-master of the caravel *The Western Gull*; distrusts soft-handed factor clerks who boast of easy frontier gold.
  - **Master Gervase** — Polished Factor of the Western Meridian Trading Company; eager, plausible, and subtly insistent on immediate dragonfire.
- **Key Events:**
  1. **Landfall Beyond the Western Sea:** After weeks of ocean navigation aboard Captain Halstead's caravel *The Western Gull*, lookout calls pierce the dawn mist as an unbroken dark-green continent rises off the bowsprit. Vaelor glides down from the upper rigging wind to scout the river mouth ahead of the ship's lead-line sounding.
  2. **Welcome at Port Merrick:** Dropping anchor beside Port Merrick's raw pine quays, Alaric, Lirien, and Halstead step ashore to meet Master Gervase, who greets them in plum velvet with silver goblets and stacked Company dispatches.
  3. **The Factor's Accusation:** Gervase spreads a fresh ink-drawn river chart across his oak table, claiming "savage raiders" of the Whispering Pines Confederacy ambushed three unarmed logging barges upstream, burned the timber hulls, and now threaten the harbor's winter survival—urging Alaric to unleash Vaelor's flame on their riverside longhouses before nightfall.
  4. **Suspicion & Restraint:** Noting how Gervase's index finger lingers eagerly over inked gold-creek markings above the Confederacy's territory while Lirien spots freshly felled ancient cedar butts stacked unseasoned near the jetty, Alaric refuses to burn a soul on hearsay. He pledges only to travel upstream with Lirien to examine the barges and hear the woodland nation's side.
- **Tactical / Cultural / Thematic Beats:**
  - **Cross-Ocean Logistics:** Establishes how *The Western Gull*'s mixed square-and-lateen caravel rig handled ocean swells and shallow river-bar tacking, while Vaelor's endurance required shipboard deck-perches and calm-weather roosts.
  - **Commandment Seed (`~35%` dialogue):** Introduces *"Hear both sides before you draw steel"* in sharp contrast against Gervase's rehearsed colonial panic.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_caravel_landfall.jpg | Wide painterly high-fantasy RPG oil painting of an oak three-masted caravel with square and lateen canvas sails cutting through green coastal swells toward a mist-shrouded primeval pine coastline at dawn, sapphire-blue dragon Vaelor gliding smoothly ahead of the bowsprit, no text]`
  - `[IMG: ch01_port_merrick_wharf.jpg | Atmospheric painterly RPG view of Port Merrick's raw timber palisade and plank harbor wharf piled with freshly sawn pine beams and fur crates as Alaric in worn silver plate, elven plantsmith Lirien in oiled brown leather, and sea-captain Halstead disembark to meet velvet-clad Factor Gervase, no text]`
  - `[IMG: ch01_gilded_map_pitch.jpg | Dramatic chiaroscuro interior oil painting inside a timber counting-hall lit by amber lanterns, velvet-coated Master Gervase pointing sharply at gold-hill markings on an unfurled river map while Alaric listens coolly with one hand resting on his sword pommel and Lirien studies freshly cut cedar rings on a shelf, no text]`

---

### Chapter 2: The Scarred Watershed
- **Target Words:** `850 words`
- **Locations:**
  - **Lower River Corridor & Clear-Cut Banks:** Wide cold river winding beneath ancient hemlock and Douglas-fir canopy, marred along the first five miles by mud-slick clear-cut slopes, floating bark-slash, and silted salmon gravel.
  - **Charred Mooring Cove:** A sheltered elbow bend where three half-sunken Company logging barges sit charred along the waterline amid churned clay.
- **Relevant Characters:**
  - **Alaric** — Evaluates the riverbank like a soldier and steward, comparing Gervase's claims against hard physical evidence.
  - **Lirien** — Uses elven `plantsmithing` awareness and forestry craft to read stump age, soil erosion, and chemical burn residue.
  - **Vaelor** — Tests the dense old-growth canopy overhead, realizing wide aerial banking turns are impossible beneath interlocking cedar crowns.
- **Key Events:**
  1. **Into the Old-Growth Corridor:** Poling upstream in a hired harbor skiff before dawn while Vaelor wings silently above the silver river ribbon, Alaric and Lirien cross the invisible line between Port Merrick's felled fringe and towering primeval woods.
  2. **The Wounded Watershed:** Along the Company's lower cut-banks, Lirien points out the real crisis: reckless clear-felling right down to the water's edge has collapsed root-banks, dumped tons of sawdust into spawning pools, and triggered raw clay washouts with the first autumn rains.
  3. **Canopy Constraint:** When Vaelor drops low to check a side creek, sixty-foot hemlock boughs force him to flare awkwardly and settle on a narrow gravel spit—proving to Alaric that dragon air-supremacy shrinks drastically inside old-growth forest.
  4. **Forensic Turning Point at the Barges:** Reaching the three burned logging barges, Alaric and Lirien step carefully onto the charred planks. No woodland arrows stick in the timber; instead, Lirien smells refined **Company lamp-oil and pine-pitch** poured deliberately inside the holds, while Alaric presses his hand beside crisp **iron-shod bootprints** stamping the clay—proof Company factors staged the burning themselves.
- **Tactical / Cultural / Thematic Beats:**
  - **Watershed Ecology:** Explains concretely why riparian root-zones hold salmon gravel and prevent flash washouts—grounding Lirien's plantsmithing in real forestry science rather than abstract magic.
  - **Tactical Humility (`~25%` dialogue):** Dense canopy strips away easy dragon swoops, setting up the river-gorge and canoe tactics of Act II.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_scarred_riverbank.jpg | Painterly high-fantasy RPG landscape contrasting raw muddy clear-cut riverbanks choked with floating sawdust against towering misty emerald hemlock forests further upstream as Alaric and Lirien pole a wooden skiff upriver, no text]`
  - `[IMG: ch02_canopy_constraint.jpg | Dramatic painterly RPG scene of sapphire-blue dragon Vaelor folding his broad wings cautiously to land on a narrow slate gravel bar beneath towering cathedral hemlocks and cedar boughs veiled in river mist, no text]`
  - `[IMG: ch02_burned_barge_clues.jpg | Detailed medium painterly RPG oil painting beside three charred wooden logging barges in a quiet misty cove, Lirien crouching in oiled leather to test dark lamp-oil residue on scorched planks while Alaric inspects crisp iron-shod bootprints in the riverbank clay, no text]`

---

### Chapter 3: The Ash-Branch Parley
- **Target Words:** `850 words`
- **Locations:**
  - **Boundary Cairn & Cedar-Bend Clearing:** Mossy river-boulder boundary marker opening onto a sunlit woodland terrace overlooking a clear bend of the river—barrel-roofed elm-and-cedar longhouses, tiered maize-and-squash plots, and woven hazel salmon weirs.
- **Relevant Characters:**
  - **Alaric** — Walks unarmed into an unknown nation's heart under white ash-branch truce, proving good faith through vulnerability.
  - **Lirien** — Translates respectful woodland body-language and honors Confederacy greeting customs without elven arrogance.
  - **Vaelor** — Remains obediently poised on an open downstream shingle bar within sight yet well outside threat range.
  - **Kestrel-Speaker** — Measured, observant Elder of Cedar-Bend; skeptical of iron-armored easterners yet willing to test Alaric's integrity.
- **Key Events:**
  1. **Disarming at the Boundary Stones:** Sighting carved cedar boundary posts beside the riverbank, Alaric unbuckles the *Sword of the Dawn* and his shield, wrapping both cleanly in sailcloth inside the skiff, and snaps a **peeled white ash-branch** of peace while bidding Vaelor wait calmly on a downstream gravel bar.
  2. **The True Face of Cedar-Bend:** Walking into the clearing expecting war-camps, Alaric and Lirien instead discover ordered civic life: smoke rising peacefully from elm-bark longhouse vents, women braiding seed-corn along terraced beds, youths mending woven hazel fish-weirs, and birchbark canoes lined cleanly along the shingle.
  3. **The Tense Parley:** Confederacy wardens ring the path with ash bows drawn—until **Kestrel-Speaker** steps forward with a carved council staff and bids them lower their nocks, struck by an armored paladin arriving bare-handed and an elf reading the health of the border cedars with genuine reverence.
  4. **The Other Side of the Tale:** Seated beside an outdoor hearth over warm roasted squash and pine-needle tea, Kestrel-Speaker lays bare what Gervase concealed: Company timber crews crossed the boundary stones twice, felled sacred watershed cedars, and seized Confederacy winter pelts at matchlock point—yet Cedar-Bend's elders forbade retaliation, sending three peaceful warnings before the barges mysteriously burned.
- **Tactical / Cultural / Thematic Beats:**
  - **Diplomacy Reversal:** Shatters the "hostile savage" framing completely through quiet daily prosperity, regulated fish-weirs (letting half the salmon run pass upstream), and disciplined restraint.
  - **Cultural Craft (`~40%` dialogue):** Calm, unhurried parley pacing where listening patiently counts as true knightly courage.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_ash_branch_arrival.jpg | Painterly high-fantasy RPG illustration of Alaric unarmed in worn silver plate holding a peeled white ash-branch beside Lirien at a mossy cedar boundary post, stepping peacefully into view of alert woodland archers beneath towering sunlit pines while sapphire Vaelor rests small on a distant downstream gravel bar, no text]`
  - `[IMG: ch03_cedar_bend_village.jpg | Wide warm painterly RPG vista of Cedar-Bend clearing nestled beside a clear winding forest river—barrel-roofed elm-and-cedar longhouses with hearth smoke, terraced maize gardens, woven hazel salmon weirs, and sleek birchbark canoes on the gravel bank, no text]`
  - `[IMG: ch03_riverside_parley.jpg | Intimate character-focused RPG oil painting beside a crackling outdoor river hearth at Cedar-Bend as dignified Confederacy Elder Kestrel-Speaker in deerskin and shell-trimmed bark mantle converses earnestly with Alaric and Lirien over bowls of pine-tea, warm firelight against cool forest dusk, no text]`

---

### Chapter 4: The Great Cedar Council
- **Target Words:** `950 words`
- **Locations:**
  - **Canoe Portage Trail:** Steep fern-carpeted portage path linking Cedar-Bend to the upper council grounds beneath cathedral redwoods and cedars.
  - **Longhouse of Five Hearths:** Vast timber-and-elm-bark council hall lit by five central floor hearths venting through roof-openings; woven rush mats, hung snowshoes, dried herbs, and rows of watching clan representatives.
- **Relevant Characters:**
  - **Alaric** — Humbly learns Confederacy governance rather than lecturing from eastern law.
  - **Lirien** — Forms a genuine bridge between Valley `plantsmithing` and Confederacy forest stewardship, earning trust from clan mothers.
  - **Kestrel-Speaker** — Keeper of the oral and woven shell record; explains why public treaty-belts bind truth better than secret ink.
  - **Tahoe** — Sharp-eyed young trail-warden who tracked the false-flag arsonists along the river reeds and brings physical proof before the council.
- **Key Events:**
  1. **Walking Beneath the Cathedrals:** Guided upriver past roaring whitewater chutes, the party walks a moss-soft canoe portage where Vaelor must fold his great sapphire wings tight and stride quietly behind them like a forest hound—humbled by trees taller than Castle Tarn's towers.
  2. **The Five Hearths & Living Wood:** Inside the **Longhouse of Five Hearths**, five clan elders pass a carved ash speaker's staff in deliberate silence before speaking. Lirien steps softly to touch an elm roof-rib shaped without iron nails, praising the living bend of the timber and explaining Valley `plantsmithing`—winning warm nods from the Confederacy's clan mothers.
  3. **Council-Belt Diplomacy:** Kestrel-Speaker unrolls ancient woven **shell treaty-belts** across the hearth mat, teaching Alaric how patterns of white river-shell and indigo cedar-cord preserve covenants openly before every witness—contrasting living community memory against Master Gervase's locked, forgeable paper ledgers.
  4. **Tahoe's Evidence:** Young scout **Tahoe** enters and lays three recovered artifacts beside the central hearth: a brass-framed Company oil lantern dropped in the reeds, heavy felling axes stamped with Port Merrick's trident mark, and crude mercenary arrows bound with dyed goose-feathers meant to mimic Confederacy fletching. The false-flag plot stands proved beyond doubt.
- **Tactical / Cultural / Thematic Beats:**
  - **Metaphysical Rule in Law:** Shows *why* open council-belt records uphold consent and stewardship while hidden ledgers shield greed.
  - **Cultural Mutualism (`~40%` dialogue):** Lirien bridges two forestry traditions as peers, avoiding any patronizing "outsider savior" framing.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_portage_giant_trees.jpg | Atmospheric painterly RPG landscape of Alaric, Lirien, and Confederacy canoe-bearers carrying a birchbark canoe along a misty fern-lined portage trail while sapphire Vaelor walks patiently behind them with wings folded tight beneath colossal red cedar trunks, no text]`
  - `[IMG: ch04_five_hearths_council.jpg | Richly lit interior painterly RPG oil painting inside the Longhouse of Five Hearths—columns of hearth-smoke rising toward bark roof-vents as Elder Kestrel-Speaker unrolls intricate white-and-indigo shell treaty-belts before seated clan elders, Alaric, and Lirien, warm ember chiaroscuro, no text]`
  - `[IMG: ch04_forged_evidence.jpg | Focused dramatic medium RPG scene around the central council mat as young scout Tahoe in fringed buckskin lays out a dented brass Company lantern, stamped felling axes, and crudely dyed mercenary arrows before Alaric and the watching Confederacy council, no text]`

---

### Chapter 5: The Skirmish at Twin Rapids
- **Target Words:** `1,000 words` *(first tactical clash)*
- **Locations:**
  - **Twin Rapids Gorge:** A roaring V-shaped basalt river narrows choked with whitewater chutes and mid-stream boulders, walled tightly by overhanging cliff-pines that leave barely thirty feet of open sky above the foam.
- **Relevant Characters:**
  - **Alaric** — Commands from the bow of a pitching birchbark canoe, proving courage in narrow water without heavy armor advantage.
  - **Lirien** — Uses disciplined `plantsmithing` in crisis to anchor riverbank willow-roots and keep a swamped canoe from smashing.
  - **Vaelor** — Adapts to suffocating cliff-pine airspace with a vertical drop and precision talon-strike rather than indiscriminate fire.
  - **Tahoe & Two Canoe-Guides** — Expert whitewater paddlers reading current seams and eddy lines through flying spray.
  - **Company Chain-Ambushers** — Mercenaries hired by Gervase to silence witnesses before word reaches Port Merrick's harbor ships.
- **Key Events:**
  1. **Race to Warn the Harbor:** Determined to expose Gervase before Port Merrick's honest captains sail or march under false orders, Alaric and Lirien board two fast birchbark canoes steered by Tahoe and two veteran Confederacy paddlers, while Vaelor shadows them above the canopy breaks.
  2. **The Chain-Trap at Twin Rapids:** Plunging into the thunderous narrow throat of Twin Rapids, Tahoe spots the ambush an instant before impact: Gervase's mercenaries have anchored heavy iron logging chains across the foaming chute from cliff-side timber winches, blocking escape while crossbowmen and two matchlock gunners open fire from high ledges.
  3. **Enemy Counter-Move:** As Alaric deflects iron bolts off his blue-and-silver shield and wet spray forces gunners to shield their glowing match-cords, heavy bolts rattle off the gorge walls—while thick overhanging pine boughs prevent Vaelor from banking horizontally to sweep the cliff-ledges clean.
  4. **Tactical Pivot & Escape:** Reading the narrow sky slot above the foam, **Vaelor** stalls mid-air, tucks his wings cleanly, and drops **vertically** like a sapphire falcon between the pine tips—gripping the mercenary iron winch-post in both foreclaws and snapping the timber anchor clean off its rock bolts. Simultaneously, **Lirien** surges her hands into trailing bank-willows, thickening living roots into a springy cradle that catches the lead canoe's prow as the chain drops slack, letting Tahoe and Alaric shoot the roaring chute safely as stunned ambushers scramble back into the brush.
- **Tactical / Cultural / Thematic Beats:**
  - **Gorge Physics & Canoe Craft:** Demonstrates why birchbark canoes maneuver tighter than oak skiffs in boulder chutes, why damp river spray disrupts matchlocks, and how vertical dragon stalls overcome horizontal canopy lock.
  - **Measured Force (`~30%` dialogue):** Short, shouted paddler calls and tactical precision—zero reckless forest fires inside dry pine cliffs.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_twin_rapids_chute.jpg | Dynamic painterly high-fantasy RPG action scene inside a misty basalt gorge as two birchbark canoes manned by Alaric, Lirien, and Tahoe surge down foaming Twin Rapids toward heavy iron chains stretched across the water while armed mercenaries crouch on overhanging pine ledges, no text]`
  - `[IMG: ch05_vaelor_vertical_drop.jpg | Dramatic upward-angle RPG oil painting of sapphire dragon Vaelor tucking his dark-blue wings tightly to drop vertically through a narrow gap in towering cliff-pines, gripping a splintering timber winch-post to snap the mercenaries' iron river-chain amid exploding whitewater spray, no text]`
  - `[IMG: ch05_root_cradle_escape.jpg | Action-focused painterly RPG plate at the foot of Twin Rapids as Lirien stretches one hand to thicken living willow-roots along the rocky bank to steady a pitching birchbark canoe while Alaric raises his silver-winged shield against stray bolts and Tahoe drives them clear downriver, no text]`

---

### Chapter 6: Locked Gates at Port Merrick
- **Target Words:** `850 words`
- **Locations:**
  - **Upstream Signal-Bluff:** Pine-sheltered headland overlooking Port Merrick's palisade where Lirien and Tahoe hold watch over canoe signals.
  - **Port Merrick Harbor Brig & Counting-House:** Fog-bound timber wharf, bolted heavy-plank harbor jail, and Gervase's shuttered counting-house lit by single tallow dips.
- **Relevant Characters:**
  - **Alaric** — Infiltrates alone under coastal fog to avoid sparking panic among misled settlers and harbor hands.
  - **Lirien & Tahoe** — Hold the upstream lookout post and guard the river extraction canoes cleanly.
  - **Captain Halstead** — Locked in the harbor brig for refusing to transport stolen Confederacy furs or load Company mortars aboard his caravel.
  - **Master Gervase** — Drops his velvet courtesy completely, locking Port Merrick behind mercenary guards to force war before dawn.
- **Key Events:**
  1. **Fog Over the Palisade:** Reaching the outskirts of Port Merrick under thick evening sea-fog, Alaric leaves Vaelor perched silently on an outer headland and posts Lirien and Tahoe on the upstream signal-bluff with hidden canoes. Slipping past drowsy perimeter pickets, Alaric finds the town bell muffled with burlap and the harbor gate barred.
  2. **The Caravel Master in Chains:** Creeping to the wharfside brig, Alaric finds **Captain Halstead** and four loyal *Western Gull* sailors locked behind oak bars. Halstead reveals Gervase seized his ship's helm-rudder keys after Halstead refused to haul crates of stolen Confederacy beaver pelts and **black-powder mortar shells** aboard his caravel—forcing Gervase instead to armor two flat-bottomed river-barges for a dawn punitive raid.
  3. **Enemy Counter-Move (Alarm & Mobilization):** Outside in the fog-lit yard, Gervase addresses hired mercenaries and nervous dockworkers, declaring Alaric "ensnared by woodland sorcery" and promising double river-gold bonuses to any man who boards the armored barges at first light to raze Cedar-Bend.
  4. **The Ledger & Prison Break:** While Gervase marches down to inspect the barge moorings, Alaric picks the brig padlock with Halstead's hidden marlinspike, frees the loyal sailors, and slips into the counting-house—prying open Gervase's ironbound chest to seize his **secret factor ledger** recording exact silver payouts to the false-flag arsonists before melting back into the river mist toward Lirien's canoes.
- **Tactical / Cultural / Thematic Beats:**
  - **Economic Disinformation Unmasked:** Exposes how trading-company warmongers muzzle honest merchant captains and bait debt-strapped laborers with stolen gold promises.
  - **Stealth Restraint (`~35%` dialogue):** Quiet whispered harbor urgency—rescuing Halstead and seizing documentary proof rather than picking a doomed street brawl inside town.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_foggy_port_infiltration.jpg | Moody chiaroscuro painterly RPG oil painting of Alaric in a dark sea-cloak slipping through thick evening harbor fog past Port Merrick's stacked fur crates, iron-bound powder kegs, and muffled town bell while lantern-lit armored river-barges wait moored at the timber quay, no text]`
  - `[IMG: ch06_freeing_halstead.jpg | Tense interior RPG painting inside a rough plank harbor brig lit by a single horn lantern as Alaric pries open the oak lockbar to free broad-shouldered Captain Halstead and his loyal caravel sailors, no text]`
  - `[IMG: ch06_stolen_ledger_proof.jpg | Tight atmospheric RPG scene inside Gervase's dark timber counting-house as Alaric holds open a heavy brass-clasped ledger beside a cracked iron strongbox by candlelight while muffled marching boots sound along the wet wharf outside, no text]`

---

### Chapter 7: Canopy and Current
- **Target Words:** `850 words`
- **Locations:**
  - **Cedar-Bend River Bend & Night Camp:** Narrow S-curve bottleneck just downstream from Cedar-Bend where steep wooded banks squeeze the river channel to sixty yards across, lit by low hooded cooking fires under cedar boughs.
- **Relevant Characters:**
  - **Alaric & Captain Halstead** — Uniting Valley defensive discipline and ocean-mariner rope-and-spar engineering with woodland stealth.
  - **Lirien & Kestrel-Speaker** — Guiding living-willow bank reinforcement so defensive traps leave zero permanent wound on the salmon river.
  - **Tahoe & Confederacy Scouts** — Teaching Valley sailors silent hand-signals, reed-whistles, and canoe eddy-cuts.
- **Key Events:**
  1. **Racing the Dawn Tide:** Paddling and hiking overland through the dark portages with Halstead and his four sailors, Alaric's party reaches Cedar-Bend hours ahead of the poled river-barges—waking the Longhouse of Five Hearths with news of Gervase's black-powder mortars and matchlock mercenaries.
  2. **Joint War Council:** Knowing mortar shells can shatter wooden longhouses from mid-river, Alaric refuses a hopeless open clash on the beaches. Seated around bark river-charts with Halstead, Kestrel-Speaker, Lirien, and Tahoe, they forge a three-layer defense that saves both villages and misled common sailors: **halt the hulls, drown the powder, spare the deceived crews**.
  3. **Engineering the River Bend:** Halstead and his sailors rig felled deadfall logs into a **submerged greased timber-boom** chained diagonally across the hidden shoal bend—invisible beneath dark surface current—while Confederacy scouts clear narrow archer sightlines without felling living cedars, and **Lirien** coaxes streamside willows with elven `plantsmithing` to weave springy living root-mattresses along the soft mudbank.
  4. **Bread Around the Night Fires:** During the quiet hour before sunrise, *Western Gull* sailors share ship-biscuit and salted cod with Confederacy canoe-men trading roasted corn-cakes and cedar-bark twine—teaching one another simple whistle calls so neither side strikes blind in the morning mist.
- **Tactical / Cultural / Thematic Beats:**
  - **Ecological & Siege Craft:** Contrasts deadfall log-booms and living willow-revetments (preserving the watershed) against Gervase's scorched-earth clear-cutting.
  - **Brotherhood Before Battle (`~35%` dialogue):** Grounded cross-cultural camaraderie around the night fires—no grand speeches, just shared work and knots tied cleanly.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_joint_bark_map.jpg | Warm firelit painterly RPG council scene under cedar boughs at night as Alaric, Captain Halstead, Lirien, Elder Kestrel-Speaker, and scout Tahoe lean over a peeled birchbark river map sketching boom angles beside coiled hemp hawsers and ash bows, no text]`
  - `[IMG: ch07_submerged_log_boom.jpg | Atmospheric pre-dawn RPG oil painting at a misty forest river bend where Halstead's sailors lash greased deadfall logs beneath dark flowing current while Lirien kneels on the mossy bank guiding living willow roots into sturdy protective mats along the shoreline, no text]`
  - `[IMG: ch07_night_fire_rations.jpg | Quiet character-driven RPG painting around low sheltered campfires under tall pines as caravel sailors in striped wool share sea-biscuit beside Confederacy scouts checking birchbark canoes and ash arrows before dawn, no text]`

---

### Chapter 8: The Iron Barges at Cedar Bend
- **Target Words:** `1,000 words` *(Climax Part I — Diplomatic Confrontation & Breaking of the Truce)*
- **Locations:**
  - **Cedar-Bend River S-Curve at Dawn:** Pale amber sunrise piercing thick river-smoke mist; steep pine-clad banks flanking a mid-river flat granite ledge (`Eagle Rock`) jutting into the current just upstream of the submerged timber-boom.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Stepping openly onto mid-river stone to offer truth before steel, putting personal honor ahead of ambush surprise.
  - **Lirien & Tahoe** — Holding concealed shoreline positions with Confederacy bowmen and canoe-teams, bound to hold every arrow until Gervase breaks the truce.
  - **Captain Halstead** — Anchors the concealed capstan-winch holding the submerged boom taut until the barges commit into the bend.
  - **Master Gervase, Mercenary Captain & Matchlock Gunners** — Advancing behind armored oak bulwarks with smoldering slow-match cords and leveled brass mortars.
- **Key Events:**
  1. **Drums on the Misty Water:** As white dawn mist thins over the river bend, slow iron-rimmed barge drums echo off the pines. Two flat-bottomed **armored river-barges** pole around the curve—prows plated in riveted iron, mercenary **matchlock gunners** blowing sparks on slow-match cords along the gunwales, and squat **brass mortars** wedged amid sandbags aimed squarely at Cedar-Bend's roofs.
  2. **The Stand on Mid-River Rock:** Refusing to ambush misled dockworkers in cold blood, Alaric steps out openly onto the flat mid-river granite ledge—unhelmeted, his deep-blue silver-winged shield slung low—with **Vaelor** rising slowly onto the ridge rock beside him, towering sapphire silhouette framing the morning mist while **Lirien** signals the hidden riverbank archers to hold every bowstring slack.
  3. **Reading the Ledger Aloud:** Across the echoing water, Alaric raises Master Gervase's **stolen private ledger** and calls out line by line—naming the silver wages paid to Port Merrick mercenaries, the pine-pitch burned inside the Company's own logging barges, and Halstead's unlawful arrest—urging the misled sailors and woodcutters on the oars to lay down their poles and hear the truth.
  4. **Enemy Counter-Move (Gervase Snaps the Truce):** Murmurs ripple down the deck benches as poles falter and two matchlock gunners lower their barrels. Seeing his mutiny-prone crew waver, **Master Gervase** snatches a pistol-match from his bodyguard and fires a roaring lead shot straight across Alaric's rock ledge—screaming at the Mercenary Captain to open full mortar and matchlock fire and ram straight through to the village beach. As gray black-powder smoke blooms over the water, the lead armored barge surges straight over Halstead's concealed log-boom.
- **Tactical / Cultural / Thematic Beats:**
  - **Earned Climax Tension:** Alaric tries truth *first* at real personal risk, proving the **Commandment** (*"Hear both sides before you draw steel"*) and giving ordinary Company sailors a moral choice before violence begins.
  - **Black-Powder Atmosphere (`~35%` dialogue):** Smell of sulfur, snapping slow-match cords, ringing echoes off river-stone—ending cleanly as the truce breaks and the barge commits into the trap.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_armored_barges_mist.jpg | Wide dramatic painterly high-fantasy RPG illustration of two heavy flat-bottomed oak armored river-barges poling out of swirling dawn mist around a pine-walled river bend, lined with iron-strapped prows, matchlock gunners with glowing slow-match cords, and brass deck mortars, no text]`
  - `[IMG: ch08_rock_ledge_challenge.jpg | Iconic heroic RPG oil painting of Alaric standing openly on a flat mid-river granite ledge beside towering sapphire-blue dragon Vaelor, holding aloft Master Gervase's open brass-clasped ledger across the misty river channel while Lirien signals hidden shoreline archers to hold fire, no text]`
  - `[IMG: ch08_gervase_breaks_truce.jpg | Tense turning-point RPG painting from the lead barge's sandbagged bulwark as velvet-clad Master Gervase fires a smoking flint-and-match shot toward the mid-river rock while startled Company oarsmen look between him and Alaric through drifting gray powder smoke, no text]`

---

### Chapter 9: The Breaking of the Boom
- **Target Words:** `1,200 words` *(Climax Part II — Unhurried Three-Front River Battle)*
- **Locations:**
  - **Submerged Boom Shoal & Stranded Barge Decks:** Churning white eddy around the wedged timber-boom, smoke-veiled mid-channel currents, willow-reinforced clay banks, and the slick sandbagged timber planks of Gervase's flagship barge.
- **Relevant Characters:**
  - **Alaric** — Boards the stranded flagship alongside Halstead and Tahoe; duels the iron-armored Mercenary Captain cleanly without descending into slaughter.
  - **Vaelor** — Threads narrow pine-canopy gaps through drifting mortar smoke to disarm the heavy brass ordnance without roasting deceived crews.
  - **Lirien** — Anchors the riverbank defense with living willow-roots and directs water-dousing canoe surges.
  - **Tahoe & Confederacy Canoe-Teams** — Dart through blind eddies to sever tow-cables and soak black-powder kegs and match-pans.
  - **Captain Halstead** — Locks the boom-capstan and fights deck-to-deck to reclaim lawful command from Gervase's mercenaries.
  - **Master Gervase & Mercenary Captain** — Cornered behind failing powder and splintered bulwarks until their own misled sailors lower the Company pennant.
- **Key Events:**
  1. **Impact on the Boom:** Driven forward at full pole-stroke, the lead armored barge grinds hard onto Halstead's submerged greased **timber-boom**—tilting sideways as water surges over its port gunwale. Instantly, **Lirien** presses her palms into the living **willow-barriers** along the bank, locking flexible green roots around the grounded barge's stern-rudder so it cannot back clear, while **Tahoe** and six birchbark **canoe-teams** dart out from river eddies to sever tow-ropes and hurl buckets of cold river water across open matchlock priming pans and sputtering black-powder fuses.
  2. **Smoke, Canopy & the Mortar Snatch:** On the second trailing barge, Gervase's Mercenary Captain orders the brass mortar crew to swing wide and shell Cedar-Bend's longhouses anyway. Banking tightly through thirty-foot pine gaps and choking gray black-powder haze, **Vaelor** dives low *without* broad flame—enduring stray wet-sputtering musket balls off his sapphire shoulder scales—and sinks his talons cleanly around the hot **brass mortar barrel**, wrenching it off its oak carriage and dropping it into deep mid-channel silt rather than incinerating dozens of deceived harbor hands.
  3. **Boarding & the Flagship Duel:** Seeing the mortar silenced and their canoes swarming the rudder, **Alaric**, **Captain Halstead**, and **Tahoe** leap onto the tilted flagship barge over locked grapple-planks. Halstead rallies wavering dockworkers back behind the cargo crates while Alaric faces **Gervase's Mercenary Captain** across rain-slick timber planks: the veteran mercenary's heavy broadsword drives Alaric hard against a stacked powder crate, cracking timber beside his ribs before Alaric catches his balance on a coiled hemp hawser, parries an overhead chop cleanly with the *Sword of the Dawn*, and snaps the captain's wrist-guard flat to disarm him at blade-point.
  4. **The Hauling Down of the Pennant:** Cornered against the stern tiller with his mercenary captain disarmed, his mortar drowned, and his own forged ledger exposed on deck, **Master Gervase** shrieks for his remaining matchlock men to shoot the Dragon Rider down. Instead, soaked, powder-stained Port Merrick sailors step forward, knock the last smoldering match-cords into the bilge, and haul Gervase's private crimson Company pennant down from the stern-staff—surrendering cleanly to Halstead and Alaric.
- **Tactical / Cultural / Thematic Beats:**
  - **Unhurried Three-Front Choreography:** Distinct, tactile phases—boom grounding + canoe water-dousing (`Lirien`/`Tahoe`), precision aerial mortar-disarming (`Vaelor`), and gritty plank-footwork sword duel (`Alaric`/`Halstead`)—never compressed into summary prose.
  - **Mercy & Distinction (`~30%` dialogue):** Proves the **Message** through restraint: separating greedy profiteers from deceived working sailors saves both Cedar-Bend and Port Merrick's future peace.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_boom_and_canoes.jpg | High-energy painterly high-fantasy RPG combat plate of a tilting oak armored barge wedged atop a submerged river timber-boom as living green willow roots curl around its stern rudder under Lirien's hand and agile Confederacy birchbark canoes surge through white eddies to douse smoking black-powder fuses and matchlock pans with river water, no text]`
  - `[IMG: ch09_mortar_snatch.jpg | Monumental painterly RPG action painting of sapphire dragon Vaelor banking skillfully between tall shoreline pine crowns through drifting gray black-powder smoke, wrenching a heavy brass mortar barrel off a river-barge deck in his talons to drop it into deep water without breathing fire on the crew, no text]`
  - `[IMG: ch09_flagship_deck_duel.jpg | Intense close-quarters RPG oil painting on the wet tilted deck of the stranded flagship barge, Alaric parrying an iron-armored mercenary captain's heavy broadsword with the Sword of the Dawn beside sandbags and damp powder kegs while Captain Halstead and Tahoe hold the companionway behind him, no text]`
  - `[IMG: ch09_pennant_hauled_down.jpg | Dramatic turning-point RPG scene on the smoky barge stern as soaked Port Merrick sailors haul down Master Gervase's crimson Company pennant in surrender while the disheveled velvet-clad factor backs against the tiller before Alaric, Halstead, and Tahoe, no text]`

---

### Chapter 10: The Two-Wing Treaty Belt
- **Target Words:** `900 words`
- **Locations:**
  - **Sunlit Cedar-Bend Council Clearing & Restored Riverbank:** Golden late-afternoon shafts slanting through ancient pines over quiet river bends, smoking hearths, and bare lower clay slopes already staked for replanting.
  - **Port Merrick Outer Bay & Western Horizon:** Calm harbor swells where *The Western Gull* weighs anchor under fair eastward winds.
- **Relevant Characters:**
  - **Alaric & Lirien** — Witnessing and binding the treaty as honored equals rather than imperial judges; Lirien commits Valley forestry wisdom to help restore the lower clear-cut banks.
  - **Vaelor** — Honored peacefully by Confederacy children and elders alike; takes wing cleanly beside *The Western Gull*'s sails at departure.
  - **Kestrel-Speaker & Tahoe** — Weaving and presenting the **Two-Wing Treaty Belt**; Tahoe accepts stewardship as river liaison between Cedar-Bend and Port Merrick.
  - **Captain Halstead & Settler Representatives** — Halstead takes lawful charge of remanding Master Gervase and his mercenary ringleaders eastward for trial, while ordinary Port Merrick loggers pledge restitution and watershed restoration.
- **Key Events:**
  1. **One Council Fire:** Under warm golden afternoon light in Cedar-Bend's great clearing, surviving Port Merrick settlers, *Western Gull* sailors, Dragon Riders, and Confederacy elders gather around a single unguarded council fire—laying down axes, matchlocks, and swords outside the circle.
  2. **Lawful Restitution & Watershed Healing:** **Captain Halstead** formally places **Master Gervase** and his mercenary ringleaders under irons aboard *The Western Gull* to face lawful maritime restitution before the eastern ports, bearing the damning factor ledger. Meanwhile, Port Merrick's chastened timber hands pledge to obey Confederacy boundary stones, respect seasonal salmon runs, and join **Lirien** and **Tahoe** in staking willow slips and cedar seedlings across the scarred lower cut-banks.
  3. **The Two-Wing Treaty Belt:** Stepping before the whole assembly, **Kestrel-Speaker** holds up the newly finished **Two-Wing Treaty Belt**—two parallel rivers of gleaming white river-shell woven side by side across deep indigo cedar-cord without crossing or crushing one another—symbolizing two sovereign nations traveling parallel waters in peace. Alaric, Lirien, and Kestrel-Speaker clasp hands over the belt before open witnesses.
  4. **Eastward Sails:** Days later at Port Merrick's quiet quay, Halstead orders the capstan raised aboard *The Western Gull*. Standing beside the aft rail as lateen and square sails catch a clean ocean wind, Alaric and Lirien watch **Tahoe** raise a peeled ash-branch salute from the distant bluff while **Vaelor** climbs in wide sapphire spirals above their masts toward the eastern horizon—carrying proof that knighthood belongs to justice wherever the sea runs.
- **Tactical / Cultural / Thematic Beats:**
  - **Thematic Resolution:** Closes the **Commandment**, **Metaphysical Rule**, and **Message** in concrete civic action—prisoner remand by law, ecological riverbank replanting, and parallel-sovereignty treaty law rather than conquest or colonial protectorate.
  - **Series Continuity (`~35%` dialogue):** Cleanly returns Alaric, Lirien, Vaelor, and Halstead eastward aboard *The Western Gull*, keeping `knowledge/` free of unapproved foreign-base overreach.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch10_restoring_watershed.jpg | Hopeful golden-afternoon painterly RPG scene along the scarred lower riverbank as Lirien, young scout Tahoe, and chastened Port Merrick woodcutters plant willow stakes and cedar saplings together beside clear flowing salmon pools while Vaelor rests calmly on the far gravel spit, no text]`
  - `[IMG: ch10_two_wing_treaty_belt.jpg | Luminous ceremonial RPG oil painting inside the sunlit Cedar-Bend clearing as Elder Kestrel-Speaker, Alaric, and Lirien clasp hands over the newly woven Two-Wing Treaty Belt of parallel white river-shell rows on indigo cedar-cord before watching Confederacy clans and honest Port Merrick sailors around one council fire, no text]`
  - `[IMG: ch10_caravel_return_voyage.jpg | Sweeping triumphant closing painterly seascape of Captain Halstead's three-masted caravel sailing eastward out of Port Merrick bay across sunlit western ocean swells, Alaric and Lirien standing at the stern rail beside Halstead while sapphire dragon Vaelor circles high in golden clouds above the canvas sails, no text]`

---

## Word Budget & Plate Count Summary

| Chapter | Title | Role / Pace | Target Words | Plates |
|---|---|---|---:|---:|
| **Ch 1** | *The Western Charter* | Ocean Landfall & Port Merrick Hook | `800` | `3` |
| **Ch 2** | *The Scarred Watershed* | Forestry Forensics & Canopy Limits | `850` | `3` |
| **Ch 3** | *The Ash-Branch Parley* | Unarmed Truce & Diplomacy Reversal | `850` | `3` |
| **Ch 4** | *The Great Cedar Council* | Longhouse Law & Treaty-Belt Proof | `950` | `3` |
| **Ch 5** | *The Skirmish at Twin Rapids* | First Tactical Clash (Chute & Vertical Stall) | `1,000` | `3` |
| **Ch 6** | *Locked Gates at Port Merrick* | Harbor Infiltration & Ledger Rescue | `850` | `3` |
| **Ch 7** | *Canopy and Current* | Joint River-Boom & Willow Engineering | `850` | `3` |
| **Ch 8** | *The Iron Barges at Cedar Bend* | Climax Part I (Ledger Challenge & Truce Break) | `1,000` | `3` |
| **Ch 9** | *The Breaking of the Boom* | Climax Part II (Unhurried 3-Front River Battle) | `1,200` | `4` |
| **Ch 10** | *The Two-Wing Treaty Belt* | Watershed Healing, Covenant & Return Voyage | `900` | `3` |
| **Total** | **10 Chapters** | **`heroic-saga` (Frontier Diplomacy & Maritime)** | **`9,250`** *(~9,200 budget)* | **`31`** |

---

## Level 2 Review Checklist (`reviewer`)

- [x] **Locked Continuity & Reversal Integrity:**
  - [x] Title is *Valley of Dragons VIII: Beyond the Western Sea* (`heroic-saga`, `10` chapters, `9,250` exact word sum matching the `~9,200` outline budget).
  - [x] **Lirien** continuity preserved as an elven **plantsmith-envoy** (`knowledge/` `elven-society` / `plantsmithing` lineage) across Chapters 1–10 with zero Cathar/crusade or recycled Elven high-citadel tropes.
  - [x] **Matchlock gunners**, slow-match cords, black-powder mortars, and flat-bottomed **armored river-barges** integrated authentically with grounded water/canopy counter-tactics in Chapters 5, 6, 8, and 9.
  - [x] **Indigenous Confederacy diplomacy reversal** delivered cleanly (refusing dragonfire on hearsay, unarmed ash-branch parley, shell treaty-belt law, false-flag forensic proof, and equal parallel sovereignty).
  - [x] **Captain Halstead's caravel** (*The Western Gull*) carries coastal/ocean-going visual realism from Ch 1 landfall through Ch 6 brig rescue to Ch 10 prisoner remand and return voyage.
- [x] **Structural & Art Cue Completeness:**
  - [x] Non-canonical blueprint status header, concise **Visual Lock Summary**, `enemy_metadata.json` hook notes (`skip` locked + optional non-supernatural references), and summary tables included.
  - [x] Every chapter (`1–10`) explicitly lists `Target Words`, `Locations`, `Relevant Characters`, `Key Events` (diplomatic reversal, tactical counter-moves, cross-ocean/river logistics), `Tactical / Cultural / Thematic Beats`, and `3–4` unique lowercase `[IMG: chNN_slug.jpg | ..., no text]` cues (`31` total, zero duplicates).
- [x] **Canon & Strict Privacy Gate:**
  - [x] Zero continuity contradictions against `knowledge/universes/valley-of-dragons/` (`alaric`, `vaelor`, `dragon-rider-knights`, `human-river-cities`, `elven-society`, `plantsmithing`, `dragon-rider-bond`).
  - [x] Zero emails, local user paths, tokens, or Drive URLs anywhere in the document.

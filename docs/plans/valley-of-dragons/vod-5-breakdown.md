# Valley of Dragons V: Sons of the Fjords — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (Gate G2 breakdown before Level 3 prose).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer` · **Series:** `Valley of Dragons` (Book V, folder `Valley_of_Dragons/Sons_of_the_Fjords`)  
> **Preset & Budget:** `heroic-saga` · `10` chapters · `~9,100` target words (`30` scene plates) · 3rd person accessible heroic-maritime tone

---

## Locked Gate #2A Decisions & Canon Alignment

- **Official Title:** *Valley of Dragons V: Sons of the Fjords*
- **Divine Reward (Bridging to Book VI):** **Gjallarhorn of the Drakkar**, bestowed by **Njörðr** (Lord of Sea and Winds) in Chapter 10—an enchanted bronze-and-driftwood horn-figurehead mounted on the *drakkar*'s prow that reads storms and grants steady favorable winds across northern and southern seas (directly enabling the long-range ocean voyage of *Valley of Dragons VI: Island of Pirates*).
- **Dragon Roster:** **Vaelor flies solo** as the expedition's sole dragon. **Caradoc** sails shipboard aboard the *drakkar* as shield-wall and boarding commander while his unnamed blue dragon remains in the Valley alongside Gawain (`Alderyth`) and Percival (`Mythral`) to hold the home watch.
- **Freyja Continuity (`freyja`):** Fjordfolk refer to **Freyja** colloquially as the **"Winter Witch"**—remembering how her frost-host marched south and dissolved in thaw (`post_defeat_status: "unresolved"` preserved strictly; no unauthorized death or origin canon added), leaving her northern jarl-clients disgraced.
- **Consistent Sea-Monster Name:** **`Fjord Sea-Serpent`** across all chapters, cues, and combat hooks (resolving any earlier outline slash-label).

---

## Visual Lock Summary (`Illustrator` Reference)

Painterly high-fantasy RPG oil illustration throughout: crisp silhouettes, authentic steel, chainmail, boiled leather, wool, tarred oak, and rough granite under dramatic chiaroscuro (amber torch/hearth/firelight against slate-blue sea fog, glacial twilight, or crisp northern dawn). **No lettering, signatures, watermarks, or modern objects.**

| Subject | Locked Visual Design |
|---|---|
| **Alaric** | Lean, square-jawed adult human knight, short brown hair, light stubble, worn silver plate over mail, dark leather cloak with coarse sea-wool collar, Order's small red dragon badge on armor, crossguard sword (*Sword of the Dawn* sheathed at hip), deep-blue personal shield bearing one silver dragon wing above one silver wavy bar. |
| **Vaelor** | Lean sapphire-blue dragon, blue eyes, swept horns, two broad leathery wings with darker blue membranes, long tapered tail, warm orange fire where called for, dark leather saddle. **Sole dragon in all northern scenes.** |
| **Caradoc** | Stocky adult human knight, close dark curls, short dark beard, worn silver plate and oiled dark leather, round northern wood-and-iron shield when shipboard; always on deck or on foot (his unnamed blue dragon stays in the Valley). |
| **Halvar, Snorri & Astrid** | **Halvar** (skipper/navigator): weathered face, salt-streaked blond-gray braid, boiled leather coat over gray wool, bronze belt-knife. **Snorri** (gaunt oarsman): patched dark-brown wool, tarred leather apron. **Astrid** (sail-trimmer/shieldmaiden): tall, braided auburn hair, mail shirt over sea-green wool kirtle, ash-wood spear. |
| **Northern Jarls, Elders & Skalds** | **Jarl Hrolf Iron-Tide**: heavy blackened lamellar scale, fur-trimmed slate cloak, iron-rimmed round shield, bronze-bound blood-horn. **Mord the Pale** (seer): ash-gray sealskin, bone staves. **Law-Speaker Gunnar & Elders**: indigo or undyed wool tunics, silver arm-rings, whalebone seals. **Old Sigrid**: blind net-mender in weathered homespun wool shawl holding a bone net-needle. |
| **The *Drakkar* (*Sea-Wolf*)** | Clinker-built dark-oak Viking longship (`~60 ft`), shallow draft, bare sweeping prow (until the carved bronze-and-driftwood **Gjallarhorn** figurehead is mounted in Ch. 10), single square rust-and-cream striped waterproofed wool sail, tarred hemp rigging, painted round shields along gunwales, oars, water casks, and cargo chests amidships. |
| **Fjord Architecture & Sites** | Steep charcoal-granite sea walls streaked with snow and waterfalls; turf-roofed timber longhouses, driftwood drying racks, moss-grown basalt standing stones, boulder-ringed *Thing* assembly hills, square-cut dwarven sea-mine basalt arches with bronze sluice-gears, and towering sea-stacks framing Serpent Sound. |
| **Relics & Mythic Enemies** | **Amber Compass** (honey-amber sunstone in bronze gimbal); **Oath-Ring of Tides** (braided silver-and-whalebone arm-ring); **Storm-Chain Anchor** (rune-etched dwarven sea-iron grapnel). **Barrow-Draugr Captain** (frost-rimed mail, bone helm, pale cold-blue eye-glow); **Tunnel Stone-Troll** (craggy mossy basalt hulk); **Fjord Sea-Serpent** (colossal slate-blue armored coils, barnacle-crusted dorsal ridge, finned head, boiling brine). |

---

## Combat Hook Notes (`enemy_metadata.json` — `music-games` Reference)

If `enemy_metadata.json` is enabled at Gate G5, bind these **3** mythic boss encounters to the invariant 10-node Magic Circle (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`):

| Plate Key | Enemy Name | `magicType` | `physicality` | Encounter Role |
|---|---|---|---|---|
| `images/ch04_draugr_ambush.jpg` | `Barrow-Draugr Captain` | `["Undead", "Darkness"]` | `Medium` | Mist-Ness burial-mound guardian protecting the **Oath-Ring of Tides**. |
| `images/ch06_tunnel_stone_troll.jpg` | `Tunnel Stone-Troll` | `"Earth"` | `Heavy` | Awakened guardian of the flooded dwarven sea-mine guarding the **Storm-Chain Anchor**. |
| `images/ch09_vaelor_vs_serpent.jpg` | `Fjord Sea-Serpent` | `["Water", "Storm"]` | `Heavy` | Colossal abyssal beast roused by Jarl Hrolf's blood-horn in Serpent Sound. |

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Broken Oar Envoy
- **Target Words:** `800 words`
- **Locations:**
  - **Castle Tarn's Great Hall & Landing Yard:** Weathered gray mountain stone courses, dark timber rafters smelling of pine smoke, spring snow lingering in shadowed corners beside the dusty dragon yard.
  - **Northern Sea-Reach Cove (Frost-Mouth):** Cold slate shingle beach beyond the Valley's northern border ridges, screeching gulls, salt wind, and a dark-oak *drakkar* straining against hemp anchor-lines.
- **Relevant Characters:**
  - **Alaric** — Paladin of the Order; balances the Valley's peace against the duty to answer distant distress in good faith.
  - **Vaelor** — Sapphire-blue dragon; perceptive and calm, eager to stretch wings north after quiet garrison months.
  - **Caradoc** — Stocky veteran knight; volunteers to sail aboard the *drakkar* while leaving his unnamed blue dragon to bolster Gawain and Percival's Valley watch.
  - **Torstein** — Battered elderly fjord trader bearing a cracked oar-blade and a carved whalebone *Thing* seal; desperate yet proud.
  - **Halvar** — Hesitant fjord navigator and skipper of the *Sea-Wolf*; suspicious of armored knights and worried that a southern dragon will frighten northern villages into Hrolf's arms.
- **Key Events:**
  1. **The Envoy's Arrival:** Torstein limps into Castle Tarn's hall bearing a split oak oar and a carved whalebone seal from northern elders, describing how **Jarl Hrolf Iron-Tide** is raiding coastal creeks for three ancient sea-shrine relics meant to wake a bound serpent and cow the fjords.
  2. **The Winter Witch's Shadow:** Torstein recalls that northern skalds still sing of the Dragon Riders who broke the **Winter Witch** (the fjordfolk's colloquial name for **Freyja**, whose defeat and vanishing in southern thaw disgraced the northern jarls who had followed her). Hrolf now claims the old gods abandoned the weak and only iron rule endures.
  3. **Council & Roster Lock:** Alaric, Caradoc, Gawain, and Percival agree the Valley cannot spare two dragons. Alaric and **Vaelor** will lead the northern mission alongside **Caradoc** (fighting shipboard) and two trusted Valley men-at-arms, **Owen** and **Rowan**, while Gawain (`Alderyth`), Percival (`Mythral`), and Caradoc's blue dragon guard the Valley.
  4. **Boarding the *Sea-Wolf*:** Crossing the northern ridge to Frost-Mouth Cove, the Riders meet **Halvar**, skipper of the chartered *drakkar* *Sea-Wolf*. Halvar agrees to pilot them for fair silver only after inspecting their minimal gear—refusing to raise any southern banner over his prow until they prove they know how to live by sea-law.
  5. **Resource Ledger (Departure):** `Silver Pouch: 120 marks` · `Salted Pork & Barley Casks: 14 days (for 6)` · `Fresh Water: 4 barrels` · `Spare Oak Planks: 2` · `Hemp Rope: 2 coils` · `Relics: 0/3`.
- **Tactical / Cultural / Thematic Beats:**
  - **Strategic Restraint:** Leaving Caradoc's dragon behind establishes real stakes—Vaelor must scout and fight alone in unfamiliar sea-cliffs, while Caradoc grounds the crew's shipboard discipline.
  - **Northern Suspicion:** To fjordfolk scarred by raids and the Winter Witch's war, an armed knight and a flying dragon look like conquerors until proven otherwise.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_castle_tarn_envoy.jpg | Painterly high-fantasy RPG illustration inside Castle Tarn's torchlit gray stone hall as Alaric in worn silver plate with the red dragon badge receives a carved whalebone seal from a salt-stained elderly northern trader holding a broken oak oar, Caradoc standing beside a wooden map table, warm amber firelight against slate shadow, no text]`
  - `[IMG: ch01_harbor_departure.jpg | Wide dramatic fantasy painting of a dark-oak Viking drakkar longship with striped rust-and-cream wool sail moored in a misty northern shingle cove beneath snow-dusted cliffs, Alaric and Caradoc boarding with sea chests while sapphire-blue dragon Vaelor launches upward into pale dawn clouds, no text]`

---

### Chapter 2: Aboard the Sea-Wolf
- **Target Words:** `850 words`
- **Locations:**
  - **Open Northern Reach & Outer Skerries:** Choppy iron-gray swells, bitter spray over low gunwales, towering basalt stacks veiled in cold mist.
  - **Skaldhaven:** A tight horseshoe harbor ringed by turf-roofed timber boathouses, smoky fish-curing sheds, stacked pine timber, and wool-drying racks under sheer dark cliffs.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Learning shipboard humility; Vaelor perches on an outer sea-stack outside harbor sightlines so villagers do not panic, yet his passing shadow still sparks fear.
  - **Halvar** — Strict sea-master; drills the knights in bailing, oar-stroke cadence, and wool-sail trimming.
  - **Snorri** — Gaunt, cynical Skaldhaven oarsman willing to row for silver, skeptical of knightly vows.
  - **Astrid** — Sharp-eyed fisher-warrior and sail-trimmer seeking word of her missing kin after Hrolf's coastal raids.
  - **Old Sigrid** — Blind Skaldhaven net-mender and skald who tests Alaric's intent by touch and voice.
- **Key Events:**
  1. **Life on the Open Deck:** Two days out, icy cross-seas soak the waist of the *Sea-Wolf*. Caradoc and the Valley men take turns at the bailing-buckets and sweeps alongside Halvar, learning how shallow-draft hulls demand balanced weight and strict rationing of dried cod, hard barley-bread, and fresh water.
  2. **Shadow Over Skaldhaven:** Approaching Skaldhaven at dusk for timber and oarsmen, Vaelor glides low to spot submerged reefs; villagers spot his blue silhouette, blow alarm-horns, and rush to bar the jetty with fish-spears.
  3. **Fair Dealing Under Suspicion:** Alaric halts the oars outside spear-range, sends Vaelor to roost on a distant sea-stack, and walks the pier empty-handed with silver weighed openly on a brass balance. He pays full winter price for seasoned pine planks, spun lanolin-rich wool for storm-ropes, and salt-fish, winning **Snorri** and **Astrid** to sign the oar-bench.
  4. **The Blind Elder's Warning:** While mending nets by the dock fire, **Old Sigrid** feels the nicks on Alaric's mail and warns him that **Njörðr** watches every keel in the fjords: *"A dragon's fire can sink a fleet, southern knight—yet the gods of sea and sky weigh not what a crew takes, but what they refuse to steal."*
  5. **Resource Ledger (Leaving Skaldhaven):** `Silver: 85 marks (-35)` · `Rations: 16 days (re-provisioned dried cod/mutton, now 8 crew)` · `Water: 6 barrels` · `Seasoned Pine Planks: 6 (+4)` · `Lanolin Wool Rope & Sailcloth: 4 coils / 2 bolts` · `Crew: 8 (+Snorri, +Astrid)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Wool & Timber Craft:** Explains why northern crews prize greasy unwashed sheep's wool (sheds salt spray without rotting) and flexible seasoned pine planks for clinker hull patches.
  - **Thematic Seed:** Old Sigrid articulates the **Metaphysical Rule** before the crew faces real scarcity in Chapter 3.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_fjord_arrival.jpg | Painterly high-fantasy RPG scene from the deck of a rolling oak drakkar cutting through iron-gray swells between steep snow-streaked granite fjord walls, Caradoc and Valley knights bailing water alongside Halvar at the steering-oar while sapphire Vaelor banks high through sea mist, no text]`
  - `[IMG: ch02_skaldhaven_trade.jpg | Medium atmospheric painting on a timber pier at Skaldhaven beside turf-roofed boathouses and fish-drying racks, Alaric in a dark sea-cloak weighing silver coins fairly with wary fjord merchants as coils of raw wool rope and pine planks are loaded, warm lantern light in evening fog, no text]`
  - `[IMG: ch02_elder_warning.jpg | Intimate character-focused RPG illustration by a glowing peat fire outside a smoke-stained timber shed, blind elderly skald Sigrid in homespun wool holding a bone net-needle while speaking earnestly to Alaric and Astrid, dramatic amber-and-slate chiaroscuro, no text]`

---

### Chapter 3: The Sacked Creek and the First Choice
- **Target Words:** `850 words`
- **Locations:**
  - **Kaldvik (Sacked Creek):** A narrow shingle inlet strewn with charred oar-blades, collapsed driftwood drying frames, and low turf boathouses dripping with sleet; beyond a tidal basalt arch lies a booming sea-cave.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Tested by genuine shortage and crew pressure; chooses stewardship over expediency.
  - **Snorri** — Voice of pragmatic desperation; urges seizing hidden village stores to save the ship.
  - **Astrid & Halvar** — Watch Alaric's decision silently; this moment decides whether they follow him out of loyalty or only for silver.
  - **Yrsa & Leif** — Elderly Kaldvik fisherwoman and her young grandson clinging to survival after Hrolf's raid.
- **Key Events:**
  1. **Ashes at Kaldvik:** Following Halvar's whalebone rune-chart into Kaldvik, the crew finds Hrolf's raiders came three days prior—burning the fishing skiffs, smashing the drying racks, and carrying off able-bodied folk. Half-starved survivors emerge trembling from turf huts.
  2. **The Scarcity Dilemma:** Checking the *Sea-Wolf*'s hold after a rough night crossing reveals a split brine-cask has spoiled a third of their salted meat while cold squalls gather outside the creek. Discovering a hidden stone pit holding dried mutton and iron boat-nails, **Snorri** draws his knife and urges Alaric to requisition it by right of arms.
  3. **Spared, Mended, Honored:** Alaric orders Snorri to sheath his steel. Instead of taking, Alaric divides half the *Sea-Wolf*'s remaining barley and salt-fish with **Yrsa** and the survivors, directs **Vaelor** to breathe gentle controlled warmth over the soaked driftwood piles and drive off prowling coastal frost-wolves along the ridge, and sets Caradoc and the crew to rebuild the village's drying frame with their own spare pine and nails.
  4. **The First Favor & First Relic:** As the last frame beam locks into place, the howling onshore gale abruptly shifts into a clean, steady tailwind—an unmistakable sign of **Njörðr's favor**. Grateful and astonished, **Yrsa** sends **Leif** to guide Alaric into the receding tide-cave, where they recover the first relic from an old sea-shrine niche: the **Amber Compass**, and Yrsa vows to send word of their honor upriver to Ironbay.
  5. **Resource Ledger (Leaving Kaldvik):** `Silver: 85 marks` · `Rations: 7 days (-9 days shared/spoiled)` · `Pine Planks: 3 (-3 used on village frames)` · `Nails/Pitch: low` · `Relics: 1/3 (Amber Compass)` · `Divine Favor: +1 (Steady Tailwind)`.
- **Tactical / Cultural / Thematic Beats:**
  - **The Moral Spine in Action:** Proves *"Keep faith on every shore"* under genuine logistical pain—giving up scarce rations and repair planks makes the next leg harder, not easier, earning both divine favor and human witnesses.
  - **Dragon Restraint:** Vaelor acts as guardian and hearth-flame rather than conqueror, easing the villagers' terror of dragons.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_sacked_creek.jpg | Bleak painterly fantasy landscape of a burned northern fishing creek under sleet-heavy clouds, charred boat timbers along gray shingle, low turf-roofed huts, and the Sea-Wolf easing cautiously past rocky jaws, no text]`
  - `[IMG: ch03_sharing_rations.jpg | Grounded RPG scene inside a wrecked driftwood yard as Alaric hands a sack of barley and salted fish to elderly fisherwoman Yrsa and young Leif while Caradoc and Astrid hammer fresh pine beams onto a broken drying rack and Snorri watches in reluctant thought, sapphire Vaelor warming damp wood with a gentle ember-breath in the background, no text]`
  - `[IMG: ch03_amber_compass.jpg | Dramatic chiaroscuro close-up illustration inside a glistening tidal sea-cave at low water, Alaric lifting the glowing honey-amber sunstone gimballed in ancient green-patinated bronze from a carved stone niche as sunlight pierces the cave mouth, no text]`

---

### Chapter 4: The Standing Stones of Mist-Ness *(Protected Tactical Budget)*
- **Target Words:** `1,000 words`
- **Locations:**
  - **Mist-Ness Promontory & Cove:** A razor-backed headland ringed by twelve towering mossy basalt standing stones above sheer 300-foot sea-cliffs, choked by pea-soup sea-fog; below lies a narrow cove bottlenecked by razor reefs and a hidden back-channel.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Co-commanding a tight dismounted shield-wall on unfamiliar cliffside turf when aerial support is crippled.
  - **Vaelor** — Battling blind fog and violent cliff-face downdrafts; unable to burn freely near the sacred fragile stones without shattering the rune-altar.
  - **Barrow-Draugr Captain & Undead Retainers** — Frost-rimed ancient oath-breakers guarding the central rune-altar (`Undead`/`Darkness`).
  - **Hrolf's Vanguard Longship Crew** — Opportunistic raiders blocking the cove mouth to trap the Riders in the dark.
- **Key Events:**
  1. **Blind Fog & Downdrafts:** Guided by the Amber Compass needle toward Mist-Ness, the *Sea-Wolf* anchors in a tight cove just as heavy sea-fog swallows the headland. **Vaelor** climbs to scout, only to be battered back toward the cliff-edge by freezing updrafts and blind white mist—forced to perch near the outer stone circle where reckless fire could crack the ancient rune-pillars.
  2. **Awakening at the Altar:** As Alaric, Caradoc, Astrid, and Owen reach the central flat rune-slab bearing the **Oath-Ring of Tides**, frost creeps across the heather. A towering **Barrow-Draugr Captain** and six frost-rimed draugr warriors claw free from sunken barrow-slabs, silent and relentless.
  3. **Enemy Counter-Move (Double Trap):** While Alaric's small shield-line holds the inner ring against freezing axe-blows, signal horns boom from the water below—Hrolf's vanguard longship has slipped into the cove mouth, cutting off the *Sea-Wolf*'s straight escape while draugr archers flank from the fog.
  4. **Tactical Pivot & Reef Escape:** Caradoc locks shields with Astrid and Owen to anchor the center against the **Barrow-Draugr Captain**; Alaric uses the *Sword of the Dawn*'s clean arc to shatter the Captain's frost-bound helm, while **Vaelor** dives low *without* broad flame—unleashing two thunderous wing-blasts and a focused roar across the barrow lip that hurls the flanking draugr back into the turf. Snatching the **Oath-Ring of Tides**, the Riders sprint down the cliff path as Halvar and Snorri pole the *Sea-Wolf* through a submerged reef back-channel—scraping oak planks along hidden teeth of rock to slip past Hrolf's blockade in the fog.
  5. **Resource Ledger (After Escape):** `Hull Status: Leaking port strake (needs oak ribs & pitch)` · `Rations: 5 days` · `Pine Planks: 1 (2 splintered on reef)` · `Relics: 2/3 (Amber Compass, Oath-Ring of Tides)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Terrain Constraints:** Mirrors *Clash Under the Mountain*'s tactical discipline—dragons are not effortless win-buttons; fog, downdrafts, and fragile sacred stonework force combined shield-wall and wing-pressure tactics.
  - **Physical Cost:** Escaping through the reef saves lives at the cost of bruised ribs and leaking hull seams, driving the mandatory repair stop in Chapter 5.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_mist_ness_stones.jpg | Atmospheric painterly fantasy scene of twelve towering moss-draped basalt standing stones atop a sheer cliff swallowed by swirling slate-blue sea-fog at twilight, Alaric and Caradoc advancing cautiously toward a rune-carved altar slab, no text]`
  - `[IMG: ch04_draugr_ambush.jpg | Dynamic high-fantasy RPG combat plate of Alaric with his blue-and-silver wing-and-wave shield and Caradoc holding a tight shield-line beside Astrid against a towering frost-rimed Barrow-Draugr Captain in rusted mail with pale cold-blue eye-glow rising from mossy barrows, no text]`
  - `[IMG: ch04_vaelor_wing_blast.jpg | Dramatic action painting of sapphire dragon Vaelor hovering just above jagged standing stones in dense fog, spreading massive dark-blue wings to unleash a gale-force wing-blast that scatters undead raiders without scorching the stone circle, no text]`
  - `[IMG: ch04_reef_escape.jpg | Tense maritime painting of the damaged oak drakkar Sea-Wolf scraping past foam-washed black reef fangs in thick night fog using long steering-poles while the silhouette of a larger enemy warship looms at the cove mouth behind them, no text]`

---

### Chapter 5: Wool, Timber, and the Thing of Ironbay
- **Target Words:** `850 words`
- **Locations:**
  - **Ironbay Harbor & Shipyards:** Bustling fjord market town built on stepped timber terraces; smells of boiling pine tar, oak shavings, brine, and lanolin from mounds of shorn sheep's wool along the quays.
  - **Ironbay *Thing* Mound:** A natural amphitheater of flat turf benches ringed by rune-carved boundary boulders overlooking the harbor, open to all free folk under law-speaker's staff.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Navigating Norse law rather than steel; defending their honor publicly before skeptical merchants and jarls.
  - **Law-Speaker Gunnar** — Stern, impartial presiding elder of Ironbay's *Thing*; respects custom, guest-right, and clean silver above threats.
  - **Ulf** — Jarl Hrolf's smooth-tongued envoy; demands the Riders be surrendered as "foreign dragon-sorcerers and grave-robbers."
  - **Captain Birgir & Four Veteran Shield-Bearers** — Honest Ironbay mariners swayed by witnesses rather than gold alone.
- **Key Events:**
  1. **Limping into Ironbay:** With Halvar and Snorri working the bailers non-stop, the *Sea-Wolf* crawls into Ironbay's shipyards. To afford oak ribs, hot pitch, tarred wool sailcloth, and four veteran shield-bearers, the crew has only salvaged silver arm-rings taken from the Mist-Ness draugr.
  2. **Purifying the Silver:** Before spending a single coin, Alaric refuses to pass tainted barrow-silver to honest shipwrights. Before **Law-Speaker Gunnar** and the harbor guild-masters, Alaric declares its origin openly, pays the shrine-tithe to cleanse any death-price under northern custom, and trades the remainder fairly for oak ribs, wool cordage, dried mutton, and four seasoned Ironbay shield-bearers.
  3. **Enemy Counter-Move (Hrolf's Envoy at the *Thing*):** Jarl Hrolf's longboat arrives flying the black iron banner. At the afternoon *Thing* assembly, **Ulf** accuses Alaric of bringing a southern war-beast (comparing Vaelor to the **Winter Witch's** old southern terrors) and raiding Mist-Ness, demanding Ironbay break guest-right and bind the strangers in chains.
  4. **Witnesses of Faith:** Before Alaric can even draw breath for a defense, a travel-muddy boatman arrives with word and tokens from **Yrsa of Kaldvik**—and Ironbay's own dock-smiths testify to Alaric's purified silver and fair contracts. **Gunnar** strikes his ash-staff against the law-stone, ruling Hrolf's demand unlawful under *Thing* guest-right, while **Captain Birgir** pledges his fast coastal longship to sail with them when the final relic is won.
  5. **Resource Ledger (Refit Complete):** `Silver: 45 marks (cleansed & traded)` · `Hull Status: Fully caulked & ribbed in seasoned oak` · `Rations & Water: 14 days (for 12)` · `Extra Wool Sailcloth & Pitch-Pots: stowed` · `Crew: 12 (+4 Ironbay shield-bearers)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Norse *Thing* Law & Guest-Right:** Shows civic law as a real shield when honored—corrupt warlords try to twist fear, but honest trade and lived deeds summon unexpected witnesses.
  - **Shipboard Craft:** Caulking clinker seams with spun wool dipped in hot pine-tar and fitting curved oak ribs (`knees`) turns the damaged boat back into a war-worthy vessel.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_ironbay_shipyard.jpg | Lively painterly RPG view of Ironbay's stepped timber docks piled with raw wool fleeces, stacked oak ribs, and steaming pitch cauldrons as shipwrights repair the Sea-Wolf's hull beside cold blue fjord waters, no text]`
  - `[IMG: ch05_purifying_silver.jpg | Medium indoor council painting in a smoky timber guild-hall where Alaric lays ancient silver arm-rings openly before stern Law-Speaker Gunnar and Ironbay merchants beside balance scales and glowing hearthlight, no text]`
  - `[IMG: ch05_ironbay_thing.jpg | Wide dramatic RPG illustration of an outdoor Norse Thing assembly on a boulder-ringed green hillside overlooking Ironbay harbor, Alaric and Halvar standing proudly before seated townsfolk as Hrolf's envoy in blackened mail points accusingly while a muddy messenger from Kaldvik steps forward, no text]`

---

### Chapter 6: Beneath the Drowned Dwarven Mine *(Protected Exploration Budget)*
- **Target Words:** `950 words`
- **Locations:**
  - **Volcanic Sea-Arch & Tide-Gate:** Black hexagonal basalt cliffs plunging straight into surging white surf; a square-cut dwarven arch half-swallowed at high tide.
  - **Drowned Dwarven Sea-Mine:** Flooded granite galleries, rusted bronze chain-winches, dry upper ore-carts, and an echoing vaulted sluice-chamber smelling of iron damp and sulfur.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Relying on dwarven tunnel lore learned alongside Khazad-Throm allies (*Book III*) to read chisel-marks, air-drafts, and braced timber arches.
  - **Vaelor** — Excluded by tight stone geometry; guards the outer sea-arch fiercely from the cliff ledge, anxious while separated from Alaric.
  - **Halvar & Astrid** — Navigating cold waist-deep sea-galleries by hooded oil-lantern and rope-line.
  - **Tunnel Stone-Troll** — Craggy basalt-hided subterranean guardian (`Earth`) roused by grinding bronze gears.
- **Key Events:**
  1. **Too Narrow for Wings:** Arriving at the volcanic ridge holding the third relic—the **Storm-Chain Anchor**—Alaric measures the low, square-cut dwarven portal. Vaelor's wingspan cannot enter; Alaric leaves his dragon on sentry duty over the outer arch and descends on foot with Caradoc, Halvar, Astrid, and two Ironbay shield-bearers.
  2. **Khazad-Throm Craft in the North:** Reading ancient dwarven tally-runes along the basalt walls (identical in lineage to Khazad-Throm stonework), Caradoc spots the counterweight sluice-mechanism and directs the crew to crank a rusted bronze gear-wheel—draining a flooded gallery long enough to cross to the central vault, though the grinding iron echoes deep into the rock.
  3. **Enemy Counter-Move (The Waking Stone-Troll):** As Alaric frees the heavy rune-etched **Storm-Chain Anchor** from its dry pedestal, slabs peel away from the rear wall—a colossal **Tunnel Stone-Troll** lurches forward, smashing a lantern-post and blocking the retreat ramp with its boulder-thick fists.
  4. **Chokepoint Collapse & Escape:** Swords bounce off the troll's granite hide. Remembering dwarven mining discipline, Alaric baits its charge under a rot-weakened ore-bracing arch while Caradoc and Halvar sever the main hemp tension-ropes with axe blows. Timber and loose slate crash down across the gallery throat, pinning the Stone-Troll behind rubble while the party scrambles out ahead of the rising tide—reuniting with an eager Vaelor at the cliff-arch just as dark sails appear far on the horizon.
  5. **Resource Ledger (All Relics Gathered):** `Silver: 45 marks` · `Rations: 12 days` · `Torch/Oil & Rope: 1 coil remaining` · `Relics: 3/3 (Amber Compass, Oath-Ring of Tides, Storm-Chain Anchor)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Cross-Book Worldbuilding:** Connects the Valley's Khazad-Throm alliance (*Book III*) organically to ancient northern sea-mines without breaking canon.
  - **Brains Over Brute Force:** Defeating an `Earth`-bound brute through structural observation (braced timber chokepoints) rather than magic or raw swordplay.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_drowned_mine_arch.jpg | Painterly high-fantasy RPG illustration of sapphire dragon Vaelor perched protectively on a black basalt sea-cliff ledge above foaming surf, watching Alaric and Caradoc descend by rope into a half-submerged square-cut dwarven mine arch, no text]`
  - `[IMG: ch06_sluice_chamber.jpg | Atmospheric subterranean painting inside a square-cut flooded dwarven gallery lit by warm hooded oil-lanterns, Caradoc and Halvar straining on a massive verdigris bronze sluice-wheel as water drains down carved stone channels, no text]`
  - `[IMG: ch06_tunnel_stone_troll.jpg | Dramatic RPG combat scene inside a timber-braced mine cavern as a colossal mossy basalt Tunnel Stone-Troll smashes forward through lantern light, Alaric gripping the rune-etched Storm-Chain Anchor while Caradoc axes a taut timber support rope to trigger a rockfall chokepoint, no text]`

---

### Chapter 7: The Storm of Broken Oaths
- **Target Words:** `800 words`
- **Locations:**
  - **Open Fjord Mouth & Razor Skerries:** Pitch-black afternoon sky choked with sleet, towering white-crested cross-waves, and jagged black needles of stone waiting leeward.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Tested to absolute exhaustion; Alaric refuses to jettison the sacred relics even to buy easy speed, while Vaelor risks wing-strain in hurricane gusts to tow the ship clear.
  - **Mord the Pale (off-deck threat)** — Jarl Hrolf's dark seer whose storm-chant turns the sky black behind them.
  - **Snorri** — Final moral test: panicked by the cracking mast, he reaches to heave the **Storm-Chain Anchor** overboard—only to be halted by Astrid and Alaric's calm nerve.
  - **Halvar & Crew** — Forged from paid oarsmen into a single brotherhood by shared rope-work and sail-mending.
- **Key Events:**
  1. **The Black Squall:** Hours from Serpent Sound, black cloud-walls swallow the sun as **Mord the Pale's** distant war-chant rides the wind. A freak cross-wave snaps the *Sea-Wolf*'s steering-oar shaft and rips the main rust-and-cream wool sail down its center seam, driving the crippled longship straight toward the Razor Skerries.
  2. **The Relic Temptation:** Water sloshes waist-deep over the cargo chests. Terrified, **Snorri** grabs the iron **Storm-Chain Anchor**, shouting that the cursed relics brought the storm and must be thrown to the waves to save their lives.
  3. **Holding Faith in the Gale:** Alaric steps into the spray beside Snorri, refusing to break faith with the villages and gods who trusted them: *"If we cast away what we swore to keep, we reach the shore as thieves—and no shore will shelter us."* He orders Caradoc and Halvar to lash a spare pine plank as an emergency jury-rudder and splice lanolin wool ropes to the prow-cleat.
  4. **The Tow & The Quiet Eye:** Descending through blinding sleet, **Vaelor** catches the heavy wool tow-line in his foreclaws and beats straight into the headwind—muscles trembling and wings torn by hail—dragging the *Sea-Wolf* three boat-lengths clear of the grinding reefs just as the storm breaks into a sudden, star-washed calm eye. Together on the wet deck, Snorri, Astrid, Caradoc, and Alaric stitch the torn wool sail by lantern-light, sealing true camaraderie before dawn.
  5. **Resource Ledger (Pre-Climax):** `Rations: 10 days` · `Wool Rope & Sailcloth: 1 spare patch left (main sail mended)` · `Vaelor Stamina: Strained (needs night rest)` · `Crew Morale: Unified Brotherhood`.
- **Tactical / Cultural / Thematic Beats:**
  - **Seamanship & Endurance:** Jury-rigging a broken steering-oar and stitching heavy wet wool canvas with sail-needles grounds the miracle in real maritime skill before Vaelor's heroic pull.
  - **Payoff of Snorri's Arc:** The cynical oarsman who urged stealing mutton in Ch. 3 and throwing away the anchor in Ch. 7 chooses to kneel beside the knights and stitch the sail, proving the **Message** without a single sermon.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_black_squall_tow.jpg | Epic dramatic fantasy painting of a towering black tempest over jagged coastal skerries, sapphire dragon Vaelor straining against hurricane sleet while gripping a taut wool tow-rope in his claws to haul the crippled oak drakkar Sea-Wolf clear of foaming white rocks, no text]`
  - `[IMG: ch07_mending_the_sail.jpg | Quiet warm-lit RPG character scene on the drenched deck of the drakkar under clearing starlight after the storm, Alaric, Caradoc, Snorri, and Astrid sitting together over spilled lantern light stitching a torn rust-and-cream wool sail with heavy needles and twine while Vaelor rests coiled along the rail, no text]`

---

### Chapter 8: The Throat of Serpent Sound *(Climax Part I — Protected Setup Budget)*
- **Target Words:** `950 words`
- **Locations:**
  - **Serpent Sound:** A colossal flooded sea-canyon walled by 500-foot snow-streaked granite cliffs—narrow enough that arrows can cross from wall to wall, with deep black water swirling over submerged kelp shelves.
- **Relevant Characters:**
  - **Alaric, Caradoc & Vaelor** — Coordinating a tight two-ship and one-dragon assault with **Captain Birgir's** newly arrived Ironbay longship.
  - **Halvar, Astrid & Snorri** — Rowing and handling blazing pitch-pots on the *Sea-Wolf*'s foredeck.
  - **Jarl Hrolf Iron-Tide & Mord the Pale** — Waiting behind a triple-chained boom of war-galleys with signal-drums on the cliff ledges and a bronze blood-horn raised to wake the abyss.
  - **Fjord Sea-Serpent** — Stirring below the dark strait as blood-horn vibrations roll across the water.
- **Key Events:**
  1. **The Iron-Tide Blockade:** At cold dawn, the *Sea-Wolf* rendezvoused with **Captain Birgir's** Ironbay longship at the mouth of **Serpent Sound**. Ahead, **Jarl Hrolf Iron-Tide** has lashed three war-longships bow-to-stern with heavy anchor-chains across the strait's throat, flanked by cliff-ledge war-drummers and **Mord the Pale** chanting beside a monstrous bronze blood-horn.
  2. **The Two-Pronged Council:** Studying the canyon walls, Alaric and Birgir see a direct flight over the decks would put Vaelor in crossfire from both cliff ledges. They lock a clean tactical plan: the Ironbay-ribbed *Sea-Wolf*—braced with pitch-pots at the bow and shielded by Caradoc's infantry—will surge at full oar-stroke to ram the central chain-barge while Birgir pins Hrolf's left flank; meanwhile **Vaelor** will fly low along the shadowed cliff-wall to silence the signal-drums before the serpent fully surfaces.
  3. **Enemy Counter-Move (The Blood-Horn Blows):** As the *Sea-Wolf*'s oars dig into the black tide and drums thunder across the cliffs, **Jarl Hrolf** refuses to wait for honorable parley. He lifts the blood-horn himself and blows three deep, shuddering notes across the water; Mord casts sacrificial brine-iron into the strait.
  4. **The Strait Erupts:** Vaelor swoops along the cliff shadow, shattering the drummers' ledge with a crisp gout of orange flame—yet the water ahead of the chain-boom turns white and begins to boil upward. A slate-blue dorsal ridge thicker than an oak hull breaks the surface between the fleets, and the strait explodes into battle.
  5. **Resource Ledger (Battle Committed):** `Ships: 2 Allied (Sea-Wolf + Birgir's Longship) vs. 3 Chained Raiders` · `Pitch-Pots: Lit at bow` · `Relics: 3/3 secured in Alaric's sea-chest`.
- **Tactical / Cultural / Thematic Beats:**
  - **Combined Naval-Aerial Doctrine:** Explains canyon crossfire geometry cleanly so the two-part climax feels earned, strategic, and grounded.
  - **Escalation Discipline:** Ends on the crisp turn of the **Fjord Sea-Serpent** breaching the strait, launching directly into Chapter 9's unhurried clash.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_serpent_sound_fleet.jpg | Wide majestic RPG panorama of snow-streaked 500-foot granite cliffs framing the narrow dark waters of Serpent Sound at dawn, three enemy war-longships chained together across the strait while the Sea-Wolf and an allied Ironbay longship advance in wedge formation, no text]`
  - `[IMG: ch08_war_plan_deck.jpg | Focused medium painting on the Sea-Wolf's foredeck before the charge, Alaric, Caradoc, Halvar, and Ironbay captain Birgir leaning over a notched wood tide-chart beside iron-bossed shields and unlit pitch-pots in crisp cold morning light, no text]`
  - `[IMG: ch08_horn_and_boil.jpg | Dramatic turning-point fantasy painting of Jarl Hrolf Iron-Tide in blackened scale armor blowing a massive bronze blood-horn on his raised stern-deck as the dark fjord water ahead erupts into boiling white foam and slate-blue serpentine scales while Vaelor dives along the shadow of the left cliff wall, no text]`

---

### Chapter 9: The Serpent and the Iron-Tide *(Climax Part II — Protected Unhurried Battle Budget)*
- **Target Words:** `1,200 words`
- **Locations:**
  - **Center of Serpent Sound & Sea-Stack Pillar:** Boiling tide-races around the snapped chain-boom, splintering oar-banks, locked shield-decks, and a jagged twin-headed basalt sea-stack rising mid-channel.
- **Relevant Characters:**
  - **Alaric** — Duels **Jarl Hrolf Iron-Tide** across the tilting flagship quarterdeck while trusting his crew and dragon to hold their halves of the fight.
  - **Vaelor** — Duels the colossal **Fjord Sea-Serpent** in tight canyon air, baiting its strikes away from the fragile wooden longships.
  - **Caradoc, Halvar, Astrid, Snorri & Birgir** — Holding the gunwales against Hrolf's boarders, severing the central chain-boom with heavy axes, and maneuvering the *Sea-Wolf* to ram Hrolf's steering-oar.
  - **Jarl Hrolf Iron-Tide & Mord the Pale** — Desperate warlord and broken seer whose hubris collapses when the beast turns indiscriminately on chained ships.
  - **Fjord Sea-Serpent** — Ancient, armored, enraged abyssal titan (`Water`/`Storm`), driven back rather than slaughtered.
- **Key Events:**
  1. **Clash at the Chain-Boom:** Oarsmen drive the *Sea-Wolf* hard into the central chain-barge while Birgir's crew flings pitch-pots onto Hrolf's outer grapple-lines. Caradoc vaults onto the chain-barge behind his shield with Astrid and Ironbay veterans, hacking back Hrolf's raiders while **Halvar** and **Snorri** swing two-handed boarding axes at the iron boom-links.
  2. **Vaelor vs. the Fjord Sea-Serpent:** Rising from the boiling strait, the **Fjord Sea-Serpent** coils around Hrolf's outer ship, crushing oars with a single tail-sweep and spitting scalding brine skyward. **Vaelor** abandons the cliff ledges and dives directly across its snout—luring the titan away from the *Sea-Wolf* with sharp canyon bank-turns, scorching its barnacle-crusted dorsal ridge with disciplined bursts of orange flame whenever it opens to strike.
  3. **Back-and-Forth Duel on the Flagship:** As the chain-boom snaps and frees the *Sea-Wolf* to ram Hrolf's steering-oar, Alaric leaps onto Hrolf's tilting flagship. **Mord the Pale** flees below decks as **Jarl Hrolf** meets Alaric blade-to-axe: Hrolf's heavy bearded axe dents Alaric's blue-and-silver shield and drives him back onto the slick wet rail, nearly pitching him into the icy surf before Alaric catches his footing on a fallen mast-spar, turns Hrolf's overextended swing with the *Sword of the Dawn*, and disarms the jarl at blade-point.
  4. **Pinning the Beast Without Slaughter:** Meanwhile, the enraged **Fjord Sea-Serpent** lunges past Hrolf's crippled hull—only for **Vaelor** to drop into a steep canyon dive, catching its upper coils in a storm-blast of wing-wind and scorched heat that drives it slamming against the mid-channel basalt sea-stack. Stunned and bleeding yet spared a killing blow, the titan uncoils and plunges back into the deep strait. Seeing his fleet unchained, his seer fled, and the beast mastered without wanton blood, **Jarl Hrolf** drops his shield and yields before Birgir's captains and Alaric's blade.
- **Tactical / Cultural / Thematic Beats:**
  - **Unhurried Three-Front Climax:** Gives distinct momentum to the ship-ramming/chain-cutting, Vaelor's aerial canyon duel against the `Fjord Sea-Serpent`, and Alaric's gritty back-and-forth duel with Hrolf.
  - **Mercy & Restraint:** Driving the **Fjord Sea-Serpent** back to the deep and taking Hrolf's surrender honors the **Commandment** (*"Keep faith on every shore"*)—protecting the fjord ecosystem and upholding *Thing* law rather than acting as bloodthirsty conquerors.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_ramming_the_boom.jpg | Action-packed painterly fantasy scene of the oak drakkar Sea-Wolf surging at full oar-stroke to ram an iron-chained war-barge in Serpent Sound as Caradoc leads a tight shield-wall onto the enemy gunwale and Halvar swings a heavy axe at the iron chain-boom amid flying splinters and burning pitch, no text]`
  - `[IMG: ch09_vaelor_vs_serpent.jpg | Monumental high-fantasy RPG combat plate of sapphire dragon Vaelor banking sharply between towering granite canyon cliffs, breathing a concentrated stream of warm orange fire onto the armored dorsal ridge of a colossal slate-blue Fjord Sea-Serpent rearing out of boiling brine spray, no text]`
  - `[IMG: ch09_flagship_duel.jpg | Intense close-quarters RPG duel on the tilted wet quarterdeck of Hrolf's flagship, Alaric bracing his dented deep-blue shield with silver wing-and-wave emblem against Jarl Hrolf Iron-Tide's heavy bearded axe while crashing waves and burning rigging frame the cliff-walled strait, no text]`
  - `[IMG: ch09_serpent_pinned.jpg | Dramatic climax resolution painting of Vaelor pinning the thrashing Fjord Sea-Serpent against a towering mid-channel basalt sea-stack with wind-lashed wings as the wounded sea-titan retreats downward into deep slate-blue water and Hrolf's surviving ships lower their black banners, no text]`

---

### Chapter 10: The Gjallarhorn and the Open Sea
- **Target Words:** `850 words`
- **Locations:**
  - **High Sea-Altar of Serpent Sound:** A flat wind-swept granite promontory carved with ancient tide-runes overlooking calm, sun-bright waters.
  - **Ironbay Quay & Open Horizon:** Crowded wooden docks dressed with pine boughs, wool banners, and clear blue northern sea opening southwest toward distant oceans.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Returning all three sacred relics freely rather than hoarding them; earning Njörðr's sea-blessing.
  - **Caradoc, Halvar, Astrid & Snorri** — Honored as true shipmates; Halvar formally raises the Order's blue-and-silver pennant beside his own oar-mark.
  - **Law-Speaker Gunnar, Yrsa, Old Sigrid & Captain Birgir** — Sealing the Fjord–Valley trade-and-aid pact; Hrolf is remanded to Ironbay's *Thing* for lawful judgment.
  - **Herald of Njörðr** — An aged, salt-crowned mariner in sea-green cloak whose eyes hold deep ocean light—appearing quietly at the altar before vanishing into sea-spray.
- **Key Events:**
  1. **Restoring What Was Guarded:** Under clear morning sun, fjordfolk from Ironbay, Skaldhaven, and Kaldvik climb to the high sea-altar above Serpent Sound. With **Hrolf** bound for judgment before Gunnar's *Thing*, Alaric, Caradoc, and Halvar lay the **Amber Compass**, **Oath-Ring of Tides**, and **Storm-Chain Anchor** back into their rightful stone sockets—claiming zero tribute of gold or land.
  2. **The Gift of Njörðr:** As quiet swells wash the cliff base, a salt-cloaked herald steps beside the altar stone—speaking with the calm tide-voice of **Njörðr**. Honoring a crew that shared bread in famine, purified tainted coin, spared a cornered sea-beast, and held fast through storm, the herald lays a carved bronze-and-driftwood figurehead upon Alaric's arms: the **Gjallarhorn of the Drakkar**.
  3. **Mounting the Gjallarhorn & Sealing the Pact:** Back at Ironbay quay, shipwrights mount the **Gjallarhorn of the Drakkar** onto the *Sea-Wolf*'s prow. The moment its final wooden peg seats home, a crisp fair wind fills the mended wool sail—steady, warm, and unerring. **Law-Speaker Gunnar** and **Captain Birgir** seal a parchment-and-whalebone trade-and-aid pact linking Ironbay's timber, wool, and salt-fish to the Valley and Khazad-Throm's steel.
  4. **Horizon Wide and Bright (Bridge to Book VI):** Bidding farewell to **Snorri**, **Astrid**, and **Halvar** (or setting course south with Halvar's blessing and a Valley-bound ship carrying Caradoc homeward—keeping **Gjallarhorn of the Drakkar** ready to guide the Order's ocean crossings), Alaric stands at the prow while **Vaelor** climbs into clear golden sky overhead, looking toward wide uncharted southern seas.
  5. **Resource Ledger (Quest Complete):** `Relics: 3/3 Returned to Sacred Keeping` · `Treaty: Ironbay–Valley Coastal Pact Sealed` · `Artifact Earned: Gjallarhorn of the Drakkar (permanent favorable winds & storm-reading)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Closing the Spine:** Proves the **Commandment** (*"Keep faith on every shore"*) and **Metaphysical Rule** completely—everything spared, mended, and returned becomes the Order's doorway to open oceans.
  - **Clean Bridge to Book VI:** The **Gjallarhorn of the Drakkar** directly enables *Valley of Dragons VI: Island of Pirates* without awkward time-skip exposition.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch10_sea_altar_relics.jpg | Serene golden-morning fantasy painting atop a cliffside granite sea-altar overlooking calm sunlit Serpent Sound, Alaric kneeling respectfully to place the Amber Compass, Oath-Ring of Tides, and Storm-Chain Anchor into carved stone sockets before gathered fjord elders and Caradoc, no text]`
  - `[IMG: ch10_gjallarhorn_prow.jpg | Detailed painterly RPG scene at Ironbay's sunlit timber quay as shipwrights and Halvar mount the intricately carved bronze-and-driftwood Gjallarhorn of the Drakkar figurehead onto the Sea-Wolf's dark-oak prow while an unearthly calm sea-breeze lifts the mended wool sail and fjordfolk cheer, no text]`
  - `[IMG: ch10_open_sea_horizon.jpg | Sweeping triumphant closing vista of the oak drakkar with its gleaming Gjallarhorn prow cutting cleanly across bright open northern ocean waters under clear blue sky, Alaric and Caradoc on deck as sapphire-blue dragon Vaelor soars overhead toward the bright southern horizon, no text]`

---

## Level 2 Review Checklist (`reviewer`)

- [ ] **Locked Gate #2A Decisions Honored:**
  - [ ] Title is *Valley of Dragons V: Sons of the Fjords* (`heroic-saga`, `10` chapters, `~9,100` target words).
  - [ ] Divine reward is **Gjallarhorn of the Drakkar** from **Njörðr**, bridging directly to *VoD VI*.
  - [ ] Dragon roster keeps **Vaelor flying solo** and **Caradoc shipboard** (unnamed blue dragon remains in the Valley).
  - [ ] `"Winter Witch"` is clarified as fjordfolk's colloquial epithet for `freyja` (`post_defeat_status: "unresolved"` preserved).
  - [ ] Enemy name **`Fjord Sea-Serpent`** is used consistently (including `enemy_metadata.json` hook notes).
- [ ] **Structural & Craft Completeness:**
  - [ ] Non-canonical blueprint header and concise **Visual Lock Summary** appear at the top.
  - [ ] Every chapter (`1–10`) explicitly defines `Target Words` (`800 + 850 + 850 + 1,000 + 850 + 950 + 800 + 950 + 1,200 + 850 = 9,100`), `Locations`, `Relevant Characters`, `Key Events` (with resource ledger changes and enemy counter-moves), `Tactical / Cultural / Thematic Beats`, and `2–4` unique lowercase `[IMG: chNN_slug.jpg | ...]` cues (`30` total).
- [ ] **Canon & Privacy Check:**
  - [ ] Zero continuity contradictions against `knowledge/universes/valley-of-dragons/` (`alaric`, `vaelor`, `caradoc`, `freyja`, `valley-khazad-alliance`, `dragon-rider-knights`) or prior published books.
  - [ ] Zero personal emails, local paths, Drive IDs, or tokens anywhere in the file.

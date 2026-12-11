# Valley of Dragons VII: Steppes of the Khan — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (Gate G2 breakdown before Level 3 prose).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer` · **Series:** `Valley of Dragons` (Book VII, folder `Valley_of_Dragons/Steppes_of_the_Khan`)  
> **Preset & Budget:** `heroic-saga` · `10` chapters · `9,300` target words (`30` scene plates) · 3rd person accessible sweeping, austere & honor-bound tone

---

## Locked Gate #2A Decisions & Canon Alignment

- **Official Title:** *Valley of Dragons VII: Steppes of the Khan* (7th installment in `books/Valley_of_Dragons/meta.json` `children_order`).
- **Rightful Heir & Key Steppe Cast:** **Lady Temulun** is locked as the late Great Khan's daughter, raised among herding clans and caravan scribes and named his chosen reformist successor subject to open **Kurultai** confirmation. **Batu** is Temulun's veteran steppe falconer and trail-guide. **Warlord Kadan** is Temulun's uncle, commander of the hawk-clan heavy lancers and horse-archers.
- **Geography East of Khazad-Throm:** The **Golden Steppe** (seat of the **Golden Grass Confederation**) stretches east and northeast beyond the mountain passes of `khazad-throm`. Ambassador **Borin Stonehand** (`borin-stonehand`, permanent dwarven representative under the `valley-khazad-alliance`) provides eastern caravan logs and pass intelligence in Chapter 1.
- **Dragon & Companion Roster:** **Vaelor flies solo** as the expedition's sole dragon so exposed-sky logistics, lack of cover, and water scarcity carry full dramatic weight. **Alaric** rides east with a lean two-man mounted escort: **Caradoc** (veteran knight riding a sturdy Valley charger while his unnamed blue dragon stays behind with Gawain on `Alderyth` and Percival on `Mythral` to guard the Valley) and **Rowan** (younger Valley outrider and squire).
- **Cross-Book Craft Echoes:** Alaric brings heavy Western cavalry discipline (saddle-lore and shield-work honed in *Book IV*) and expedition rationing habits (water-casks and compass navigation from *Books V–VI*), testing them directly against steppe horse-archers, recurve bows, *Parthian* shots, falconry scouting, and mobile **wagon-ring (*laager*)** defense.
- **Moral & Thematic Spine:**
  - **Commandment:** *"Keep the sacred oath of guest and host."*
  - **Metaphysical Rule:** *"Where no walls stand, only sworn trust and shared endurance keep the horizon from devouring everyone."*
  - **Message:** On an endless plain where castles do not exist and even a dragon stands naked beneath the sky, conquest by ambush and broken hospitality destroys the very peace a ruler claims to seek. Legitimacy belongs to the leader chosen in open council who defends guest-right and respects the hard balance of the land.

---

## Visual Lock Summary (`Illustrator` Reference)

Painterly high-fantasy RPG oil illustration throughout: crisp silhouettes, worked steel, horn-and-sinew composite bows, lamellar leather, felt, timber wagons, and rippling prairie grass. Contrast **warm amber hearth-fire, lantern light, and golden steppe sunset** against **vast storm-gray horizons, wind-whipped dust, and slate twilight**. **Zero lettering, signatures, watermarks, or modern objects.**

| Subject | Locked Visual Design |
|---|---|
| **Alaric** | Lean, square-jawed adult human knight, short brown hair, light stubble, worn silver plate over mail, dust-stained dark leather cloak, Order's small red dragon badge on armor, *Sword of the Dawn* (plain crossguard sword) sheathed at hip, deep-blue personal shield bearing one silver dragon wing above one silver wavy bar. |
| **Vaelor** | Lean sapphire-blue dragon, blue eyes, swept horns, two broad leathery wings with darker blue membranes, long tapered tail, warm orange fire where called for, dark leather saddle. **Sole dragon on the steppe expedition.** |
| **Caradoc & Rowan** | **Caradoc:** Stocky adult human knight, close dark curls, short dark beard, worn silver plate and oiled dark leather, riding a heavy chestnut Valley charger (no second dragon present). **Rowan:** Clean-shaven younger Valley outrider-squire, short chestnut-brown hair, light mail-and-leather brigandine, olive-brown riding cloak, crossbow and saddle-skins. |
| **Borin Stonehand** | Broad-shouldered dwarven ambassador of Khazad-Throm, braided iron-gray beard, slate-gray and bronze-trimmed diplomatic coat over fine mail, leather scroll-tube. |
| **Lady / Great Khan Temulun** | Poised young adult steppe noblewoman, dark braided hair tucked under a fur-rimmed felt-and-bronze cap, layered indigo-and-cream silk *deel* coat belted with silver-and-iron plaques, soft-soled riding boots, curved bow-case at hip. |
| **Batu (Falconer) & Golden Eagle** | Lean, sun-weathered steppe elder with thin gray-streaked mustache, quilted leather vest over russet wool *deel*, thick horsehide gauntlet on left forearm, hooded **steppe golden eagle** (dark-brown plumage, golden nape, heavy curved talons). |
| **Warlord Kadan & Hawk-Clan Riders** | Broad-shouldered, scarred warlord in blackened iron-and-boiled-leather lamellar armor, dark crimson sash, domed steel helm with horsehair plume, heavy lance and horn-backed recurve bow. Hawk-clan outriders wear dark-gray wool *deels*, hardened leather scale vests, round fur-rimmed shields, and quivered composite bows astride shaggy steppe ponies. |
| **Yurts (*Gers*), Banners & Wagon-Ring** | Circular white-and-cream felt *gers* with carved red-and-ochre timber lattice doors, braided horsehair ropes, and smoke-vents; towering **Nine-Banner Pole** flying yak-and-horsehair standards; **White Horse-Tail Standard** (*Sulde*); **Iron Paiza** (heavy dark-iron tablet stamped with wolf-and-sun seal); seventy timber-and-iron supply carts chained axle-to-axle in a fortified **wagon-ring (*laager*)**. |
| **Khanate Terrain & Architecture** | **Castle Tarn** (weathered gray mountain keep, pine smoke, autumn wind); endless rolling golden-ochre grass steppe beneath vast dome skies; **River of Ten Banners** (broad gravel-barred river ringed by thousands of white yurts); bleached salt flats; dry chalk ravines and sunken riverbed gullies; **Red Ford** (wide red-clay shallows bordered by low sandy banks). |

---

## Combat Hook Notes (`enemy_metadata.json` — `music-games` Reference)

Per `vod-7-steppes-of-the-khan.md`, `enemy_metadata.json` defaults to **`skip`** because the antagonists are human succession rivals, cavalry formations, and oath-breaking raiders rather than supernatural bosses. If `music-games` or `editor` enables `enemy_metadata.json` at Gate G5, bind only these grounded tactical encounters to the invariant 10-node Magic Circle (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`):

| Plate Key | Enemy Name | `magicType` | `physicality` | Encounter Role |
|---|---|---|---|---|
| `images/ch04_horse_archer_feint.jpg` | `Hawk-Clan Outriders` | `"Wind"` | `Light` | Feigned-retreat steppe horse-archers harassing Vaelor and the Riders in open grass. |
| `images/ch06_night_of_broken_salt.jpg` | `Oath-Breaker Lancers` | `["Wind", "Darkness"]` | `Medium` | Kadan's picked night-raiders breaching the neutral Kurultai truce camp. |
| `images/ch09_alaric_unhorses_kadan.jpg` | `Warlord Kadan` | `["Earth", "Wind"]` | `Heavy` | Armored steppe warlord leading heavy cavalry beside the fallen Nine-Banner Pole. |

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Iron Paiza
- **Target Words:** `800 words`
- **Locations:**
  - **Castle Tarn's Great Hall & Eastern Map Gallery:** Weathered gray stone arches, pine-hearth smoke, heavy oak map-tables strewn with dwarven brass compasses and caravan scrolls as early autumn gusts rattle the shutters.
  - **Eastern Pass Beyond Khazad-Throm:** High slate switchbacks smelling of coal-smoke and alpine scrub, descending from the dwarven mountain gates toward the first dry grass ridges of the east.
- **Relevant Characters:**
  - **Alaric** — Paladin of the Dragon Rider Order; weighs the Valley's hard-won peace against a formal summons from an unfamiliar frontier power.
  - **Vaelor** — Sapphire-blue dragon; restless in mountain mist, attuned to Alaric's resolve as they prepare for treeless skies.
  - **Borin Stonehand** — Dwarven ambassador of Khazad-Throm; translates eastern caravan ledgers and warns Alaric that steppe power moves on hooves and water, not stone walls.
  - **Caradoc & Rowan** — Volunteer mounted companions; Caradoc leaves his unnamed blue dragon with Gawain and Percival so the Valley's home watch stays strong.
  - **Steppe Courier (Bayar)** — Dust-caked elder messenger with a hooded kestrel on his gauntlet, carrying the late Great Khan's iron *paiza* without awe or flattery.
- **Key Events:**
  1. **The Iron Tablet at Castle Tarn:** Amid crisp autumn winds, a lone steppe courier arrives at Castle Tarn bearing an iron **paiza** stamped with a wolf-and-sun seal. With **Borin Stonehand** interpreting the script alongside Khazad-Throm caravan records, the courier announces that the **Great Khan** of the **Golden Grass Confederation** has died peacefully—and the **Kurultai** will gather at the **River of Ten Banners** to confirm his heir and vote on a twenty-year eastern trade road.
  2. **The Council & Lean Escort:** Gawain (`Alderyth`), Percival (`Mythral`), and Caradoc review eastern supply notes with Borin. Knowing a full flight of dragons would alarm suspicious herding clans and strain scarce prairie water, they decide **Vaelor** will fly solo while **Alaric**, **Caradoc** (mounted on horseback), and young outrider **Rowan** ride as a lean three-man diplomatic escort.
  3. **Dwarven Intelligence & Warning:** Before parting at the eastern ridge, Borin cautions Alaric that the late Khan named his reformist daughter **Temulun**, yet her uncle **Warlord Kadan** commands the southern hawk-clans and favors border raids over merchant roads.
  4. **Crossing the Mountain Gate:** Riding through the high eastern passes beyond Khazad-Throm, the company leaves stone keeps behind and camps on the last rocky shelf overlooking a vast, silent sea of amber grass.
  5. **Logistics Ledger (Departure):** `Horses: 4 (3 mounts + 1 spare pack-horse)` · `Water Skins: 6 full` · `Rations: 12 days dried beef & hard biscuit` · `Credence: Late Khan's Iron Paiza`.
- **Tactical / Cultural / Thematic Beats:**
  - **Institutional Continuity:** Integrates `borin-stonehand` and `khazad-throm` organically as the Valley's eastern geographic and archival bridge.
  - **Foreshadowing Exposed Skies:** Establishes upfront why the Riders bring one dragon and heavy water-skins rather than a ceremonial wing.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_iron_paiza_envoy.jpg | Painterly high-fantasy RPG oil illustration inside Castle Tarn's amber-lit stone hall as Alaric in worn silver plate examines a wolf-and-sun stamped iron paiza offered by a dust-stained steppe courier with a small falcon on his leather gauntlet while bearded dwarven ambassador Borin Stonehand unrolls caravan maps on an oak table, no text]`
  - `[IMG: ch01_eastern_pass_departure.jpg | Wide dramatic fantasy landscape at golden sunset from a rocky mountain pass east of Khazad-Throm looking down toward an endless amber-ochre sea of grass, Alaric, Caradoc, and young outrider Rowan leading four horses along the ridge as sapphire-blue dragon Vaelor glides ahead toward storm-gray eastern clouds, no text]`

---

### Chapter 2: Beyond the Stone Ridge
- **Target Words:** `850 words`
- **Locations:**
  - **Western Fringe of the Golden Steppe:** Endless rolling waves of knee-high feather-grass under a towering dome sky; zero forest canopy, zero walls, and harsh afternoon wind.
  - **Temulun's Wayside *Ger* Camp:** A neat circle of twelve white felt yurts pitched near a shallow clear creek, flanked by hobbled pony herds and smoking dung-braziers.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Experience the disorientation of absolute flatness; Vaelor realizes every high ridge hides nothing and every flight silhouette can be seen for leagues.
  - **Lady Temulun** — Calm, observant, fluent in border caravan trade; honors guest-right rigorously while testing whether Valley knights understand steppe reality.
  - **Batu** — Temulun's sharp-eyed falconer; spots Vaelor long before the Riders crest the rise using his golden eagle's high thermal sweep.
  - **Caradoc & Rowan** — Feel the weight of iron mail under dry sun and notice how swiftly steppe ponies trot without sweating out.
- **Key Events:**
  1. **The Shock of an Unroofed World:** Descending onto the **Golden Steppe**, Alaric and Caradoc discover their mountain habits fail: distances deceive the eye, heavy warhorses burn through water twice as fast as expected, and **Vaelor** finds no cliffs or pine ridges to mask his wings.
  2. **The Eagle Above the Dragon:** Miles before reaching camp, a huge **steppe golden eagle** circles high above Vaelor's flight line and stoops toward a ridge-line—signaling **Batu** and his outriders long before the Riders come within bowshot. Temulun rides out peacefully to meet them under the *paiza*'s banner.
  3. **Beneath the Felt Roof (Hospitality Oath):** Inside Temulun's bright felt *ger*, warm hearth-smoke curls toward the open crown-ring. Alaric and his knights unbuckle their swords at the felt threshold, tasting flatbread, rock salt, and cool fermented mare's milk (*airag*) as **Temulun** explains the **Law of the Hearth**: once bread and salt pass between host and guest, neither may draw steel against the other without cursing their clan name.
  4. **The Dry-Sea Lesson:** Outside by the horse-lines, Temulun inspects the Riders' heavy iron-shod chargers and thin water-bags, advising them to trade for spare steppe ponies and cured mutton strips: *"You cross a dry sea, Paladin. Here, endurance outruns armor."*
  5. **Logistics Ledger (Wayside Camp):** `Horses: 4 Valley mounts + 3 spare steppe remounts acquired` · `Water Skins: Refilled at creek (8 full)` · `Rations: 14 days (barley, dried mutton, airag flasks)` · `Guest-Right: Sealed at Temulun's hearth`.
- **Tactical / Cultural / Thematic Beats:**
  - **Steppe Ethnography:** Grounds *ger* etiquette (threshold rules, bread, salt, *airag*) and falconry as living communication rather than exotic ornament.
  - **Strategic Humility:** Demonstrates immediately why dragons are spotted twenty miles off on flat grass.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_golden_steppe_horizon.jpg | Sweeping painterly high-fantasy RPG vista of endless rolling golden-ochre steppe grass beneath an immense slate-and-amber sky with zero trees or walls, Alaric, Caradoc, and Rowan riding four weary horses in tiny scale while sapphire dragon Vaelor casts a sharp shadow across open prairie, no text]`
  - `[IMG: ch02_eagle_spots_vaelor.jpg | Dynamic high-angle fantasy illustration of a fierce golden steppe eagle circling in crisp crosswinds above sapphire-blue dragon Vaelor while veteran falconer Batu in quilted leather watches from a grassy knoll below, no text]`
  - `[IMG: ch02_hearth_bread_and_airag.jpg | Warm intimate RPG scene inside a painted-lattice white felt yurt lit by a central hearth-brazier, Lady Temulun in an indigo-and-cream silk deel offering flatbread, salt, and carved wooden bowls of airag to unbuckled Alaric and Caradoc seated on woven felt rugs, no text]`

---

### Chapter 3: The Shadow of Kadan
- **Target Words:** `850 words`
- **Locations:**
  - **Eastern Caravan Trail & Fouled Spring:** Sun-baked wheel ruts beside charred winter hay-ricks and a bitter, scum-rimmed limestone well.
  - **River of Ten Banners (Kurultai Grounds):** A sprawling mobile city of thousands of white felt yurts stretching along willow-fringed gravel banks beneath hundreds of fluttering clan banners.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Restraining pride when provoked; Alaric inspects physical evidence at the fouled spring while Kadan watches from afar.
  - **Lady Temulun** — Reading clan politics along the yurt rows; quietly noting which elders avoid eye contact as Kadan's lancers patrol too close.
  - **Warlord Kadan** — Commanding, charismatic, scornful of stone-walled treaties; masks calculated sabotage behind traditional warrior boasts.
  - **Rowan** — Notices fresh horsehair and strange ash beside the bitter well—a clue stored for later.
- **Key Events:**
  1. **Smoke and Bitter Water:** Riding east alongside Temulun's baggage train toward the **River of Ten Banners**, the column passes smoldering hay-ricks and a spring fouled with bitter ash and dead carrion—forcing horses to drink from carried skins. Herd-scouts whisper that "sky-fire or southern raiders" struck the border.
  2. **The City of Felt:** Cresting the river bluff, Alaric beholds the **Kurultai** gathering: thousands of white *gers*, grazing herds darkening the hills, and the tall **Nine-Banner Pole** anchored at the center of the neutral hearth-ring.
  3. **Enter Warlord Kadan:** **Kadan** rides out with fifty armored hawk-clan lancers in blackened lamellar, greeting Alaric with razor-edged hospitality. He mocks stone-kingdom treaties—asking why wolf-and-eagle folk should fence their pastures for Valley wagon-tolls—and points openly to Vaelor's bulk as a threat to every herd on the grass.
  4. **The Salt-Flat Challenge:** Under guise of warrior sport, Kadan challenges Alaric and Vaelor to race his lightest outriders across a glaring **alkali salt flat** at blazing midday. Alaric perceives the trap—Kadan wants to measure Vaelor's heat endurance and wind-speed—and rides only half-pace on a steppe remount while keeping Vaelor high in cooler crosswinds, refusing to waste water or reveal the dragon's full sprint.
  5. **Logistics Ledger (At the River):** `Water Skins: 5 full (3 emptied after spring fouled)` · `Rations: 11 days` · `Evidence Collected: Scraped ash & red-dyed horsehair cord from fouled spring (Rowan's pouch)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Antagonist Depth:** Kadan is no mindless brute; he argues a compelling warrior-pastoralist case against fixed borders while quietly poisoning wells to manufacture panic.
  - **Intelligence Discipline:** Alaric refuses to play into Kadan's stamina test, showing tactical restraint before swords ever leave scabbards.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_river_of_ten_banners.jpg | Monumental painterly fantasy panorama of thousands of white felt yurts arranged in concentric rings beside a broad gravel river beneath storm-gray and golden-lit clouds, countless horse herds grazing across rolling hills around a towering Nine-Banner Pole, no text]`
  - `[IMG: ch03_kadan_confrontation.jpg | Tense medium RPG scene at the edge of the yurt city as scarred Warlord Kadan in blackened iron lamellar and crimson sash halts his armored lancers opposite Alaric, Caradoc, and Lady Temulun under crisp afternoon light, no text]`
  - `[IMG: ch03_salt_flat_endurance.jpg | Dramatic wide composition across a blinding white alkali salt flat under pale sun, hawk-clan horsemen kicking up chalk dust while Alaric rides a spare steppe pony at measured pace below sapphire Vaelor gliding high in cooler wind currents, no text]`

---

### Chapter 4: The Feigned Retreat *(Protected Tactical Clash Budget)*
- **Target Words:** `1,000 words`
- **Locations:**
  - **Outer Grazing Swales & Sunken Caravan Track:** Rolling ochre grass folds hiding shallow erosion gullies and a forgotten timber wagon-berm five miles north of the main camp.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Trained in Western knightly shock charges; humbled firsthand by steppe mobility and staggered bow-ranges.
  - **Vaelor** — Tested against whistling long-range recurve arrows aimed deliberately at sensitive wing-membranes rather than armored chest scales.
  - **Rowan** — Keeps steady eyes on the flanking dust-plumes when the knights' chargers overheat.
  - **Disguised Hawk-Clan Outriders** — Execute a textbook *Parthian* feigned retreat and pincer ambush under Kadan's covert orders.
- **Key Events:**
  1. **Bait on the Outer Herd-Line:** Before dawn prior to the Kurultai's opening vote, masked riders wearing unmarked gray coats stampede forty horses from Temulun's outer picket-line. Counting on the Valley knights' instinct to rescue stolen stock, the raiders ride north in plain view.
  2. **The Knightly Charge Fails:** Alaric, Caradoc, and Rowan spur their heavy Valley mounts into pursuit while **Vaelor** climbs to cut off the rustlers' front. Half a mile out, the raiders split into loose ribbons—never turning to meet lances, instead galloping effortlessly away on fresh ponies while Alaric's armored chargers begin to blow hard in tall grass.
  3. **Enemy Counter-Move (Parthian Arrows & Hidden Wing):** Suddenly, the fleeing riders twist backward in their saddles, loosing singing bone-tipped recurve arrows upward at **Vaelor's** broad sapphire wing-membranes from outside sword-reach. Simultaneously, two concealed squadrons rise from a grass fold behind the knights to sever their retreat to camp.
  4. **Tactical Pivot (The Wagon-Berm & Low Dust-Run):** Recognizing the classic **feigned retreat** trap before his horses founder, Alaric halts the charge, swings behind a sunken old caravan wagon-berm for low timber cover, and signals Vaelor to drop flat *below* the ridge wind—skimming inches above the grass in a blinding dust-wake to scatter the rear ambushers with wing-gusts and controlled warning flame, allowing the three riders to disengage intact though shaken.
  5. **Logistics Ledger (Post-Skirmish):** `Mounts: 1 heavy charger lamed/winded (recovering)` · `Vaelor: Two minor wing-membrane arrow tears (stitched with waxed linen)` · `Water Skins: 4 remaining` · `Lesson Learned: Never chase fleeing light cavalry without reserve screens`.
- **Tactical / Cultural / Thematic Beats:**
  - **Authentic Steppe Warfare:** Clearly dramatizes composite recurve range, *Parthian* backward shots, fresh remount endurance vs. heavy knightly chargers, and how dragons are vulnerable to concentrated aerial arrow-screens unless grounded into terrain cover.
  - **Earned Humility:** Alaric returns with torn wing-leather and winded horses—earning steppe riders' respect not for easy victory, but for surviving a classic trap alive.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_horse_archer_feint.jpg | Dynamic action RPG painting across billowing ochre grass as masked steppe outriders on shaggy ponies twist backward in their saddles to loose recurve bow volleys mid-gallop while Alaric and Caradoc rein back heavy armored warhorses amid rising dust, no text]`
  - `[IMG: ch04_vaelor_arrow_screen.jpg | Tense aerial fantasy plate of sapphire dragon Vaelor banking sharply beneath storm-gray clouds as a hail of feathered steppe arrows whistles upward toward his spread dark-blue wing-membranes, no text]`
  - `[IMG: ch04_sunken_wagon_berm.jpg | Gritty tactical battle painting inside a shallow sunken dirt gully beside rotting caravan wagon wheels, Alaric raising his blue-and-silver wing-and-wave shield beside Caradoc and Rowan's crossbow as Vaelor skims low through swirling dust to scatter pursuing cavalry, no text]`

---

### Chapter 5: The Law of the Hearth
- **Target Words:** `850 words`
- **Locations:**
  - **The Nine-Banner Hearth Ring:** A vast open turf circle at the center of the Kurultai grounds, marked by white stones and braided horsehair rope where no drawn blade may cross inside bowshot of the sacred council fire.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Submit voluntarily to steppe civic law; Alaric surrenders his crossguard sword at the felt threshold while Vaelor settles calmly outside the sacred rope as a silent witness.
  - **Lady Temulun** — Chairs the lawful succession debate with poise, letting physical proof speak louder than insults.
  - **Warlord Kadan** — Manipulates wounded clan pride, displaying broken arrows from the dawn skirmish and accusing the Riders of burning pastures and poisoning wells.
  - **Council Elders (Orkhan & Caravan Mothers)** — Skeptical pastoral leaders weighing pasture safety against trade security.
- **Key Events:**
  1. **Weapons Laid at the Threshold:** At midday, the **Kurultai** convenes beneath the **Nine-Banner Pole**. Kadan's champions strut to the hearth edge armed until elders strike wooden staves against the boundary stones. Alaric quietly unbuckles the *Sword of the Dawn*, lays it flat across the felt threshold rug, and signals **Vaelor** to fold his wings outside the horsehair rope—disarming suspicion before speaking a word.
  2. **Kadan's Accusation:** Kadan holds aloft arrow-shafts gathered from the morning's clash and gestures to the fouled border wells, claiming Valley knights came to carve dragon-fiefs out of nomad grass and already hunt herders from the sky.
  3. **The Unmasked Proof:** Rather than trading insults, Alaric opens his saddle-satchel and sets two sealed glass vials of bitter well-water beside **Rowan's** recovered red-dyed horsehair cord and scorched birch-charcoal—wood that grows *only* in Kadan's eastern river-groves, never in Khazad-Throm or the western hills. **Caradoc** steps forward with a hawk-clan bow-arrow pulled from Vaelor's wing-leather, matching the distinct goose-feather fletching of Kadan's own household quiver.
  4. **The Turning Tide:** Whispered murmurs ripple across the elder benches as **Temulun** calls for an open show of banners at dawn. Cornered in open council, Kadan bows stiffly—eyes cold as winter iron—and withdraws to his northern tent-lines.
  5. **Logistics Ledger (After Council):** `Evidence Presented: Well-water vials, birch-charcoal, red horsehair cord, fletched arrow` · `Council Momentum: Majority of neutral herding elders swinging toward Temulun`.
- **Tactical / Cultural / Thematic Beats:**
  - **Consent of the Kurultai:** Mirrors Book II/V's civic law theme in a steppe key—authority is proven through transparent evidence and obedience to sacred hearth rules, not louder boasts.
  - **Restraint as Strength:** Setting the *Sword of the Dawn* openly on the felt threshold honors the **Commandment** (*"Keep the sacred oath of guest and host"*).
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_nine_banner_kurultai.jpg | Grand wide painterly RPG illustration of the open Kurultai council ring under sweeping afternoon skies, dozens of clan elders and caravan mothers seated on felt carpets around a blazing hearth-fire beneath the towering Nine-Banner Pole while sapphire Vaelor rests peacefully outside the white boundary stones, no text]`
  - `[IMG: ch05_sword_at_threshold.jpg | Focused character-driven painting at the woven felt threshold of the council circle as Alaric kneels calmly to lay the Sword of the Dawn and his deep-blue shield across the threshold rug in full view of watching steppe elders and Caradoc, warm firelight against cool dusk, no text]`
  - `[IMG: ch05_fouled_water_proof.jpg | Tense close-to-medium council scene beside the council fire as Alaric and Lady Temulun display dark glass water-vials, red horsehair cord, and a notched hawk-clan arrow before shocked steppe elders while Warlord Kadan glares across the hearth flames, no text]`

---

### Chapter 6: The Night of Broken Salt
- **Target Words:** `950 words`
- **Locations:**
  - **Kurultai Truce Camp at Midnight:** Darkness lashed by a sudden moonless dust-squall; flapping felt walls, snapping guy-ropes, and sparks blowing down the yurt lanes.
  - **Dry Chalk Ravine (Three Miles South):** Pale limestone gullies cutting deep enough beneath prairie level to hide horses and crouched riders from flat-ground sightlines.
- **Relevant Characters:**
  - **Warlord Kadan** — Commits the supreme spiritual crime of the plains, choosing power by terror over Kurultai legitimacy.
  - **Alaric & Vaelor** — Sacrifice baggage and speed to shield unarmed elders and Temulun rather than abandoning allies to fly free.
  - **Temulun & Batu** — Rally shaken household riders amid smoke and panic, keeping the late Khan's iron seal safe while the Horse-Tail Standard is stolen.
  - **Caradoc & Rowan** — Fight rear-guard dismounted alongside loyal herders while cutting wagon-traces so horses can escape.
- **Key Events:**
  1. **The Squall & The Sin:** Knowing he will lose the dawn vote, **Kadan** breaks the **Hospitality Oath** beneath a howling moonless dust-squall. Masked lancers charge silently *inside* the neutral truce perimeter, cutting down unarmed hearth-guards who trusted the law of bread and salt, firing the outer *gers*, and wrenching the **White Horse-Tail Standard** from the central pole.
  2. **Waking in Fire:** Roused by snapping ropes and Batu's eagle screaming alarm, Alaric snatches up his sword and shield, pulling **Temulun** and two elder council-mothers clear of a collapsing burning yurt as panicked horse-lines stampede through the dark.
  3. **Enemy Counter-Move (Encirclement by Firelight):** Kadan's horn-blowers seal the northern river road and loose burning pitch-arrows into the Riders' tethered supply wagons, aiming to pin Alaric and Temulun in the open camp light where heavy lancers can run them down.
  4. **The Grass-Barrier Retreat:** Refusing to abandon Temulun's wounded elders for easy aerial flight, Alaric directs Caradoc and Batu to slash loose the surviving pack-ponies while **Vaelor** sweeps low across a narrow ridge behind them—breathing a controlled curtain of orange fire along a dry grass strip. Choking smoke blinds Kadan's vanguard long enough for the survivors to slip down into a deep **chalk ravine**, forced to abandon their heavy wagons, extra water barrels, and spare winter gear behind in the blaze.
  5. **Logistics Ledger (Broken Retreat):** `Lost: Heavy supply wagons & 2 barrels of water` · `Remaining Supplies: 3 half-empty water skins, 3 days dried rations, 12 horses for 14 riders` · `Vaelor: Smoke-raw throat & wing-burn ache` · `Standard: Stolen by Kadan`.
- **Tactical / Cultural / Thematic Beats:**
  - **The Unforgivable Crime:** By murdering unarmed hearth-guards under truce, Kadan proves the **Metaphysical Rule**—destroying trust turns a whole nation into refugees overnight.
  - **Real Cost of Loss:** Losing their supply wagons creates the desperate water and mobility crisis of Chapter 7.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_night_of_broken_salt.jpg | Dramatic nocturnal RPG combat painting during a howling dust-squall inside the Kurultai camp as blackened-armor raiders gallop past burning white felt yurts beneath wind-whipped sparks, Alaric raising his shield to protect Lady Temulun and unarmed elders while a Warlord lancer seizes the Horse-Tail Standard, no text]`
  - `[IMG: ch06_grass_fire_screen.jpg | High-contrast chiaroscuro action scene as sapphire dragon Vaelor skims low over dry prairie grass breathing a sweeping ribbon of bright orange flame to build a roaring smoke-barrier between retreating riders and pursuing dark-armored steppe lancers, no text]`
  - `[IMG: ch06_chalk_ravine_retreat.jpg | Tense atmospheric painting inside a narrow moonless chalk ravine dusted with drifting ash, exhausted riders wrapping horse hooves in rags as Caradoc keeps watch up the pale cliff lip while distant yurt-fires glow orange on the horizon, no text]`

---

### Chapter 7: The Falconer's Road
- **Target Words:** `850 words`
- **Locations:**
  - **Parched Riverbed Gullies:** Winding, sun-cracked clay channels etched twelve feet below the open plain, dotted with thorny scrub and salt-crusted mud pools.
  - **High Ridge Windline:** Bare grassy crests patrolled endlessly by circling enemy scout-hawks watching for dust plumes or blue scales.
- **Relevant Characters:**
  - **Batu** — Takes quiet command of survival craft; teaches high-born knights that steppe endurance is quiet, patient, and shared.
  - **Alaric & Vaelor** — Grounded and parched; Vaelor hides folded under chalk overhangs by day while Alaric enforces equal half-cup water rationing across knights and herders alike.
  - **Temulun** — Shares her saddle and last *airag* flask with an injured elder, proving leadership in dust rather than silk.
  - **Caradoc & Rowan** — Endure blistered feet and salt-dry throats, leading tired horses on foot to save mount stamina.
- **Key Events:**
  1. **Grounded Under Watchful Skies:** Thirty miles short of the loyal southern clans at **Red Ford**, the survivors face brutal arithmetic: three water skins for fourteen people, winded mounts, and **Vaelor** grounded by raw wing-burns and constant steppe-hawk patrols scanning every horizon for dragon flight.
  2. **The Falconer's Craft:** **Batu** halts daylight travel. Following dry riverbed gullies below the prairie windline, he shows the knights how to wrap horse hooves in torn saddle-felt to muffle clatter on stones, mix damp clay onto Vaelor's bright sapphire hide to dull his glare against chalk banks, and travel strictly by starlight along dry creek bends.
  3. **Sky-Duel of Eagle and Scout-Hawks:** At late afternoon, two of Kadan's trained steppe scout-hawks spot smoke-free dust rising from a gully bend and spiral downward to shriek warning back toward Kadan's outriders. Batu whips the leather hood from his **golden eagle** and casts her aloft—the heavier eagle climbs above the sun-glare and drives both scout-hawks screaming out of the sky before they can wheel home.
  4. **The Last Cup Shared:** That midnight, with one water skin left and Rowan's mount stumbling, Alaric refuses a knight's double share and divides the final cool swallows measure-for-measure—even pouring a splash onto Vaelor's cracked nostrils and a wounded elder's lips. Before dawn, hoofbeats answer from the southern reeds: loyal river-clan outriders riding out from Red Ford with fresh water-skins and spare horses.
  5. **Logistics Ledger (Reaching Red Ford):** `Water: Exhausted at midnight -> Replenished at dawn by loyal scouts` · `Vaelor: Rested & mud-camouflaged (wing-tears mending)` · `Allies Joined: Loyal Southern River Clans (~400 riders + 70 heavy supply wagons)`.
- **Tactical / Cultural / Thematic Beats:**
  - **Survival Craft & Logistics:** Highlights real-world prairie stealth (gully march, felt-wrapped hooves, clay camouflage, raptor air-denial) rather than magic shortcuts.
  - **Proof of the Rule:** Sharing the last cup of water turns strangers of Valley and Steppe into one sworn company.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_dry_gully_march.jpg | Grounded atmospheric RPG scene at twilight inside a deep dry clay riverbed gully beneath open prairie, Alaric, Lady Temulun, and Caradoc leading felt-hoofed horses on foot beside dust-camouflaged sapphire dragon Vaelor crouching low beneath a chalk overhang, no text]`
  - `[IMG: ch07_eagle_intercepts_hawk.jpg | Crisp high-sky painterly illustration of Batu's massive golden steppe eagle diving out of storm-gray sunset clouds to scatter two smaller gray scout-hawks above rolling amber plains while tiny figures watch from a sunken gully below, no text]`
  - `[IMG: ch07_shared_water_skin.jpg | Intimate starlit character plate in a sheltered clay hollow, Alaric kneeling calmly to pour equal measured swallows from the last leather water-skin into a wooden cup held by a weary elder while Batu, Temulun, and Vaelor's watchful blue eye look on, no text]`

---

### Chapter 8: The Wagon-Ring at Red Ford *(Climax Part I — Protected Setup Budget)*
- **Target Words:** `1,000 words`
- **Locations:**
  - **Red Ford Crossing:** Broad shallow red-clay ford flanked by low sandy shelves, willow thickets, and a wide grass plain leading south toward the winter pastures.
- **Relevant Characters:**
  - **Alaric & Temulun** — Fuse Valley siege discipline with steppe wagon craft into a unified defensive plan.
  - **Caradoc & Rowan** — Organize crossbow volleys, spare water-casks, and heavy wooden shields behind the chained wagon axles.
  - **Batu** — Deploys his golden eagle at extreme altitude to read Kadan's approaching dust columns and blind enemy scouts.
  - **Warlord Kadan** — Advances down from the north with three thousand confident riders, expecting beaten fugitives or a static ditch he can easily outflank and starve.
- **Key Events:**
  1. **Refusing a Static Trap:** Gathering with loyal southern clan chiefs and caravan masters at **Red Ford**, Alaric rejects digging simple earthen ditches—knowing Kadan's three thousand horse-archers would simply circle wide, sever water access, and bleed them dry.
  2. **Forging the Wagon-Ring (*Laager*):** Drawing on caravan fortress traditions and Khazad-Throm timber bracing, Alaric and Temulun command seventy heavy iron-rimmed supply carts to wheel into a tight oval **wagon-ring (*laager*)** straddling the firm red-clay approach of the ford. Wagons are chained axle-to-axle, gaps stuffed with earth-filled grain sacks, spare water casks lashed inside the hub, and concealed sally-gaps left on the leeward side for Temulun's reserve cavalry.
  3. **The Dragon Hidden in Plain Sight:** Rather than letting Vaelor roost visibly atop the carts as a target for three thousand bows, Alaric beds the sapphire dragon down inside a deep willow-shaded hollow behind the southern riverbank—with Batu's eagle watching the upper sky so Vaelor will strike only when enemy quivers thin and wind shifts.
  4. **Three Thousand Hooves at Dawn:** At sunrise beneath thickening storm-gray clouds, Kadan's war-horns echo across the northern grass. Three thousand riders deploy in wide crescent horns, expecting panic—only to halt briefly at the sight of a chained wooden fortress bristling with steel shields and crossbows across their crossing. Kadan lowers his horned helm and signals the circling arrow-storm to begin.
  5. **Logistics Ledger (Battle Stations):** `Fortification: 70 chained wagons (laager) astride Red Ford` · `Water: 24 full river-casks secured inside ring` · `Forces: ~450 loyal steppe riders + Alaric, Caradoc, Rowan + rested Vaelor concealed in leeward river-hollow`.
- **Tactical / Cultural / Thematic Beats:**
  - **Historical Steppe & Frontier Engineering:** Explains cleanly *why* a chained wagon-ring (*laager*) neutralizes steppe cavalry shock and protects water reserves when stone castles do not exist.
  - **Discipline Before Storm:** Builds unhurried tension so Chapter 9's battle lands with full tactical clarity.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_red_ford_council.jpg | Focused morning war-council RPG scene beside seventy heavy wooden caravan wagons overlooking a red-clay river crossing, Alaric, Lady Temulun, Caradoc, and clan captains tracing lines in red sand with iron spear-butts beneath gathering storm-gray clouds, no text]`
  - `[IMG: ch08_building_the_laager.jpg | Detailed painterly fantasy illustration of steppe caravan drivers, Caradoc, and Rowan chaining heavy iron-rimmed wagon wheels axle-to-axle into a tight fortified wagon-ring filled with water casks and grain-sack barricades along Red Ford's bank, no text]`
  - `[IMG: ch08_three_thousand_hooves.jpg | Sweeping wide panorama at sunrise as a dark crescent wave of three thousand armored steppe horse-archers and lancers thunders across golden grass toward the chained timber wagon-ring at Red Ford under dramatic storm-gray skies, no text]`

---

### Chapter 9: Storm Over the Open Sky *(Climax Part II — Protected Unhurried Battle Budget)*
- **Target Words:** `1,250 words`
- **Locations:**
  - **Red Ford Wagon-Ring & Surrounding Grass Plain:** Splintered wagon-sideboards bristling with feathered shafts, churning red river mud, swirling prairie dust-gusts, and the open sky boiling with wind and sun-glare.
- **Relevant Characters:**
  - **Alaric** — Commands shield discipline inside the ring, times the counter-sortie, and fights Kadan's champion and Kadan himself beside the fallen standards.
  - **Vaelor** — Patiently waits out the initial arrow-storm, then explodes out of sun-glare beneath enemy bow-arcs to break Kadan's reserve wing.
  - **Lady Temulun** — Leads the decisive leeward cavalry breakout on her steppe charger, rallying undecided clans watching from the western hills.
  - **Caradoc, Rowan & Batu** — Caradoc anchors the river-gate shield-wall against Kadan's lancers; Rowan coordinates crossbow volleys; Batu's eagle tracks the shifting wind and enemy flank signalers.
  - **Warlord Kadan** — Sees his tactical certainty unravel as arrows run dry, wind turns dust into his archers' eyes, and his own oath-breaking isolates him.
- **Key Events:**
  1. **The Roaring Arrow Spiral:** Kadan's horse-archers gallop in overlapping circles around the **wagon-ring**, loosing relentless hailstorms of arrows into the timber sideboards while his heavy lancers batter the river-gate chain. Inside the *laager*, Caradoc holds shields locked over crossbow teams, forbidding wasted shots until lancers ride within thirty paces—conserving bolts while Kadan's outer riders burn through their quivers.
  2. **The Wind Turns & Vaelor Strikes:** As rising storm-gusts whip red dust directly into the circling archers' eyes and Kadan commits his reserve lancers to smash the ford gate, Batu signals from the wagon-bed with a red cloth. **Vaelor** surges upward out of the river-hollow straight through the low sun-glare—flying *beneath* the high arrow-arc along the churned dust-line—and unleashes sweeping flame across the dry grass *behind* Kadan's reserve standard-bearers, panicking their war-horses without roasting fleeing riders.
  3. **The Leeward Breakout:** With Kadan's outer ring thrown into chaos and quivers nearly empty, **Temulun** leads four hundred loyal riders bursting out through the wagon-ring's unchained leeward sally-gap, rolling up Kadan's exposed flank while Caradoc's men hack open the river-gate to counter-charge.
  4. **The Duel Beneath the Fallen Standard:** Cornered beside the stolen **White Horse-Tail Standard**, Kadan's towering shield-champion charges Alaric on a heavy black stallion; Alaric braces his blue-and-silver shield, deflects the lance-point, and unhorses the champion with a clean pommel-strike. **Warlord Kadan** spurs forward himself, trading fierce back-and-forth blows—his heavy saber denting Alaric's silver pauldron and knocking him down to one knee in the red mud before Alaric catches Kadan's second cut on the *Sword of the Dawn*'s crossguard, hooks Kadan's stirrup-strap, and drags the oath-breaker sprawling into the dirt. Refusing to execute a disarmed foe in cold blood, Alaric holds his blade steady while watching clan elders ride onto the field to witness Kadan's defeat.
- **Tactical / Cultural / Thematic Beats:**
  - **Unhurried Climax Pacing:** Dedicates full space to all four battle phases (attrition against the *laager*, Vaelor's low sun-glare flank strike, Temulun's leeward cavalry burst, and Alaric's gritty dismounted-vs-mounted duel with Kadan).
  - **Justice Over Slaughter:** Sparing Kadan's life for lawful Kurultai judgment proves that the Riders fight for **law and hospitality**, not conquest.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_spiraling_arrow_storm.jpg | Intense dramatic RPG battle painting of hundreds of steppe horse-archers circling the chained timber wagon-ring in roaring dust clouds while feathered arrows bristle from wagon planks and Caradoc shields crossbowmen crouching behind water casks, no text]`
  - `[IMG: ch09_sun_glare_vaelor_strike.jpg | Monumental action illustration of sapphire-blue dragon Vaelor bursting low out of golden-gray storm clouds and sun-glare beneath arching arrows, breathing bright orange fire into grass behind Warlord Kadan's panicked reserve banner-bearers, no text]`
  - `[IMG: ch09_leeward_cavalry_burst.jpg | Sweeping tactical combat plate as Lady Temulun in indigo-and-cream silk coat and steel cap leads four hundred loyal steppe riders surging out through unchained wagon gaps to slam into the flank of disordered enemy lancers across red river mud, no text]`
  - `[IMG: ch09_alaric_unhorses_kadan.jpg | Gritty close-quarters climax duel in churned red mud beside the fallen White Horse-Tail Standard, Alaric bracing his dented deep-blue shield and Sword of the Dawn to pull armored Warlord Kadan from his saddle as storm clouds part behind watching clan elders, no text]`

---

### Chapter 10: The White Standard
- **Target Words:** `900 words`
- **Locations:**
  - **Rebuilt Kurultai Hearth Ring (River of Ten Banners):** Fresh white felt *gers* raised beneath a vast clearing sapphire-blue sky; warm sunset gold spilling over quiet grass.
  - **Western Foothills Toward Khazad-Throm:** Gentle upward trail leading back toward snow-capped dwarven peaks as evening fires twinkle across the plains behind.
- **Relevant Characters:**
  - **Great Khan Temulun** — Raised by open acclaim of all clans; anchors her rule in restored hearth-law and fair caravan covenants.
  - **Alaric & Vaelor** — Honored guests returning home with earned wisdom rather than tribute or conquest.
  - **Batu, Caradoc & Rowan** — Celebrated quietly around the hearth-fires; Batu gifts Rowan a braided falconer's whistle in fellowship.
  - **Kadan (Bound for Judgment)** — Stripped of clan rank before all banners—living proof that breaking guest-right destroys even the proudest warlord.
- **Key Events:**
  1. **The Judgment of the Hearth:** Three days later beneath an open blue horizon, the full **Kurultai** reassembles around the restored hearth-fire. Presenting the fouled water proof and witnesses from the night raid, the council elders strip **Warlord Kadan** of his clan rank and war-command for violating the **Hospitality Oath**, sentencing him to lifelong exile on the outer salt wastes rather than summary slaughter.
  2. **Raising the White Standard:** By unanimous shout of spears and bowed banners, the clans raise the **White Horse-Tail Standard** (*Sulde*) and proclaim **Great Khan Temulun**. Temulun kneels first to pour cool milk and salt onto the central hearth-earth, swearing never to rule by ambush or broken salt.
  3. **The Iron Paiza of Mutual Sanctuary:** Seated together on woven felt outside the council ring—not above the elders, but among them—**Great Khan Temulun** and **Alaric** exchange matching **Iron Paizas of Mutual Sanctuary**, sealing a twenty-year treaty guaranteeing open, guarded caravan roads from the Golden Steppe through Khazad-Throm to the Valley of Dragons.
  4. **Escort to the Western Ridge:** When Alaric, Caradoc, and Rowan mount for home, a thousand steppe riders gallop beside them across the golden grass all the way to the western foothills, shouting farewell beneath **Vaelor's** wide sapphire wings. Looking back over the vast unguarded sea of grass, Alaric reflects that stone keeps guard only walls—yet kept oaths guard the world.
  5. **Logistics Ledger (Quest Complete):** `Treaty: Iron Paiza of Mutual Sanctuary Sealed (Steppe <-> Khazad-Throm <-> Valley)` · `Losses: Heavy wagons left behind (replaced by Khanate trade pact)` · `Status: All Riders & Vaelor returning home whole`.
- **Tactical / Cultural / Thematic Beats:**
  - **Complete Spine Closure:** Echoes Chapter 1's single iron *paiza* with reciprocal **Mutual Sanctuary**, proving *"Where no walls stand, only sworn trust and shared endurance keep the horizon from devouring everyone."*
  - **Unhurried Denouement:** Honors cultural rituals (pouring milk and salt, open-acclaim *Sulde* raising, thousand-rider escort) rather than rushing the victory.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch10_white_standard_acclaim.jpg | Majestic golden-hour fantasy painting at the restored Kurultai ring under clearing deep-blue skies as steppe elders and clan riders raise the towering White Horse-Tail Standard above Great Khan Temulun in indigo-and-cream silk beside a bright hearth-fire, no text]`
  - `[IMG: ch10_mutual_sanctuary_paiza.jpg | Warm intimate character scene on woven felt rugs outside the council circle as Great Khan Temulun and Alaric exchange matching wolf-and-sun stamped Iron Paizas while Caradoc, Rowan, and falconer Batu look on in shared respect, warm sunset glow, no text]`
  - `[IMG: ch10_western_ridge_escort.jpg | Sweeping triumphant closing vista from the western foothills looking back over sun-warmed golden steppe grass, a thousand galloping steppe horsemen escorting Alaric, Caradoc, and Rowan toward the mountain ridge as sapphire-blue dragon Vaelor soars overhead into clear sky, no text]`

---

## Word Budget & Plate Count Summary

| Chapter | Title | Target Words | Scene Plates (`[IMG:]`) | Tactical / Structural Focus |
|---:|---|---:|---:|---|
| 1 | *The Iron Paiza* | `800` | `2` | Castle Tarn envoy, Borin Stonehand intel, lean 3-rider + Vaelor departure |
| 2 | *Beyond the Stone Ridge* | `850` | `3` | Exposed sky shock, eagle scouting, *ger* bread-and-salt Hospitality Oath |
| 3 | *The Shadow of Kadan* | `850` | `3` | Fouled springs, Kurultai yurt city, Kadan's salt-flat stamina probe |
| 4 | *The Feigned Retreat* | `1,000` | `3` | *Parthian* arrow screen, winded heavy horses, wagon-berm dust pivot |
| 5 | *The Law of the Hearth* | `850` | `3` | Sword laid at felt threshold, Vaelor outside ring, physical water/fletching proof |
| 6 | *The Night of Broken Salt* | `950` | `3` | Broken truce night raid, stolen standard, dragon grass-fire & chalk ravine escape |
| 7 | *The Falconer's Road* | `850` | `3` | Dry gully stealth, felt-wrapped hooves, eagle vs. scout-hawks, shared last water |
| 8 | *The Wagon-Ring at Red Ford* | `1,000` | `3` | 70-cart chained *laager*, hidden river-hollow dragon, 3,000-rider dawn arrival |
| 9 | *Storm Over the Open Sky* | `1,250` | `4` | Arrow spiral attrition, low sun-glare dragon strike, leeward breakout, Kadan duel |
| 10 | *The White Standard* | `900` | `3` | Kadan exiled by clan law, Temulun acclaimed, Mutual Sanctuary Paiza, ridge escort |
| **Total** | **10 Chapters** | **`9,300` words** | **`30` plates** | Matches `heroic-saga` (`8,000–12,000` w, `20–40` plates) & outline exact math |

---

## Level 2 Review Checklist (`reviewer`)

- [x] **Outline Alignment:** All `10` chapters match `vod-7-steppes-of-the-khan.md` titles, sequence, and exact word budget (`800 + 850 + 850 + 1,000 + 850 + 950 + 850 + 1,000 + 1,250 + 900 = 9,300 words`).
- [x] **Required Chapter Fields:** Every chapter explicitly lists `Target Words`, `Locations`, `Relevant Characters`, `Key Events` (steppe diplomacy/tactics, supply/horse endurance, enemy counter-moves, and Logistics Ledgers), `Tactical / Cultural / Thematic Beats`, and `2–4` unique lowercase `[IMG: chNN_slug.jpg | ...]` cues (`30` total, zero duplicates).
- [x] **Visual Lock & Combat Hooks:** Includes concise **Visual Lock Summary** covering Alaric, Vaelor, Caradoc, Rowan, Borin Stonehand, Temulun, Batu, Kadan, riders, yurts, banners, wagon-ring, khanate terrain, and warm hearth/sunset vs. storm-gray horizons; includes optional `enemy_metadata.json` hook notes using the invariant 10-node Magic Circle while respecting the outline's `skip` default.
- [x] **Canon & Privacy Check:** Zero contradictions against `knowledge/universes/valley-of-dragons/` (`alaric`, `vaelor`, `borin-stonehand`, `khazad-throm`, `castle-tarn`, `valley-khazad-alliance`, `dragon-rider-knights`) or prior installments; zero emails, local user paths, tokens, or Drive URLs.

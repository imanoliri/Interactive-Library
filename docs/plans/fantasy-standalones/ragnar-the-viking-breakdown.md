# Ragnar the Viking — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (Level 2 Chapter Breakdown before Level 3 prose).  
> **Source Outline:** `docs/plans/fantasy-standalones/ragnar-the-viking.md` (`Writing Ideas` id `5`, Standalone `books/Ragnar_the_Viking`).  
> **Story Preset & Scale:** `heroic-saga` (Nordic seafaring coming-of-age variant) · `9` chapters · `8,200` target words (`~800` w/ch + `1,000` extra action/climax words across Ch 4, Ch 7, and Ch 8).  
> **Language, POV & Tone:** Simple/medium accessible 3rd-person English · Salt-sprayed, tactile craft & crew-bonded nautical tone (`30–40%` dialogue) · Earned coming-of-age, Thing-law, and harbor-defense resolution.  
> **Tone & Combat Lock:** Grounded historical-fantasy seamanship with coastal mythic atmosphere (no unrequested sea-monsters) · `enemy_metadata.json: skip` *(optional Gate G5 skirmish hooks documented below)* · `song.mp3: suno` (verbatim `poem.html` lyrics; Nordic tagelharpa, war drums, bronze horns, baritone & male choir).

---

## Visual Lock Summary (`Illustrator`)

Painterly historical-fantasy Viking RPG oil illustration throughout: crisp silhouettes, heavy hand-stitched wool, oiled leather, riveted round shields, tarred clinker oak, and frost-rimmed Nordic granite under dramatic chiaroscuro (amber hearth/pine-torch/pitch-firelight against slate sea-fog, icy surf, and pale northern dawn). **No embedded text, lettering, signatures, watermarks, or modern gear.**

| Subject | Locked Visual Design |
|---|---|
| **Ragnar (Age 16)** | Lean, broad-shouldered build hardened by boatyard labor; unruly sandy-brown hair tied back with a rawhide thong; steady gray-blue eyes; coarse undyed gray-brown wool tunic, salt-stained dark oiled leather jerkin, brass-pin wool cloak, iron belt-knife, bare wrist awaiting his bronze arm-ring until Ch 9. |
| **Torstein (Shipwright Uncle)** | Weather-beaten man in his late fifties; silver-streaked blond beard braided at the chin, pitch-stained knuckles, heavy canvas-and-leather apron over faded indigo wool, bronze belt-hook and favored iron adze at his hip. |
| **Ulf (Rival, Age 17)** | Taller, flashier build; braided reddish-blond hair, boastful grin (chastened and soot-smudged by Ch 8); rust-red dyed wool tunic, fur-trimmed shoulders, polished brass belt-buckle, round ash shield with red spiral rim. |
| **Skaldvik Youths & Crew** | **Soren** (15, wiry bowman in moss-green wool and knitted cap), **Toke** (14, slight frame in oversized homespun wool), **Bjarne** (15, stocky oarsman in brown wool), **Sigurd** (Ragnar's stern, proud veteran father in iron-ringed mail and sea-blue cloak), **Law-Speaker Orm** (elderly sage in deep charcoal wool with silver oath-ring). |
| **Outlaw Sea-Rovers** | **Grimnir Split-Shield** (gaunt, scarred raider captain in blackened mail, wolf-pelt mantle, bearded boarding axe, split iron-rimmed shield) and scarred crew in ragged dark wool and leather caps flying black raven-stripe sails. |
| **Skaldvik Architecture** | Steep turf-roofed timber longhouses, dragon-gabled mead-hall with carved oak pillars, tarred boat-sheds with stone slipways, fish-drying racks on gray shingle beaches, and a boulder-ringed *Thing* assembly mound lit by resinous pine torches. |
| **Vessels & Props** | **Training Faering (*Frost-Tern*):** 22-foot six-oared open clinker pine boat, single small square wool sail. **Merchant Knarr (*Fjord-Ox*):** Broad, high-freeboard clinker oak hull, deep cargo waist, weathered cream-and-ochre square wool sail, ash sweeps. **Outlaw Galley (*Black Crow*):** Sleek narrow longship with dark tarred hull and black-striped sail. **Key Props:** Dovetailed pitch-caulked sea-chest, steam-bent ash-and-pine oar, bronze arm-ring, carved honor oar. |

---

## Combat Hook Notes (`enemy_metadata.json` — `music-games` Reference)

- **Default Production Setting:** `enemy_metadata.json: skip` (matching `ragnar-the-viking.md` grounded historical-fantasy seamanship default).
- **Optional Gate G1 / G5 Toggle (`enable`):** If interactive skirmishes are enabled during Gate G5, map encounters strictly to interior Chapter 8 plates using the **invariant 10-node Magic Circle keys** (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`):

| Plate Key | Enemy Name | `magicType` | `physicality` | Encounter Role |
|---|---|---|---|---|
| `images/ch08_gunwale_shield_wall.jpg` | `Outlaw Boarding Vanguard` | `["Water", "Darkness"]` | `Medium` | Raider axemen surging across wet grapple-lines onto the *Fjord-Ox*'s waist. |
| `images/ch08_raider_captain_duel.jpg` | `Grimnir Split-Shield` | `["Storm", "Darkness"]` | `Heavy` | Ruthless outlaw captain fighting across the grounded *Black Crow*'s gunwale (`lives: 2`). |

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Uncut Arm-Ring
- **Target Words:** `800 words`
- **Locations:**
  - **Skaldvik Mead-Hall & *Thing* Mound:** Smoke-darkened timber rafters, long peat-fired hearth, carved wolf-and-wave pillars, frost-rimed stone ring overlooking the ice-breaking harbor.
  - **Torstein's Boat-Shed:** Open seaward gable smelling of pine shavings, boiled birch-tar, and wet hemp cordage above the shingle slipway.
- **Relevant Characters:**
  - **Ragnar (16)** — Quiet, observant, aching to take an adult oar-seat beside his father and brothers on the autumn voyage; resists trading empty boasts in the hall.
  - **Sigurd (Father) & Older Brothers (Eirik, Knut)** — Proud seasoned sailors; Sigurd refuses to bend village law for his youngest son—Ragnar must pass all three trials unassisted.
  - **Torstein (Uncle)** — Master shipwright who values clean joinery and calm hands over loud talk; subtly mentors Ragnar's eye for wood and tide.
  - **Ulf & Bjarne** — Loud older youths bragging of blade-scars and mocking Ragnar as a "shaving-sweeper" unfit for salt water.
  - **Law-Speaker Orm** — Announces the spring trials and displays the uncut bronze arm-ring.
- **Key Events:**
  1. **Thaw & Proclamation:** As winter shelf-ice cracks across Skaldvik fjord, Law-Speaker Orm strikes the ash staff on the *Thing* stone and names the five youths eligible for the spring coming-of-age trials: craft, crossing, and watch-duty.
  2. **Hall Boasts vs. Quiet Discipline:** Inside the smoky mead-hall, Ulf and Bjarne clatter horn cups and boast of sword-fights they never fought, baiting Ragnar over his calloused plane-hands. Sigurd catches Ragnar's eye and offers no rescue—*"An oar bends on truth, boy, not tavern wind."*
  3. **In the Boat-Shed:** Ragnar slips down to Torstein's slipway, where he runs his palm along a newly steamed oak strake and watches the cold swell outside Whaleback Reef.
  4. **The Stakes Locked:** Torstein lays out rough pine staves, iron nails, and split ash billets for the first trial, reminding Ragnar that a dishonest seam sinks a boat long before a blade ever touches it.
- **Tactical / Cultural / Thematic Beats:**
  - Introduces the **Commandment** (*"Master your oar, your craft, and your courage before demanding a man's seat"*) and the civic meaning of Skaldvik's bronze arm-ring.
  - Dialogue (`~35%`): Orm's formal *Thing* cadence, Ulf's sharp mockery, Sigurd's spare challenge, Torstein's dry boatyard counsel.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_skaldvik_fjord_hall.jpg | Painterly historical-fantasy Viking RPG oil painting of a frost-rimmed Norwegian fjord village at early spring thaw, turf-roofed timber longhouses and a carved dragon-gabled mead-hall beside dark water dotted with drifting ice floes, crisp pale dawn light, no text]`
  - `[IMG: ch01_elders_trial_stone.jpg | Painterly Viking RPG oil painting around a boulder-ringed snowy Thing assembly mound lit by pine torches, gray-bearded Law-Speaker Orm holding an uncut bronze arm-ring aloft before five expectant youths including lean sandy-haired Ragnar and boastful red-tunic Ulf, no text]`
  - `[IMG: ch01_shipwright_shed.jpg | Painterly Viking RPG oil painting inside an open-gabled timber boat-shed smelling of woodsmoke and tar, elderly shipwright Torstein in leather apron guiding young Ragnar's hands along a clinker oak hull strake beside iron adzes and glowing brazier embers, no text]`

---

### Chapter 2: Iron and Pine
- **Target Words:** `800 words`
- **Locations:**
  - **Skaldvik Boatyard & Trial Yard:** Open snow-packed workyard along the slipway, steaming timber troughs over iron fire-pits, iron cauldron of bubbling pine pitch, rough saw-horses.
- **Relevant Characters:**
  - **Ragnar** — Patient, methodical; chooses proper seasoning and tight dovetails even as darkness falls and frost bites his fingers.
  - **Ulf** — Impatient to finish first and win easy applause; cuts shallow corner-joints and steals Ragnar's cured dry pitch-cakes while backs are turned.
  - **Soren & Toke** — Struggling younger candidates; Ragnar quietly shares a scrap of beeswaxed wool and shows Toke how to brace an adze without slicing his shin.
  - **Torstein & Elder Judges** — Inspect finished work not by surface polish, but with buckets of icy fjord water and deadweight leverage.
- **Key Events:**
  1. **The First Trial Set:** Each candidate receives rough pine boards, raw wool fleece, iron rivets, and a cracked training oar—tasked before dusk with building a watertight sea-chest and mending the oar strong enough to bear a grown man's pull.
  2. **The Shortcut Theft:** Ulf hammers sloppy butt-joints together in half the time, then slips over when Ragnar fetches hearth-water and pockets two cakes of dry, twice-boiled pine pitch, leaving Ragnar only crumbly raw resin and damp wool scraps.
  3. **Craft Under Pressure:** Refusing to waste breath accusing Ulf without proof, Ragnar heats rocks in the fire-trough to steam-bend a straight ash splint across his split pine oar-loom, binds it with tar-soaked hemp, and cuts tight beveled joints into his sea-chest before working raw resin slow over coals with rendered mutton fat and twisted wool caulking.
  4. **The Water Test:** At torchlit dusk, Torstein fills each chest with icy fjord brine and braces every oar between two timber trestles. Ulf's flashy chest leaks dark streams through its corners and his un-steamed splice cracks under weight; Ragnar's holds every drop dry and flexes clean under Torstein's full heel.
- **Tactical / Cultural / Thematic Beats:**
  - Deeply tactile **Clinker Craft** education: steam-bending ash for tensile spring, beveling pine joints so moisture swells seams shut, and why boiled pine pitch + wool fleece caulking outlasts hasty glue.
  - Quietly stocks the exact tools (watertight wool cordage, resin, iron nails, spare wedges) inside Ragnar's sea-chest that will save their lives in Chapter 4.
  - Dialogue (`~30%`): brisk yard banter, Ulf's smug gloating before the water test, Torstein's blunt inspection verdict.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_sea_chest_joinery.jpg | Painterly Viking RPG oil painting of teen Ragnar kneeling in snow-dusted boatyard sawdust carefully fitting beveled pine sea-chest dovetails with a wooden mallet and iron chisel while rivals rush noisily at nearby benches, warm brazier light against cold blue twilight, no text]`
  - `[IMG: ch02_ash_oar_bending.jpg | Painterly Viking RPG oil painting close-to-medium shot of Ragnar wrapping hemp cordage around a steam-bent ash splint on a split pine oar beside a smoking stone steam-trough and bubbling pitch kettle, focused expression, glowing amber embers, no text]`
  - `[IMG: ch02_midnight_pitch_caulk.jpg | Painterly Viking RPG oil painting under flickering pitch-torches as shipwright Torstein tests a finished wooden sea-chest filled with dark fjord water while Ulf's poorly joined chest leaks beside it onto frozen mud, dramatic chiaroscuro, no text]`

---

### Chapter 3: The Skerry Crossing
- **Target Words:** `800 words`
- **Locations:**
  - **Skaldvik Slipway & Outer Sound:** Iron-gray chop, cold northeast gust rolling off snow-capped ridges, jagged black skerries framing the channel.
  - **Black Gull Island:** Windswept basalt dome white with guano and nesting gull ledges, crowned by a weathered cairn of white quartz marker stones.
- **Relevant Characters:**
  - **Ragnar** — Assigned bow-lookout and trim watch on the outward leg; reads the falling seabirds and slate cloud shelf before the wind hits.
  - **Ulf** — Named tiller-man for the outbound race by seniority; treats the crossing as a sprint to humiliate Ragnar after Ch 2's rebuke.
  - **Soren, Bjarne & Toke** — Oarsmen caught between Ulf's loud shouting and growing dread as swells steepen.
  - **Sigurd (Aboard Escort Cutter)** — Observes from two cables astern until squall-blinding spray separates the training boat from the escort.
- **Key Events:**
  1. **Outward Bound in the *Frost-Tern*:** Five youths launch the six-oared training faering across the windy sound to fetch a white cairn stone from Black Gull Island, shadowed at safe distance by an adult escort cutter.
  2. **The Warning Signs:** After snatching the marker stone off Black Gull's slick shingle, Ragnar spots gulls diving low toward shore shelter and long cross-swells turning dark olive under a bruised sky—urging Ulf to strike the sail and ship oars for the leeward pass.
  3. **Ulf Crowds Canvas:** Furious at losing face, Ulf orders Bjarne to haul the small wool square-sail taut to beat the escort cutter back to Skaldvik harbor. He lashes the halyard fast just as a sudden katabatic squall slams down the cliffs.
  4. **The Yardarm Snaps:** Whitecaps swallow the escort cutter from sight; the *Frost-Tern* heels gunwale-under, the pine yardarm cracks like a gunshot and drops wet wool across the thwarts, and screaming cross-seas fling the crippled faering toward razor-backed outer skerries.
- **Tactical / Cultural / Thematic Beats:**
  - Grounded **Nordic Weather Lore**: dropping seabirds, steepening cross-chop against tide, and the cardinal sin of belaying a small boat's sheet/halyard in squally fjord winds.
  - Dialogue (`~40%`): shouted helm disputes, tense oar-bench fear, crisp warning cries over rising wind.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_faering_launch.jpg | Wide painterly Viking RPG oil painting of five youths pushing a sleek six-oared clinker pine faering boat off Skaldvik's shingle beach into choppy slate-gray fjord water under towering snow-streaked cliffs, wool sail furled on deck, no text]`
  - `[IMG: ch03_black_gull_island.jpg | Painterly Viking RPG oil painting of dark basalt Black Gull Island lashed by white foam as Ragnar in soaked gray wool holds a white quartz cairn stone while glancing uneasily toward dark storm clouds and low-wheeling seabirds, no text]`
  - `[IMG: ch03_snapped_yardarm_squall.jpg | Action-packed painterly Viking RPG oil painting from deck-level aboard the heeling faering in furious whitecaps as the wooden yardarm snaps in a howling gale, soaking wool sail crashing across oarsmen while Ulf loses grip on the tiller, no text]`

---

### Chapter 4: Cold Water, Steady Hands
- **Target Words:** `950 words` *(Mid-book storm/skerry survival beat — `+150` extra words)*
- **Locations:**
  - **Outer Skerry Shelf:** Wet black granite whaleback half-awash at mid-tide, gravel cove jammed with driftwood kelp, towering windbreak boulder blocking northeast sleet.
- **Relevant Characters:**
  - **Ragnar** — Steps calmly into command when panic freezes the older boy; turns boatyard discipline into survival triage.
  - **Ulf** — Shatters under real cold and rising tide; shouts wildly at the lost sail before retreating beside the rocks in shame.
  - **Toke & Soren** — Blue-lipped and shivering near hypothermia after taking an icy wave over the bow.
  - **Bjarne** — Hesitates between Ulf and Ragnar until Ragnar puts a bailing scoop and driftwood axe in his hands.
- **Key Events:**
  1. **Grounded on the Reef:** A wave lifts the crippled *Frost-Tern* onto a gravel shelf between two fangs of black granite, cracking a lower **garboard strake** beside the keel so freezing brine wells around the floorboards.
  2. **Breaking Panic:** Ulf wails that they are dead men and tries to shove the boat back off into breaking surf; Ragnar blocks the gunwale, snaps a sharp order to Bjarne and Soren to haul the hull higher onto gravel before the rising tide claims it, and drives Toke away from the spray behind a giant windbreak boulder.
  3. **Fire & Field Repair:** Using dry birchbark tinder, flint, and the twisted wool cordage + pine-resin pot preserved inside his watertight Ch 2 sea-chest, Ragnar kindles a sheltered driftwood fire to thaw Toke and Soren's hands, then heats his resin-and-tallows mixture to wedge and caulk the split garboard strake from the inside out while Bjarne cuts a jury-rigged mast-stump for a storm-oar.
  4. **Watches Through the Sleet:** With the rising tide lapping inches below their fire shelf, Ragnar splits the night into half-hour bailing and lookout watches—keeping every boy moving, rubbing frost from fingers, and drinking melted sleet until pale dawn exposes a narrow slack-tide gut between the inner rocks.
- **Tactical / Cultural / Thematic Beats:**
  - **Survival & Craft Payoff:** Every detail Ragnar built in Chapter 2 (the waterproofed sea-chest, dry wool caulking, resin, and steam-bent wood sense) directly keeps the crew alive here.
  - **Leadership Proof:** Shows that true authority is keeping others steady, warm, and purposeful when fear strikes—not shouting loudest.
  - Dialogue (`~35%`): urgent commands over crashing surf, Toke's chattering fear, quiet watch-calls by firelight.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_skerry_shipwreck.jpg | Dramatic painterly Viking RPG oil painting of a bruised six-oared faering jammed onto a wet black granite skerry amid foaming freezing surf and sleet, youths straining together to haul the bow above breaking waves, no text]`
  - `[IMG: ch04_caulking_split_strake.jpg | Intimate painterly Viking RPG oil painting behind a tall granite windbreak boulder lit by a crackling driftwood fire in blinding sleet, Ragnar heating pine resin in an iron cup to caulk a cracked lower hull plank with wool cordage while shivering younger boys warm their hands, no text]`
  - `[IMG: ch04_dawn_tide_channel.jpg | Atmospheric painterly Viking RPG oil painting at cold silver-blue dawn as sleet clears off the outer skerries, five exhausted youths preparing to push their patched faering into a calm narrow slack-tide channel winding between jagged sea-rocks, no text]`

---

### Chapter 5: Fog on the Sound
- **Target Words:** `800 words`
- **Locations:**
  - **Fog-Bound Sound:** Dense pearlescent sea-mist swallowing every mountain peak and shore cairn; glassy oil-dark swells whispering over submerged granite teeth.
  - **Skaldvik Harbor Quay:** Torchlit wooden jetty crowded with anxious mothers, elders, and the returning adult escort cutter.
- **Relevant Characters:**
  - **Ragnar** — Takes the steering-oar with quiet focus; applies his father's blind-navigation lore rather than guessing wildly in fog.
  - **Soren & Bjarne** — Bow-sounders calling depth and kelp sightings in low, disciplined whispers.
  - **Ulf** — Silenced and humbled; pulls steady port stroke without complaint for the first time.
  - **Sigurd, Torstein & Law-Speaker Orm** — Waiting on the slipway as the patched faering glides out of the white veil.
- **Key Events:**
  1. **Blind Crossing:** Pushing off at slack tide, a thick white sea-fog drops across the sound, erasing Skaldvik's cliffs and leaving no sun or landmark to steer by.
  2. **Wayfinding Without Sight:** Remembering Sigurd's winter lessons, Ragnar steers by **swell rebound** (listening for the hollow double-slap of waves bouncing off steep eastern headlands), trails a weighted line for gravel shoals, and reads the lean of **kelp beds** pointing into the flood current toward harbor.
  3. **Through the Sunken Teeth:** With Soren probing ahead with a spare oar-shaft and the crew pulling soft, unbroken cadence, the *Frost-Tern* threads past two hidden rock fangs—hearing surf hiss yards off the starboard quarter before the quiet cove waters flatten beneath their keel.
  4. **Harbor Verdict:** Gliding out of the fog onto Skaldvik's shingle beach—every boy alive, the cairn stone intact, and the patched hull dry—Ragnar refuses to blame Ulf aloud. Yet Bjarne and Toke speak the truth to Law-Speaker Orm, and Sigurd rests a quiet, steady hand on Ragnar's shoulder before the hall.
- **Tactical / Cultural / Thematic Beats:**
  - Core educational pillar (**Nordic Wayfinding**): wave-refraction off cliffs, kelp-strand current reading, lead-line depth sounding, and silent oar-discipline in fog.
  - **Metaphysical Rule Confirmed:** *"The northern sea exposes boasters and cowards alike; true honor belongs to the sailor who keeps his crew alive."*
  - Dialogue (`~30%`): hushed rhythmic bow-calls in fog, crisp harbor welcome, understated praise from elders and father.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_fog_kelp_wayfinding.jpg | Painterly Viking RPG oil painting of a small oak-and-pine faering gliding silently through thick pearl-white sea-fog, Ragnar gripping the steering-oar intently while peering down at trailing brown kelp ribbons and dark rhythmic swells, no text]`
  - `[IMG: ch05_reef_passage_rowing.jpg | Painterly Viking RPG oil painting of four muffled youths rowing in tight silent rhythm past jagged barnacle-encrusted granite teeth half-hidden in swirling mist as Soren tests the shallow water ahead with a long oar-shaft, no text]`
  - `[IMG: ch05_skaldvik_harbor_return.jpg | Warm-cool painterly Viking RPG oil painting at Skaldvik's torchlit shingle harbor as the patched faering emerges whole from thick mist, relieved families, Law-Speaker Orm, and proud Sigurd waiting at the water's edge, no text]`

---

### Chapter 6: Smoke on the Headland
- **Target Words:** `800 words`
- **Locations:**
  - **Skaldvik Watch-Headland & Harbor:** Steep turf-capped promontory crowned with a stacked beacon-pyre; below, the village quay and the broad merchant knarr *Fjord-Ox* moored beside empty slips.
  - **Whaleback Reef (Distant Horizon):** White surf line enclosing four low, overloaded Skaldvik herring-boats hemmed in by three dark-sailed outlaw hulls.
- **Relevant Characters:**
  - **Ragnar** — Spotter of the warning flare; refuses to hide behind youth when fishermen—including crippled old netters and boys' fathers—face slaughter.
  - **Torstein** — Veteran shipwright and one-time coastal shield-man; knows the broad knarr's deep hull and the harbor's shifting tides better than any man left ashore.
  - **Law-Speaker Orm & Village Elders** — Torn between caution (waiting for Sigurd's timber-party inland) and the immediate doom of the herring fleet.
  - **Ulf, Soren & Bjarne** — Ulf faces a moral fork: slink to the rear or step onto the knarr's bench to redeem his cowardice on the skerry.
- **Key Events:**
  1. **The Horn and the Pillar of Smoke:** Before the feast fire even catches for the youths' final watch-trial, three blasts of the bronze watch-horn roll off the outer headland, followed by a black column of wet-heather beacon smoke.
  2. **The Trap Behind Whaleback Reef:** Watchers rush to the bluff and spy three dark-sailed outlaw longships from the **Broken Islands** sweeping round Whaleback Reef—cutting off Skaldvik's four slow, low-freeboard herring-boats loaded down with spring catch.
  3. **Empty Benches Ashore:** Sigurd, Eirik, Knut, and thirty seasoned warriors are a full day's march inland felling longhouse pines. Left in port are gray-bearded elders, women, youths, and Torstein's broad-bellied merchant **knarr**, the *Fjord-Ox*—built for cargo and heavy weather, not speed.
  4. **The Call to Launch:** Elders hesitate to risk boys against seasoned sea-rovers, knowing the herring-crews will be butchered within the hour. Ragnar steps beside Torstein on the slipway, pointing to the creeping white sea-fog banking along the outer skerries and the hidden **shifting sandbar** at the inner cut—declaring they don't need to outrun three galleys, only bait the fastest one onto gravel.
- **Tactical / Cultural / Thematic Beats:**
  - **Civic Defense Ethos:** Distinguishes lawful community defense of working fisherfolk from outlaw raiding; shows elders and youths stepping into the breach together.
  - Sets up the tactical asymmetry of **knarr vs. longship**: the *Fjord-Ox* draws deeper water at the waist when ballasted, yet sits broad and high-sided like a floating wooden wall if boarded—while sleek longships rely on speed and shallow sprint-oars unless tricked onto a falling sandbar.
  - Dialogue (`~40%`): urgent watch-bluff debate, tense council at the slipway, Ragnar and Torstein laying out the decoy plan.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_headland_beacon_smoke.jpg | Dramatic wide painterly Viking RPG oil painting of a rugged coastal headland watchtower blowing a dark plume of beacon smoke into gray sky as watchmen sound a long bronze horn overlooking a distant fjord bay, no text]`
  - `[IMG: ch06_raider_sails_reef.jpg | Painterly Viking RPG oil painting seen from high cliffs looking out toward white-foamed Whaleback Reef where three menacing dark-hulled outlaw longships with black-striped sails close around four small laden herring-boats, no text]`
  - `[IMG: ch06_harbor_knarr_muster.jpg | Painterly Viking RPG oil painting on Skaldvik's busy timber quay as Torstein, Ragnar, and village youths alongside gray-bearded veterans load round shields, axes, and ballast stones into the broad oak merchant knarr Fjord-Ox beneath darkening clouds, no text]`

---

### Chapter 7: Out into the Teeth
- **Target Words:** `1,150 words` *(Climax Part I — `+350` extra tactical/nautical words)*
- **Locations:**
  - **The Outer Sound & Shifting Sandbar (Inner Cut):** Boiling tide-rip veiled in rolling gray sea-fog; narrow crooked gravel channel barely wide enough for one hull between foaming shoals.
- **Relevant Characters:**
  - **Ragnar** — Takes the knarr's heavy side-rudder beside Torstein, threading the narrow cut by memory of kelp lines and winter soundings.
  - **Torstein** — Commands the deck cadence, drilling youths and veterans on oar-stroke and shield-stacking along the high gunwales.
  - **Ulf, Soren & Bjarne** — Pulling hard on the heavy sweeps; Ulf silently accepts orders at the waist bench.
  - **Grimnir Split-Shield (Outlaw Captain)** — Aboard the swift lead galley *Black Crow*; smells an easy merchant prize packed with silver or wool and breaks formation from his two slower consorts to hunt the lone knarr.
- **Key Events:**
  1. **Skeleton Crew Under Oars:** With twenty-two hands—half-youths, half old fishermen and smiths—the broad *Fjord-Ox* surges out through the harbor gap under reefed sail and steady sweeps, flying no war-banner so she looks like a clumsy fleeing trader.
  2. **The Decoy Turn:** Catching sight of the heavy merchant hull wallowing clear of the fog-bank, **Grimnir Split-Shield** leaves his two trailing ships to harry the distant reef and drives the swift *Black Crow* hard across the bay to cut off the richer prize—giving Skaldvik's four herring-boats a narrow window to slip toward the inshore rocks.
  3. **Enemy Counter-Move (Closing Speed):** On open chop, the lean *Black Crow* eats up water twice as fast as the broad knarr; outlaw archers loose iron-tipped shafts across the stern-post, pinning Bjarne behind an oak cargo-chest and nicking Torstein's shoulder as Grimnir's drum beats faster for a ramming strike.
  4. **Threading the Inner Cut:** Rather than fleeing seaward, Ragnar wrenches the steering-oar hard to larboard—guiding the *Fjord-Ox* directly into the milky-green **inner cut** over the shifting sandbar where spring tides boil. Riding the very crest of the ebbing swell, the knarr's rounded belly scrapes shingle once and clears into deep water beyond—while **Grimnir**, blinded by spray and greedy for the board, drives the longer, sharp-keeled *Black Crow* straight across the falling bar.
- **Tactical / Cultural / Thematic Beats:**
  - **Tactical Seamanship:** Turning the knarr's apparent weakness (clumsy merchant shape) into bait, using ebb-tide timing and inner-cut shoal memory against superior numbers and speed.
  - **Unhurried Pacing:** Gives the chase, arrow-storm, helm strain, and shallow-bar scrape full tactile weight before iron meets iron in Chapter 8.
  - Dialogue (`~35%`): rhythmic sweep-counts, sharp arrow warnings, Grimnir's distant war-horn, Ragnar's crisp helm calls to Torstein.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_knarr_fog_sortie.jpg | Painterly Viking RPG oil painting of the broad oak merchant knarr Fjord-Ox emerging from swirling gray sea-fog under reefed cream-and-ochre square sail, youths and bearded veterans pulling long ash sweeps in fierce unison, no text]`
  - `[IMG: ch07_inner_cut_decoy.jpg | Dramatic painterly Viking RPG oil painting of a sleek black-sailed outlaw longship bristling with armed raiders overtaking the broad merchant knarr across foaming green swells as feathered arrows thud into the oak stern-post while Ragnar leans hard on the steering-oar, no text]`
  - `[IMG: ch07_sandbar_chase.jpg | Wide dramatic painterly Viking RPG oil painting showing the broad knarr slipping cleanly through a narrow pale-green channel beside breaking white shoals as sea-fog wraps the pursuing outlaw galley surging blindly toward hidden gravel, no text]`

---

### Chapter 8: The Sandbar Stand
- **Target Words:** `1,300 words` *(Climax Part II — `+500` extra battle & duel words)*
- **Locations:**
  - **The Sandbar Gravel Spit & Locked Gunwales:** Both hulls grinding side-to-side atop the shallow tidal bar as ebbing currents froth waist-deep along the keel; wet oak planks slick with spray and blood; Skaldvik's returning horn-boats closing across the harbor mouth behind the mist.
- **Relevant Characters:**
  - **Ragnar** — Fights with short sea-axe, boat-hook, and round ash shield; holds the critical forward waist where height and balance decide survival.
  - **Torstein** — Anchors the shield-wall's center despite a grazed shoulder, roaring calm cadence so youths don't break formation.
  - **Ulf** — Redeems his name in iron and sweat: locks shields shoulder-to-shoulder with Ragnar and catches an axe-blow meant for Soren.
  - **Soren, Bjarne & Skaldvik Veterans** — Hold the aft rail, hurling ballast stones and severing grappling ropes.
  - **Grimnir Split-Shield** — Desperate outlaw captain who realizes too late his ship is stranded on falling tide and tries to hack through the bow-wall before village boats arrive.
- **Key Events:**
  1. **Keel on Gravel:** The *Black Crow*'s sharp oak stem slams hard onto the hidden gravel spine with a bone-jarring crack, slewing broadside as the falling tide pins her stern. Swearing furiously, **Grimnir** flings iron grapnels over the *Fjord-Ox*'s waist to drag the defenders down with him—or seize a floating hull before the water drops.
  2. **The Gunwale Shield-Wall:** Torstein slams the defenders' round shields edge-to-edge along the higher cargo rail. Outlaw boarders scramble up the slick strakes under whistling sling-stones from Soren and Bjarne; Ragnar parries an iron spear with his shield boss, drives the attacker back into waist-deep surf with a blunt boat-hook shaft, and chops the first taut grapple-line free.
  3. **Enemy Counter-Move & Shield-Wall Test:** Roaring through the breach, **Grimnir Split-Shield** vaults onto the knarr's forward rail behind his scarred vanguard, shattering an elder's shield and driving Torstein down to one knee on wet planks. Ulf steps cleanly into the gap beside Ragnar—shield rim splintering as he absorbs Grimnir's backhand swing—giving Ragnar room to lock Grimnir's bearded axe-head inside his shield-rim twist and drive his knee against the captain's mail, pitching Grimnir backward across the locked gunwales onto his own tilting deck.
  4. **The Falling Tide & Encirclement:** Before Grimnir's stunned crew can surge again, Ragnar and Ulf hack the remaining stern grapnels cleanly away, letting the *Fjord-Ox* swing free off the deeper ledge. Trapped high on drying gravel as two dark consort ships veer away in the fog at the sound of returning **village horn-boats** and freed herring-skiffs swarming out from Skaldvik's inner cove, Grimnir's stranded raiders drop their blades as the tide leaves them stranded.
- **Tactical / Cultural / Thematic Beats:**
  - **High-Freeboard & Tide Advantage:** Uses real Viking naval mechanics—why a higher-sided **knarr** acts like a timber fortress against boarders from a low stranded **longship**, and how cutting grapple-lines defeats superior numbers without needless slaughter.
  - **Chastened Brotherhood:** Ulf proves his courage quietly beside Ragnar without boasting; victory comes through shield-wall solidarity rather than solo superheroics.
  - Dialogue (`~35%`): sharp shield-wall commands, Grimnir's harsh taunts, breathless cries as ropes snap and village horns answer through the fog.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_raider_keel_aground.jpg | Dramatic painterly Viking RPG oil painting of the black-sailed outlaw galley Black Crow grinding hard onto a foaming gravel sandbar in sea-mist, outlaw crew hurling iron grappling hooks across churning water toward the higher wooden wall of the merchant knarr, no text]`
  - `[IMG: ch08_gunwale_shield_wall.jpg | Intense painterly Viking RPG battle painting along the wet oak gunwale of the knarr Fjord-Ox, Ragnar, scarred shipwright Torstein, and Ulf locking round painted shields shoulder-to-shoulder against climbing outlaw axemen amid flying spray and hurled ballast stones, no text]`
  - `[IMG: ch08_raider_captain_duel.jpg | Dynamic close-quarters painterly Viking RPG duel on slick tilting deck planks as Ragnar twists his ash round shield to lock the heavy bearded axe of Grimnir Split-Shield while Ulf guards his flank against dark-clad sea-rovers in rolling fog, no text]`
  - `[IMG: ch08_horn_boats_encircle.jpg | Triumphant wide painterly Viking RPG oil painting as the merchant knarr swings free into deep water with severed grapple ropes while the stranded outlaw galley tilts high on an ebbing gravel bar, surrounded by Skaldvik fishing skiffs and horn-boats emerging through clearing mist, no text]`

---

### Chapter 9: Seat at the Oar
- **Target Words:** `800 words`
- **Locations:**
  - **Skaldvik Harbor & Torchlit *Thing* Meadow:** Returning timber-party warriors mingling with relieved fishermen along the slipway; above, the stone *Thing* ring glowing beneath tall resinous pine torches and clear northern stars.
  - **Flagship Longship Pier:** Sigurd's sleek sea-going longship moored cleanly for the autumn trade-and-guard voyage, oak oars racked neatly along the thwarts.
- **Relevant Characters:**
  - **Ragnar** — Quiet, frost-burnished, no longer chasing praise; accepts honor with steady humility toward his shipmates and Torstein.
  - **Sigurd (Father) & Brothers (Eirik, Knut)** — Return from inland timber-felling to learn their youngest held the harbor; Sigurd clasps the bronze arm-ring around Ragnar's wrist with fierce quiet pride.
  - **Rescued Herring Skippers & Torstein** — Lay a finely carved honor oar at Ragnar's feet before the entire village.
  - **Ulf, Soren, Bjarne & Toke** — Stand together as tested crewmates; Ulf receives a fair second-trial chance after admitting his folly on the skerry and standing fast on the sandbar.
  - **Law-Speaker Orm** — Records the lawful capture of Grimnir's grounded ship for *Thing* judgment and formally names Ragnar a full man of Skaldvik.
- **Key Events:**
  1. **Homecoming & Lawful Judgment:** The *Fjord-Ox* returns to Skaldvik with every boy alive and the rescued herring-boats trailing safe behind, while Sigurd's inland timber-warriors march down the ridge to secure Grimnir's stranded raiders under **Thing law** rather than street vengeance.
  2. **The Fishermen's Tribute:** Beneath tall pine torches at the evening *Thing*, the oldest herring-skipper steps forward with his surviving crews and lays a freshly **carved ash oar** across the stones at Ragnar's feet—declaring that no man in Skaldvik owes his life to empty boasts, only to steady hands.
  3. **The Cut Arm-Ring Closed:** Law-Speaker Orm calls Ragnar forward; Sigurd unclasps the heavy **bronze arm-ring** and closes it firmly around Ragnar's wrist, speaking softly so only his son hears: *"I thought to teach you the sea this autumn. You have taught us what holds a village whole."*
  4. **Seat at the Bench:** Walking down to the torchlit pier beside Torstein, Soren, and a quieter Ulf, Ragnar steps aboard his father's longship and sets his hand on a scarred oak oar-loom—knowing true Viking honor lives in the craft, the crew, and the fjord behind him.
- **Tactical / Cultural / Thematic Beats:**
  - **Completing the Spine:** Closes the **Commandment**, **Metaphysical Rule**, and **Message** in concrete civic action—Thing law over blood-frenzy, earned brotherhood with Ulf, and stewardship of home waters.
  - Dialogue (`~35%`): dignified *Thing* testimony from the fishermen, Sigurd's quiet father-to-son blessing, warm camaraderie by the pier.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_torchlit_thing_assembly.jpg | Painterly Viking RPG oil painting of Skaldvik's boulder-ringed Thing assembly at starry twilight lit by tall resinous pine torches, gathered villagers, returning warriors, and elders standing in solemn circle around young Ragnar, no text]`
  - `[IMG: ch09_carved_oar_tribute.jpg | Emotional painterly Viking RPG oil painting by torchlight as weather-beaten herring fishermen lay a finely carved ash oar across the stone circle at Ragnar's feet while shipwright Torstein and younger crewmates watch proudly, no text]`
  - `[IMG: ch09_bronze_arm_ring.jpg | Stirring closing painterly Viking RPG oil painting at a calm starlit fjord pier, proud veteran father Sigurd clasping a gleaming bronze arm-ring onto Ragnar's wrist beside a sleek moored longship reflecting amber torchlight across black water, no text]`

---

## Word Budget & Plate Count Summary

| Chapter | Title | Target Words | Scene Plates (`[IMG:]`) |
|---|---|---:|---:|
| Chapter 1 | The Uncut Arm-Ring | `800` | `3` |
| Chapter 2 | Iron and Pine | `800` | `3` |
| Chapter 3 | The Skerry Crossing | `800` | `3` |
| Chapter 4 | Cold Water, Steady Hands *(Mid-Book Survival)* | `950` | `3` |
| Chapter 5 | Fog on the Sound | `800` | `3` |
| Chapter 6 | Smoke on the Headland | `800` | `3` |
| Chapter 7 | Out into the Teeth *(Climax Part I)* | `1,150` | `3` |
| Chapter 8 | The Sandbar Stand *(Climax Part II)* | `1,300` | `4` |
| Chapter 9 | Seat at the Oar | `800` | `3` |
| **Total** | **9 Chapters** | **`8,200 words`** | **`28 plates`** |

---

## Level 2 Review Checklist (`reviewer`)

- [x] **Outline Fidelity & Scale Math:** Matches `docs/plans/fantasy-standalones/ragnar-the-viking.md` (`9` chapters · `800` w/ch base + `+1,000` extra action/climax words across Ch 4 `+150`, Ch 7 `+350`, and Ch 8 `+500` = **`8,200 words`** total).
- [x] **Structural Completeness:** Every chapter (`1–9`) explicitly defines `Target Words`, `Locations`, `Relevant Characters`, `Key Events` (with enemy counter-moves/complications), and `Tactical / Cultural / Thematic Beats`.
- [x] **Visual Lock & Art Cues:** Concise **Visual Lock Summary** defines Ragnar, Torstein, Ulf, crewmates, outlaw raiders, Skaldvik architecture, and vessels; every chapter carries `3–4` unique lowercase `[IMG: chNN_slug.jpg | ...]` cues (`28` total, zero duplicates, all ending with `, no text`).
- [x] **Combat & Music Alignment:** `enemy_metadata.json: skip` matches outline default, with optional Gate G5 skirmish hooks locked strictly to interior Chapter 8 keys using invariant 10-node Magic Circle element names (`Water`, `Darkness`, `Storm`).
- [x] **Privacy & Continuity Gate:** Original standalone realm with zero `knowledge/` conflicts and zero emails, local user paths, tokens, or Drive URLs anywhere in the file.

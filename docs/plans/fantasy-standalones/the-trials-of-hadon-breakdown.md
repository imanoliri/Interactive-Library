# The Trials of Hadon — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (`docs/plans/fantasy-standalones/`).  
> **Source Outline:** `docs/plans/fantasy-standalones/the-trials-of-hadon.md` (Standalone Classical-Era Maritime Fantasy · `books/The_Trials_of_Hadon`).  
> **Story Preset & Scale:** `heroic-saga` (Classical Mediterranean seafaring & mythic-trial variant) · `9` chapters · `8,200` target words (`7 × 800 w` + `1,250 w` Ch 7 + `1,350 w` Ch 8 = `1,000` extra climax words).  
> **Language, POV & Tone:** Medium accessible 3rd-person English · Classical maritime adventure, civic honor (*xenia*), and grounded tactical seamanship (`30–45%` dialogue) · Triumphant charter & homecoming ending.  
> **Production Switches:** `enemy_metadata.json: skip` *(default)* · `song.mp3: suno` (verbatim `poem.html` lyrics; ancient lyre & frame drum, soaring brass, rhythmic rowing pulse, sweeping symphonic Mediterranean anthem).

---

## Visual Lock Summary (`Illustrator` & `Writer` Anchor)

- **Hadon (Protagonist, ~22):** Lean, sun-bronzed Kyrenos helmsman with wind-tousled dark curls, sharp sea-gray eyes, short cropped beard, and calloused oar-hardened hands. Dressed in an unbleached linen chiton belted with salt-cured leather, crimson-ochre sea-cloak pinned by a bronze compass clasp, and a light lamellar bronze pectoral/greaves when boarding in Ch 8.
- **Crew & Allied Cast Lock:**
  - **Philo (Senior Cartographer, ~60):** Silver-bearded scholar in faded indigo wool himation, bronze dividers and wax-sealed lead sounding line at his belt, carrying rolled parchment periplus charts in a brass tube.
  - **Nikos (Bosun / Stroke Oar, ~34):** Broad-shouldered veteran rower with braided dark hair, scarred forearms, leather rowing pad, and olive-trimmed tunic.
  - **Archon Kleon & Elders of Kyrenos / Thalassia:** Sun-weathered civic magistrates in white-and-saffron bordered chitons bearing bronze staffs of office.
  - **High Priestess Lyra of Delmara (~55):** Serene, silver-streaked dark hair bound in a laurel-bronze fillet, ivory pleated peplos with sea-blue mantle, carrying the notched bronze treaty ring.
  - **Steward Korax (Antagonist Agent in Ch 5):** Smooth-faced temple clerk in immaculate slate-violet robes, heavy silver ink-case, furtive gaze.
  - **Warlord Drakon (~44):** Scarred, iron-jawed pirate admiral in blackened scale cuirass and battered wolf-crested bronze helm, crimson-black cloak, wielding a heavy bronze-hilted kopis and round shield bearing a broken trident crest.
- **Vessels & Classical Aegean Arms:**
  - ***Albatross* (`twenty-oared eikosoros`):** Sleek, low-freeboard pine-and-cedar Aegean galley—ten oars per side (`20` rowers total), curved swallowtail sternpost, twin steering oars at the quarter, single square-rigged flax mainsail painted with a slate-blue albatross-and-wave emblem, and a bronze-banded cutwater bow.
  - **Pirate Blockade Squadron & Flagship:** Heavy dark-hulled biremes and triremes under Drakon, bristling with copper-sheathed waterline rams, pitch-blackened bulwarks, and tattered crimson battle pennants; allied Thalassian and Delmaran escorts carry white-and-ochre sails with golden owl and dolphin crests.
  - **Armor & Weapons:** Authentic Bronze/Classical Aegean gear—muscled or scale bronze cuirasses, crested bronze helms, round *aspis* shields with painted polis devices, ash-shafted boarding spears, short curved *kopis* blades, bronze grapnels, and coiled hemp lines.
- **Trial Sanctuaries & Mythic Sea Hazards:**
  - **Kyrenos:** Terraced white-limestone harbor crescent, dry-stone granary porticoes, cobbled agora, and stone mole.
  - **The Singing Cavern (Trial I):** Towering coastal limestone sea-arches riddled with twin tidal blowholes whose wind-resonating vaults sound like haunting siren choirs above razor-sharp reef teeth.
  - **Thalassia:** Marble-colonnaded cliff harbor and sunlit council courtyard overlooking azure fishing coves.
  - **The Boiling Narrows (Trial II):** Narrow slate-walled strait where icy mountain-river plumes collide with warm upwelling tides, churning white froth and whirlpools like a coiling abyssal sea-dragon.
  - **Delmara:** Sun-bleached marble oracle precinct perched atop sheer sea-cliffs fringed with gnarled olive groves and bronze tripods.
  - **Iron Narrows & Headland Lighthouse:** Black-basalt bottleneck guarding Kyrenos's home waters, crowned by an ancient ashlar stone beacon tower above jagged shoals and an anchored merchant hulk.
- **Art Style & Lighting Lock:** Painterly Classical mythic RPG oil illustration—luminous sunlit limestone, salt-bleached wood, turquoise shallows, and warm burnished bronze contrasted against **abyssal chiaroscuro** inside storm-dark sea-caverns, boiling deep-indigo straits, and the night-shrouded Iron Narrows lit by blazing amber oil-beacons and pitch torches. Zero modern clothing, zero embedded text, zero watermarks.

---

## Combat Mini-Game Hook Notes (`enemy_metadata.json`)

- **Default Production Setting:** `enemy_metadata.json: skip` *(matches `the-trials-of-hadon.md` Production Switches)*.
- **Optional Gate G1 Encounter Mapping (Invariant 10-Node Magic Circle):** If the operator opts to enable `enemy_metadata.json` instead of `skip`, encounters **must** reference only the invariant `scripts/magic_combat_system.js` node keys (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`) without altering node order or geometry:
  1. **Trial I — *The Singing Cavern* (Ch 2):** Primary affinities `Wind`, `Water`, `Earth` (countered via acoustic wind-reading and reef sounding rather than brute force).
  2. **Trial II — *The Boiling Narrows* (Ch 4):** Primary affinities `Water`, `Storm`, `Earth` (countered via current-reading, ballast shift, and timed oar-sprint).
  3. **Climax — *Drakon's Iron Narrows Flagship* (Ch 8):** Primary affinities `Fire`, `Water`, `Darkness` (false cliff beacon, harbor choke, and shield-wall boarding).

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Empty Granary
- **Target Words:** `800 words`
- **Locations:** The terraced limestone harbor and empty vaulted granaries of Kyrenos at midday; the sun-baked semicircular stone agora above the mole; the slipway cradling the *Albatross*.
- **Relevant Characters:**
  - **Hadon** — Young helmsman fiercely protective of his island home; chooses clear-eyed action over helpless assembly debate.
  - **Archon Kleon & City Elders** — Divided over whether to pay pirate tribute or risk a lone envoy voyage.
  - **Philo** — Aged cartographer who secretly kept the old League Periplus and bronze charter sleeve intact.
  - **Nikos & Volunteer Oarsmen** — Hard-bitten fishermen and shipwrights willing to pull for Hadon's word.
- **Key Events:**
  1. **The Blockade's Shadow:** Standing beside Kyrenos's half-empty stone granaries, Hadon watches smoke trails from burned coastal barges on the outer horizon where Warlord Drakon's pirate squadron seals the grain strait.
  2. **The Assembly Deadlock:** In the limestone agora, wealthy merchants argue for buying temporary truce with temple silver, while fishermen warn winter will starve the terraces within forty days.
  3. **The Bronze Charter Oath:** Old Philo unrolls the cracked **League Charter of Free Harbors**—a pact binding Kyrenos, Thalassia, and Delmara to mutual convoy defense—if an envoy brings three fresh wax-and-bronze seals across the blockade. Hadon steps onto the speaker's stone and pledges to captain the swift **twenty-oared *eikosoros*** *Albatross* through the eastern reefs where heavy pirate rams cannot follow.
  4. **Launching at Dusk:** Nikos and nineteen chosen oarsmen grease the hull strakes, load wax-sealed sounding leads, olive-oil amphorae, and dry biscuit, and slip past Kyrenos's sea-chain under twilight oars.
- **Tactical / Cultural / Thematic Beats:**
  - Establishes Classical Mediterranean ship craft: why a light, narrow **twenty-oared *eikosoros*** sacrifices heavy ramming weight for shallow draft, nimble turning, and silent speed over reef shelves.
  - Anchors the moral spine immediately: free citizens defend law and grain through shared risk rather than buying dishonorable peace from tyrants.
  - Dialogue (`~35%`): sharp agora debate, Philo's quiet warning about pride vs. preparation, crisp rowing orders on the slipway.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_kyrenos_agora.jpg | Painterly Classical mythic RPG oil painting of a sunlit white-limestone Mediterranean island assembly overlooking a quiet harbor and distant dark pirate sails on the horizon, a lean young navigator speaking before bearded elders in saffron-bordered chitons, no text]`
  - `[IMG: ch01_charter_scroll.jpg | Close painterly Classical oil illustration inside a shaded stone portico, an aged silver-bearded cartographer unrolling a weathered parchment sea-chart beside a bronze treaty cylinder and brass dividers before young Hadon, warm sunbeams and deep shadow chiaroscuro, no text]`
  - `[IMG: ch01_eikosoros_launch.jpg | Dramatic dusk oil painting of a sleek twenty-oared Classical Greek eikosoros galley with a slate-blue albatross sail emblem gliding past Kyrenos stone sea-wall chains into deep indigo twilight water, no text]`

---

### Chapter 2: The Singing Cavern
- **Target Words:** `800 words`
- **Locations:** The wind-carved limestone sea-arches off Cape Boreas—jagged black reef teeth, booming spray plumes, and twin hollow caverns beneath towering pale cliffs.
- **Relevant Characters:**
  - **Hadon** — Keeps steady command at the twin steering oars when superstition grips the benches.
  - **Philo** — Explains older coastal charts while trusting Hadon's ear for pitch and tide.
  - **Nikos & Oar Crew** — Frightened by sailor tales of stone sirens until Hadon turns fear into rhythm.
- **Key Events:**
  1. **The Reef Gate:** Dawn reveals the shortcut through Cape Boreas's twin limestone sea-arches—avoiding Drakon's patrol lane outside, yet dreaded by merchant crews for eerie wailing harmonics echoing off the cliff vaults.
  2. **The Siren Panic:** As swells lift toward the arch mouth, rising wind squeezes through honeycombed cliff vents in haunting, chord-like moans; two young bow oarsmen falter, whispering that sea-spirits are calling hulls onto the fangs.
  3. **Mythic Hazard Counter-Move (Natural Law):** Hadon orders oars shipped to half-stroke and drops tallow-tipped bronze sounding leads fore and aft to read depth and sandy bottom channels. Listening closely, he points out how the "singing" drops a full tone whenever crosswind gusts slam the outer leeward blowhole—revealing the exact slack-wind interval when the center channel stays calm.
  4. **Threading the Arch:** On Hadon's crisp drum-beat, the twenty oars bite in unison through the narrow shadow-vault while spray hisses across both gunwales, bursting cleanly out into sunlit blue open water bound for Thalassia.
- **Tactical / Cultural / Thematic Beats:**
  - Grounds the Metaphysical Rule: terrifying sea legends ("siren voices") reflect real acoustic resonance in karst sea-caves and changing wind vectors—reason and tallow-arming sounding leads defeat panic.
  - Classical maritime detail: tallow-plugged lead weights checking seabed grit vs. sharp rock, and the *keleustes* rowing cadence keeping twenty oars clear of reef walls.
  - Dialogue (`~30%`): tense bench whispers, Philo's pitch-and-wind confirmation, rapid rhythmic commands inside the cavern shadow.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_singing_arches.jpg | Wide dramatic Classical mythic RPG oil painting of a swift twenty-oared eikosoros approaching towering sunlit limestone sea-arches veiled in swirling sea-spray and jagged black reefs, abyssal cavern shadows under the vault, no text]`
  - `[IMG: ch02_sounding_lead.jpg | Painterly medium shot on the bow deck of a wooden Classical galley, a young helmsman and bearded cartographer hauling a bronze-and-tallow sounding line from foaming turquoise water while oarsmen brace anxiously along the benches, no text]`
  - `[IMG: ch02_cavern_passage.jpg | High-contrast abyssal chiaroscuro oil painting inside a booming sea-cave arch as twenty oars pull in disciplined unison through sapphire water lit by a single shaft of golden Aegean daylight ahead, no text]`

---

### Chapter 3: Bread and Bronze
- **Target Words:** `800 words`
- **Locations:** The sunlit marble colonnade and terraced fishing harbor of Thalassia; the civic council courtyard scented with cedar smoke, baked barley bread, and brine.
- **Relevant Characters:**
  - **Hadon** — Proves he respects *xenia* and civic justice rather than demanding aid through pride.
  - **Elder Damon & Thalassian Council** — Wary of committing scarce triremes to a starving neighbor without testing the envoy's character.
  - **Tarsus (Local Fisherman) & Philon (Visiting Merchant)** — Locked in a fierce dispute over storm-washed cedar planks and an intact bronze anchor.
- **Key Events:**
  1. **Invoking *Xenia*:** Docking cleanly beneath Thalassia's marble seawall, Hadon presents the traditional olive branch, salt-bread offering, and bronze Kyrenos token before Elder Damon's council, requesting the first League seal and a convoy escort.
  2. **The Civic Test:** Damon refuses to sign for a stranger's mere urgency: *"A captain who cannot weigh justice at dockside will lose his fleet at sea."* Before answering, the elders ask Hadon to arbitrate a deadlock threatening harbor peace—local fisherman Tarsus salvaged a cedar hull-beam and heavy bronze anchor after a squall, while visiting merchant Philon demands both back without paying salvage share.
  3. **Weighing Reciprocity:** Questioning both men calmly, Hadon confirms Tarsus risked his skiff beyond the breakwater to save the anchor from sinking forever, while Philon needs his timber to sail before autumn winds turn. Hadon rules by ancient maritime reciprocity: the timber and anchor return to Philon to keep trade moving, **and** Philon pays one-third of the anchor's silver value in salted fish and hull-pitch to Tarsus, sealing the bargain with shared bread.
  4. **The First Seal:** Impressed by a young captain who values honest enterprise over faction favor, Elder Damon heats red wax and stamps Thalassia's owl-and-trident bronze seal onto the Charter—pledging one fast escort trireme once Delmara confirms the pact.
- **Tactical / Cultural / Thematic Beats:**
  - Deepens *xenia* (sacred guest-right) and polis law: ancient sea-leagues survived not on paper signatures alone, but on fair salvage law that protected both mariners and risk-takers.
  - Reinforces Hadon's leadership growth—commanding respect in a marble council hall through listening rather than bluster.
  - Dialogue (`~45%`): formal *xenia* greeting, heated fisherman-merchant cross-examination, Hadon's crisp ruling and Damon's grave assent.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_thalassia_harbor.jpg | Luminous sunlit Classical Mediterranean oil painting of marble-colonnaded Thalassia rising up steep coastal terraces above an azure harbor, the twenty-oared eikosoros gliding past stone breakwaters and moored fishing skiffs, no text]`
  - `[IMG: ch03_xenia_council.jpg | Painterly Classical RPG oil illustration inside an open-air marble portico courtyard, Hadon mediating calmly between a weather-beaten fisherman and a richly dressed merchant beside a bronze-banded anchor while white-bearded elders watch, no text]`
  - `[IMG: ch03_first_bronze_seal.jpg | Close-up chiaroscuro oil painting of a seasoned city elder pressing a heavy bronze owl signet into glowing crimson wax on the League Charter parchment beside bread, salt, and an olive branch, no text]`

---

### Chapter 4: The Boiling Narrows
- **Target Words:** `800 words`
- **Locations:** The slate-walled Boiling Narrows strait separating Thalassia's outer islands from the deep channel toward Delmara—steaming morning mist, churning white whirlpools, and a dark timber-choked river mouth.
- **Relevant Characters:**
  - **Hadon** — Reads water temperature, drift foam, and ballast trim to defeat a "sea-dragon's lair."
  - **Philo** — Tracks horizon sails and spots the pursuing scout vessel's black pennant.
  - **Nikos & Crew** — Shift cargo ballast forward on the run to keep the cutwater biting cleanly.
  - **Pirate Scout Captain (Unnamed)** — Shadowing the *Albatross* in a fast black-prowed *lembos*.
- **Key Events:**
  1. **The Churning Strait:** Clearing the outer headlands at dawn, the *Albatross* confronts the Boiling Narrows—a tight rock-choked gut where foaming eddies spin driftwood in circles and terrified sailors swear a sleeping sea-wyrm heats the deep with its breath.
  2. **Reading the Current:** Hadon dips an oar-blade and hand into the spray: the surface swirl isn't boiling hot—it's icy freshwater plume pouring off mountain snowmelt caves and colliding head-on with a warm deep-sea flood tide, generating opposing shear-whirlpools and rising vapor mist.
  3. **Enemy Counter-Move (Pursuit):** Before Hadon can wait for slack tide, Philo spots a sleek black-hulled pirate *lembos* flying Drakon's broken trident rounding the southern cape—sent to intercept any Kyrenos messenger before Delmara.
  4. **Tactical Pivot (Ballast & Sprint):** Knowing the heavier pirate craft cannot turn tightly in the shear-line, Hadon orders amphorae and stone ballast shifted two benches forward to bury the *eikosoros*'s stem, drops the square sail to prevent weather-cocking, and drives all twenty oars along the narrow green seam between opposing eddies—shooting clear while the pursuing pirate scout slews sideways into the whirlpool outer rim and aborts the chase.
- **Tactical / Cultural / Thematic Beats:**
  - Natural-law seamanship: density currents, river outflow vs. tidal flood shear, and how trimming hull ballast alters pivot handling in cross-currents.
  - High-stakes pacing: nature's test and human pursuit collide in the same strait, proving preparation beats heavier numbers.
  - Dialogue (`~30%`): urgent lookout call, rapid hydrodynamic explanation to Nikos, taut stroke commands in the foam.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_boiling_eddies.jpg | Dramatic painterly mythic RPG oil painting of the twenty-oared eikosoros riding through violent churning white whirlpools and mist plumes between dark slate cliffs that resemble the coils of a submerged sea-serpent, stormy cobalt-and-gold light, no text]`
  - `[IMG: ch04_pirate_scout_chase.jpg | Wide tense maritime oil painting showing a black-hulled pirate scout galley with crimson pennant closing behind the sleek Albatross near steaming strait rocks while Hadon signals his rowers to drop the square sail, no text]`
  - `[IMG: ch04_ballast_sprint.jpg | Dynamic deck-level Classical oil painting of bare-armed oarsmen heaving stone ballast and amphorae forward as Hadon leans hard on twin steering oars, cleaving a calm emerald current-seam between roaring white water, no text]`

---

### Chapter 5: The Oracle's Bribe
- **Target Words:** `800 words`
- **Locations:** The cliff-top marble sanctuary of Delmara reached by a winding cedar-lined stone stair; the incense-lit inner bronze treasury and open civic assembly terrace above the waves.
- **Relevant Characters:**
  - **Hadon** — Refuses to draw steel inside a sacred sanctuary; exposes corruption using commercial tally-law and *xenia*.
  - **Steward Korax** — Corrupt temple administrator delaying envoys with invented ritual fees in exchange for pirate silver.
  - **High Priestess Lyra** — Upright guardian of Delmara's shrine who suspects foul play yet lacks hard proof until Hadon confronts the books.
  - **Philo** — Notices the stamped weight discrepancy on Korax's silver ingots.
- **Key Events:**
  1. **The Sanctuary Stair:** Leaving Nikos guarding the *Albatross* in the cove below, Hadon and Philo climb Delmara's cliff stair beneath marble tripods, expecting a riddle of prophecy to earn the second seal.
  2. **The Bureaucratic Trap:** Instead of High Priestess Lyra, Steward Korax intercepts them in the outer court, claiming an ancient purification fast forbids sealing any war-charter for twelve days—unless Kyrenos pays an unprecedented silver deposit for "tribute incense," openly stalling until Drakon's warships arrive.
  3. **Honoring Sanctuary Without Surrender:** Tempted to shove Korax aside, Hadon checks his anger in respect for *xenia* and sacred ground. Instead, he asks publicly before waiting Delmaran citizens and High Priestess Lyra to verify the temple's bronze tally-tablets—where Philo's sharp eye catches fresh chisel marks altering shipment dates alongside unstamped pirate trade-silver coins hidden in Korax's offering chest.
  4. **The Second & Third Seals Unlocked:** Disgraced before the sanctuary crowd, Korax is stripped of his office by Lyra without a drop of blood spilled. High Priestess Lyra stamps Delmara's sun-and-laurel bronze seal beside Thalassia's, adding a pledged Delmaran warship and a warning: Drakon's main fleet has just sailed east toward the Iron Narrows.
- **Tactical / Cultural / Thematic Beats:**
  - Resolves the Commandment cleanly: *"Honor guest-right, keep your oath, and steer by clear reason."* Hadon wins inside a sacred house through public audit and law rather than sacrilegious violence.
  - Note on Charter Seal Count: Kyrenos holds the founding Charter itself (with its native city oath/seal), Thalassia adds its owl seal (Ch 3), and Delmara adds the decisive final alliance seal (Ch 5)—completing the **Three-Seal Bronze Charter** (or Kyrenos + Thalassia + Delmara, reconciled cleanly in Ch 9 when Kyrenos ratifies all three!). Let's state explicitly in Ch 5 & Ch 9: *Thalassia's owl seal, Delmara's laurel seal, and Kyrenos's founding sun-anchor clasp unite as the Three Seals of the Charter.*
  - Dialogue (`~40%`): Korax's silken stalling, Hadon's calm public audit challenge, Lyra's resonant blessing.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_delmara_cliff_temple.jpg | Sweeping sunlit Classical mythic RPG oil painting of a white-marble temple sanctuary and bronze tripods perched atop sheer Mediterranean sea-cliffs fringed with silver-green olive trees above deep turquoise water, Hadon and Philo climbing the stone stair, no text]`
  - `[IMG: ch05_corrupt_steward_tablets.jpg | Tense chiaroscuro oil interior inside a shadowy marble temple treasury, Hadon and Philo pointing out altered bronze tally-tablets and pirate silver coins before an uneasy purple-robed steward while a serene silver-haired high priestess watches, no text]`
  - `[IMG: ch05_high_priestess_seal.jpg | Painterly Classical oil illustration on an open sun-washed temple terrace, High Priestess Lyra in an ivory peplos fastening a golden laurel seal onto the Bronze Charter held by Hadon above the sparkling Aegean horizon, no text]`

---

### Chapter 6: Ash on the Beacon
- **Target Words:** `800 words`
- **Locations:** The windswept rendezvous anchorage off Thalassia's outer cape at stormy dusk; the storm-lashed decks of the *Albatross* and its two allied escorts (*Sea Owl* of Thalassia and *Laurel Spear* of Delmara).
- **Relevant Characters:**
  - **Hadon** — Faces sudden dread as the homeward plan collapses into a nocturnal trap; rallies doubtful allied captains without reckless bravado.
  - **Captain Lysander (*Sea Owl*) & Captain Kritias (*Laurel Spear*)** — Veteran allied trireme commanders hesitant to enter the unlit Iron Narrows at night.
  - **Wounded Signal-Runner (from Kyrenos lookout skiff)** — Brings grim news that Drakon seized the headland lighthouse.
- **Key Events:**
  1. **The Allied Squadron Assembles:** Returning smoothly with the sealed Charter, Hadon links up off Thalassia with two bronze-rammed allied triremes—*Sea Owl* and *Laurel Spear*—carrying hoplite marines and grain-barge escorts waiting in outer shelter.
  2. **Ash on the Tower:** Just as sails trim for home, a battered fisherman's skiff limps out of the eastern mist: Drakon's marines stormed the great Headland Lighthouse guarding the **Iron Narrows**, killed or bound the keepers, and quenched the fire—planning to trap returning grain ships on jagged shoals at dark or lure them into a deadly crossfire.
  3. **Council of Captains:** Aboard *Albatross* by hooded storm-lantern, Lysander and Kritias urge waiting three days for daylight reinforcements—meaning Kyrenos's starving assembly may break or surrender before dawn.
  4. **Hadon's Resolve:** Refusing both cowardice and suicidal frontal charge, Hadon spreads Philo's charcoal chart of the goat-tracks behind the lighthouse headland and proposes a night gamble that turns Drakon's own darkness against him.
- **Tactical / Cultural / Thematic Beats:**
  - Leadership under pressure: Hadon must convince proud trireme captains to follow a young *eikosoros* helmsman not through rank, but through superior terrain knowledge.
  - Sets up the two-part Climax cleanly: why lighthouses mattered to ancient navigation (marking submerged granite spines) and why extinguishing a beacon turns coastal geography into a weapon.
  - Dialogue (`~40%`): urgent skiff report, heated lantern-lit council between allied captains, Hadon's calm tactical pitch.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_allied_rendezvous.jpg | Atmospheric twilight Classical oil painting of three Greek warships—the slender twenty-oared Albatross flanked by two bronze-rammed allied triremes—gliding under indigo storm-clouds toward a distant dark headland whose tall stone lighthouse stands ominously cold and unlit, no text]`
  - `[IMG: ch06_lantern_council.jpg | Intimate chiaroscuro oil painting on the cramped aft deck of the Albatross lit by one hooded bronze lantern, Hadon tracing charcoal strait contours on a parchment chart while two armored allied trireme captains and old Philo lean in intently, no text]`
  - `[IMG: ch06_dark_headland.jpg | Moody night-sky Classical oil painting of the black-basalt Headland Lighthouse tower silhouetted against swirling storm-clouds with cold ash drifting from its dead brazier while pirate torches flicker along the lower reef wall, no text]`

---

### Chapter 7: Dark Water Strategy *(Climax Part I)*
- **Target Words:** `1,250 words` *(includes `+450` extra climax words)*
- **Locations:** The black-water outer approach to the Iron Narrows at moonless midnight; the sheer goat-track cliff face behind the lighthouse headland; the silent shadow of the sunken outer breakwater.
- **Relevant Characters:**
  - **Hadon** — Commands the silent drift and times the deception with nerve-racking patience.
  - **Nikos & Young Runner Leander** — Volunteer to swim ashore with wrapped oil-pitch firepots and scale the cliff goat-track behind pirate sentries.
  - **Philo** — Tracks time with a dripping water-clepsydra in the stern so decoy fire and oar-charge align to the minute.
  - **Warlord Drakon & Pirate Lookouts** — Confident their heavy ramming line holds the channel mouth unchallenged.
- **Key Events:**
  1. **Muffling the Oars:** Under starless overcast, crews wrap wool rags around oarlocks and leather sleeves so twenty blades slip silently into black water. *Albatross* leads *Sea Owl* and *Laurel Spear* tight against the lee shadow of the outer breakwater while Drakon's six dark ships form a rigid crescent blockading the eastern fairway.
  2. **The Cliff Swimmers:** Near a foam-washed boulder spit, Nikos and nimble lookout Leander slide overboard towing greased sealskin bladders packed with dry tow, flint, and pine-pitch oil. Clinging to barnacled rock in icy swell, they scale the narrow shepherd's goat-track up the sheer bluff behind the occupied lighthouse.
  3. **Internal Weight & Brotherhood:** While Philo watches the slow bronze water-clock drip in the dark stern, Hadon checks every rower's grip along the *eikosoros*'s benches—sharing quiet water and calm words with weary men who chose freedom over safety, feeling the full weight of Kyrenos's winter hanging on a single spark.
  4. **Enemy Counter-Move & The False Signal:** A patrolling pirate skiff sweeps dangerously close with a hooded brazier, nearly exposing the allied triremes' bronze rams tucked beneath the breakwater shadow—forcing every oar to freeze mid-air as salt water drips silently off blades. Moments later, far *westward* across the false ridge behind the shoals, Nikos's twin pitch-baskets erupt into a tall orange flare mimicking the true harbor beacon—pulling Drakon's eager lookouts and half his blockade line out of formation toward the wrong channel!
- **Tactical / Cultural / Thematic Beats:**
  - Asymmetric naval warfare: muffled tholepins, coastal shadow-hugging, amphibious terrain infiltration, and deceptive visual signaling (*phryktoria* fire-beacons).
  - Unhurried tension: lets silence, cold water, and the ticking water-clock build genuine dread before the horn blows.
  - Dialogue (`~30%`): hushed farewell to Nikos and Leander, quiet bench reassurance, whispered near-miss as the pirate patrol glides past.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_muffled_oars.jpg | High-contrast abyssal chiaroscuro oil painting of the twenty-oared Albatross creeping silently through ink-black water beside a jagged breakwater shadow, oars wrapped in dark wool rags as sailors freeze silently while a distant pirate lantern sweeps the waves, no text]`
  - `[IMG: ch07_cliff_swimmers.jpg | Dramatic nocturnal Classical oil painting of two muscular Greek sailors gripping wet black cliff rocks in foaming surf below a towering headland, hauling oiled sealskin fire-packs up a narrow goat-path toward the stars, no text]`
  - `[IMG: ch07_breakwater_tension.jpg | Close painterly chiaroscuro scene in the stern of the Albatross, Hadon and old Philo huddled over a glowing bronze water-clock and dim compass bowl in deep shadow while oarsmen hold their breath along the dark benches, no text]`
  - `[IMG: ch07_false_beacon_flare.jpg | Sweeping wide Classical oil painting at midnight showing a sudden roaring orange oil-fire blazing atop a distant false western ridge, drawing dark pirate triremes away from the narrow strait mouth while Hadon's hidden squadron waits poised in foreground shadow, no text]`

---

### Chapter 8: The Iron Narrows *(Climax Part II)*
- **Target Words:** `1,350 words` *(includes `+550` extra climax words)*
- **Locations:** The tight, jagged basalt throat of the Iron Narrows—churning wakes, splintering oar-banks, an anchored burned-out merchant hulk mid-channel, and the blazing Headland Lighthouse steps.
- **Relevant Characters:**
  - **Hadon** — Commands the decisive turn and leads the shield-to-shield boarding duel against Drakon's lieutenants and Drakon himself.
  - **Warlord Drakon** — Furious when deceived; refuses to yield the flagship deck until outmaneuvered and disarmed cleanly.
  - **Captain Lysander (*Sea Owl*) & Captain Kritias (*Laurel Spear*)** — Execute the coordinated pincer ramming pass on Hadon's horn signal.
  - **Nikos & Leander** — Rush down the cliff path to storm the lighthouse gate from behind and relight the true beacon brazier.
- **Key Events:**
  1. **Springing the Strait Trap:** Misled by the ridge flame, Drakon's outer galleys swing wide into tangled shoal water, leaving Drakon's heavy flagship *Black Trident* wedged inside the bottleneck beside an anchored, sunken-deck merchant hulk. Hadon sounds the bronze war-horn.
  2. **Oar-Sweep & Collision:** *Sea Owl* and *Laurel Spear* drive forward at battle-stroke, shearing off the port oar-banks of two disorganized pirate escorts with glancing bronze rams. Trying to spin his massive flagship inside water too narrow for long sweeps, Drakon fouls his starboard oars hopelessly against the iron chains of the anchored merchant hulk.
  3. **Enemy Counter-Move & Boarding Duel:** Unwilling to surrender, Drakon fires pitch-arrows across the strait and orders grapnels thrown to drag the lighter *Albatross* onto his high deck—hoping brute numbers and heavy pirate blades will crush Hadon's twenty rowers. Hadon dons his bronze chestplate, raises a round *aspis*, and meets the boarding plank head-on alongside his crew. In a fierce back-and-forth fight across slick, burning planks—pushed back toward the rail by Drakon's sweeping *kopis* until he catches the warlord's wrist on the *aspis* rim and hooks his ankle over a coiled mooring hawser—Hadon disarms Drakon cleanly and forces the surrender horn.
  4. **The True Beacon Blazes:** Simultaneously, Nikos and Leander overpower the distracted lighthouse watch, heave open the oil shutters, and ignite the great Headland mirror-brazier—sending a soaring golden column of true harbor light across the Iron Narrows as surviving pirate vessels strike sails or flee into the outer dark.
- **Tactical / Cultural / Thematic Beats:**
  - Shows why terrain and seamanship defeat raw weight: heavy triremes cannot maneuver in confined narrows once fouled, whereas a nimble *eikosoros* and disciplined allied rams dominate the geometry of the pass.
  - Unhurried, earned duel: Hadon takes real bruises and yields ground before using deck awareness (mooring rope + shield rim) rather than superhuman strength.
  - Dialogue (`~30%`): sharp horn-and-ram commands, Drakon's harsh taunt during the plank clash, Nikos's triumphant shout from the lighthouse gallery.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_strait_ramming.jpg | Explosive dramatic Classical mythic RPG oil painting inside the narrow black-basalt Iron Narrows at night, two allied bronze-rammed triremes shearing through pirate oar-banks in flying splinters and white spray under flaring pitch-torches, no text]`
  - `[IMG: ch08_fouled_flagship.jpg | Wide chaotic maritime battle painting of Warlord Drakon's massive black flagship grinding its starboard oars against the iron anchor chains of a weathered merchant hulk while the nimble twenty-oared Albatross sweeps alongside to throw boarding lines, no text]`
  - `[IMG: ch08_deck_duel.jpg | Intense close painterly Classical oil painting on a firelit wooden galley deck strewn with shields and ropes, bronze-armored Hadon locking his round aspis shield against Warlord Drakon's sweeping curved kopis blade amidst swirling sparks and battling crews, no text]`
  - `[IMG: ch08_beacon_reborn.jpg | Triumphant chiaroscuro oil painting of the tall ashlar Headland Lighthouse erupting once more with a towering golden mirror-flame above the smoke-cleared Iron Narrows while surviving pirate hulls scatter toward the horizon, no text]`

---

### Chapter 9: Three Seals at Kyrenos
- **Target Words:** `800 words`
- **Locations:** Kyrenos harbor entrance at rose-gold dawn; the packed stone mole, bustling grain quays, and sunlit limestone agora where the League chest rests.
- **Relevant Characters:**
  - **Hadon** — Returns bruised and salt-caked, refusing heroic arrogance; gives credit to every oarsman, swimmer, and allied city.
  - **Archon Kleon & Kyrenos Assembly** — Receive the Three-Sealed Bronze Charter and welcome the allied grain convoy.
  - **Philo, Nikos, Leander & Allied Captains (Lysander, Kritias)** — Stand united at the harbor chest as equals in the pact.
  - **Ordinary Citizens of Kyrenos** — Dockworkers, bakers, and families hauling fresh wheat sacks up the terraces.
- **Key Events:**
  1. **Dawn Convoy Homecoming:** Under a calm rose-gold sky, the battered twenty-oared *Albatross* glides past Kyrenos's raised sea-chain leading *Sea Owl*, *Laurel Spear*, and six heavy merchant grain barges riding low with winter wheat, oil, and salted fish.
  2. **Unloading the Future:** Cheering families and dockhands surge down the stone mole to heave wheat sacks into the once-empty granaries while wounded oarsmen and rescued lighthouse keepers are greeted with warm wine, bread, and clean bandages.
  3. **The Three Seals in the Chest:** In the sunlit agora before citizens and allied captains alike, Hadon places the **Bronze Charter of Free Harbors**—bearing Thalassia's owl, Delmara's laurel, and Kyrenos's founding clasp—into the city's oak-and-bronze treaty chest alongside Philo's updated coastal chart of the Singing Cavern and Boiling Narrows.
  4. **Final Watch:** Speaking plainly to the assembly, Hadon reminds Kyrenos that neither a bronze seal nor a lighthouse tower protects a free city on its own—only fair *xenia* with neighbors, honest charts, and steady hands on the oars keep the sea-lanes open. Looking back toward the sunlit harbor, Hadon watches the *Albatross* riding gently at her mooring beside allied sails.
- **Tactical / Cultural / Thematic Beats:**
  - Completes every Moral Spine arc cleanly: *xenia* forged real alliances, observation demystified sea-terrors into shared charts, and Kyrenos survives through civic virtue rather than tribute.
  - Echoes Chapter 1's opening image—from empty granaries and silent chains to bustling grain quays and free waters.
  - Dialogue (`~35%`): warm dockside cheers, Archon Kleon's solemn welcome, Hadon's grounded closing address to the assembly.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_dawn_convoy_kyrenos.jpg | Radiant rose-gold dawn Classical Mediterranean oil painting of the battle-scarred twenty-oared Albatross leading allied triremes and laden grain barges past Kyrenos's stone mole while crowds cheer along sunlit limestone terraces, no text]`
  - `[IMG: ch09_three_seals_chest.jpg | Painterly Classical RPG oil illustration in the sunlit Kyrenos agora, bruised young Hadon gently laying the three-sealed Bronze Charter and rolled coastal charts into an iron-bound oak treaty chest before city elders, allied captains, and Nikos, no text]`
  - `[IMG: ch09_open_sea_lanes.jpg | Serene golden-morning oil painting from the Kyrenos harbor wall looking out toward the distant Headland Lighthouse burning steady above calm turquoise water where free merchant sails dot the sunlit horizon, no text]`

---

## Word Budget & Plate Count Summary

| Chapter | Title | Target Words | Scene Plates (`[IMG:]`) |
|---|---|---:|---:|
| Chapter 1 | The Empty Granary | `800` | `3` |
| Chapter 2 | The Singing Cavern *(Trial I)* | `800` | `3` |
| Chapter 3 | Bread and Bronze | `800` | `3` |
| Chapter 4 | The Boiling Narrows *(Trial II)* | `800` | `3` |
| Chapter 5 | The Oracle's Bribe *(Trial III)* | `800` | `3` |
| Chapter 6 | Ash on the Beacon | `800` | `3` |
| Chapter 7 | Dark Water Strategy *(Climax I)* | `1,250` | `4` |
| Chapter 8 | The Iron Narrows *(Climax II)* | `1,350` | `4` |
| Chapter 9 | Three Seals at Kyrenos | `800` | `3` |
| **Total** | **9 Chapters** | **`8,200 words`** | **`29 plates`** |

---

## Downstream Handoff Notes (`Writer`, `Music & Games`, `Builder`)

- **HTML Reader Contract (`scripts/interactive_book_from_html.py`):** Begin `books/The_Trials_of_Hadon/The_Trials_of_Hadon.html` with a dedicated Intro block (Title *The Trials of Hadon*, brief premise `<p>`, numbered `<ol>` 9-chapter list, and target scale/tone line) **before** `<h1>Chapter 1: The Empty Granary</h1>`.
- **Ballad Target (`poem.html` & `song.mp3`):** Write `5–6` four-line rhyming stanzas (`AABB` or `ABAB`, `heroic-saga` Classical variant: ancient lyre & frame drum, soaring brass, rhythmic rowing pulse) tracing: (1) Kyrenos's empty granaries & the *twenty-oared eikosoros* launch, (2) Singing Cavern sounding leads & Thalassia's *xenia* justice, (3) Boiling Narrows current-sprint & Delmara's exposed bribe, (4) darkened beacon & midnight cliff swimmers, (5) Iron Narrows oar-foul, deck duel & relit lighthouse, and (6) dawn grain convoy & Three Seals at Kyrenos.
- **Folder & Manifest Path:** Standalone placement under `books/The_Trials_of_Hadon/` (`meta.json` `children_order` omitted / `standalone`).

---

## Level 2 Review Checklist (`reviewer`)
- [x] Every chapter explicitly lists `Target Words`, `Locations`, `Relevant Characters`, `Key Events`, `Tactical / Cultural / Thematic Beats`, and `3–4` unique lowercase `chNN_slug.jpg` `[IMG:]` cues (`29` total, zero duplicates, all ending in `no text`)
- [x] Word budget math sums cleanly to `8,200 words` across `9` chapters (`7 × 800 w` + `1,250 w` Ch 7 + `1,350 w` Ch 8 = `1,000` extra climax words protected for the strait deception & harbor showdown)
- [x] Locked **`twenty-oared eikosoros`** ship class (*Albatross*) preserved consistently across outline, Visual Lock Summary, chapter beats, and image prompts
- [x] `enemy_metadata.json` hook notes match outline (`skip` default + optional Gate G1 encounter mapping strictly honoring the invariant 10-node Magic Circle order in `docs/STORY_BIBLE.md`)
- [x] Zero continuity contradictions against `docs/STORY_BIBLE.md` or `docs/plans/fantasy-standalones/the-trials-of-hadon.md`; strict Privacy Gate respected (zero personal names/emails, local user paths, tokens, or Drive URLs)

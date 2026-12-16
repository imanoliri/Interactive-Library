# The Crusade — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (Gate G2 breakdown prior to Level 3 prose).  
> **Source Outline:** `docs/plans/fantasy-standalones/the-crusade.md` (`books/The_Crusade`, `standalone`).  
> **Story Preset & Scale:** `heroic-saga` (grounded disillusionment & individual-conscience variant) · `9` chapters · `8,500` target words (`~800–850` w/ch across standard chapters + `1,000` extra words across the Ch 6–7 broken-siege & rearguard-retreat climax).  
> **Language, POV & Tone:** Medium accessible 3rd-person English · Sober, tactical, conscience-driven realism (`30–40%` dialogue) · Principled survival & humble return ending.  
> **Production Switches:** `enemy_metadata.json: skip` (default) · `song.mp3: suno` (verbatim `poem.html` lyrics; minor-key cello, solemn war-drums, acoustic lute, weathered baritone ballad).  
> **Open Gate G1 Working Defaults:** Uses outline nomenclature (*High Pontiff*, *the Crusade*, *papal envoy*, *cardinal legate*) and returns Sir Marek to a modest northern valley family holding (`Salt on the Plow`); both remain tunable at Gate G1/G2 without altering chapter structure.

---

## Visual Lock Summary (`Illustrator`)

Painterly historical-fantasy RPG oil illustration throughout: crisp silhouettes, authentic 12th–13th century transitional mail, boiled leather, rough wool, timber-and-limestone architecture, and weathered gear under **dramatic chiaroscuro** lighting (rain-soaked twilight cobblestones under tallow lanterns, harsh ochre gorge sunlight, soot-black burning siege nights, and pale northern dawn). **No lettering, heraldic text, signatures, watermarks, or modern objects.**

| Subject | Locked Visual Design |
|---|---|
| **Sir Marek (Protagonist)** | Mid-twenties landless northern knight; lean weathered face, close-cropped dark brown hair, steady gray-hazel eyes. *Ch 1–5:* Riveted chainmail hauberk over padded gambeson, plain steel kettle or nasal helm, undyed linen surcoat with one sewn crimson cross, battered ash-gray heater shield (no noble crest), plain ash lance, arming sword, coarse wool traveling cloak; pawns silver bridle in Ch 1 for plain hemp-and-iron tack. *Ch 6–9:* Scorched, torn surcoat eventually discarded by Ch 8; dented gray shield, mud-and-salt-stained mail, rough shepherd's wool cloak for the mountain pass and homeward ride. |
| **Northern Retinue & Allies** | **Tomas** (Marek's surviving senior squire, blacksmith's son): broad-shouldered youth in oiled leather apron over mail shirt carrying smith's tongs and horse-nails. **Alden** & **Willem** (young northern valley lads who fall in Ch 6–7): worn wool tunics, iron kettle helms, short bows and spears. **Brother Bede** (outspoken parish priest): thin, tonsured, faded brown homespun cassock, brass-bound medicine satchel. **Sergeant Hal**: scarred veteran infantryman in rusted brigandine and spiked bill. |
| **Rival Commanders & Envoy** | **Baron Vane**: heavy-shouldered border baron in burnished fluted steel, crimson-and-gold quartered surcoat, fur-trimmed scarlet cloak, cold calculating gaze. **Count Reynard** & **Count Gerard**: rival magnates in embossed plate and silk caparisons (azure-silver stag vs. emerald-gold falcon). **Cardinal Legate Severin**: crimson silk mozzetta over travel mail, gilded Pontiff seal-case, ringed hands. **Papal Envoy (Ch 1)**: earnest rain-soaked friar-clerk in gray-and-crimson mantle. |
| **Local & Eastern Peoples** | **Master Stavros** (Ch 4 neutral harbor mason): lime-dusted linen tunic, leather tool-belt. **Defending Eastern Coalition**: disciplined hill-and-desert cavalry in iron lamellar, turbaned steel caps, round bossed shields, and composite bows—capable soldiers defending homeland ridges, never caricatured monsters. **Mountain Shepherds & Cove Fishers (Ch 8)**: coarse undyed wool, sheepskin vests, tarred canvas sea-coats, double-ended wooden skiffs. |
| **Period Arms, Heraldry & Architecture** | Half-timbered northern market towns with rain-slick cobbles; stone river mills; bustling southern stone quays with lateen-rigged transport galleys; fortified white-limestone neutral harbor walls; dry terracotta-and-limestone inland gorges; olive terraces; turf-and-slate northern valley steadings. |

---

## Combat Hook Notes (`enemy_metadata.json` — `music-games` Reference)

- **Default Mode:** `skip` (locked in `the-crusade.md`). *The Crusade* is a grounded conscience-and-logistics saga where defeat comes from human hubris, coalition fracture, and supply rot rather than arcane boss encounters.
- **Optional Gate G5 Override Rule:** Do **not** alter `scripts/magic_combat_system.js` or reorder the invariant 10-node Magic Circle (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`). Only if the operator explicitly toggles `enemy_metadata.json` to `enable` at Gate G5 should encounter bindings be added—mapping strictly to Marek's grounded human opponents on existing climax plates (e.g., `images/ch06_dawn_ridge_ambush.jpg` — `Eastern Vanguard Captain` · `["Wind", "Earth"]` · `Medium`; `images/ch07_infirmary_wagon_standoff.jpg` — `Vane's Retainers` · `"Fire"` · `Heavy`).

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Cross in the Square
- **Target Words:** `800 words`
- **Locations:** A rain-washed northern market square surrounded by half-timbered guildhouses and cobbles glistening with mud; a smoky roadside smithy-and-saddlery stall; the sodden high road leading south out of Marek's home valley.
- **Relevant Characters:**
  - **Sir Marek** — Landless younger son of a modest northern holding; earnest, devout, hungry to believe a single righteous oath can heal petty feudal strife.
  - **Papal Envoy (Friar-Clerk)** — Mud-splashed messenger reading the High Pontiff's parchment bull with genuine urgency; embodies the sincere distant ideal before local captains warp it.
  - **Tomas & Alden** — Local youths (a blacksmith's apprentice and a bowyer's son) stepping forward out of loyalty and faith rather than plunder.
  - **Master Saddler & Northern Townsfolk** — Wary, practical tradesmen watching young men pawn heirloom tack for war iron.
- **Key Events:**
  1. Under cold autumn rain, the Papal Envoy mounts the market well-curb and reads the High Pontiff's call: distant eastern shrines are besieged and unarmed pilgrims trapped behind burned passes.
  2. Unlike richer valley squires who whisper about eastern silk and bishoprics, Marek kneels in the puddle and takes the sewn crimson cross in quiet sincerity, convinced that serving under one sacred seal will finally unite quarreling lords.
  3. **The Personal Cost:** Owning no rents or castle, Marek walks to the smithy-saddlery and pawns his father's heirloom silver-chased bridle and spurs to buy sturdy iron mail, spare horse-nails, a pack-mule, and plain steel helms for his two northern volunteers, **Tomas** and **Alden** (joined at the gate by young spearman **Willem**).
  4. **Departure Turn:** Riding south through wet oak woods, Marek looks back once at the smoke of his home valley, swelling with certainty that pure intent will carry the host intact.
- **Tactical / Cultural / Thematic Beats:**
  - Establishes **Variant A** cleanly: the distant Pontiff's proclamation reads with real pastoral grief, setting up the tragic gap between central intention and ground execution.
  - Grounds medieval knighthood in hard household economics—silver bridles traded for nails, mules, and serviceable mail.
  - Dialogue (`~35%`): the Envoy's proclamation, quiet negotiation with the saddler, Tomas and Alden's earnest pledge.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_square_proclamation.jpg | Painterly historical-fantasy oil painting of a rain-washed medieval northern market square under slate storm clouds, a mud-splashed papal envoy standing on a stone well-curb reading a wax-sealed parchment by lantern light while young knight Marek in plain wool kneels on wet cobbles, dramatic chiaroscuro, no text]`
  - `[IMG: ch01_bridle_pawn_smithy.jpg | Painterly historical-fantasy oil painting inside a warm forge-lit saddlery and smithy, Sir Marek laying a silver-chased leather bridle across an oak workbench in exchange for riveted chainmail, iron kettle helms, and coiled pack-rope while two young squires test leather straps, no text]`
  - `[IMG: ch01_rain_column_departure.jpg | Wide atmospheric oil painting of Marek and three northern retainers riding south along a muddy forest road beneath dripping autumn oaks, plain ash-gray heater shield and unornamented crimson-cross surcoat against silver mist, no text]`

---

### Chapter 2: The Price of Passage
- **Target Words:** `850 words`
- **Locations:** Fertile southern river valleys dotted with stone watermills, harvested barley stubbles, and crowded roadside tent-camps choked with supply carts and camp followers.
- **Relevant Characters:**
  - **Sir Marek** — Experiences his first moral jolt when sacred language masks ordinary theft.
  - **Baron Vane** — Arrives with twenty heavy lancers and gilded baggage wagons; smooth, authoritative, contemptuous of peasant complaints.
  - **Brother Bede** — Sharp-tongued parish priest walking beside the footmen; refuses to bless stolen flour.
  - **Miller's Family & Vane's Quartermasters** — Caught in the imbalance between armed crusaders and defenseless riverfolk.
- **Key Events:**
  1. Merging with the grand southern column, Marek marvels at the forest of fluttering banners—crimson lions, azure stags, gilded suns—until camp logistics begin biting the countryside.
  2. At a stone river mill, Baron Vane's quartermasters break the granary padlock and load twenty sacks of winter rye flour onto lordly carts, tossing the miller a worthless chalk tally-scrap and calling it *"holy requisition for the Pontiff's host."*
  3. **First Conscience Friction:** Brother Bede steps between the miller's weeping wife and the bailiffs, demanding silver coin as the canon charters promised; Vane rides up in burnished steel, smiles thinly, and orders Bede reassigned from the vanguard chapel to the dusty ox-cart rear *"to learn patience among the muleteers."*
  4. **Marek's Quiet Counter-Act:** Unable to overturn Vane's rank, Marek quietly rides back after dusk with Tomas and pays the miller two copper-and-silver road coins from his own slim pouch, though the chill of realizing how many wagons now roll on stolen grain lingers all night.
- **Tactical / Cultural / Thematic Beats:**
  - Illustrates **Medieval Coalition & Logistics Fragility**: an army without a central pay-chest inevitably feeds off the nearest friendly barns, turning protectors into predators.
  - Introduces Brother Bede as Marek's moral mirror—showing what happens inside a vast machine when someone objects out loud.
  - Dialogue (`~35%`): terse mill-yard standoff, Vane's icy polite dismissal of Bede, quiet evening exchange by the mill-wheel.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_mill_requisition.jpg | Painterly historical-fantasy oil painting at a stone riverside watermill in warm late-afternoon light, Baron Vane's crimson-cloaked quartermasters loading white flour sacks onto baggage carts while a pleading miller holds a blank wooden tally beside armed men-at-arms, no text]`
  - `[IMG: ch02_baggage_rear_priest.jpg | Painterly historical-fantasy oil painting along a dusty sunken road at dusk, tonsured priest Brother Bede in faded brown homespun walking beside creaking ox-carts while Sir Marek reins his horse back to speak quietly with him, dramatic amber-and-shadow lighting, no text]`
  - `[IMG: ch02_swollen_valley_camp.jpg | Wide dramatic oil painting of an enormous medieval crusading encampment sprawling across a river valley at twilight, hundreds of colorful noble pavilions and heraldic pennants glowing around campfires while smoke drifts over trampled barley fields, no text]`

---

### Chapter 3: The Port of Greed
- **Target Words:** `850 words`
- **Locations:** A crowded stone embarkation harbor—tar-smelling wooden piers, packed tavern alleys, rival noble pavilions on the shingle shore, and the Cardinal Legate's silken command tent overlooking anchored transport galleys.
- **Relevant Characters:**
  - **Sir Marek** — Petitions formal authority in good faith, only to discover how authority shields corruption.
  - **Cardinal Legate Severin** — Urbane diplomat balancing noble rivalries with smooth Latinate evasions; unwilling to discipline the lords paying for ships.
  - **Count Reynard & Count Gerard** — Rival magnates openly outbidding each other for ship hulls and secret eastern port monopolies.
  - **Harbor Shipmasters** — Grizzled sea-captains tripling passage silver while leaving poorer foot-pilgrims stranded on the beach.
- **Key Events:**
  1. At the salt-wind harbor, shipmasters triple berth rates overnight because **Count Reynard** and **Count Gerard** compete to hire whole fleets exclusively for their retinues—leaving unattached footmen and small knights selling armor on the docks just to buy deck-space.
  2. Worse, Tomas overhears clerks in a waterfront tavern notarizing sealed side-contracts: Reynard and Gerard are dividing customs houses and olive-oil monopolies in coastal cities *they have not yet reached*, while eastern pilgrims go unmentioned.
  3. **Appeal to the Center:** Marek seeks audience inside **Cardinal Legate Severin's** crimson-hung pavilion, laying out Vane's mill thefts and the rival counts' trade charters, asking the Legate to invoke the High Pontiff's seal to enforce one common purse and passage law.
  4. **The Machine Unmasked:** Severin pats Marek's shoulder with ringed fingers, murmuring that *"great vessels require heavy ballast—if Counts Reynard and Gerard fund the galleys, we do not inspect every ledger."* Marek steps back onto the windy quay clutching his dented shield, seeing clearly for the first time that the distant Pontiff's seal has become a canopy over private greed.
- **Tactical / Cultural / Thematic Beats:**
  - Demonstrates **Principal-Agent Corruption**: even an honest proclamation loses enforcement once the center depends on regional magnates for ships, horses, and silver.
  - Marek sheds naivety without losing integrity—he boards the crowded cattle-deck of a hired merchant round-ship alongside Tomas, Alden, Willem, and Sergeant Hal's footmen rather than selling out to a lord's retinue.
  - Dialogue (`~40%`): sharp dockside haggling, tense pavilion interview with Legate Severin, bitter realization shared with Tomas on the pier.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_harbor_galley_bargain.jpg | Painterly historical-fantasy oil painting on a crowded stone embarkation quay beside wooden lateen-rigged galleys, noble clerks in silk doublets weighing silver coins with grizzled shipmasters while poorer foot-soldiers wait beside stacked shields in misty morning light, no text]`
  - `[IMG: ch03_legate_pavilion_plea.jpg | Painterly historical-fantasy oil painting inside a crimson-draped command pavilion lit by brass oil-lamps, young knight Marek in dusty mail pleading earnestly across a map table to a poised cardinal legate in crimson silk and rings, no text]`
  - `[IMG: ch03_rival_banners_quay.jpg | Wide dramatic oil painting of medieval transport ships packed with horses and rival stag-and-falcon banners pulling away from stone harbor piers beneath storm-lit clouds, small figures crowded along timber decks, no text]`

---

### Chapter 4: False Siege
- **Target Words:** `850 words`
- **Locations:** A sun-baked white-limestone neutral harbor city across the sea—terraced olive groves outside the wall, a dry stone breach near the merchant gate, and the shuttered workshop lane of Master Stavros.
- **Relevant Characters:**
  - **Sir Marek** — Forced to choose between obeying a corrupt battle order and guarding his own conscience in arms.
  - **Baron Vane** — Commands the unauthorized storming of a wealthy neutral port under thin pretext of "delayed tribute."
  - **Master Stavros & Family** — Neutral harbor stone-mason and his wife and children sheltering behind barricaded oak shutters.
  - **Tomas, Alden, Willem & Sergeant Hal** — Follow Marek's lead in refusing loot, cementing their tight band's trust.
- **Key Events:**
  1. Disembarking across the sea, the coalition bypasses the barren inland track toward the besieged pilgrim roads and wheels instead toward a prosperous neutral coastal port that refused to pay Baron Vane's emergency "harbor protection fee."
  2. **The Unjust Assault:** After battering rams crack the unfortified merchant postern at midday, Vane signals his trumpets for free pillage—ordering Marek's northern lancers down the steep stone lane to break open merchant cellars and seize silver plate.
  3. **Line Drawn in Steel:** Inside the smoky street, Marek spots Vane's marauders battering the workshop door of **Master Stavros** while frightened children press behind the loft shutter. Marek rides straight into the archway, turns his ash lance crosswise, and halts his own men and two of Vane's retainers at steel's edge: *"We swore to rescue pilgrims, not rob stonecutters."*
  4. **Consequence & Quiet Gratitude:** When Vane rides up through the dust and threatens Marek with court-martial for insubordination, Marek holds his gaze unblinkingly; too greedy to waste time on a single penniless knight while silk warehouses burn, Vane spits a threat and spurs away. Before marching out at dawn, Stavros slips out of his ruined courtyard to press a small flask of clean olive oil and two hard loaves into Tomas's saddlebag—marking Marek forever as Vane's quiet enemy.
- **Tactical / Cultural / Thematic Beats:**
  - Echoes real medieval crusading diversions (profit-driven attacks on neutral ports), sharpening the **Commandment** (*"Guard your own conscience; never surrender your soul to a marching banner"*).
  - First direct clash between Marek and Baron Vane, proving Marek's refusal to participate is active, costly, and witnessed by his small company.
  - Dialogue (`~35%`): blaring assault orders, Marek's sharp command to his lancers, cold confrontation with Vane, quiet doorstep thanks from Stavros.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_neutral_harbor_wall.jpg | Wide dramatic historical-fantasy oil painting of a sun-bleached white-limestone coastal city under siege smoke, medieval soldiers massing before a battered stone merchant gate while transport galleys ride in the turquoise bay behind them, no text]`
  - `[IMG: ch04_lancers_held_back.jpg | Painterly historical-fantasy oil painting in a narrow sunlit stone street choked with smoke, Sir Marek on horseback barring an arched doorway with his shield and sword to block looting men-at-arms from breaking into a mason's workshop, dramatic contrast of sun and alley shadow, no text]`
  - `[IMG: ch04_mason_doorstep_thanks.jpg | Intimate character-focused oil painting at blue twilight beside a scarred timber workshop door, grateful local mason in lime-dusted tunic handing bread and an oil flask to young squire Tomas while Marek sits weary in mail beside his horse, no text]`

---

### Chapter 5: Divided Banners
- **Target Words:** `850 words`
- **Locations:** Arid inland limestone gorges baking under copper noon heat; cracked dry riverbeds; a lantern-lit highland war-council tent beneath the towering red sandstone ridge.
- **Relevant Characters:**
  - **Sir Marek** — Reads the terrain honestly and sees disaster approaching; learns that proud captains fear losing status more than losing lives.
  - **Baron Vane, Count Reynard & Count Gerard** — Paralyzed by mutual suspicion; secretly selling spare grain back to coastal brokers while arguing over vanguard prestige.
  - **Outrider Scouts & Sergeant Hal** — Exhausted men who actually rode the red ridge and bring real intelligence nobody in silk wants to hear.
  - **Brother Bede** — Tending heat-struck infantry in the rear without enough water skins.
- **Key Events:**
  1. Marching inland away from the sea, water barrels shrink and pack-horses go rib-hollow; Sergeant Hal learns from muleteers that rival captains quietly sold excess fodder wagons back to coastal merchants for gold rather than haul them up the gorge.
  2. **The Scouts' Warning:** Two dusty outriders gallop down from the red sandstone ridge at dusk with arrows lodged in a saddle-cantle: an organized defending coalition of hill cavalry and local levies is massing in disciplined silence behind the ridge crest, guarding the only valley wells.
  3. **Council of Pride:** At the night war-council, Marek backs the scouts' plea to post heavy infantry pickets on the ridge shoulders before midnight and march in mutual square formation. Instead, **Count Reynard** and **Count Gerard** spend three torchlit hours shouting over whose ancestral banner holds the honor of leading the dawn vanguard, while **Baron Vane** quietly agrees to let Reynard go first—already planning to keep his own heavy horse unscathed in the rear.
  4. **Sleepless Eve:** Leaving the council tent in disgust, Marek climbs a rocky outcrop with Tomas, Alden, Willem, and Hal to sharpen blades, water their horses from Stavros's last rationed skins, and brace for an ambush their own lords invited.
- **Tactical / Cultural / Thematic Beats:**
  - Demonstrates **Coalition Command Failure**: vanity over vanguard precedence replaces reconnaissance, flank pickets, and mutual reinforcement.
  - Respects the **Defending Eastern Coalition** as disciplined soldiers using local terrain and water-control intelligently, not mindless hordes.
  - Dialogue (`~40%`): blunt scout report, bitter council wrangling over heraldic precedence, quiet campfire truth between Marek and Sergeant Hal.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_limestone_gorge_march.jpg | Wide painterly historical-fantasy oil painting of a parched crusading column winding through towering ochre limestone cliffs under blinding afternoon dust, gaunt horses and creaking supply carts struggling over dry gravel beds, no text]`
  - `[IMG: ch05_council_banner_quarrel.jpg | Painterly historical-fantasy oil painting inside a lantern-lit war council tent, rival counts in gilded plate pointing angrily at heraldic pennants over a parchment map while Sir Marek stands grimly by the tent pole beside two dust-caked scouts, warm amber chiaroscuro, no text]`
  - `[IMG: ch05_unguarded_red_ridge.jpg | Moody twilight oil painting looking up from shadowed campfires toward a towering red sandstone ridge silhouette under deep violet dusk, lone sentries looking up uneasily at unguarded heights, no text]`

---

### Chapter 6: The Broken Valley *(Climax Part I — Extra Battle Budget)*
- **Target Words:** `1,300 words` *(protected `+500` extra battle words over `800` baseline for unhurried tactical defeat)*
- **Locations:** A sun-glared dry valley floor below the red ridge; stone-walled olive terraces climbing the western slope; a narrow sunken farm-track choked with overturned carts.
- **Relevant Characters:**
  - **Sir Marek** — Fights not for conquest, but to buy ordinary trapped footmen sixty seconds to escape slaughter.
  - **Count Reynard** — Brave, arrogant vanguard commander shattered when promised flank support never rides.
  - **Baron Vane** — Deliberately holds his heavy reserve idle on the high knoll to watch a rival house bleed first.
  - **Tomas, Alden, Willem & Sergeant Hal** — Holding the olive-terrace chokepoint shoulder-to-shoulder; **Alden** takes a fatal arrow defending the stone gap.
  - **Eastern Coalition Cavalry Captain** — Executes a textbook envelopment from the unguarded ridge shoulders.
- **Key Events:**
  1. **The Dawn Envelopment:** Pushing recklessly into the dry valley at sunrise without ridge pickets, Count Reynard's vanguard walks straight into whistling composite-bow volleys from both red-ridge shoulders while disciplined eastern light horse slams his dusty flanks.
  2. **The Betrayal on the Knoll:** From the western rise, Marek watches **Baron Vane** sit motionless atop his fresh heavy destriers, banners furled, refusing trumpet signals to charge the flank attackers—letting Reynard's men die so Vane remains the strongest surviving lord in camp.
  3. **The Olive-Terrace Stand:** When Reynard's broken vanguard collapses backward into unarmored footmen and Brother Bede's water-carriers, Marek ignores Vane's recall horn and spurs his small northern wedge down onto a waist-high **stone olive-terrace wall** flanking the sunken track.
  4. **Unhurried Clash & Sacrifice:** Forming a dismounted shield-and-bill knot along the dry stone terrace, Marek, Sergeant Hal, Tomas, Willem, and Alden break two sweeping cavalry passes with ash spears and locked heater shields—buying time for shattered footmen to scramble clear into the scrub. In the third dust-choked volley, an arrow pierces **Alden's** throat beside the stone wall; Marek drags the dying youth behind an olive trunk and rallies the survivors back toward the camp perimeter as Vane's untouched reserve finally turns tail toward the baggage wagons.
- **Tactical / Cultural / Thematic Beats:**
  - Shows **Real Terrain Tactics**: why a low dry-stone olive terrace neutralizes heavy shock cavalry where open flat dust kills isolated infantry.
  - Emotional anchor: Alden's quiet death proves the human cost of lordly vanity—no glorious trumpet charge, only dust, sweat, and buying strangers a road out.
  - Dialogue (`~30%`): urgent battle orders, Vane's cold refusal on the knoll, sharp terrace shield-wall calls, Alden's final whispered words for his mother.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_dawn_ridge_ambush.jpg | Wide dramatic historical-fantasy oil painting of an arid valley at harsh golden dawn as disciplined eastern coalition horsemen in lamellar armor swoop down from red sandstone heights onto an overextended vanguard column shrouded in dust, no text]`
  - `[IMG: ch06_vane_held_reserve.jpg | Painterly historical-fantasy oil painting from a high rocky knoll looking down at smoke and chaos in the valley below, Baron Vane in crimson-and-gold plate sitting coldly motionless astride an armored warhorse holding back his fresh heavy cavalry while banners burn below, no text]`
  - `[IMG: ch06_olive_terrace_stand.jpg | Dramatic close-action RPG oil painting behind a waist-high dry-stone olive terrace wall, Sir Marek in dented gray mail fighting shoulder-to-shoulder with Sergeant Hal and young squires using ash spears and heater shields to turn back charging horsemen so fleeing footmen can escape, no text]`
  - `[IMG: ch06_broken_vanguard_dust.jpg | Somber chiaroscuro oil painting beneath gnarled olive trees in late afternoon dust, Marek kneeling beside fallen young bowman Alden while Tomas ties a bloody sleeve and surviving infantry pull back toward smoking camp tents, no text]`

---

### Chapter 7: Orders in the Smoke *(Climax Part II — Extra Retreat Budget)*
- **Target Words:** `1,350 words` *(protected `+500` extra climax words over `850` baseline for unhurried moral & rearguard showdown)*
- **Locations:** The burning crusader siege camp at nightfall—collapsing canvas pavilions, kicking pack-mules, overturned wine casks, and the timber-framed field infirmary wagons parked beside the dry ravine road.
- **Relevant Characters:**
  - **Sir Marek** — Crosses the point of no return: openly draws steel against his own commander to protect the helpless.
  - **Baron Vane & Household Retainers** — Stripping silver coffers onto fast mules and ordering wounded men abandoned or burned so nothing slows their flight to the coast.
  - **Brother Bede & Thirty Wounded Men** — Helpless footmen and fevered camp-surgeons expecting betrayal.
  - **Tomas, Willem & Sergeant Hal** — Choose Marek's conscience over royal/baronial wrath; **Willem** takes a deep sword-slash at the wagon tongue that later costs his life.
- **Key Events:**
  1. **Collapse of the Grand Machine:** By dusk, pursuing hill-riders fire the outer forage stacks. Count Gerard flees south with his treasury train; inside the soot-dark camp, Baron Vane's retainers kick wounded soldiers off pack-mules to make room for looted silver chests and silk vestments.
  2. **The Monstrous Order:** Seeing two heavy ox-drawn **infirmary wagons** blocking the narrow ravine exit, Vane rides up with blazing pine torches and orders Marek to unhitch the draft mules and **set the infirmary canvas alight** rather than let wounded men fall alive or slow the lords' column.
  3. **Steel at the Wagon Tongue:** Brother Bede raises a wooden cross in the torch-glare; Marek steps calmly between Vane's torchbearers and the wagon shafts, draws his battered arming sword, and cuts the lead torch from the nearest retainer's hand. *"Touch one plank of these beds, my lord, and we settle our oath right here in the ash."*
  4. **The Breakout & Final Loss:** Vane's retainers lunge forward in the choking smoke. Sergeant Hal, Tomas, and Willem lock a wedge across the wagon tongue, wounding two riders while **Willem** catches a bitter lance-thrust in the ribs shielding Bede. Unwilling to lose his precious silver mules in a pointless brawl while enemy scouts close in, Vane curses Marek as a traitor and gallops down the ravine with his treasure train.
  5. **Leaving the Banners Behind:** Marek cuts the grand crimson silk standards off the tent poles to wrap bleeding limbs, harnesses the remaining tired oxen and spare pack-mules, and leads thirty wounded men, Bede, Hal, Tomas, and dying Willem silently up a dark side-gully away from the highway.
- **Tactical / Cultural / Thematic Beats:**
  - Direct fulfillment of the **Metaphysical Rule** & **Commandment**: when the grand enterprise collapses into naked panic, the banner-holders burn their own wounded to save silver, while one accountable knight guards the people directly in front of him.
  - **Disciplined Rearguard Craft**: using smoke cover, muzzled horse hooves (wrapped in torn silk banners), and silent side-gullies instead of racing blindly down the obvious ambush road.
  - Dialogue (`~35%`): Vane's brutal order in the firelight, Marek's quiet iron refusal, urgent whispered coordination hooking up the infirmary oxen.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_burning_siege_camp.jpg | Wide dramatic chiaroscuro oil painting of a sprawling medieval siege camp burning under black night skies, fleeing armored lords loading silver chests onto pack-mules while embers swirl past collapsing heraldic pavilions, no text]`
  - `[IMG: ch07_infirmary_wagon_standoff.jpg | Intense dramatic historical-fantasy oil painting lit by blazing pine torches, Sir Marek with drawn battered sword standing in front of canvas-covered infirmary wagons alongside priest Brother Bede, facing down crimson-cloaked Baron Vane and mounted retainers in billowing smoke, no text]`
  - `[IMG: ch07_night_breakaway_column.jpg | Painterly oil painting in deep smoky blue night light, Marek, Sergeant Hal, and Tomas guiding a slow ox-drawn wagon of bandaged soldiers up a rocky hidden gully away from the distant orange glow of the burning highway, no text]`
  - `[IMG: ch07_abandoned_banners_ash.jpg | Poignant medium oil painting beside cooling wagon embers, torn crimson-and-gold crusader silk banners lying trampled in gray ash as hands wrap linen bandages and unpin a stained cloth cross, no text]`

---

### Chapter 8: The Long Road Without Trumpets
- **Target Words:** `850 words`
- **Locations:** Winding highland shepherd tracks through misty scrub-oak hills; a terraced stone mountain village above a spring; a quiet, fog-veiled rocky coastal cove far south of the burned war-ports.
- **Relevant Characters:**
  - **Sir Marek** — Strips away every emblem of rank; learns quiet, democratic endurance alongside archers and muleteers.
  - **Willem** — Dies peacefully at the mountain spring, dictating a simple message for his mother to Marek's wax tablet.
  - **Mountain Village Elder & Shepherd Women** — Wary of armed strangers until offered honest iron barter instead of requisitions.
  - **Tomas, Brother Bede, Sergeant Hal & Wounded Infantry** — Exhausted survivors bound together by equal watch and fair rations.
  - **Coastal Fishing Skippers** — Pragmatic neutral mariners willing to ferry quiet passengers across the strait to friendly merchant ports.
- **Key Events:**
  1. **No Banners, No Trumpets:** Traveling strictly by night and resting in limestone caves by day, Marek unpins the stained cross from his torn surcoat—not out of shame for his faith, he tells Brother Bede, but because *"cloth crosses now smell of stolen flour and burning tents."*
  2. **The Shepherd Village Trade:** Near starvation above a freezing ridge, the company spots smoke from a stone shepherd hamlet. Hal's scouts could take sheep by stealth, yet Marek leaves his sword in camp, walks down with Tomas holding spare iron horse-shoes, smithing tongs, and a silver buckle, and trades honestly for goat-cheese, barley flatbread, and clean skins of spring water.
  3. **Shared Watch & Willem's Passing:** On the cold ridge above the village, Marek stands the midnight sentry watch beside a feverish common archer and shares his last wool cloak. Before dawn breaks, young **Willem** succumbs to his wagon-tongue wound; Marek buries him beneath highland stones and seals his small leather belt-knife alongside a wax-tablet letter for his mother.
  4. **The Neutral Cove:** Guided down a dry goat-track by a shepherd boy paid in copper buttons, all twenty-nine remaining wounded men and escorts reach a quiet rocky cove at dawn, where fishing boats ferry them clear across the strait toward homeward merchant lanes—leaving Baron Vane's ruined ambition behind forever.
- **Tactical / Cultural / Thematic Beats:**
  - **Disciplined Rearguard Craft**: route discipline (avoiding main roads), muffled hooves, water-spring hygiene, and fair barter turning potential hostiles into quiet guides.
  - Mirrors Chapter 2 in reverse: where Vane stole flour with trumpets, Marek buys bread with honest iron in silence.
  - Dialogue (`~35%`): honest bargaining with the mountain elder, quiet watch-talk between Marek and Brother Bede, Willem's gentle farewell.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_shepherd_track_barter.jpg | Painterly historical-fantasy oil painting outside a rough dry-stone mountain cottage under cool misty skies, bare-headed Marek in a coarse wool cloak trading iron smithing tongs and horse-shoes fairly with a wary bearded shepherd elder for loaves and water skins, no text]`
  - `[IMG: ch08_shared_watch_rain.jpg | Quiet chiaroscuro oil painting under a sheltering limestone overhang in drizzling mountain dusk, weary Sir Marek sharing a single wool blanket and cold campfire watch equally with bandaged archers and Brother Bede, no text]`
  - `[IMG: ch08_neutral_cove_skiffs.jpg | Wide atmospheric dawn oil painting of a sheltered rocky coastal cove veiled in pale sea-fog, ragged exhausted soldiers helping wounded comrades into double-ended wooden fishing skiffs while waves lap against dark shingle, no text]`

---

### Chapter 9: Salt on the Plow
- **Target Words:** `800 words`
- **Locations:** The familiar muddy crossroads above Marek's northern valley in early spring; two modest valley cottages (a smithy-adjacent yard and a bowyer's porch); Marek's own modest timber-and-stone family steading.
- **Relevant Characters:**
  - **Sir Marek** — Returns older, quieter, and wholly free of heroic illusions; carries accountability in his saddlebags.
  - **Alden's Mother & Willem's Mother** — Ordinary northern women receiving honest truth and parting letters rather than hollow battle glory.
  - **Northern Villagers & Town Reeve** — Curious for tales of eastern riches and grand triumphs; humbled by Marek's plain answer.
  - **Tomas** — Parts warmly with Marek at the valley crossroads to reopen his father's forge, carrying quiet shared memory rather than boastful songs.
- **Key Events:**
  1. **Crossroads Farewell:** Months after landing back on northern shores—having seen Sergeant Hal, Brother Bede, and the recovered footmen safely home to their respective shires—Marek and **Tomas** reach their home ridge in pale spring rain. Tomas turns down toward the market smithy to mend plows; Marek rides the last misty lane alone, carrying no silk, no silver chest, and no conquered banner—only a dented gray heater shield and two sealed letters.
  2. **The Weight of Truth:** Before riding home, Marek dismounts at two small valley thresholds to place Alden's short bow-bracer and Willem's belt-knife—along with every honest word of how bravely they stood for strangers—into their mothers' weathered hands, refusing to dress their deaths in glorious lies.
  3. **The Villagers' Question:** Passing the market well where the Envoy once stood, villagers gather eagerly around his mud-caked horse, asking whether the great crusade broke the eastern host and brought victory home. Marek looks quietly at the rain-wet cobbles and answers plainly: *"Grand banners cannot save men from their own greed. We went to rescue pilgrims and ended up burning our own tents; the only victory we brought back was thirty neighbors pulled out alive."*
  4. **Closing Image:** Riding up to his modest stone-and-timber holding at twilight, Marek unbuckles his battered sword and hangs it high above the oak doorway lintel—never to draw steel for a distant slogan again. Stepping out into the cool evening rain beside an iron plowshare resting by the barn wall, he sets his hand to the wooden handle, choosing quiet, accountable virtue over every marching banner in the world.
- **Tactical / Cultural / Thematic Beats:**
  - Brings the story full circle to Chapter 1's market square without preaching: the reader sees the **Commandment**, **Metaphysical Rule**, and **Message** lived out in rough wool and iron plowshares.
  - Preserves emotional honesty—victory is redefined as saving real neighbors, honoring fallen friends truthfully, and living humbly at home.
  - Dialogue (`~30%`): tender doorstep words with the mothers, blunt plain-spoken reply in the square, silent final reflection.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_lone_rider_return.jpg | Painterly historical-fantasy oil painting of a lone weary knight in mud-stained wool cloak and dented gray heater shield riding down a misty green northern valley road in early spring rain, carrying no banner or lance, soft silver dawn chiaroscuro, no text]`
  - `[IMG: ch09_fallen_comrades_letters.jpg | Intimate warm-lit oil painting at a modest timber cottage doorway, weathered Sir Marek bowing his head gently as he hands a sealed letter and small belt-knife to an elderly northern mother in homespun shawl while pale rain falls outside, no text]`
  - `[IMG: ch09_sword_above_lintel.jpg | Poignant closing historical-fantasy oil painting inside a simple stone-and-timber northern homestead at amber twilight, a battered arming sword and dented gray shield hung quietly above an oak doorway lintel while a calm man steps outside toward an iron plow beside damp green fields, no text]`

---

## Word Budget & Plate Count Summary

| Chapter | Title | Target Words | Scene Plates (`[IMG:]`) |
|---|---|---:|---:|
| Chapter 1 | The Cross in the Square | `800` | `3` |
| Chapter 2 | The Price of Passage | `850` | `3` |
| Chapter 3 | The Port of Greed | `850` | `3` |
| Chapter 4 | False Siege | `850` | `3` |
| Chapter 5 | Divided Banners | `850` | `3` |
| Chapter 6 | The Broken Valley *(Climax I)* | `1,300` | `4` |
| Chapter 7 | Orders in the Smoke *(Climax II)* | `1,350` | `4` |
| Chapter 8 | The Long Road Without Trumpets | `850` | `3` |
| Chapter 9 | Salt on the Plow | `800` | `3` |
| **Total** | **9 Chapters** | **`8,500 words`** | **`29 plates`** |

> **Budget Verification:** `7` standard chapters (`5,850` words, avg `836` w/ch) + `2` climax chapters (`1,650` baseline + `1,000` extra climax words = `2,650` words) = **`8,500` words** (matching `the-crusade.md` `~8,500` target inside `~8,200–9,100` range).

---

## Level 2 Review Checklist (`reviewer`)
- [x] Non-canonical blueprint status header, concise Visual Lock Summary, and `enemy_metadata.json: skip` combat hook note included
- [x] Every chapter explicitly lists `Target Words`, `Locations`, `Relevant Characters`, `Key Events`, and `Tactical / Cultural / Thematic Beats`
- [x] Word math matches `the-crusade.md` cleanly (`9` chapters, `8,500` total words with protected `+1,000` extra words split across Ch 6–7 climax)
- [x] Every chapter carries `3–4` unique lowercase `chNN_slug.jpg` `[IMG:]` cues (`29` total, zero duplicates, all ending in `, no text]`)
- [x] Variant A (*honest distant Pontiff, corrupt local captains*) and humble homecoming preserved cleanly without cartoonish villains or rushed battle/retreat chapters
- [x] Privacy Gate clean: zero emails, local user paths, tokens, or Drive URLs
- [ ] Zero continuity contradictions against `knowledge/` or prior published books *(standalone realm; pending `reviewer` Gate G2 audit & Editor Gate G1 nomenclature lock)*

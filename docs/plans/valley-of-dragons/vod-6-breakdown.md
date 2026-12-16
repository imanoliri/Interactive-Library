# Valley of Dragons VI: Island of Pirates — Level 2 · Chapter Breakdown

> **Status:** Non-canonical production blueprint only (Gate G2 breakdown before Level 3 prose).  
> **Owner:** `writer` · **Read-Only Evaluator:** `reviewer` · **Series:** `Valley of Dragons` (Book VI, folder `Valley_of_Dragons/Island_of_Pirates`)  
> **Preset & Budget:** `heroic-saga` (with warm-archipelago swashbuckling & maritime-charter accent) · `10` chapters · `9,200` target words (`32` scene plates) · 3rd person accessible heroic-maritime tone

---

## Locked Continuity & Gate #2A Blueprint Assumptions

- **Official Title:** *Valley of Dragons VI: Island of Pirates*
- **Direct Bridge from Book V (*Sons of the Fjords*):** Alaric's expedition sails south along the warm trade currents aboard the *Sea-Wolf*—the `~60 ft` clinker-built dark-oak *drakkar* whose prow now bears the carved bronze-and-driftwood **Gjallarhorn of the Drakkar** figurehead bestowed by Njörðr in Book V, reading incoming tropical squalls early and holding steady favorable winds in its mended rust-and-cream wool sail.
- **Dragon & Companion Roster:** **Vaelor flies solo** as the expedition's sole dragon so archipelago terrain constraints (sea-stacks, mangrove canopies, hostage shields, and harbor crossfire) preserve real tactical tension. **Caradoc** sails shipboard aboard the *Sea-Wolf* as shield-wall and boarding commander alongside trusted Valley men-at-arms **Owen** and **Rowan**, while Caradoc's unnamed blue dragon remains in the Valley alongside Gawain (`Alderyth`) and Percival (`Mythral`).
- **Locked Variant A (*Willing Fugitive & Smuggling Ledger*):** **Lady Elena** (informally called "the Governor's princess" by Port Aurelia courtiers, as daughter of viceroy **Governor Lord Cassian**) fled voluntarily aboard **Captain Thorne's** *Red Kestrel* carrying her father's salt-stained **smuggling ledger**. She tests Alaric's conscience first during the clash against **Captain Vane's** egoistic marauders before revealing the proof.
- **Independent Charter Resolution:** The **Privateer Articles of the Dragon Order** bind the newly ratified **Charter of the Free Coast** as an allied southern maritime covenant rather than a Valley-ruled colony.

---

## Visual Lock Summary (`Illustrator` Reference)

Painterly high-fantasy RPG oil illustration throughout: crisp silhouettes, authentic steel, oiled leather, weathered oak, brass naval instruments, terracotta, and salt-bleached limestone under dramatic tropical chiaroscuro (golden sun-glare and warm amber ship-lanterns against emerald lagoon shadow, cobalt squall skies, and torchlit stone dungeons). **No lettering, signatures, watermarks, or modern objects.**

| Subject | Locked Visual Design |
|---|---|
| **Alaric** | Lean, square-jawed adult human knight, short brown hair, light stubble, worn silver plate over mail adapted with a lighter dark-navy sea-cloak, Order's small red dragon badge on armor, crossguard *Sword of the Dawn* sheathed at hip, deep-blue personal shield bearing one silver dragon wing above one silver wavy bar. |
| **Vaelor** | Lean sapphire-blue dragon, blue eyes, swept horns, two broad leathery wings with darker blue membranes, long tapered tail, warm orange fire where called for, dark leather saddle. **Sole dragon in all archipelago scenes.** |
| **Caradoc & Valley Crew** | **Caradoc**: stocky adult human knight, close dark curls, short dark beard, worn silver plate and oiled dark leather, round wood-and-iron shield on deck; always fights on deck or foot. **Owen & Rowan**: lean Valley men-at-arms in salt-weathered brigandine, steel half-helms, and navy wool tunics. |
| **The *Sea-Wolf* (*Drakkar*)** | Clinker-built dark-oak longship (`~60 ft`), shallow draft ideal for coral shoals, sweeping prow crowned with the carved bronze-and-driftwood **Gjallarhorn of the Drakkar** figurehead (sea-horn motif veined in driftwood grain and patinated bronze), mended rust-and-cream striped wool sail, tarred hemp rigging, painted round shields along gunwales, and the Order's blue-and-silver masthead pennant. |
| **Allies & Island Crews** | **Lady Elena**: sun-bronzed young woman, dark hair braided tight against sea wind, salt-stained white linen shirt, brown leather vest, knee-high sea-boots; carries a brass-clasped, salt-stained calfskin **smuggling ledger**. **Captain Thorne**: lean seasoned privateer with short salt-and-pepper beard, weathered navy captain's coat, brass-buckled baldric, steel cutlass. **Quartermaster Garrett**: steady gray-haired mariner in striped wool vest with brass spyglass and ship's articles folio. **Pilot Mateo**: sun-leathered island navigator in rolled linen sleeves, headscarf, brass astrolabe, and rolled coral charts. |
| **Vessels (*Red Kestrel* & Fleet)** | ***Red Kestrel***: sleek twin-masted crimson-trimmed brigantine with crisp tan-and-cream sails, brass swivel-pins, and orderly decks. **Port Guild Ketches**: sturdy lateen-sailed wooden fishing boats manned by armed islanders. **Governor's Flagship (*Gilded Crown*) & Tax-Brigs**: towering deep-draft three-decker and square-rigged brigs with white-and-scarlet sails and gilded stern galleries. **Vane's Marauder Sloops**: three black-hulled, fast lateen-rigged galleys/sloops flying tattered black flags, bristling with iron grappling hooks and clay fire-oil pots. |
| **Antagonists** | **Governor Lord Cassian**: polished viceroy in cream-and-crimson brocade coat, silver-clasped cloak, gold signet ring, and scarlet-wax **Letter of Marque**. **Captain Malcor** (mercenary): tall ruthless swordsman in lacquered black-and-gold half-plate with heavy cutlass-rapier. **Port Garrison**: scarlet-sashed pikemen and crossbowmen/musketeers in polished breastplates. **Captain Vane**: scarred egoistic pirate captain in mismatched stolen velvet, iron-studded black leather coat, twin boarding axes/pistols, and jagged grin. |
| **Archipelago Architecture & Sites** | **Port Aurelia**: terraced whitewashed limestone citadel with terracotta roofs overlooking a crescent turquoise bay, wooden wharves, massive iron harbor chain-boom, stone sea-dungeon sluice gates, and cramped wooden lower-dock shanties. **Shattered Isles**: palm-crowned volcanic atolls, razor coral shelves, towering limestone sea-stacks, mangrove lagoons, stilted bamboo-and-driftwood fishing villages, and fern-hung limestone sea-caves. |

---

## Combat Hook Notes (`enemy_metadata.json` — `music-games` Reference)

- **Default Production Switch:** `skip` (consistent with `vod-6-island-of-pirates.md` and `heroic-saga` norm—antagonists are human corrupt garrisons and egoistic marauders rather than supernatural beasts).
- **Optional Gate G5 Encounter Mapping:** If `enemy_metadata.json` is explicitly enabled at Gate G5, bind up to **3** human boss encounter plates strictly to the invariant 10-node Magic Circle (`['Water', 'Trees', 'Earth', 'Sun', 'Wind', 'Fire', 'Storm', 'Life', 'Darkness', 'Undead']`):

| Plate Key | Enemy Name | `magicType` | `physicality` | Encounter Role |
|---|---|---|---|---|
| `images/ch04_deck_boarding_clash.jpg` | `Captain Vane (Marauder Squadron)` | `["Storm", "Darkness"]` | `Medium` | Egoistic pirate captain leading grappling and oil-pot boarding raids in the Spice Channel. |
| `images/ch06_vane_skirmish.jpg` | `Bone Shoal Marauders` | `["Wind", "Darkness"]` | `Medium` | Raiding shore-band occupying the island granary courtyard before the tax-brig arrives. |
| `images/ch09_flagship_quarterdeck_duel.jpg` | `Captain Malcor & Citadel Guard` | `["Earth", "Fire"]` | `Heavy` | Governor Cassian's elite armored mercenary commander defending the *Gilded Crown* quarterdeck. |

---

## Chapter-by-Chapter Breakdown

### Chapter 1: The Governor's Warrant
- **Target Words:** `800 words`
- **Locations:**
  - **Port Aurelia Crescent Harbor:** Sun-drenched turquoise bay framed by whitewashed limestone quays, spice barges smelling of cloves and tar, terracotta rooftops climbing a terraced hillside, and a heavy iron chain-house guarding the harbor throat.
  - **The White Citadel's Map Gallery:** Cool vaulted limestone hall shaded by louvered cedar shutters, polished mahogany map-table, bowls of chilled citrus and spiced figs, and gilded archipelago charts pinned down with brass compasses.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Honored envoys arriving from the northern ocean crossing; earnest to aid a lawful harbor in distress without suspecting courtly deceit.
  - **Caradoc** — Grounded shipboard veteran; watches the stark contrast between gilded citadel silk and threadbare dockhands outside the gate.
  - **Governor Lord Cassian** — Polished, persuasive magistrate performing the role of a grieving father and overwhelmed guardian of trade.
  - **Pilot Mateo** — Sharp-eyed local navigator hired from the harbor guild; outwardly brisk and respectful, yet quietly observant of every mood on the wharves.
- **Key Events:**
  1. **Arrival on Warm Currents:** Guided south by the carved bronze-and-driftwood **Gjallarhorn of the Drakkar** humming softly at its prow, the oak *Sea-Wolf* glides past Port Aurelia's lighthouse under steady trade winds while **Vaelor** wheels overhead in clear blue sky, drawing awe and alarm horns across the spice barges.
  2. **The Governor's Summons:** Scarlet-sashed heralds escort Alaric and Caradoc up stepped limestone terraces into the White Citadel while Vaelor settles on an outer sea-wall ledge to avoid startling draft horses. **Governor Cassian** greets them with courtly warmth, praising the Dragon Order's northern deeds.
  3. **The Tale of the *Red Kestrel*:** Over gilded island maps, Cassian claims a notorious outlaw brigantine—the *Red Kestrel*, commanded by **Captain Thorne**—raided his customs vault two nights past and abducted his daughter, **Lady Elena**, fleeing south into the coral mazes.
  4. **The Waxed Warrant & Local Pilot:** Sworn to answer distress in good faith, Alaric accepts Cassian's scarlet-wax **Letter of Marque** authorizing the *Sea-Wolf* to pursue and apprehend the *Red Kestrel*—though Caradoc notes under his breath how heavily armed the citadel gate guards look compared to the thin fishermen along the lower pier. Alaric pays fair coin to hire seasoned island pilot **Mateo**, and the *Sea-Wolf* weighs anchor at dusk with favorable wind filling the Gjallarhorn prow.
- **Tactical / Cultural / Thematic Beats:**
  - **Bridge from Book V:** Establishes the *Sea-Wolf* and **Gjallarhorn of the Drakkar** organically as the reason a northern *drakkar* can handle warm open oceans and shallow coral archipelagos alike.
  - **The First Trap of Lawful Duty:** Alaric's virtue—trusting a magistrate's formal distress—becomes the exact lever Cassian exploits.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch01_port_aurelia_arrival.jpg | Sweeping painterly high-fantasy RPG oil painting of the dark-oak drakkar Sea-Wolf bearing a carved bronze-and-driftwood Gjallarhorn figurehead on its prow gliding into sun-drenched Port Aurelia harbor past whitewashed limestone terraces and terracotta roofs while sapphire-blue dragon Vaelor soars overhead through bright sea-spray, no text]`
  - `[IMG: ch01_governors_citadel.jpg | Medium atmospheric painting inside a cool cedar-shuttered limestone gallery as polished Governor Lord Cassian in cream-and-crimson brocade gestures over an archipelago map with a scarlet wax-sealed scroll before Alaric in worn silver plate and Caradoc, warm coastal sunlight slanting across stone tiles, no text]`
  - `[IMG: ch01_seawolf_outfitting.jpg | Grounded harbor deck scene at golden dusk as Alaric and Caradoc load fresh water casks and fruit crates onto the Sea-Wolf beside weathered local pilot Mateo inspecting rolled reef-charts and a brass astrolabe under warm ship-lantern light, no text]`

---

### Chapter 2: Across the Shattered Reefs
- **Target Words:** `850 words`
- **Locations:**
  - **The Shattered Reefs:** Maze of emerald shoals, pale coral teeth just beneath turquoise swells, towering limestone sea-stacks crowned with palms, and sudden midday rain-squalls.
  - **Coral-Bend Atoll:** A fragile fishing hamlet of stilted bamboo-and-driftwood huts beside a calm lagoon, nets drying over bleached coral shelves.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Learning warm-sea reconnaissance; Vaelor spots distant white sails twenty miles out, yet discovers high sea-stacks and mangrove canopies can hide anchored hulls cleanly.
  - **Pilot Mateo** — Teaches the knights how to read water color (pale jade for shallow coral heads, deep cobalt for navigable channels) and warns why heavy ships fear the reefs.
  - **Caradoc & Crew (Owen, Rowan)** — Adapt northern oar-discipline to tropical squalls and shallow pole-sounding.
  - **Atoll Elders & Fisher-Boy** — Terrified of Governor Cassian's silver seal yet strangely guarded when speaking of the *Red Kestrel*.
- **Key Events:**
  1. **Reading Water and Wind:** Two days south of Port Aurelia, the **Gjallarhorn of the Drakkar** hums a low bronze warning twenty minutes before a black tropical squall sweeps across the horizon, allowing Halvar's old student crew—Caradoc, Owen, and Rowan—to reef the mended wool sail before wind hits. Mateo steers the shallow-draft *Sea-Wolf* cleanly through narrow coral gaps that would rip the keel from a tax-galleon.
  2. **Limits of Dragon Sight:** Flying high above the emerald chain, **Vaelor** spots three distant merchant sails, yet returns empty-handed whenever hulls anchor tucked tightly beneath sheer limestone sea-stacks and overhanging mangrove roots.
  3. **Silence at Coral-Bend Atoll:** Putting into **Coral-Bend Atoll** to replenish fresh water casks, Alaric wears Cassian's silver warrant badge on his cloak. The villagers stiffen instantly, hiding nets and refusing coin until Alaric unclasps his sword-belt and pays fair silver for rainwater and coconuts.
  4. **The Crack in the Story & Fresh Smoke:** While filling casks, a young fisher-boy lets slip that the *Red Kestrel* stopped here three nights ago and paid double in flour and iron hooks for salted fish without burning a single hut—before his mother pulls him inside in terror of "the Governor's eyes." Moments later, Vaelor banks down from the clouds: thin gray cooking-smoke is curling above the hidden lagoon of **Pelican Cay**.
- **Tactical / Cultural / Thematic Beats:**
  - **Archipelago Navigation Craft:** Grounds water-depth reading by color, shallow-draft *drakkar* advantages over deep-hull warships, and Gjallarhorn squall warnings.
  - **Foreshadowing Witness:** Small kindnesses and quiet fear among poor fishers undermine Cassian's "ruthless pirate" narrative before a sword is drawn.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch02_shattered_reefs_sail.jpg | Painterly high-fantasy maritime painting of the oak drakkar Sea-Wolf threading a turquoise channel flanked by jagged coral reefs and palm-topped limestone sea-stacks as pilot Mateo calls depth soundings from the prow beside the bronze Gjallarhorn and Vaelor scouts high in sunlit clouds, no text]`
  - `[IMG: ch02_atoll_fishermen.jpg | Quiet character-focused RPG scene on a bleached coral beach beside stilted driftwood fishing huts as Alaric pays silver coins fairly for water casks while wary island elders glance fearfully at the Governor's silver seal on his cloak, no text]`
  - `[IMG: ch02_pelican_cay_smoke.jpg | Dramatic late-afternoon vista of sapphire-blue dragon Vaelor gliding past towering mangrove-draped limestone pillars spotting a faint ribbon of cooking-smoke rising from a hidden turquoise lagoon below, no text]`

---

### Chapter 3: The Capture of the Red Kestrel
- **Target Words:** `850 words`
- **Locations:**
  - **Pelican Cay Mangrove Lagoon:** A sheltered emerald basin enclosed by arching red-mangrove roots, a narrow rocky seaward jaw, and a shallow sandbar outlet.
  - ***Red Kestrel* Quarterdeck:** Polished teak planks, tidy coiled hemp rigging, brass swivel-pins, and an aft cabin smelling of cedar, parchment, and salt.
- **Relevant Characters:**
  - **Alaric & Vaelor** — Executing a disciplined, non-lethal interception to protect an assumed hostage.
  - **Caradoc** — Leads the *Sea-Wolf*'s boarding shield-wall across the lagoon bar, poised for desperate pirate resistance.
  - **Captain Thorne** — Calm, principled outlaw commander who chooses bloodless surrender over endangering passengers or wasting crew lives.
  - **Lady Elena** — Defiant fugitive in sea-boots and salt-stained linen; shatters Alaric's assumptions with sharp truth rather than helpless tears.
- **Key Events:**
  1. **The Dawn Pincer:** At first light, Alaric blocks both exits of Pelican Cay's lagoon. **Caradoc** and **Mateo** drive the *Sea-Wolf* silently on muffled oars into the seaward jaw, shields locked along the rail, while **Vaelor** drops from the blinding morning sun behind the mangrove crown.
  2. **Non-Lethal Strike:** Refusing to loose dragonfire over a wooden ship carrying a captive, Vaelor sweeps inches above the masthead—snapping the *Red Kestrel*'s main halyard with one precision claw-rake and blasting the rigging with a controlled downdraft that drops the topsail harmlessly across the deck.
  3. **Thorne's Surrender:** Twenty armed sailors swarm up from below decks, cutlasses drawn. One word from **Captain Thorne** halts them cold: *"Sheathe steel! A dragon overhead means dead boys if we brawl—and no harm touches the lady."* Thorne drops his cutlass cleanly onto the capstan and steps forward under honorable truce.
  4. **Elena's Rebuke:** Expecting a weeping hostage in ruined silk, Alaric watches the aft cabin door swing open—and **Lady Elena** steps onto the teak deck in knee-high sea-boots, leather vest, and braided hair, holding a brass-clasped satchel tightly to her ribs. Seeing Cassian's scarlet wax seal at Alaric's belt, she refuses his escort and speaks with biting clarity: *"Thorne never stole me, knight. How much did my father pay to rent a Dragon Rider's honor?"* Still bound by his word to return her and bring Thorne before Port Aurelia's court, Alaric sets Caradoc and Owen to keep gentle watch aboard the *Red Kestrel* without irons, and sails north—troubled by what he saw.
- **Tactical / Cultural / Thematic Beats:**
  - **Restraint Over Destruction:** Vaelor disabling rigging by claw and wing-wind rather than flame underscores Dragon Rider discipline.
  - **Character Agency:** Both Thorne (protecting crew and passenger above ego) and Elena (refusing the damsel script) immediately distinguish honorable outlaws from common cutthroats.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch03_mangrove_pincer.jpg | Dynamic dawn RPG illustration inside a misty mangrove-ringed emerald lagoon as sapphire Vaelor swoops from golden sun-glare to shear the main halyard of the crimson-trimmed brigantine Red Kestrel with his claws while the Sea-Wolf closes the rocky outlet on muffled oars, no text]`
  - `[IMG: ch03_thorne_surrender.jpg | Grounded medium painting on the Red Kestrel's teak deck as weathered Captain Thorne in a navy coat lays his cutlass calmly onto the capstan and signals his disciplined sailors to lower their blades before Alaric and Caradoc's boarding shield-line, no text]`
  - `[IMG: ch03_elena_confrontation.jpg | Tense dramatic RPG character scene beside the Red Kestrel's aft cabin door as Lady Elena in sea-boots, linen shirt, and leather vest clutches a heavy satchel and confronts an astonished Alaric over the Governor's scarlet wax seal on his belt, warm morning light across teak planks, no text]`

---

### Chapter 4: Blood in the Spice Channel *(Protected Naval Battle Budget)*
- **Target Words:** `1,000 words`
- **Locations:**
  - **The Spice Channel:** Narrow deep-blue sea-lane squeezed between jagged twin volcanic islands, choppy cross-currents, and drifting woodsmoke.
  - **Locked Decks of the *Sea-Wolf* and *Red Kestrel*:** Splintered teak gunwales, sizzling pitch-oil fires, tangled hemp grappling lines, and narrow boarding planks.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Fighting back-to-back across two hooked ships; forced to trust prisoners when survival hangs in the balance.
  - **Vaelor** — Countered by hostage shields on the marauder forecastle; must strike surgically at steering gear without burning innocent captives.
  - **Captain Thorne & Elena** — Proving their true colors under fire: Thorne's sailors fight as an accountable brotherhood while Elena takes the *Red Kestrel*'s wheel directly into cannon spray.
  - **Captain Vane & Marauders** — Egoistic pirates demonstrating unchecked lawlessness—cruel to hostages, greedy for plunder, and treacherous to their own wounded.
- **Key Events:**
  1. **Ambush Behind the Headlands:** Sailing north in loose convoy, the *Sea-Wolf* and *Red Kestrel* round a volcanic bluff straight into **Captain Vane's** three black-hulled marauder galleys. Flying ragged black pennants, Vane rams alongside at full oar-stroke, hurling iron grappling hooks across both decks and lobbing clay pots of burning oil to spark panic.
  2. **Enemy Counter-Move (Hostage Shield & Crossfire):** When **Vaelor** dives to scatter the lead galley, Vane laughs from his raised stern and drags four bound spice-traders onto his forecastle beneath raised crossbow squads—taunting the dragon to burn innocents if it dares, while tarred bolts force Vaelor up into ragged smoke.
  3. **Tactical Pivot (Unbinding Thorne's Crew):** Pinned on the *Red Kestrel*'s waist as Vane's screamers swarm over the rails with axes, Caradoc calls for steel—and Alaric slices Thorne's wrist-cords cleanly, tossing the privateer his cutlass. Instantly, Thorne's sailors split into disciplined pairs: half haul leather water-buckets to choke the pitch-oil fires while Thorne and Quartermaster Garrett lock arms to haul a downed **Rowan** clear of a falling yardarm. Across the planks, Vane's egoistic marauders shove their own wounded mates aside to hack open cargo chests first.
  4. **The Rudder Strike & Flight:** **Elena** spins the *Red Kestrel*'s helm hard to port, fouling Vane's lead galley abeam so its stern swings wide of the hostage forecastle. Reading the opening from above, **Vaelor** folds his wings into a steep low-water dive beneath the crossbow arc and blasts a tight ribbon of orange fire squarely into the lead galley's rudder-post and steering-tiller. With half his steering charred and no easy plunder left, **Vane** blows a shrill brass whistle, axes his own grappling lines—leaving straggling boarders behind to drown or surrender—and flees into the channel haze.
- **Tactical / Cultural / Thematic Beats:**
  - **Three-Way Contrast Proven in Action:** Vane's egoistic marauders (abusing hostages and abandoning comrades) stand in razor contrast to Thorne's disciplined privateers (saving fallen foes and fighting by shared articles).
  - **Naval Tactics:** Explains grappling defense, burning oil-pot bucket-brigades, hostage crossfire constraints on dragon support, and rudder-crippling over indiscriminate hull sinking.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch04_marauder_ambush.jpg | Wide dramatic naval RPG painting in a cliff-walled volcanic sea channel as three black-hulled lateen marauder galleys launch iron grappling hooks and flaming clay oil-pots against the Sea-Wolf and Red Kestrel while dense orange-gray smoke curls across blue swells, no text]`
  - `[IMG: ch04_deck_boarding_clash.jpg | Intense close-quarters boarding action across hooked wooden gunwales as Alaric with his blue-and-silver wing-and-wave shield and Caradoc clash steel-to-axe with Captain Vane's scarred marauders amid flying splinters and burning pitch puddles, no text]`
  - `[IMG: ch04_thorne_crew_defense.jpg | Heroic cooperative deck scene on the Red Kestrel as newly freed Captain Thorne slashes an enemy grapple-line beside Elena gripping the ship's wheel while Thorne's disciplined sailors haul wounded Valley man-at-arms Rowan clear of falling rigging, no text]`
  - `[IMG: ch04_vaelor_rudder_strike.jpg | High-speed action painting of sapphire dragon Vaelor skimming inches above churning emerald waves below crossbow fire to unleash a precise concentrated stream of warm orange fire into the wooden rudder-post and tiller of Vane's fleeing black galley, no text]`

---

### Chapter 5: The Other Side of the Warrant
- **Target Words:** `850 words`
- **Locations:**
  - **Port Aurelia Marble Hall:** Sunlit grand reception room hung with scarlet banners, brass chandeliers, and tables stacked with gold coin and spiced wine.
  - **Lower Stone Docks & Brazier Shanties:** Salt-damp cobbles beneath the seawall after dusk, tar-scented fishing piers, patched nets, and cramped timber stew-stalls where port workers gather out of citadel sight.
  - ***Sea-Wolf* Aft Deck:** Quiet moonlit oak benches beside the glowing amber binnacle lantern and Gjallarhorn prow.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Unsettled by unearned praise and silent arrests; choose to walk the docks in plain sea-cloaks instead of feasting.
  - **Governor Lord Cassian** — Masks tyranny behind charm; offers gold and an open **Buccaneer Commission** while quietly burying Thorne without trial.
  - **Port Dockworkers & Spice-Porters** — Voice the bitter ground-truth of Cassian's tariffs and debt-prisons.
  - **Elena & Mateo** — Risk everything after dark to place hard written proof into Alaric's hands.
- **Key Events:**
  1. **Gold Without Trial:** Entering Port Aurelia with Vane's captured black pennants, Alaric receives thunderous praise in Cassian's marble hall. The Governor pushes a heavy chest of gold toward Alaric and offers a lucrative **Buccaneer Commission** to sweep the shipping lanes—yet waves away Alaric's request for an open harbor trial, quietly marching **Captain Thorne** and his officers down into the flooded **Sea-Dungeon** while escorting **Elena** behind locked upper apartments.
  2. **The Whisper on the Lower Quays:** Troubled by Cassian's haste and Elena's parting glance, Alaric and Caradoc leave the banquet untouched, pull plain navy cloaks over their armor, and walk the lower docks at dusk. Over hot fish-stew beside a charcoal brazier, weary porters and net-menders curse Cassian's spice monopolies, seized fishing skiffs, and outer-island limestone debt-quarries—whispering that only Thorne's *Red Kestrel* ever smuggled untaxed grain past the Governor's customs brigs.
  3. **Enemy / Political Counter-Move (Locked Watch):** Returning toward the citadel stairs, Caradoc spots double scarlet patrols posted around the Sea-Dungeon sluice and the *Red Kestrel* stripped of its sails under heavy guard—proving Cassian intends Thorne never to speak in public.
  4. **The Salt-Stained Ledger:** After midnight, **Pilot Mateo** slips past the pier lantern-posts and guides a hooded **Elena** aboard the *Sea-Wolf*. Beneath the Gjallarhorn's quiet shadow, Elena unlocks her brass-clasped calfskin **smuggling ledger**, laying bare Cassian's double-inked manifests: stolen outer-island harvests sold off-book, fabricated "pirate losses" charged to mainland taxpayers, and signed debt-bondage lists condemning honest village elders.
- **Tactical / Cultural / Thematic Beats:**
  - **Colonial Port Economics:** Shows concretely how port monopolies, tariff fines, and debt-bondage turn legal courts into engines of quiet theft.
  - **Investigation Over Impulse:** Alaric earns the truth by listening to working dockhands and examining ledger ink rather than relying on rumor.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch05_marble_hall_reward.jpg | Rich painterly RPG hall scene inside Port Aurelia's sunlit marble chamber as Governor Cassian gestures proudly over an open chest of gold coins and a parchment commission while Alaric looks gravely down the corridor where scarlet guards lead Captain Thorne away in silence, no text]`
  - `[IMG: ch05_lower_docks_whisper.jpg | Atmospheric dusk painting along Port Aurelia's shadowed cobblestone lower docks lit by a glowing charcoal fish-stew brazier, Alaric and Caradoc in plain dark cloaks listening quietly to weathered spice-porters and net-menders beside stacked crates and moored skiffs, no text]`
  - `[IMG: ch05_smuggling_ledger.jpg | Intimate moonlit shipboard illustration beside the Sea-Wolf's bronze Gjallarhorn prow as Lady Elena and pilot Mateo open a salt-stained brass-clasped calfskin smuggling ledger under warm ship-lantern light before Alaric and Caradoc, no text]`

---

### Chapter 6: Marauders of Bone Shoal
- **Target Words:** `900 words`
- **Locations:**
  - **Bone Shoal Village & Coral Granary:** White coral-limestone storehouse ringed by coconut palms, wind-rattled thatch huts, and breaking surf along a shallow crescent beach.
- **Relevant Characters:**
  - **Alaric, Caradoc & Vaelor** — Testing both horns of the moral dilemma before tearing up a lawful commission.
  - **Captain Vane** — Boastful avatar of pure egoistic piracy; sneers at laws, oaths, and compassion alike.
  - **Bone Shoal Villagers** — Caught directly between raiders who burn roofs and tax-brigs who strip barns.
  - **Governor's Tax-Brig Captain** — Cold bureaucratic enforcer carrying Cassian's exact seal.
- **Key Events:**
  1. **The Patrol Test:** Still carrying Cassian's patrol pennant while weighing Elena's ledger against his knightly oath to lawful order, Alaric sails the *Sea-Wolf* at dawn toward smoke rising off **Bone Shoal**, where **Captain Vane's** shore-band has breached the island's communal coral-stone granary.
  2. **Breaking Vane's Wolf-Pack:** Landing through chest-deep surf behind interlocked shields, Alaric and Caradoc engage Vane's raiders across the palm-shaded courtyard while **Vaelor** swoops low along the beachline to drive Vane's rowboats back from the sand. Crossing blades briefly with Alaric before backing away toward his skiff, **Vane** spits his raw creed: *"Crowns, oaths, articles—pretty words for sheep! A free man takes what his iron can hold, and weaklings eat salt."* Vaelor's roaring wing-sweep scatters the remaining marauders into the breakers, leaving the granary's flour and millet untouched.
  3. **Enemy Counter-Move (The Tax-Brig Arrives):** Before the grateful islanders can even finish binding two bruised defenders, a sleek scarlet-pennanted **Governor's Tax-Brig** drops anchor off Bone Shoal. Instead of pursuing Vane's fleeing skiffs, its gilded officer marches twenty pikemen onto the beach under Cassian's silver crest—and demands half the rescued grain sacks immediately as "Crown Patrol Arrears," threatening to clap the village headman in quarry-irons if a bushel is lacking.
  4. **The Seal Broken:** Looking from Vane's departing black sails to the tax-captain's raised pikes, Alaric sees both halves of the **Metaphysical Rule** proven in daylight: power without conscience rots under both a black flag and a governor's seal. Stepping between the pikes and the granary door with *Sword of the Dawn* drawn half an inch, Alaric orders the tax-brig back to its boats—knowing war with Cassian's citadel is now open and irreversible.
- **Tactical / Cultural / Thematic Beats:**
  - **The Double Climax of Conscience:** Placing Vane's egoism and Cassian's legal extortion back-to-back in the exact same courtyard removes any lingering ambiguity for the reader and Alaric alike.
  - **No Easy Shortcuts:** Alaric earns his break with authority by first doing the hard, unglamorous work of defending villagers from true marauders.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch06_bone_shoal_granary.jpg | Painterly high-fantasy beach landing scene at Bone Shoal as Alaric and Caradoc wade ashore with Valley men-at-arms toward a coral-limestone village granary encircled by swaying palms while sapphire Vaelor wheels menacingly over escaping pirate skiffs in turquoise surf, no text]`
  - `[IMG: ch06_vane_skirmish.jpg | Dynamic close-quarters RPG clash in a palm-shaded coral courtyard as Alaric blocks Captain Vane's twin boarding axes with his deep-blue shield while Caradoc drives marauder raiders back from piled burlap grain sacks, no text]`
  - `[IMG: ch06_tax_brig_seizure.jpg | Tense dramatic confrontation on the white coral shore as Alaric steps firmly between a scarlet-pennanted Governor's tax-brig officer flanked by raised pikes and terrified island elders guarding their rescued granary doors, sunlit sea haze behind them, no text]`

---

### Chapter 7: The Privateer's Articles
- **Target Words:** `850 words`
- **Locations:**
  - **Smuggler's Arch Sea-Cave:** Cathedral-like limestone cavern accessible only at mid-tide beneath hanging fern curtains, lit by copper oil-lanterns and echoing with gentle emerald swell against a hidden sandbar beach.
- **Relevant Characters:**
  - **Alaric & Caradoc** — Choosing disciplined accountability over both corrupt crowns and lawless piracy.
  - **Elena & Mateo** — Coordinating island guild allies and mapping Port Aurelia's tidal drainage sluices.
  - **Quartermaster Garrett & *Red Kestrel* Crew** — Skeptical veteran outlaws won over by fair, shared rules rather than noble birth.
- **Key Events:**
  1. **Sanctuary in Smuggler's Arch:** Guided by Mateo and the Gjallarhorn's wind-read into the fern-curtained vault of **Smuggler's Arch**, Alaric reunites with **Elena**, **Quartermaster Garrett**, and twenty escaped *Red Kestrel* mariners camping beside hidden skiffs.
  2. **Rejecting the Black Flag:** Garrett urges hoisting an open pirate flag and raiding Cassian's spice galleons at will until Port Aurelia starves. Alaric tears Cassian's scarlet warrant in half over the lantern flame—yet flatly rejects lawless plunder too, reminding the crew how Vane's egoism leaves fishers starving on Bone Shoal.
  3. **Drafting the Privateer Articles:** Sitting shoulder-to-shoulder on overturned rum casks, Alaric, Elena, Caradoc, and Garrett hammer out three crisp **Privateer Articles of the Dragon Order** onto fresh vellum: *(1) No unarmed fisher, trader, or village shall be harmed or squeezed; (2) Every captured vessel or ledger chest is weighed openly before a free port council; (3) Captains govern by shared articles, honest wound-shares, and accountability to the shores they guard.* One by one, Thorne's veteran sailors dip quill-tips and set their marks beside the knights.
  4. **Enemy Counter-Move (The Unholy Bargain):** A breathless messenger skiff slips under the cave arch with grim harbor tidings from Mateo's dock contacts: fearing exposure of the smuggling ledger after Bone Shoal, **Cassian** has sent secret chests of crown silver out to **Captain Vane's** marauder anchorage—hiring Vane's black sloops to join the Governor's war-galleons at sunrise and burn every sympathetic fishing ketch in Port Aurelia. Alaric locks a daring midnight strike: breach the Sea-Dungeon tonight before the two fleets link at dawn.
- **Tactical / Cultural / Thematic Beats:**
  - **Ship's Articles vs. Letters of Marque:** Grounded historical pirate/privateer governance—consent of the crew, open prize courts, and wound-shares—merged seamlessly with Dragon Order chivalry.
  - **Urgency & Stakes:** Cassian hiring Vane proves corrupt power will happily ally with lawless predation when threatened by truth.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch07_seacave_council.jpg | Atmospheric chiaroscuro RPG illustration inside a vast fern-hung limestone sea-cave lit by copper lanterns, the Sea-Wolf moored quietly on emerald cave water while Alaric, Caradoc, Elena, and Thorne's mariners gather around stacked timber crates, no text]`
  - `[IMG: ch07_privateer_articles.jpg | Focused medium character painting inside lantern-lit Smuggler's Arch as Alaric drafts the Privateer Articles onto vellum atop an oak barrel beside Elena and gray-haired Quartermaster Garrett while weathered sailors lean forward to add their marks, no text]`
  - `[IMG: ch07_tide_chart_plan.jpg | Close tactical scene over a spread slate-and-parchment harbor map as Pilot Mateo traces Port Aurelia's low-tide drainage sluice and harbor chain-house with a brass divider while Alaric and Caradoc clasp gauntlets to seal the midnight jailbreak plan, no text]`

---

### Chapter 8: The Jailbreak and the Harbor Chain *(Climax Part I — Protected Setup Budget)*
- **Target Words:** `950 words`
- **Locations:**
  - **Port Aurelia Outer Lighthouse & Seawall:** Spray-lashed limestone tower perched on dark reef-rock, sweeping lantern beam cutting through warm monsoon mist.
  - **Sea-Dungeon Sluice & Cells:** Barnacle-crusted tidal drainage tunnel, rusted iron sea-grates, damp coral-stone corridors, and barred dockside cells.
  - **Harbor Chain-House & Outer Pier:** Heavy granite winch-tower housing massive iron chain links stretching across the bay throat.
- **Relevant Characters:**
  - **Alaric, Caradoc & Elena** — Leading the silent low-tide infiltration through Port Aurelia's neglected drainage grates.
  - **Vaelor** — Executes a loud nocturnal feint over the outer lighthouse to draw garrison crossbows and torches seaward.
  - **Captain Thorne & Imprisoned Guild-Masters** — Freed at the critical hour to rally the port's waking ships and smiths.
  - **Citadel Garrison Patrol & Signal Officer** — Spot the break mid-escape and race to lock the harbor chain-boom.
- **Key Events:**
  1. **Squall Cover & Lighthouse Feint:** Just as the *Sea-Wolf*'s **Gjallarhorn** signals a warm, moonless tropical squall rolling across the bay, muffled skiffs carry Alaric, Caradoc, Elena, Owen, and four *Red Kestrel* swimmers beneath the outer seawall. High above the harbor mouth, **Vaelor** bursts through low storm-cloud with a thunderous roar and a flare of orange flame across the empty sea-rocks beyond the **Lighthouse**, pulling citadel search-lanterns and crossbow platoons seaward.
  2. **The Low-Tide Sluice & Jailbreak:** Timing slack water to the minute, **Elena** guides the team through the barnacle-crusted iron drainage gate she once inspected as the Governor's daughter. Moving quietly through dripping coral-stone halls, Alaric and Caradoc knock out the startled dungeon wardens with shield-boss and hilt, unbarring the cells to free **Captain Thorne**, his officers, and twelve imprisoned **Port Guild-Masters and Shipwrights**.
  3. **Enemy Counter-Move (Alarm Bell & Chain-Boom):** As freed sailors race toward the harbor pier to recapture the moored *Red Kestrel*, a stray patrol on the upper parapet spots Elena's hooded lantern and tolls the great bronze citadel bell. Red-coated garrison troops rush the granite **Chain-House** to crank the massive iron harbor chain taut across the bay mouth—hoping to bottle the rebel ships inside until **Vane's** hired sloops arrive at dawn—while crimson signal rockets hiss into the storm sky.
  4. **Breaking the Boom & Raising the Pennant:** Caradoc locks his round iron-rimmed shield across the narrow stone spiral stair of the Chain-House alongside Owen and Thorne's mariners, holding off surging garrison pikes while **Thorne** and two freed guild-blacksmiths smash the brass winch-pawls with heavy hammers. The oiled iron chain plunges back to the seabed in a fountain of spray. Climbing the outer pier flagpole, Alaric slashes down Cassian's scarlet banner and hoists the Dragon Order's **blue-and-gold Privateer Pennant**, waking the lower docks as guild bells answer across the harbor.
- **Tactical / Cultural / Thematic Beats:**
  - **Diversion & Chokepoint Engineering:** Pairs Vaelor's aerial distraction with Elena's architectural knowledge and Caradoc's stair-hold, keeping every victory earned by teamwork.
  - **Clean Climax Setup:** Leaves the harbor mouth open, Thorne back on the *Red Kestrel*'s quarterdeck, and Cassian's combined mercenary-and-pirate fleet converging for sunrise.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch08_sluice_infiltration.jpg | Tense night RPG illustration under tropical storm rain as Alaric, Caradoc, and Elena in dark sea-cloaks slip from a low skiff through an iron-barred tidal drainage sluice in Port Aurelia's seawall while sapphire Vaelor wheels distantly over a blazing outer harbor lighthouse, no text]`
  - `[IMG: ch08_sea_dungeon_break.jpg | Dramatic torchlit painting inside damp coral-limestone sea-dungeon corridors as Alaric unlocks heavy iron cell bars to free Captain Thorne and port guild-masters while Caradoc stands guard at the arched doorway with shield raised, no text]`
  - `[IMG: ch08_pier_pennant_raised.jpg | Stirring turning-point fantasy painting on Port Aurelia's rain-slick granite pier beside the crashing iron harbor chain-house as Alaric cuts away a scarlet banner and raises a blue-and-gold Privateer pennant under red signal-flares and waking harbor lantern lights, no text]`

---

### Chapter 9: The Battle of the Free Coast *(Climax Part II — Protected Unhurried Battle Budget)*
- **Target Words:** `1,250 words`
- **Locations:**
  - **Port Aurelia Bay & Coral Sandbar:** Sun-bright emerald waters churned by cannon smoke and oar-blades, flanked by the whitewashed harbor wall, the outer reef shelf, and the deceptive turquoise sandbar at the channel bend.
  - **Quarterdeck of the *Gilded Crown*:** Towering polished teak flagship deck, shattered balustrade, brass ship's binnacle, and crimson rigging.
- **Relevant Characters:**
  - **Alaric** — Commands the coalition tactically from the *Sea-Wolf*'s prow before boarding the flagship for an unhurried duel with **Captain Malcor**.
  - **Vaelor** — Threads harbor crossfire to strip Vane's grappling rigs and fire-pots without harming impressed port sailors.
  - **Captain Thorne & Pilot Mateo** — Out-sail a three-decker onto the hidden coral sandbar using reef knowledge and sharp tacking.
  - **Caradoc, Owen, Rowan & Quartermaster Garrett** — Lead the decisive boarding wedge across the *Gilded Crown*'s main waist.
  - **Governor Cassian & Captain Malcor** — Tyrant and hired sword whose arrogance shatters once mercenaries and pirates flee.
  - **Captain Vane** — Turns tail the instant profit dries up, proving egoism's cowardice under real pressure.
- **Key Events:**
  1. **Dawn Over a Divided Bay:** First amber light spills across Port Aurelia as **Governor Cassian's** three-decker flagship *Gilded Crown* and two heavy tax-galleons weigh anchor from the citadel quays, while **Captain Vane's** three black-hulled marauder sloops sweep inward past the lighthouse to crush the rebels between broadside and boarding axe. Outgunned in cannon weight, the *Sea-Wolf*, the recaptured *Red Kestrel*, and twelve armed fishing ketches manned by freed guild-sailors hug the shallow coral margins where deep keels cannot follow.
  2. **Vaelor in the Crossfire:** Plunging through gray cannon smoke from the citadel battery, **Vaelor** banks tightly between towering spars—scorching Vane's grappling hooks and hanging clay oil-pots with disciplined bursts of orange fire while deliberately sparing the hulls of coerced port barges. When Vane's lead sloop edges close to ram a guild ketch, Vaelor's thunderous wing-beat heels the black vessel over to its gunwale and dumps half its boarders into the bay.
  3. **The Sandbar Trap & Vane's Flight:** Aboard the *Red Kestrel*, **Captain Thorne** and **Pilot Mateo** draw Cassian's trailing tax-galleon into a high-speed chase across the pale turquoise shelf by the lighthouse bend. Guided by Mateo's call, the lighter *Red Kestrel* skims clear by inches—while the deep-draft three-decker slams bow-first onto the **Coral Sandbar** with a shuddering groan of snapped timbers, listing harmlessly out of the fight. Seeing cannon fire slacken, his grappling gear burned, and zero easy loot left aboard the bay's fishing boats, **Captain Vane** abandons Cassian without a backward glance—firing a spiteful parting shot into the water and racing his two surviving sloops south toward the horizon.
  4. **Boarding & The Quarterdeck Duel:** With the **Gjallarhorn of the Drakkar** catching a clean land-breeze to drive the *Sea-Wolf* squarely against the *Gilded Crown*'s leeward side, **Caradoc**, **Owen**, **Rowan**, and Thorne's mariners vault over the netting behind locked shields to pin the garrison pikes at the mainmast. **Alaric** leaps up the companionway onto the raised quarterdeck, where Cassian's elite mercenary **Captain Malcor** steps forward in lacquered black-and-gold plate to defend the Governor's gilded cabin. Across a rolling, smoke-wreathed deck, Malcor's heavy cutlass-rapier batters Alaric's dented deep-blue shield and forces him back to the tilted binnacle rail; catching Malcor's overcommitted lunging thrust on the shield-rim, Alaric pivots inside his guard, locks his wrist with the *Sword of the Dawn*'s crossguard, and sends Malcor's steel clattering across the teak planks.
  5. **The Ledger Before the Harbor:** Alone at the helm as guild boats ring his flagship, **Cassian** screams at his remaining deck gunners to fire into the harbor crowds—only for his unpaid port sailors to drop their slow-matches and step aside. Alaric lifts Elena's salt-stained **smuggling ledger** high over the quarterdeck rail and passes it down to the waiting guild-masters and island elders, silencing tyranny by truth rather than city-burning slaughter.
- **Tactical / Cultural / Thematic Beats:**
  - **Unhurried Five-Stage Climax:** Protects full breathing room for fleet positioning, Vaelor's non-wasteful aerial precision, Thorne & Mateo's sandbar seamanship, Vane's thematic desertion, and Alaric's gritty sword duel with Malcor.
  - **Rule Proven Without Lectures:** Vane flees when gold stops flowing; Cassian's sailors refuse an unlawful order when his shield breaks—proving accountable solidarity outlasts both greed and fear.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch09_divided_bay_dawn.jpg | Monumental golden-dawn naval RPG panorama of Port Aurelia bay as Cassian's towering three-decker flagship and tax-galleons clash with the shallow-draft Sea-Wolf, crimson-trimmed Red Kestrel, and armed island fishing ketches near turquoise reef margins while black pirate sloops close from the lighthouse, no text]`
  - `[IMG: ch09_vaelor_grappling_fire.jpg | Dynamic action painting of sapphire dragon Vaelor banking tightly through cannon smoke between tall wooden masts, unleashing a surgical burst of orange fire onto hanging grappling rigs and black marauder rigging while sparing nearby fishing ketches, no text]`
  - `[IMG: ch09_sandbar_outmaneuver.jpg | Dramatic maritime painting near a pale turquoise coral sandbar as Captain Thorne's sleek Red Kestrel skims cleanly over shallow sunlit reefs while a pursuing deep-draft Governor's tax-galleon runs hard aground at a steep tilted angle amid white foam, no text]`
  - `[IMG: ch09_flagship_quarterdeck_duel.jpg | Intense close-quarters RPG duel on the tilted teak quarterdeck of the Gilded Crown as Alaric catches armored mercenary Captain Malcor's cutlass-rapier lunge on his blue-and-silver wing-and-wave shield beside the brass binnacle while Caradoc holds the main deck below, no text]`

---

### Chapter 10: Charter of the Free Port
- **Target Words:** `900 words`
- **Locations:**
  - **Port Aurelia Harbor Plaza:** Sun-bright white limestone square beside a carved stone fountain overlooking calm turquoise moorings dressed with blue-and-gold ribbons and fishing banners.
  - **Open Southern Horizon:** Crisp blue trade-wind sea beyond the outer lighthouse, clear of smoke.
- **Relevant Characters:**
  - **Alaric, Caradoc & Vaelor** — Refusing territorial conquest or tribute; sealing an equal maritime covenant before sailing homeward.
  - **Lady Elena** — Rejects hereditary governor's privilege to stand as elected, transparent keeper of the new Harbor Treasury.
  - **Captain Thorne & Quartermaster Garrett** — Swear the Privateer Articles openly, transforming the *Red Kestrel* into Port Aurelia's lawful patrol flagship.
  - **Pilot Mateo, Island Mayors & Port Guild-Elders** — Ratify the **Charter of the Free Coast** and try Cassian openly under harbor law.
- **Key Events:**
  1. **The Open Tribunal:** Under clear midday sun in Port Aurelia's plaza, an assembly of outer-island village elders—including the headman of **Bone Shoal** and fishers from **Coral-Bend Atoll**—sits beside port guild-masters to examine Cassian's salt-stained **smuggling ledger** aloud. Stripped of seal and office, **Cassian** and **Malcor** are remanded for lawful confinement, every debt-bondage roster is burned publicly in a bronze brazier, and quarry prisoners walk free onto the sunlit quays.
  2. **Ratifying the Free Coast Charter:** Abolishing forced spice monopolies in favor of modest, openly posted harbor duties, the assembly signs the **Charter of the Free Coast** built squarely upon the **Privateer Articles of the Dragon Order**. **Lady Elena** turns down offers to rule as hereditary governor, choosing instead an elected clerk's bench at the open Harbor Treasury where any sailor may inspect the books. **Captain Thorne** accepts command of Port Aurelia's fast patrol cutters—the *Red Kestrel* flying the blue-and-gold pennant—sworn to hunt down **Captain Vane's** lingering raiders and guard fishing lanes without extorting a single net.
  3. **Gifts of Fellowship, Not Tribute:** Alaric refuses gold tribute or citadel titles for the Dragon Order, accepting only fresh water, salted provisions, and a brass-bound archipelago reef-chart gifted by **Pilot Mateo** so Valley ships may always find friendly shelter along the Free Coast.
  4. **Trade Winds Homeward:** Boarding the *Sea-Wolf* beside **Caradoc**, **Owen**, and **Rowan**, Alaric rests one hand briefly on the carved bronze-and-driftwood **Gjallarhorn of the Drakkar** as it catches a clean, steady northward trade breeze. While **Vaelor** climbs into warm golden clouds overhead, Alaric watches Port Aurelia's white terraces shrink astern—reflecting that the hardest loyalty is never blind obedience to a crown, nor selfish rebellion against every rule, but keeping justice accountable wherever free peoples share the sea.
- **Tactical / Cultural / Thematic Beats:**
  - **Closing the Moral Spine:** Every pillar—fair trade duties over monopolies, elected/transparent treasury books over secret ledgers, and accountable privateer patrol articles over both tyranny and egoistic piracy—is shown working in civic practice.
  - **Series Continuity:** Keeps the Dragon Order true to its founding ethos (`order-mission-scope`—defending free peoples without turning into imperial overlords) and returns Alaric, Caradoc, Vaelor, and the *Sea-Wolf* ready for future voyages.
- **Visual Cues (`Illustrator`):**
  - `[IMG: ch10_harbor_tribunal.jpg | Sunlit painterly RPG plaza scene in whitewashed Port Aurelia as outer-island elders and port guild-masters examine the salt-stained smuggling ledger before gathered citizens while debt-bondage parchments burn cleanly in a bronze brazier beside the harbor fountain, no text]`
  - `[IMG: ch10_free_port_charter.jpg | Warm dignified character painting at a timber table beside sunlit harbor moorings as Lady Elena, Captain Thorne, Pilot Mateo, and Alaric set their seals onto the Charter of the Free Coast beneath blue-and-gold banners and the anchored Red Kestrel, no text]`
  - `[IMG: ch10_homeward_trade_winds.jpg | Sweeping triumphant closing vista of the oak drakkar Sea-Wolf with its gleaming bronze-and-driftwood Gjallarhorn prow cutting northward across bright turquoise swells under fair trade winds, Alaric and Caradoc standing on deck while sapphire dragon Vaelor soars through sunlit clouds above Port Aurelia's receding bay, no text]`

---

## Word Budget & Plate Count Summary

| Chapter | Title | Role / Pacing Tier | Target Words | Plate Count |
|---|---|---|---:|---:|
| **Ch 1** | *The Governor's Warrant* | Opening Hook & Inciting Commission | `800` | `3` |
| **Ch 2** | *Across the Shattered Reefs* | Maritime Seamanship & Early Doubt | `850` | `3` |
| **Ch 3** | *The Capture of the Red Kestrel* | Tactical Pincer & Moral Turning Crack | `850` | `3` |
| **Ch 4** | *Blood in the Spice Channel* | Protected Naval Battle I (Three-Way Contrast) | `1,000` | `4` |
| **Ch 5** | *The Other Side of the Warrant* | Port Intrigue & Smuggling Ledger Proof | `850` | `3` |
| **Ch 6** | *Marauders of Bone Shoal* | Double Moral Test (Vane vs. Tax-Brig) | `900` | `3` |
| **Ch 7** | *The Privateer's Articles* | Civic Council & Code Drafting | `850` | `3` |
| **Ch 8** | *The Jailbreak and the Harbor Chain* | Climax Part I (Stealth Sluice & Chain-Boom) | `950` | `3` |
| **Ch 9** | *The Battle of the Free Coast* | Climax Part II (Protected Unhurried Naval & Deck Climax) | `1,250` | `4` |
| **Ch 10** | *Charter of the Free Port* | Tribunal, Free-Port Charter & Homeward Horizon | `900` | `3` |
| **Total** | **10 Chapters** | **`heroic-saga` (Maritime Charter Accent)** | **`9,200`** | **`32`** |

---

## Level 2 Review Checklist (`reviewer`)

- [x] **Outline & Preset Alignment:** Matches `vod-6-island-of-pirates.md` (`10` chapters, `9,200` total words, protected budgets for Chapters 4 [`1,000`], 8 [`950`], and 9 [`1,250`]), `heroic-saga` voice, and the three-way moral conflict (*Corrupt Governor Cassian* vs. *Honorable Outlaws under Thorne* vs. *Egoistic Marauders under Vane*).
- [x] **Series & Book V Visual Lock Continuity:** Preserves `Alaric`, `Vaelor` (flying solo), `Caradoc` (shipboard commander, unnamed blue dragon in the Valley), Valley men-at-arms `Owen` and `Rowan`, and the *Sea-Wolf* drakkar bearing the carved bronze-and-driftwood **Gjallarhorn of the Drakkar** figurehead on its prow.
- [x] **Structural Completeness:** Every chapter (`1–10`) defines exact `Target Words`, `Locations`, `Relevant Characters`, `Key Events` (with enemy counter-moves and tactical pivots), `Tactical / Cultural / Thematic Beats`, and `3–4` unique lowercase `chNN_slug.jpg` `[IMG:]` cues (`32` total, zero duplicates, `, no text` enforced).
- [x] **Magic Circle & Canon Discipline:** `enemy_metadata.json` defaults to `skip` with optional Gate G5 hooks strictly using invariant node names (`Water`, `Trees`, `Earth`, `Sun`, `Wind`, `Fire`, `Storm`, `Life`, `Darkness`, `Undead`); zero contradictions against `knowledge/universes/valley-of-dragons/`.
- [x] **Privacy Gate:** Zero emails, local user paths, tokens, or Drive URLs/IDs anywhere in the document.

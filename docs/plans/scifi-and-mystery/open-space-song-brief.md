Style: driving frontier space-rock ballad, gritty acoustic and clean electric guitars, warm analog synth bass, steady drum groove, confident baritone lead and crew chorus, 118 BPM

[Verse 1]
At Barrow's Anchor, red ink marked their door,
With one scarred bell and debts along the floor,
Yet Bram took Maren's call where cold rocks sleep,
And dragged three miners from the blasted deep.

[Verse 2]
When power wolves drained Cinderrock's high line,
Torben's bright sled lured teeth without a shot fired blind,
Then hidden cold inside the solar glare,
Yael snared the raider skiff and laid their codes bare.

[Verse 3]
A cryo crate bore neutron dust inside,
Through Ion Reef lightning Sera steered the tide,
One hidden beacon rang on Siltglass spire,
And Cormorant raced clear through rail-gun fire.

[Bridge]
Above ochre clouds a sheared wreck spun low,
Through frosting valves they cut the black-box glow,
Then Captain Ward revealed the traitor's track—
A rogue fleet frigate waiting in the black.

[Chorus]
Through Bulwark's blind drive shadow cold they slid,
Welded the vent shut where twenty-four lay hid,
While magnesium flares lit up the tilted span,
And Bram and Yael broke Thorne's armored plan.

[Outro]
Now bright drydock beams paint the salvage stripe,
With paid-up ledgers and a liner shining ripe,
Both fusion bells burn blue beyond the bay—
Out into open space they clear the way.

## Background Song (`song.mp3`) Output Contract

*Horizon Frontier III: Open Space* · Music & Games · Suno. The track plays through the reader's `.song-banner`.

### Preset Style Tags

Use the `scifi-frontier` ballad arrangement selected in the Concept Brief (`118 BPM`). Open with gritty acoustic guitar and warm analog synth bass over a steady drum groove in Verses 1–2, tighten driving clean electric guitars through the Ion Reef run and Siltglass rail-gun escape in Verse 3, lean into tense half-time atmosphere across the gas-giant salvage and Federation warrant Bridge, unleash full frontier space-rock guitar lift and crew backing chorus over the *Bulwark* breach Chorus, and finish on bright ringing chords and steady driving rhythm in the Outro launch into open space.

- **Duration target** — 120–150 seconds, with all six approved stanzas from `poem.html` sung once verbatim.
- **Negative tags** — `muffled vocals, harsh metal screaming, distorted dubstep bass, abrupt cut-off`

### Suno Workflow

1. Gate G5 extracts the opening `Style:` line and tagged lyrics verbatim from `poem.html` for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5. LifeOS saves it to `books/Horizon_Frontier/Open_Space/song.mp3`.

## Optional Combat / Enemy Config (`enemy_metadata.json`)

`enemy_metadata.json: skip` per `open-space-breakdown.md` (grounded frontier sci-fi survival & boarding narrative; no 10-node magic-circle combat mini-game).

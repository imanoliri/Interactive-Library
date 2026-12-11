Style: atmospheric synth-folk frontier ballad, warm analog synth pads, clean acoustic and electric guitar, steady pulse percussion, clear expressive baritone vocals, 104 BPM

[Verse 1]
Red dust rose against the dome's warm glass,
Where Cadox tuned the seals before the shift could pass,
Till steel bolts snapped beneath the solar crest,
And hollow echoes rang beneath the mine's dark breast.

[Verse 2]
Through caustic mist and fractured stone they climbed,
To find the founders' Ark-marked warning left behind,
While sulfur crept through water, air, and wheat,
And buckled coolant pushed the core to scramming heat.

[Verse 3]
With alloy brazed by torchlight, Soren held the line,
While Okafor and Linnea kept the life-loop fine,
Then open telemetry lit the commons hall,
And Cadox laid the fault-map bare before them all.

[Bridge]
Out through the cobalt lightning rolled the rover's beam,
To seat the north-ridge charges above the hidden seam,
Twin columns tore the storm clouds, dropping pressure low,
Yet ash choked Bank Two's louvers in the roaring blow.

[Chorus]
While Soren cranked the bypass wheel beneath redline strain,
And Vance held power steady through the howling plain,
High on the swaying gantry, braced against the gale,
Cadox freed the frozen pin where weaker steel would fail.

[Outro]
Clean rose-gold dawn broke brightly on the landing pad,
The delayed glider settled by the Ark struts clad,
With roots in watered stone and maps kept clear and true,
The settlers made Vespera home beneath a sky made new.

## Background Song (`song.mp3`) Output Contract

*Horizon Frontier II: Settlers of Vespera* · Music & Games · Suno. The track plays through the reader's `.song-banner`.

### Preset Style Tags

Use the `scifi-frontier` ballad arrangement selected in the Concept Brief (`104 BPM`). Open with warm analog synth pads and clean acoustic guitar pulse. Bring in subtle low percussion as the mine echoes and coolant crisis build in Verses 2–3, swell electric guitar and steady pulse drums through the cobalt storm Bridge and Chorus, and resolve onto warm acoustic chords and sustaining analog pads across the Outro dawn cadence.

- **Duration target** — 120–150 seconds, with all six approved stanzas from `poem.html` sung once verbatim.
- **Negative tags** — `muffled vocals, harsh metal screaming, distorted dubstep bass, abrupt cut-off`

### Suno Workflow

1. Gate G5 extracts the opening `Style:` line and tagged lyrics verbatim from `poem.html` for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5. LifeOS saves it to `books/Horizon_Frontier/Settlers_of_Vespera/song.mp3`.

## Optional Combat / Enemy Config (`enemy_metadata.json`)

`enemy_metadata.json: skip` per `settlers-of-vespera-breakdown.md` (pure frontier engineering and survival focus; no combat mini-game).

Style: solemn orchestral-electronic sci-fi anthem, deep cello and analog synth swells, steady heartbeat timpani, soaring acoustic guitar bridge, resonant baritone vocals, 98 BPM

[Verse 1]
Storm-dark waters climbed Earth's last coastal wall,
Forty months remained before the sky would fall,
Through dry-dock glare and steel, Henrik held the line,
While Naomi sealed living soil and seed in time.

[Verse 2]
Three hundred forged names broke before the light,
An honest ledger kept ten thousand berths set right,
Then solar fury tore the radiator wing,
And Pavel braved the flare where boiling manifolds sting.

[Verse 3]
At the final hatch, the old steelman stepped aside,
Draped his winged-ring coat so Tomas might survive,
Blue fusion fire lit the long interstellar track,
While splinted hands bled helium and turned the gimbal back.

[Bridge]
Twelve years in the dark, a mold choked Ring B's wheat,
Till Earth's stored loam brought green clover to their feet,
Sixteen years beyond, armed guards clamped the Spine,
Yet open telemetry turned fear back in line.

[Chorus]
Forty years from home, dust tore the forward shield,
Three gray founders braced the baffle where bolts had peeled,
Through six brutal minutes of braking plasma glow,
Amara caught Vespera's sky and brought them safely low.

[Outro]
From the ventral bay the tripod lander dropped,
Golden thrusters kissed red stone and gently stopped,
With living loam, survey probes, and an open name,
The Ark watched overhead while Vespera became home.

## Background Song (`song.mp3`) Output Contract

*Horizon Frontier I: Ark* · Music & Games · Suno. The track plays through the reader's `.song-banner`.

### Preset Style Tags

Use the `scifi-frontier` ballad arrangement selected in the Concept Brief (`98 BPM`). Open with deep cello and warm analog synth swells over sparse heartbeat timpani in Verses 1–2, build acoustic guitar arpeggios and solemn brass under Pavel's farewell and the escape burn in Verse 3, rise through the Bridge's quiet resilience and mutiny telemetry reveal, drive full orchestral-electronic weight into the Chorus deceleration sacrifice, and resolve onto warm sustaining cello and acoustic chords across the Outro descent to Vespera.

- **Duration target** — 120–150 seconds, with all six approved stanzas from `poem.html` sung once verbatim.
- **Negative tags** — `muffled vocals, harsh metal screaming, distorted dubstep bass, abrupt cut-off`

### Suno Workflow

1. Gate G5 extracts the opening `Style:` line and tagged lyrics verbatim from `poem.html` for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5. LifeOS saves it to `books/Horizon_Frontier/Ark/song.mp3`.

## Optional Combat / Enemy Config (`enemy_metadata.json`)

`enemy_metadata.json: skip` per `ark-breakdown.md` (pure frontier engineering and civic survival focus; no combat mini-game).

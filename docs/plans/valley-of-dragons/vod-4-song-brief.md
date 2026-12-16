Style: stately medieval court pageantry, heraldic trumpet fanfares, tabor and kettledrum, processional rhythm, clear baritone, ceremonial choir

[Verse 1]
Across the hills the herald came,
With royal seal and noble name.
The dragons turned for home at dawn,
The riders took the tourney on.

[Verse 2]
They learned to guide the lance and steed,
And heard what knights owe those in need.
Through market square and chapel hall,
They saw the duties binding all.

[Verse 3]
When sickness spread from well to well,
The western parishes rang their bell.
The riders found the Chalice bright,
And cleansed the wells by holy rite.

[Verse 4]
Beneath the feast and banners bright,
Count Bernier plotted in the night.
They freed the heir from guarded stone,
But Lothar marched to seize the throne.

[Chorus]
Three days rode Martin through the rain,
Then wings bore help across the plain.
Five days from when he left the gate,
The dragons turned the city’s fate.

[Chorus]
The Church gave thanks, the bells rang clear,
For wings that once had wakened fear.
Charles granted fields and a tower of stone,
The riders took others’ cares as their own.

## Background Song (`song.mp3`) Output Contract

*Valley of Dragons IV: Land of Chivalry* · Music & Games · Suno. The track plays through the reader’s `.song-banner`.

### Preset Style Tags

Use the custom medieval tournament ballad selected in the Ideas & Concept Brief. Open with a heraldic trumpet call over tabor. Keep the baritone clear through the four verses and bring in kettledrums as Lothar marches. Bring back the opening trumpet call with the ceremonial choir for the relief of Bellacourt. Sustain the final cadence after “their own.”

- **Duration target** — 140–155 seconds, with all six approved stanzas sung once.
- **Negative tags** — `muffled vocals, modern hip-hop trap beat, harsh static, abrupt cut-off`

### Suno Workflow

1. Gate G5 takes the opening style line and tagged lyrics for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5 (`POST /api/checkpoints/{id}/upload`). LifeOS saves it to `books/Valley_of_Dragons/Land_of_Chivalry/song.mp3`.

The book folder and available Git history contain no selected recording for this volume. The audio upload is pending.

## Optional Combat / Enemy Config (`enemy_metadata.json`)

**Chapter 6 Abbey guardian.** The Ideas & Concept Brief enables elemental combat and identifies the guardian as a candidate. In the approved Abbey trial, Alaric and Caradoc restore water to the travelers’ basin and the guardians withdraw. The roster awaits editorial confirmation of an optional encounter consistent with that outcome and delivery of the interior plate. If approved, use the finished plate’s exact path, `images/ch06_stone_guardian.jpg`, and the existing Magic Circle configuration. Preserve the ten-node order and the guide’s 1:1 aspect ratio.

### Royal Fields Joust

Open the standalone Chapter 4 game from the Contents tab. Use one unscored practice pass followed by a best-of-three match. A marker sweeps across a track with a clearly outlined scoring zone. Press **Space** or tap **Strike** while the marker is inside the zone. Award one point for a clean pass, accept one input per pass, and show the result and running score immediately. Offer **Replay** after the match. Use Alaric’s approved tournament shield, a silver dragon wing above a silver wavy bar on a deep-blue field.

Verify the zone is distinguishable by its outline, the controls work with keyboard and touch, and the compiled Contents entry opens the game. The build synchronizes standalone games from `scripts/contents/`.
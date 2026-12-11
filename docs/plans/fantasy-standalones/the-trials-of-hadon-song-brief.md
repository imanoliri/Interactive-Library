Style: epic Bronze Age Aegean heroic ballad, plucked kithara and ancient lyre arpeggios, haunting bronze aulos, rhythmic rowing frame drum and bronze percussion, soaring brass, resolute baritone lead and mariner choir, 124 BPM

[Verse 1]
Empty stood the granaries in Kyrenos town,
While Drakon's black biremes kept the harbor chain down.
Young Hadon swore his oath on the old Bronze Scroll,
And launched twenty cedar oars for the Charter's goal.

[Verse 2]
Where stone arches wailed at the Singing Cave teeth,
He dropped tallow sounding lead to the white sand beneath;
In sunlit Thalassia, by fair salvage weighed,
Elder Damon stamped the Owl where the hearth bread was laid.

[Verse 3]
Through Boiling Narrows foam and the cold river seam,
With ballast shifted forward he slipped the scout's beam;
At Delmara's cliff shrine he unmasked Korax's greed,
And High Priestess Lyra sealed the Charter in need.

[Chorus]
Then cold ash lay heavy where the great flame had burned,
And dark granite reefs waited where no keel returned;
While muffled oars crept under breakwater stone,
Two swimmers raised a false fire to lure Drakon's own.

[Bridge]
In the tight Iron Narrows, allied rams broke the spine,
Drakon fouled his own sweeps on the hulk's anchor line;
Across burning planks, shield to blade, Hadon pressed,
And the true lighthouse blazed from the black headland crest.

[Outro]
At rose-gold dawn the grain barges rolled through the gate,
With wheat for the ovens and fish for the plate;
Three Seals in the chest bound the free harbors fast,
And the Albatross rode on calm home waters at last.

## Background Song (`song.mp3`) Output Contract

*The Trials of Hadon* · Music & Games · Suno. The track plays through the reader's `.song-banner`.

### Preset Style Tags

Adapted `heroic-saga` Classical Aegean maritime arrangement: open with plucked kithara, ancient lyre arpeggios, and low bronze aulos drone over the empty granaries in Kyrenos; bring in steady rowing frame-drum pulse and bronze percussion as Hadon navigates the Singing Cavern, Thalassia, and Boiling Narrows; swell into full heroic brass and mariner choir through the midnight beacon deception and Iron Narrows boarding duel; and resolve warmly on open kithara and lyre as the grain convoy enters Kyrenos harbor at dawn.

- **Duration target** — 120–150 seconds, with all six approved stanzas sung verbatim once.
- **Negative tags** — `modern electric synth pop, heavy metal distortion, trap hi-hats, muffled vocals, abrupt cut-off`

### Suno Workflow

1. Gate G5 takes the opening `Style:` line and tagged lyrics for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5 (`POST /api/checkpoints/{id}/upload`), saving to `books/The_Trials_of_Hadon/song.mp3`.
3. `enemy_metadata.json: skip` (default civic-maritime production switch per `docs/plans/fantasy-standalones/the-trials-of-hadon-breakdown.md`).

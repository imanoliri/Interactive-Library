Style: somber historical medieval folk-ballad, minor-key cello, solemn war drums, plucked acoustic lute, weathered baritone vocals, 88 BPM

[Verse 1]
Beneath cold autumn rain he knelt to pray,
And pawned his father’s silver for the way;
Yet soon he watched proud barons rob the mill,
And silence priests who spoke of justice still.

[Verse 2]
At crowded docks two rival counts bid high,
To carve out ports beneath an eastern sky;
Then at Korinthia’s gate he barred the street,
To shield a mason from the pillage heat.

[Verse 3]
Through arid cliffs they fought for pride of place,
While ridge-top scouts saw death upon the face;
In broken dust, as Vane held back his horse,
Marek’s stone wall turned back the charging force.

[Chorus]
When fire consumed the camp and lords took flight,
Vane bade him burn the wounded in the night;
Marek drew steel beside the wagon shaft,
And slipped through dark ravines with silent craft.

[Bridge]
With honest iron he bought the mountain bread,
And shared his cloak where weary archers bled;
Through misty coves the fishing skiffs pulled clear,
With twenty-nine brought safely out of fear.

[Outro]
Alone in spring he gave the mothers truth,
No hollow song to gild a fallen youth;
He hung his notched gray blade above the door,
And laid his hand upon the plow once more.

## Background Song (`song.mp3`) Output Contract

*The Crusade* · Music & Games · Suno. The track plays through the reader’s `.song-banner`.

### Preset Style Tags

Adapted `heroic-saga` somber historical-chronicle arrangement: open with lone plucked lute and low minor-key cello beneath the opening verses, add restrained frame-and-war drums as the banners march into the red gorge and olive terrace, swell with grim baritone weight on the burning infirmary standoff, soften to bare lute and cello through the mountain passage, and resolve quietly on a single sustained chord after “upon the plow once more.”

- **Duration target** — 120–150 seconds, with all six approved stanzas sung verbatim once.
- **Negative tags** — `electric shred guitar, modern pop percussion, upbeat major key fanfare, harsh static, abrupt cut-off`

### Suno Workflow

1. Gate G5 takes the opening `Style:` line and tagged lyrics for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5 (`POST /api/checkpoints/{id}/upload`), saving to `books/The_Crusade/song.mp3`.
3. `enemy_metadata.json`: `skip` (grounded historical-conscience chronicle without arcane or elemental combat encounters).

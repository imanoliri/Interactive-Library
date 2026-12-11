Style: mystical Celtic-fantasy sylvan harp folk ballad, plucked silver harp arpeggios, warm wooden flute, gentle cello swell, soft bodhran frame drum, clear peaceful tenor vocals, 92 BPM

[Verse 1]
On Greyhollow Ridge where bare red gullies lay,
Three Mother Oaks stood lone above the sun-baked clay.
With Orla’s pouch of seed, he stacked the check-dam wall,
And hid deep acorn roots beneath the frost of fall.

[Verse 2]
When winter hunger knocked with Varik’s silver coin,
Rowan barred the axe and bade three townsfolk join.
They sledded deadfall wood from ravines white with snow,
And saved the Mother Oaks so future groves might grow.

[Verse 3]
When tangled birches choked the oaks in spring’s fifth year,
He chalked the crowding stems and swung his billhook clear.
Corwin saw the wide wood rings and hauled straight poles to town,
While sunlight flooded green beneath each rising crown.

[Chorus]
By August of Year Eight, cold brooks ran deep and bright,
Spinning Millmere’s millwheel beneath the morning light.
Wild bees fed Ashwick’s bloom, Mira’s green herbs grew tall,
And Corwin notched the Yield Charter inside the hall.

[Bridge]
Then Year Fifteen’s dry lightning set southern flats aflame;
With mattock, spade, and bucket, the three towns’ builders came.
Cold cisterns quenched the sparks, cool shade held damp the ground,
And turned the roaring wildfire back with every root still sound.

[Outro]
Soft autumn rain washed clean the scar along the forest side;
No locked gate bars the Covenant Stone where woodland paths run wide.
Where red deer drink clear streams and children gather chestnut yield,
A patient druid’s roots still bless both forest and the field.

## Background Song (`song.mp3`) Output Contract

*The Druid Forest* · Music & Games · Suno. The track plays through the reader’s `.song-banner`.

### Preset Style Tags

Adapted `elemental-wonder` Celtic-sylvan arrangement: open with delicate silver harp arpeggios and airy wooden flute over soft bodhran pulse in the opening verses, weave in warm cello swell as the brook returns and canopy closes, build steady rhythmic bodhran urgency across the wildfire bridge without harsh distortion, and resolve into calm harp and flute resonance after “both forest and the field.”

- **Duration target** — 120–150 seconds, with all six approved stanzas sung verbatim once.
- **Negative tags** — `heavy metal distortion, harsh static, trap hi-hats, muffled vocals, abrupt cut-off`

### Suno Workflow

1. Gate G5 takes the opening `Style:` line and tagged lyrics for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5 (`POST /api/checkpoints/{id}/upload`), saving to `books/The_Druid_Forest/song.mp3`.
3. `enemy_metadata.json: skip` (ecological stewardship & wildfire endurance chronicle without monster combat waves).

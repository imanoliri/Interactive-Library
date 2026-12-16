Style: Nordic skaldic tagelharpa and bronze horns, deep frame drum sea-chant ballad, driving acoustic strings, weathered baritone lead and heroic male sea-choir, 118 BPM

[Verse 1]
When winter broke on Skaldvik’s stone and bay,
Five youths were called to prove the sailor’s way;
While boasters rushed their planks with hasty pride,
Young Ragnar steamed his ash and sealed the side.

[Verse 2]
A mountain squall snapped spar and sail to foam,
And flung the little hull far out from home;
On granite fangs he lit the sheltering flame,
And caulked the split strake dry in Torstein’s name.

[Verse 3]
Blind sea-fog closed the sound in milky night,
With reef-teeth waiting just beyond their sight;
By kelp-stream lean and cliff-rebounding swell,
He brought the whole bruised crew to harbor well.

[Chorus]
Then beacon smoke rose dark above the shore,
Where three black galleys blocked the herring oar;
They sailed the Fjord-Ox out to bait the foe,
And threaded falling shoals where currents flow.

[Bridge]
On grinding gravel wedged the raider’s prow,
As grapnels bit the sturdy cargo bow;
With Ulf beside his shield, Grimnir was cast,
And cut ropes loosed the knarr as horns blew fast.

[Outro]
Beneath the torchlit Thing the fishers laid
A carved ash oar for steady hands that stayed;
His father closed the bronze upon his wrist,
And Ragnar took his seat through dawn and mist.

## Background Song (`song.mp3`) Output Contract

*Ragnar the Viking* · Music & Games · Suno. The track plays through the reader’s `.song-banner`.

### Preset Style Tags

Adapted `heroic-saga` Nordic seafaring arrangement: open with bowed tagelharpa drone and crisp frame drum beneath the winter trial verses, swell with low strings and bronze horn calls through the skerry storm and fog wayfinding, drive into full rhythmic sea-chant choir on the *Fjord-Ox* sortie and sandbar shield-wall bridge, and settle onto warm tagelharpa and unison baritone resolution at the Thing.

- **Duration target** — 115–145 seconds, with all six approved stanzas sung verbatim once.
- **Negative tags** — `muffled vocals, modern hip-hop trap beat, harsh static, synth pop, abrupt cut-off`

### Suno Workflow

1. Gate G5 takes the opening `Style:` line and tagged lyrics for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5 (`POST /api/checkpoints/{id}/upload`), saving to `books/Ragnar_the_Viking/song.mp3`.
3. `enemy_metadata.json: skip` (grounded historical-fantasy seamanship default; no combat mini-game file generated).

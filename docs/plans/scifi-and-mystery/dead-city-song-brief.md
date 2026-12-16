Style: haunting ambient sci-fi mystery ballad, mournful solo cello, muted crystalline synth bells, pulsing sub-bass, clear expressive baritone vocals, 88 BPM

[Verse 1]
Beyond the ash shelf, unbroken stood the gate,
Through misted travertine, no scar of war or hate,
Dim amber lamps burned low above a spotless street,
While quiet brass drones swept the curb beneath their feet.

[Verse 2]
In empty cafés, upright cups stayed neat,
The clockwork tower chimed with steady, patient beat,
Selene traced the rails down one unbroken track,
Where every midnight train ran inward, never back.

[Verse 3]
Slate Wardens raised warm amber shields in mist,
Chanting old peace laws before a blow or fist,
Beneath the stone, a council holo-reel laid bare
How poisoned bedrock trapped a living city there.

[Bridge]
Falk blasted steel and loosed a biting green cloud,
Red sirens wailed inside the sealed service shroud,
Till Unit 7-B and Corin bled the line,
And welded fast the vent till oxygen ran fine.

[Chorus]
Behind cold frost, twelve thousand sleepers breathed,
While Falk clamped the core where copper coils wreathed,
With Master Key and ancient words spoken true,
Corin woke the Wardens and bled Clamp Three clean through.

[Outro]
At pewter dawn, the Spire's red turned gold,
A witness beacon shining warm against the cold,
Unplundered halls stood guarded, calm, and whole,
A quiet lamp left lit to keep a sleeping soul.

## Background Song (`song.mp3`) Output Contract

*Dead City* · Music & Games · Suno. The track plays through the reader's `.song-banner`.

### Preset Style Tags

Use the `scifi-mystery` ballad arrangement defined in `dead-city-breakdown.md` (`88 BPM`). Open with muted crystalline synth bells and mournful solo cello over sparse sub-bass pulse in Verses 1–2, layer warm low brass pads and subtle clockwork clicks beneath the Plaza Wardens and council holo-reel in Verse 3, tighten rhythmic pulse and metallic tension across Falk's sub-level breach in the Bridge, swell into driving cello ostinato and resonant baritone weight for the Chorus core defusal, and resolve onto sustaining warm synth chords and gentle solo cello harmonics in the Outro dawn.

- **Duration target** — 120–150 seconds, with all six approved stanzas from `poem.html` sung once verbatim.
- **Negative tags** — `upbeat pop dance, harsh metal screaming, cheerful brass fanfare, abrupt cut-off`

### Suno Workflow

1. Gate G5 extracts the opening `Style:` line and tagged lyrics verbatim from `poem.html` for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5. LifeOS saves it to `books/Dead_City/song.mp3`.

## Optional Combat / Enemy Config (`enemy_metadata.json`)

`enemy_metadata.json: skip` per `dead-city-breakdown.md` (forensic deduction, environmental containment engineering, and human betrayal focus; no combat mini-game).

Style: grounded orchestral strings, warm horn motif, harbor accordion and lute pulse, steady maritime frame drum, resolute baritone vocals, 108 BPM

[Verse 1]
Behind high limestone walls he sat in peace,
Till lantern smoke showed work that would not cease.
He left soft silk for mud and timber tallies,
And learned the weight of bread in Opel’s alleys.

[Verse 2]
When jealous clerks rigged lead upon the weight,
By single lamp he squared the iron slate.
Through waist-deep brine he braced the falling load,
And earned the iron hook where porters strode.

[Verse 3]
With twin oak cogs he sailed across the foam,
No factor hired to spend the coin of home.
At Sores he let the crimson dyes go by,
And bought the pitch and nails where shipwrights ply.

[Chorus]
At Karksa’s chain he traded fair by oar,
And slipped the midnight tide from hostile shore.
When howling cross-seas split his escort’s bow,
He lashed the canvas tight and kept his vow.

[Bridge]
At silver dawn they reached Kohtaki’s quay,
Where cartel vaults locked iron and bread away.
He laid his open ledger on the stone,
And sealed a charter fair for all to own.

[Outro]
Home to the cranes his laden hulls returned,
With malice barred and every wage well earned.
His father passed the seal in quiet pride,
And Opel’s gates stood open to the tide.

## Background Song (`song.mp3`) Output Contract

*Montreia Chronicles: The Patrician* · Music & Games · Suno. The track plays through the reader’s `.song-banner`.

### Preset Style Tags

Adapted `heroic-saga` / `civic-chronicle` maritime arrangement: open with gentle harbor lute and low accordion drone beneath the first verse, bring in orchestral strings and frame drum as Georg enters the yards and sets sail, lift into full horn motif on the Karksa escape and headland storm, hold clear baritone focus through the Kohtaki Exchange bridge, and resolve warmly on strings and lute after “open to the tide.”

- **Duration target** — 125–150 seconds, with all six approved stanzas sung verbatim once.
- **Negative tags** — `muffled vocals, modern hip-hop trap beat, harsh static, heavy metal distortion, abrupt cut-off`

### Suno Workflow

1. Gate G5 takes the opening `Style:` line and tagged lyrics for `upload_slot.suno_style` and `upload_slot.suno_lyrics`.
2. The operator generates and selects the track in Suno, then uploads the MP3 through Gate G5 (`POST /api/checkpoints/{id}/upload`), saving to `books/Montreia_Chronicles/The_Patrician/song.mp3`.
3. `enemy_metadata.json`: `skip` (civic-maritime chronicle without elemental combat encounters).

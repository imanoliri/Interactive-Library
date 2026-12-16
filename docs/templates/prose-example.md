# Level 3 · Passage-First Final Prose, Ballad Poem & Metadata (`<Book_Slug>.md`)

> **Passage-First Compiler (`generate_books.py`):**  
> Fill prose **directly inside each `## Passage: <slug>` block** of your validated Level 2 `<Book_Slug>.md` blueprint!  
> `generate_books.py` automatically compiles `story_beats.json` (powering the fullscreen `Summary | Beats | Passage` selector), `story_by_chapters.json`, and `index.html`—and rejects any orphan prose outside a passage or any passage missing prose.  
> *(Legacy `<Book_Slug>.html` books remain supported for existing published titles.)*

## 1. Passage-First Book Source (`books/.../<Book_Slug>.md`)

```markdown
# Title: Valley of Dragons: Example Chronicle

A crisp 2–3 sentence premise framing the stakes, allies, and frontier of the story.

- **Scale:** 850 words per chapter plus 1,200 extra words for climactic battles (~8,500 words). Medium language, 3rd person, epic heroic tone.

# Chapter 1: A Call for Help

## Passage: ch01_council_arrival
- **Title:** Envoy at Castle Tarn
- **Location:** Castle Tarn · Great Hall
- **Characters:** Alaric, Gawain, Percival, Roric
- **Summary:** Dwarven envoy Roric arrives at Castle Tarn warning that Khazad-Throm needs aid.
- **Image:** Painterly high-fantasy RPG illustration of knights in red-crest steel armor and a braided-beard dwarven envoy around a torchlit stone map table, no text.
- **Beats:**
  - Peace holds across the Valley as wagons roll below Castle Tarn.
  - Envoy Roric delivers Khazad-Throm's plea for help.
  - Alaric commits the Order to ride west.

The Valley of Dragons had settled once more into a hard-won peace. Along the sunlit road below Castle Tarn, river wagons rolled toward the western hills while silver and blue wings crossed the morning sky.

“Their need is great, and their peril is real,” Percival said quietly, resting one hand upon the stone war table.

Alaric looked across the map that ended at the mountain passes. Enemies in the valley had always been plain to see. Turning away from a distant neighbor in need was another test entirely.

“We answer the call,” he told the hall.
```

### Style Guidelines (Authentic Author Voice)
- **Write passage-by-passage, chapter-by-chapter** straight inside `books/<Book_Dir>/<Book_Slug>.md` so every story beat receives unhurried prose and its matching plate.
- **Accessible 3rd-person rhythm:** Clear, grounded sentences (`11–18` words average), alternating vivid worldbuilding/tactical paragraphs (`35–70` words) with punchy single-line dramatic pivots and natural dialogue (`30–45%` in `heroic-saga`).
- **Character & stakes:** Include brief internal weight/reflection before major decisions and authentic back-and-forth struggle in decisive battles.
- **Strict Asset Sync:** Every `## Passage: <slug>` compiles to `<img src="images/<slug>.jpg" .../>` and a 1:1 `story_beats.json` entry; validate anytime with `python3 scripts/passage_markdown.py --check <Book_Slug>.md`.

## 2. Heroic Ballad Poem Overlay (`poem.html`)

Rendered inside `#poemDialog` (`📜 Read the Poem`) and adapted verbatim as `song.mp3` lyrics. Write `<strong>Title</strong>` plus `5–6` four-line rhyming stanzas recapping the whole book from opening calm to final triumph:

```html
<strong>Clash Under the Mountain</strong>
Peace rested bright in the Valley’s sky,
Till a dwarf came with a worried eye,
“Khazad-Throm is bleeding—help us, or we die.”

The paladins met in Castle Tarn,
Gawain weighed risk, Percival stayed calm,
And Alaric swore: “We answer the call of harm.”

At Durin’s Chasm, two bridges held,
At Iron Footing, shield-walls swelled,
In Broken Shard, the goblin horde was felled,
As Alaric’s sword and dragon-fire compelled.
```

## 3. Book Metadata (`meta.json`)

```json
{
  "title": "Valley of Dragons: Example Chronicle",
  "author": "Interactive Library Studio",
  "tags": ["fantasy", "dragons", "knights", "alliance", "tactical", "heroic"],
  "blurb": "A crisp two-sentence hook summarizing the quest, central alliance, and stakes for the library card.",
  "children_order": []
}
```

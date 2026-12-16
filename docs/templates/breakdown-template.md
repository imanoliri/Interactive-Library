# Level 2 · Passage Blueprint Template (`books/<Book_Dir>/<Book_Slug>.md`)

> Partition every chapter from `1. Outline` into **`4–6` contiguous illustrated Passages** *before* writing prose or generating images.  
> Validate Level 2 blueprints with: `python3 scripts/passage_markdown.py --check books/<Book_Dir>/<Book_Slug>.md --blueprint`  
> Export Illustrator's shot list with: `python3 scripts/passage_markdown.py --shot-list books/<Book_Dir>/<Book_Slug>.md`

## Passage Blueprint Example (`heroic-saga`)

```markdown
# Title: Valley of Dragons: Example Chronicle

A crisp 2–3 sentence premise framing the stakes, allies, and frontier of the story.

- **Scale:** 8 chapters · ~850 words/ch + 1,200 extra words for climactic battles (~8,000 words). Accessible 3rd-person English, heroic tactical tone.

# Chapter 1: A Call for Help

## Passage: ch01_council_arrival
- **Title:** Envoy at Castle Tarn
- **Location:** Castle Tarn · Great Hall
- **Characters:** Alaric, Gawain, Percival, Roric
- **Summary:** Dwarven envoy Roric arrives at Castle Tarn warning that goblin forces have breached the mines of Khazad-Throm.
- **Image:** Painterly high-fantasy RPG illustration of knights in silver steel armor with a small red dragon crest gathered around a stone war table with a braided-beard dwarven envoy inside a warm torchlit hall, no text.
- **Beats:**
  - Peace holds across the Valley as wagons roll below Castle Tarn.
  - Dwarven envoy Roric arrives with urgent news of an invasion beneath Khazad-Throm.
  - Alaric and Percival resolve to ride west to answer the call.

## Passage: ch01_mountain_march
- **Title:** Taking Wing Toward the Peaks
- **Location:** Castle Tarn · Courtyard & Western Sky
- **Characters:** Alaric, Vaelor, Gawain, Alderyth
- **Summary:** The Dragon Riders mount their dragons at dawn and fly toward the western mountain passes.
- **Image:** Wide daylight painterly RPG illustration of sapphire Vaelor and silver Alderyth lifting off from a weathered mountain keep toward snow-dusted western peaks, no text.
- **Beats:**
  - Riders saddle up while Castle Tarn prepares a home guard.
  - Sapphire Vaelor and the wing ascend over pine ridges toward Khazad-Throm.
```

## Level 2 Review Checklist (`reviewer`)
- [ ] Passes `python3 scripts/passage_markdown.py --check <Book_Slug>.md --blueprint` cleanly (no missing metadata, no duplicate slugs)
- [ ] Every chapter has `4–6` contiguous passages (`3–5` for short opening/epilogue chapters) with **zero plot gaps** between passages
- [ ] **Character-Intro Rule:** Every major named actor appears in a passage `Image` brief within `1` scene of their introduction
- [ ] **Chapter-Title Payoff Rule:** Every chapter's title milestone has its own dedicated passage
- [ ] **Child-Safe Heroic Adventure:** Image briefs avoid blood/gore, snarling horror close-ups, wet dungeon terror, and foreground monsters
- [ ] Zero continuity contradictions against `knowledge/` or prior published books

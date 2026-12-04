# FIRST-PASS-201-10 (Claude)

Status: REVIEW

## Request

Dave asked for Claude's first pass on 201-10, the last lesson of his final 201 read-through. He read the proposal and said "ok, build it, and do both widget changes." Next he goes part by part.

## Changes

`data/201-10.json`
- Part 2: "what his father freely gave"; "The same father ran to one son and went out to plead with the other (Luke 15:20, 28). That is how God loves both kinds of wanderers." 10.1 adds "Why?" (same ID `201-10-1`).
- Part 4: "Starting Course" capitalized.
- Part 5: the turning point is named "conviction", as in the widget; Reflect says "your heart"; Remorse quotes Luke 15:18 ESV instead of an invented line; Believe starts with a bold **Trust.** label, as in the widget; "his father's character"; "Grace does not make you careless. It makes you want to please the Father who keeps welcoming you home." replaces the "spoiled child" sentences.
- Part 6: opening paragraph trimmed ("his father ran to meet him (Luke 15:20). That is the heart of your Father in heaven."); Romans 2:4 shortened to "...God's kindness is meant to lead you to repentance."; "Returning helps you trust His love rather than rely on willpower." removed.
- Part 8: review adds "And when someone you love drifts, you can be the one who welcomes them home, not the brother standing outside. What you receive, you give away."
- Unchanged: opening, picture, Mark 1:15 section (Luther credit), "We all drift.", Isaiah 53:6, 2 Corinthians 7:10, 1 John 1:9, Plan and Obey, 10.2, 10.3, Growing Up hand-off, next-lesson line, closing questions. No practice added (10.3 is the next step).
- Words in text, parable and question blocks: 1,412 before, 1,441 after.

`widgets/learning-circle2.html` (Dave asked for both wording changes; no design change)
- Opening card: no italics on the Mark 1:15 quote.
- Last card: "Keep turning. Keep believing." (Dave: too cheesy, 2026-11-14) becomes "The Father is always ready to welcome you home."

## Checks (from `discipleship/`)

- `bash scripts/qa_foundation.sh`: 0
- `node scripts/check_lesson_assets.js`: 0
- `node scripts/test_lesson_export.js`: 212 passed
- `node scripts/test_answer_storage.js`: 73 passed
- `node scripts/test_widget_iframe.js`: 32 passed
- `widget_201_10_learning_circle_browser_check.js`: 196 assertions passed
- Lesson render at 375, 390 and 1280: 18 passed
- Screenshots of the first and last widget cards at 390: text fits, no page errors.

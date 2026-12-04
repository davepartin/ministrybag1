# FIRST-PASS-201-10 (Claude)

Status: DONE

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

## Part by part (Dave, 2026-12-04)

Dave said "ok" to each part:
1. Opening: "as you stay close to Jesus"; "sometimes you drift"; "201 Growing Deep".
2. Parable: "to the moment he comes to his senses"; the "Every drift from God turns at this same place" paragraph moved before the older brother, so the story ends on "both kinds of wanderers" and leads into 10.1.
3. "This lesson is not about shame. It is about grace."; "rebellion or pride"; "He comes after you."; the turning-around-on-a-road picture.
4. Dave's wording "In the 101 Starting Course"; widget "Everyone drifts at times." Dave's rule: every course name carries its number (recorded in DAVE.md). In 201-10: "201 Growing Deep", "202 Growing Up", "203 Growing Out"; heading "On to 202 Growing Up".
5. "or pride like the older brother's."
6. Dave asked about "boss". Kept as the echo of 201-01 ("A boss watches your work and measures your performance"), now "a boss who measures your performance".
7. Look-back lists all ten lessons (deep roots and fruit added); "when you drift"; "201 Growing Deep" once.
8. Review in two paragraphs, the circle in order ending "get back on the path".

Dave: "ok, approved, merge it." sha256 (first 12): data/201-10.json `48713e44ffb5`; widgets/learning-circle2.html `818ec97595ba`. Words in text, parable and question blocks: 1,469 (was 1,412).

Checks rerun after merging main: qa_foundation 0, assets 0, export 212, answer storage 73, widget iframe 32, Learning Circle 196, lesson render 18/18, lesson navigation 964.

Follow-up: course numbers in the rest of the series, in a separate PR.

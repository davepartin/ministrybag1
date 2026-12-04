# FIRST-PASS-201-09 (Claude)

Status: REVIEW

## Request

Dave asked for Claude's first pass on 201-09 as part of his final 201 read-through, keeping the learner in mind. He read the proposal and said "ok, build it," with his own wording for 9.1: "Which fruit feels the weakest right now? Why did you choose that one?" Next he goes part by part.

## Changes

`data/201-09.json`
- Part 3: one paragraph ("Look at the nine again, and you see a portrait of Jesus...") replaces the three "In your heart / relationships / character" paragraphs, which taught the nine fruits a second time after the widget.
- 9.1: Dave's wording. Same ID `201-09-1`, because the question asks the same thing.
- Part 4: the opening paragraph no longer says "manufacture" a third time; "But here is the order:" is now "But the order matters:".
- 9.2: new question `201-09-6`, "What does staying close to Jesus look like in your ordinary day, and what usually pulls you away?" The old two-choice 9.2 (`201-09-3`) moved to `retiredQuestions`. `201-09-5` was already reserved by TRIM-202-05, so it was skipped.
- Part 5: one sentence on what pruning can look like.
- Review: "A vine does not eat its own grapes" and "What you receive, you give away."
- Unchanged: opening, parable, story paragraphs, Galatians verses, 9.3, practice, next-lesson line, closing questions, art.
- Words in text, parable and question blocks: 1,460 before, 1,324 after.

`widgets/fruit-of-spirit.html` (wording only)
- First card: no italics; "in you. He grows one whole fruit with nine expressions."
- Goodness and Self-Control definitions say "you," not "us".
- Final card: "As you stay close to Jesus, His Spirit grows this fruit in you. What He begins, He keeps growing, making your life look more like Jesus."
- Last button "Start Over"; opening caption "One fruit, nine expressions" to match the lesson heading; card-fit text updated to match.

## Checks (from `discipleship/`)

- `bash scripts/qa_foundation.sh`: 0
- `node scripts/check_lesson_assets.js`: 0
- `node scripts/test_lesson_export.js`: 212 passed
- `node scripts/test_answer_storage.js`: 73 passed
- `node scripts/test_widget_iframe.js`: 32 passed
- Lesson render at 375, 390 and 1280 (questions present, text present, no sideways scroll, no page errors): 18 passed
- Widget screenshots of all 11 screens at 390 with reduced motion: no page errors.

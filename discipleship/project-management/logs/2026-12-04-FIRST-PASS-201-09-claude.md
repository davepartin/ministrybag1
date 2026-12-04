# FIRST-PASS-201-09 (Claude)

Status: DONE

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

## Part by part (Dave, 2026-12-04)

Dave said "ok" to each part:
1. Opening: "you learned four words"; "Every debt is paid."; "So a question comes up"; "Sanctification is a big word for a simple truth".
2. Parable opens "Jesus had just washed..." (no repeat of "the night before the cross"); "If you belong to Jesus, His words about fruitless branches being taken away are not a threat to you."
3. "Just before Paul lists the fruit"; "He lists what the flesh produces, and then"; "segments"; Mark 4:39 "He woke in the middle of a storm".
4. "The tug-of-war Paul describes is real, and you will feel it."; "For you, staying joined looks like ordinary things: time in God's Word, prayer, worship with your church, and walking with other believers."
5. Pruning: "The Father holds the shears, and He never cuts carelessly."; "It hurts, and the hurt is real."; "goes through painful cuts".
6. Practice unchanged.
7. Review in two paragraphs; the vine picture replaces the backyard tree; "sometimes it comes through pruning"; next-lesson line unchanged.

Dave: "ok, approved, merge it." sha256 (first 12): data/201-09.json `26453013ff31`; widgets/fruit-of-spirit.html `4e75ae5ac45f`. Words in text, parable and question blocks: 1,383 (was 1,460).

Checks rerun after merging main: qa_foundation 0, assets 0, export 212, answer storage 73, widget iframe 32, lesson render 18/18, lesson navigation 964.

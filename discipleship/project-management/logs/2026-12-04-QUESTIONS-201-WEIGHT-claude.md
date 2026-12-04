# QUESTIONS-201-WEIGHT, Claude, 2026-12-04

## Request

Dave: "i want to look at all the 201 questions, we want to make sure they have the right weight and are AAA balanced with the lesson and the idea of conversations with a mentor, these questions are as important as the teaching."

After Claude's review (overall A-; 201-05 B+, 201-07 and 201-08 A-, the rest A), Dave said: "apply all of them and send me the preview but keep the current 5.2".

## Changes (IDs unchanged)

| Lesson | ID | Before | After |
|---|---|---|---|
| 201-01 | 201-01-4 | 1.2 - How would your obedience this week look different if it came from gratitude instead of fear? | 1.2 - How would your obedience look different if it came from gratitude instead of fear? |
| 201-02 | 201-02-3 | 2.3 - What would it look like this week to live confident that you wear the robe of Christ's life? | 2.3 - What would it look like to live confident that you wear the robe of Christ's life? |
| 201-03 | 201-03-1 | 3.1 - Which part of GUIDE do you most need the Spirit to do in your life this week? | 3.1 - Which part of GUIDE do you most need the Spirit to do in your life right now? |
| 201-05 | 201-05-taste | 5.3 - Have you ever tasted, consumed, and enjoyed the Word of God like in Psalm 119? What do you think that would be like? | 5.3 - When has God's Word felt "sweeter than honey" to you, and what would help you taste that again? |
| 201-07 | 201-07-3 | 7.3 - How does John 10:11 deepen what David meant by "The LORD is my shepherd"? | 7.3 - How does Jesus as the good shepherd (John 10:11) change the way you hear "The LORD is my shepherd"? |
| 201-08 | 201-08-debt | 8.3 - What is a situation where you are struggling to forgive? | 8.3 - Where are you struggling to forgive right now, and what makes it hard? |
| 201-08 | 201-08-3 | 8.4 - What is one way you can show someone the mercy you have received from God this week? | Retired (moved to retiredQuestions, so earlier answers are kept). |

201-05 5.2 is unchanged at Dave's request. "Sweeter than honey" is the ESV of Psalm 119:103, which 201-05 quotes in full. "The LORD is my shepherd" is Psalm 23:1 ESV. The 201-08 practice still points to "the situation from 8.3", which the new 8.3 still names.

Every 201 lesson keeps three or four lesson questions plus the three closing questions.

## Checks

- scripts/qa_foundation.sh: all foundation QA checks passed
- test_lesson_export.js: 212 passed; test_answer_storage.js: 73 passed
- lesson_navigation_browser_check.js: 964 passed
- l201_01_sequence_browser_check.js: 58 passed
- story_art_sequences_browser_check.js: 266 passed (checks the 201-05 question IDs)
- data002d_browser_check.js not run (needs the Firebase emulators); it uses the 201-01-4 ID only, which is unchanged.

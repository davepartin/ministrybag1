# FIRST-PASS-201-08: Claude's first pass on The Grace and Mercy Cycle, before Dave's final pass
Date: 2026-12-03
Agent: Claude
Status: DONE (Dave went part by part and approved merge of PR #427, 2026-12-03)
Branch: claude/201-08-first-pass

Dave asked for a first pass on 201-08 ("the lesson that started it all", the original template), keeping the learner in mind and what the series has learned. He approved the outline in chat ("ok, build it then we can go part by part").

Kept: the Unmerciful Servant, the four words, the cycle widget drawing, grace turning back into mercy, the boundaries paragraph word for word.
Changes (data/201-08.json):
1. Opening: "Jesus explains it with a story about a debt."
2. Story: opens with Peter's question and Jesus' answer (Matthew 18:21-22, ESV); the rest of the parable is unchanged.
3. 8.1 new (201-08-self): "Where do you see yourself in this story right now: the servant who was forgiven much, or the servant who would not forgive?" Old 8.1 (201-08-1) retired with its answers.
4. Box "Four Words to Remember" (Mercy, Justified, Righteous, Grace in one line each, matching the widget) before the widget; "Walking Through the Cycle" and its four long paragraphs replaced by one paragraph on justified versus righteous (Romans 5:1 kept) and one on the cycle turning, ending "What you receive, you give away." (Ephesians 4:32 kept).
5. 8.2 (same id): "Which of the four words means the most to you right now, and why?"
6. The Mercy That Moves Through You: shortened, the king's question quoted in full (Matthew 18:33).
7. New 8.3 (201-08-debt), Dave's wording: "What is a situation where you are struggling to forgive?" Old 8.3 (201-08-3) becomes 8.4, same wording.
8. New This Week's Practice, Dave's wording: "Each morning this week, thank God for one sin He has forgiven you. Then bring the situation from 8.3 to Him and hand that sin to Him. You do not have to feel finished. You only have to keep handing it over."
9. Review restates the four words and ends "What you receive, you give away."
Also: description; curriculum-toc summary; widget grace-diagram.html: "Receive Grace, Give Grace" (was "We Get and Give Grace"), "See the whole picture" (was "Show whole diagram"), "Start Over" (was "Restart"). About 990 to 860 words.
Checks updated: ux001b (Start Over, See the whole picture), ux005 and ux006 use 201-08-2 as their test field (201-08-1 is retired).
Results: qa_foundation 0; check_lesson_assets 0; test_lesson_export 0 (212); test_answer_storage 0 (73); widget_201_08_frame all passed; lesson_navigation 0 (964); ux005 0 (84); local render and saved-answer reload of #201-8 at 390, 18 of 18. ux001b and ux006 fail on main at the same lines before this change (ux001b at its mid-tour overview step; ux006 at the author bio), so they are not caused by this pass.

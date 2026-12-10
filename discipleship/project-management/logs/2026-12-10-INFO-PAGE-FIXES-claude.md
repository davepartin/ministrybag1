# INFO-PAGE-FIXES (Claude)

Status: DONE

## Request

Dave, after reviews of PR #515 from Claude, Gemini and ChatGPT: "yes, apply the fixes and fix the favicon and tagline too and also the artwork is ai and we should not say original artwork, just say artwork in another way". Built on claude/launch-landing-page (PR #515) with main merged in.

## Changes

info/index.html:
- The four Start Lesson 1 buttons open /#101-01 directly. The 37 lesson-list links still use /lessons/NNN-NN/.
- Hero phone shows a real 201-02 lesson screen (images/info/phone-lesson*.webp), with alt text on both hero phones.
- "A Bible story with a picture: Most lessons open with a story from Scripture and a sketch-style illustration." No "original" or "hand-drawn" (the art is AI-generated).
- "Step-by-step diagrams" instead of "A diagram you can draw on a napkin" (101-05 has none).
- "Every lesson ends with a step to take this week, one key thing you learned and a prayer request."
- Printing: "print a lesson from your browser" (lessons have no Print button).
- Lesson codes stay on one line; an opened course no longer stretches the card beside it.
- Slider counts only new people on both sides: 1 vs 1 at year one, 10 vs 1,023 at ten.
- Share this page falls back to copying the link unless the person closed the share sheet.
- Matthew 28:19 shown as an excerpt ("...all nations…").
- --gold #8C6207 (5.2:1); focus outline dark green on light sections and light gold on the two dark sections; course toggles, slider and top button 44px.
- Very narrow screens (200 percent text on a small phone): header and headings wrap and nothing scrolls sideways.
- Full ESV notice in the footer.

index.html: homepage tagline "Hear the Word, Accept it, Bear Fruit, and Multiply - Mark 4:20" without quotation marks, since "and Multiply" is not in the verse.

favicon.ico: restored from 2420372 (Dave's tree icon). It was deleted in 693198b on 2026-12-04, apparently by test cleanup that removed a temporary favicon.ico. Do not create or delete favicon.ico during checks.

## Checks

qa_foundation; lesson export 214; search pages current. At 160, 320, 390 and 1280 px: no sideways scroll, lesson codes on one line, Start buttons go to /#101-01 (which opens Lesson 1), targets 44px, slider shows 1,023, no console errors or failed requests, header 65px at 320 to 1280. /favicon.ico returns 200.

Dave approved ("Approve and merge") on 2026-12-10; merged through PR #520.

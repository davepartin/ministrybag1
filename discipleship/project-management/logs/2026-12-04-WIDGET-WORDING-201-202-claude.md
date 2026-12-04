# WIDGET-WORDING-201-202 (Claude)

Status: REVIEW

## Request

Items from the series grade report that Dave asked to hold until his 201 read-through was done. 201-09 and 201-10 were done in PRs #456 and #458. Dave: "yes, build them all in one PR." Wording only; no widget redesign.

## Changes

- **201-02 The Great Exchange:** last button "↻ Restart" → "↻ Start Over" (its screen-reader label "Restart diagram" → "Start over").
- **201-03 The Holy Spirit, the GUIDE:** "↻ Restart" → "↻ Start Over"; no italics on the card notes or the opening verse.
- **201-04 Roots of Discipline:** "↻ Restart" → "↻ Start Over"; no italics on the card notes or the opening verse.
- **201-07 Observe, Interpret, Apply:** both "↻ Restart" buttons → "↻ Start Over"; "Show whole diagram" → "See the whole picture".
- **202-02 Cornerstone:** "We pray, send, give, and go because the love of Christ keeps moving beyond us." → "You pray, send, give, and go because the love of Christ keeps moving beyond you."
- **202-03 One Another:** no italics on the card verses or on the John 13:34 quote at the top.
- **202-05 Trust the Artist:** no italics on the card verses.
- **202-08 The Closer to God Triangle:** "Whole diagram" button → "See the whole picture"; its count label → "The whole picture".
- **203-07 Armor of God:** no italics on the opening Ephesians 6:11 quote.

## Left as is

- Scripture quotations inside widgets keep their own "we" and "us".
- 201-02 card title "We Are in Darkness" is confession ("we" is allowed there).
- 202-08 "God came down to us" / "God loved us first" echoes 1 John 4:19 and was not on the grade report list.
- 201-07 small italic question labels under the step numbers are part of the drawing, not a card.
- Noticed, not changed: the 201-07 Observe card says "Read it twice, slowly." (Dave's no-"slowly" rule). Raised with Dave.

## Checks (from `discipleship/`)

- qa_foundation 0; check_lesson_assets 0; test_widget_iframe 32
- mosaic_lesson 288; review_202_08_09 26; widget_201_title_bars 189; widget_202_05_mosaic 200; widget_202_08_frame 231; widget_203_frames 810; widget_headers 3828; widget_remove_tap_begin 402
- 375-wide screenshots of the 202-08 and 201-07 buttons: text fits, no sideways scroll.

# WIDGET-202-07-HELP-UP-COPY: Claude, 2026-12-01

Branch claude/202-07-help-up-copy from main 7f3a37c9.

## Direction

Dave asked for a review of merged PR #394 (Gemini's Help Someone Up, Option 2). The review found two issues: the Step 4 note said "Walk down to meet someone where they are" (close to the "going down to someone" phrasing Dave asked us to avoid), and the rungs read as IME, ALENTS and REASURE because the pale T shapes sit across the ramp from the words and are turned a different way. Dave: "do both fixes, spell out the full words", and make the description boxes simpler and clearer, from the best words of the lesson, in the series tone, with partial verses where useful.

## Changes (`widgets/help-someone-up.html`)

- Labels now read TIME, TALENTS and TREASURE in full. The SVG frame moved from `0 10 440 272` to `0 20 440 272` so the longer TIME fits inside the drawing; the figures' heads stay at least 8 units below the new top, and the widget height does not grow.
- Card copy, built from the lesson's own lines:

| Step | Title | Verse (ESV) | Note |
|---|---|---|---|
| Start | Jesus Gave First | "Though he was rich, yet for your sake he became poor." 2 Corinthians 8:9 | Generosity starts with what Jesus has already given you. You receive before you give. |
| 1 | Give Your Time | "Making the best use of the time." Ephesians 5:16 | Your time is the life you have to spend. Make room in a full week for one more person. |
| 2 | Use Your Talents | "As each has received a gift, use it to serve one another." 1 Peter 4:10 | Your talents are abilities you can put to use. You do not have to be exceptional to help. |
| 3 | Share Your Treasure | "God loves a cheerful giver." 2 Corinthians 9:7 | Your treasure is your money and what you own. Put it to work for someone else's good. |
| 4 | Help Someone Up | "Bear one another's burdens." Galatians 6:2 | Your time, talents, and treasure work together when you come alongside someone. What you receive, you give away. |

- 2 Corinthians 9:7 replaces 1 Timothy 6:18 on the Treasure step because it is the lesson's key verse. Each quote is an exact ESV clause.
- Screen-reader descriptions updated to match (no "IME" wording, no "climbs down").
- `scripts/widget_202_07_help_someone_up_browser_check.js`: expects the new Start title and adds checks that the rungs read TIME, TALENTS, TREASURE and that the card copy avoids "down to", "walk down" and "came down".

## Verification

- Height steady through all five steps: 457 px at 320 wide, 500 px at 390 wide (was 517). All three labels sit inside the drawing. No page errors, no sideways scroll, no em dashes.
- Foundation QA passed; lesson export 212; answer storage 73; lesson assets 149; widget iframe 32; widget check 81 (was 75); 202-07 story image 69; lesson navigation 964; remove-tap-begin 389.

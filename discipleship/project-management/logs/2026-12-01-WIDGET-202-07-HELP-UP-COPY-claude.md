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

## Second pass: the Parable of the Talents (same day)

Dave: a central parable with a diagram teaches better than a run of proof texts. Use the Parable of the Talents (Matthew 25:14-30), which the lesson already teaches under "What Is a Steward?", and keep reminding readers they are stewards: His time, His talents, His treasure, not "your money" or "your talents". A verse about carrying one another's burdens fits the last step.

The lesson already maps the parable onto the three words: "The servants had the master's treasure in their care, the ability to put it to work, and time to do it." The widget now tells that story.

| Step | Title | Verse (ESV) | Note |
|---|---|---|---|
| Start | Entrusted to You | "...called his servants and entrusted to them his property." Matthew 25:14 | Everything you have belongs to God. Like the servants in Jesus' story, you are a steward of what He has put in your hands. |
| 1 | His Time | "He who had received the five talents went at once and traded with them." Matthew 25:16 | The faithful servants went to work right away. Every hour is His gift. Make room in a full week for one more person. |
| 2 | His Talents | "To each according to his ability." Matthew 25:15 | God gives each person different abilities. Put the ones He gave you to work, and do not hide them. |
| 3 | His Treasure | "...dug in the ground and hid his master's money." Matthew 25:18 | It was never the servant's money. What you hold belongs to God, so share it gladly for His kingdom. |
| 4 | Help Someone Up | "Bear one another's burdens." Galatians 6:2 | Use His time, talents, and treasure to lift someone up. Faithful stewards long to hear, "Well done, good and faithful servant." |

Lesson paragraphs around the widget (`data/202-07.json`, text blocks only, no question changes):

- Block 18: "God owns your time, your talents, and your treasure." becomes "Time, talents, and treasure all belong to God. Like the servants in Jesus' story, you care for what is His. Put to work together, His gifts can help someone take the next step."
- Block 20: opens "Time is the life God gives you to spend. The faithful servants went to work at once." (was "Your time is the life you have to spend.")
- Block 21: opens "Talents are abilities God has given you to put to use. The master gave "to each according to his ability" (Matthew 25:15)." (was "Your talents are abilities you can put to use.")
- Block 22: opens "Treasure is the money and possessions God has placed in your care. The servant who was afraid hid "his master's money" (Matthew 25:18). It was never his." and now says gifts put "God's resources to work"; last line "Giving money matters, and so does how you care for the rest."
- Block 23: last line "The time, abilities, and resources God has given you work together when you come alongside someone." (was "Your time, abilities, and resources...")

Verification: height steady through all five steps (474 px at 320, 508 at 375, 517 at 390, the same as the original widget); no page errors; no em dashes. Foundation QA passed; export 212; answer storage 73; assets 149; widget iframe 32; widget check 87; 202-07 story image 69; lesson navigation 964; remove-tap-begin 389.

## Third pass: a positive Treasure verse and an in-order progression (same day)

Dave: Step 3 needs a positive verse from the parable (he pointed to verses 20 and 21), and drawing out a progression through a Bible passage has the most impact. The cards now walk through Matthew 25 in order, 14, 16, 17, 20, 21:

| Step | Verse (ESV) | Note |
|---|---|---|
| Start, Entrusted to You | "...called his servants and entrusted to them his property." Matthew 25:14 | unchanged |
| 1, His Time | "He who had received the five talents went at once and traded with them." Matthew 25:16 | unchanged |
| 2, His Talents | "So also he who had the two talents made two talents more." Matthew 25:17 | God gives different abilities to different people. The servant with two was as faithful as the one with five. Put the abilities He gave you to work. |
| 3, His Treasure | "Master, you delivered to me five talents; here, I have made five talents more." Matthew 25:20 | The faithful servant put his master's money to work and brought back more. What you hold belongs to God. Share it gladly for His kingdom. |
| 4, Help Someone Up | "His master said to him, 'Well done, good and faithful servant.'" Matthew 25:21 | Faithful stewards use His time, talents, and treasure to carry one another's burdens and lift others up. |

Dave quoted the CSB ("you gave me five talents. See, I've earned five more"); the series quotes the ESV, which reads "you delivered to me five talents; here, I have made five talents more." Galatians 6:2 moved from the verse line into the Step 4 note as "carry one another's burdens". The widget check now asserts the five references in this order.

Verification: height steady through all five steps (491 px at 320, 508 at 375, 517 at 390); no page errors; no em dashes. Foundation QA passed; export 212; widget iframe 32; widget check 87; lesson navigation 964; remove-tap-begin 389.

## Fourth pass: the Treasure paragraph (same day)

Dave: "switch the lesson paragraph to the faithful servant too, then merge." Block 22 in `data/202-07.json` now reads: "Treasure is the money and possessions God has placed in your care. The faithful servant knew whose money he held. He came back and said, "Master, you delivered to me five talents; here, I have made five talents more" (Matthew 25:20). A gift to your church, help with a meal, or a tool lent to a neighbor puts God's resources to work for someone else's good. Giving money matters, and so does how you care for the rest." The fearful servant (Matthew 25:18) still appears in the earlier parable summary (block 13), where the lesson retells the whole story.

Dave asked to merge on 2026-12-01.

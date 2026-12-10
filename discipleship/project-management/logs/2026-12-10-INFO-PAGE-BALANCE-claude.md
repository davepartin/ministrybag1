# INFO-PAGE-BALANCE

Status: REVIEW
Branch: claude/info-page-balance
Date: 2026-12-10

## Request

Dave in chat, after PR #520:

- "keep the quotes off" (homepage tagline stays without quotation marks; no change needed).
- "i want more of a balanced language on the info website: like from a new believer, a growing disciple, to a leader, this series is here to help you grow and help you help others to grow ... so not so much just for new believers."
- "there is a after 2 or 3 times language and that is wrong, it is more of a once you take someone through it they will probably be ready to take someone through it type language."

## Changes

info/index.html

- Hero lede: "a simple, Bible-rich series for every stage of following Jesus. Whether you are new to faith, growing deeper or leading others, it helps you grow and helps you help someone else grow."
- New section under the hero, "Wherever you are with Jesus, there is a next step." Three cards:
  - New to faith, Put down strong roots, link "Start with 101" (/#101-01).
  - Growing in faith, Go deeper, link "Start with 201" (/#201-01).
  - Leading others, Multiply your life, link "See Lesson 203-08" (/#203-08).
  - Start points match the existing FAQ guidance (101 if new, 201 if you have followed Jesus a while, 203-08 for leaders).
- Why it works, Simple card: "Clear enough for someone new to faith, with enough depth to keep a seasoned believer growing."
- How it works, Digest step: "Once someone has gone through it with you, they are usually ready to take someone else through it. As the truth gets passed on, it becomes part of your life." (was "By the second or third time ...").
- Path lede now speaks to the reader at each stage.
- Pastors list: "For every stage of faith, from new believers to growing disciples to leaders."
- FAQ "Who is it for?" rewritten for every stage; "Where should we start?" in "you" voice.

DISCIPLESHIP-COMPASS.md and SERIES-REPORT.md

- The taste, chew, digest description said the third pass means teaching it "two or three times". Corrected to Dave's wording: once someone has been taken through it, they are usually ready to take someone else through it. This is where the page copy came from.

Outside the repo (Claude artifacts): the sermon draft and slide deck carry the same "two or three times" line; fixed there separately.

## Verification

- Playwright at 320, 390 and 1280: no horizontal overflow, no console errors; the new cards stack at phone width.
- /#101-01, /#201-01 and /#203-08 each open the named lesson.
- `bash scripts/qa_foundation.sh`: all checks passed.
- No em dashes added.

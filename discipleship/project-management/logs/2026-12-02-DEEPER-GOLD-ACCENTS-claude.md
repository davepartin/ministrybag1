# DEEPER-GOLD-ACCENTS: series gold and accent text pass contrast
Date: 2026-12-02
Agent: Claude
Status: DONE (Dave approved merge of PR #416, 2026-12-03)
Branch: claude/deeper-gold-and-accents

Dave said "yes, do both": a deeper series gold, and deeper shades for light heading and bold colors. Drawings unchanged.

How:
- Main buttons: every widget whose main button takes var(--step-color) gets one appended rule, background and border color-mix(in srgb, var(--step-color) 80%, #000), so every step's button is about 20 percent deeper. The series gold #A8760A shows as about #866008 (Dave's approved deeper gold), up from 3.99 to 1 to about 5.8 to 1 with white text. Files: bible-bookshelf2, bless-intro, church-and-parachurch, climb-down-lift-up, covenant-triangle, front-yard-life, go-be-a-light, great-commission-203, help-someone-up, learning-circle2, lords-prayer, peaks-and-valleys, read-discover-respond, reflect-glory-202, romans-road3, starting-gun (also choice-solid), stop-turn-walk, trust-the-artist, and great-command-v5.js (201-01, 202-01, 203-10). 201-08 grace-diagram sets its button inline, so it uses the same 80 percent mix in script.
- Headings and bold words: each widget's colored text uses a deeper shade of its own color, chosen so the lightest color in that widget passes 4.5 to 1: guide-spirit2 and deep-roots 72 percent, cornerstone 85, five-gardeners 68, fruit-of-spirit 60 (and the final heading #D97522 to #A3581A), armor-of-god 72, biblical-storyline step label 75, read-discover-respond kicker 80, oia-method kicker and title 78 (script), grace-diagram "Mercy" #5B8A72 to #4D7561 and "Grace" #9B7B2F to #846928.
- Browsers without color-mix keep today's colors (the original rules come first).
Audit: axe-core 4.10 on every step of every widget reports no contrast failures except the intentional faded previews before Begin in 101-04 and 201-07.
Checks: every widget check passed except as noted: 101-03 225, 101-04 248, 101-06 465, 101-07 273, 201-08 all, 201-10 196, 202-05 200, 202-06 260, 202-07 87, 202-08 231, 202-09 294, 203-01 241, 203-03 75, 203-04 494, 203-06 264, 203-10 cross 117, 203 frames 810, tap-begin 389, opening cues 192, lesson navigation 964, qa_foundation 0, widget iframe 32; 101-01 and 201-05 exited 0. Widget headers check: with three browsers in parallel, the 202-05 page crashes on this test machine, on main as well as this branch, and on the branch 202-06 crashed alongside it; run one at a time, 202-05 and 202-06 pass all 610 header checks on this branch. Claude looked at before and after screenshots of all 20 changed widgets.

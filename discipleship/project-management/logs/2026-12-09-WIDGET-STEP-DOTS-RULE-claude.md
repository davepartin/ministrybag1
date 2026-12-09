# WIDGET-STEP-DOTS-RULE

Claude · December 9, 2026 · claude/widget-step-dots-rule · REVIEW

## Why

Dave saw Gemini's upgraded 203-07 Armor of God widget (PR #496) and found large ringed step dots with "Piece 5 of 6" between Back and Next. That does not match the step label and dots he chose for 201-02 and the six widgets in PR #495. Gemini was following `widgets/WIDGET-DESIGN-PLAYBOOK.md`, which asked for "Wordless Step Dots" with a 16px fill inside 28px buttons and put the step text between the buttons on its own.

## What changed

- `widgets/widget.md`: new "Step Label and Dots (house pattern)" section after Navigation Bar. It gives the rules (Ready, then Step N of M; always the word Step; a closing screen counts; 7px pill dots with the current one 18px wide; no large circles, rings or 28px dot buttons; one-line row at 320px) and copy-ready HTML, CSS and JS. `widgets/great-exchange3.html` is named as the live reference.
- `widgets/WIDGET-DESIGN-PLAYBOOK.md`: the "Wordless Step Dots" bullet is replaced with "Step Label and Dots", which points to that section, and the Navigation Bar bullet now names the label and dots.
- No widget files changed.

## Checks

- Built a test page from the three code blocks exactly as written in widget.md and stepped through it with Playwright at 320 and 390 wide: Ready, Step 1 of 7 through Step 7 of 7, Start Over back to Ready. The nav row stayed 60px tall on every screen, the current dot measured 18px and the others 7px, no horizontal overflow, no page errors. Tapping the first dot from Step 3 returned to Step 1 of 7.
- No em dashes added (the two files' existing em dashes are untouched and outside this task).

## Not done

- PR #496 itself is Gemini's to update. Dave has a prompt with the example to give Gemini.

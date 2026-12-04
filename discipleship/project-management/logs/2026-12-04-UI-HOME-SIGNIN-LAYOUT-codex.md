# Homepage sign-in and course card layout

The green Sign in pill appears at the top for signed-out users. The signed-in title uses the space freed by the pill, with 8 px more clearance than the first preview. Sign out appears as an underlined text button beside the account email in the footer. The title, subtitle, and circles keep their existing relative spacing. The final course cards are 11 px shorter than the first preview and 16 px shorter than main. PR #460, the earlier spacing proposal, was closed at Dave's direction.

`bash discipleship/scripts/qa_foundation.sh`, `node discipleship/scripts/test_account_helpers.js` (26), `node discipleship/scripts/test_answer_sync.js` (39), and `git diff --check` passed. The `data002b_browser_check.js` sign-in suite (28) and `data002d_browser_check.js` sync suite (18) passed against the Firebase Auth and Firestore emulators using synthetic accounts.

Playwright in Chromium at 320, 390, 768, and 1280 px also compared the five card heights and existing artwork spacing against main, checked both homepage states using synthetic sign-ins, and verified focus after closing the sign-in dialog and after sign-out. The refined cards stayed at least 74 px high and opened the course list by tap or keyboard. A 390 px capture confirmed the layout.

At Dave's request, the 301 homepage card now shows Leading in Discipleship and Coming Soon. Foundation QA and checks at the same four widths confirmed that the card and lesson list still show the Coming Soon status.

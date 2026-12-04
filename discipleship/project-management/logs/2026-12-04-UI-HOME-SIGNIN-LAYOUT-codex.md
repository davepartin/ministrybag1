# Homepage sign-in and course card layout

The green Sign in pill appears at the top for signed-out users. The signed-in title uses the space freed by the pill, and Sign out appears as an underlined text button beside the account email in the footer. The title, subtitle, and circles keep their existing relative spacing. Each course card is 5 px shorter. PR #460, the earlier spacing proposal, was closed at Dave's direction.

`bash discipleship/scripts/qa_foundation.sh`, `node discipleship/scripts/test_account_helpers.js` (26), `node discipleship/scripts/test_answer_sync.js` (39), and `git diff --check` passed. The `data002b_browser_check.js` sign-in suite (28) and `data002d_browser_check.js` sync suite (18) passed against the Firebase Auth and Firestore emulators using synthetic accounts.

Playwright in Chromium at 320, 390, 768, and 1280 px also compared the five card heights and existing artwork spacing against main, checked both homepage states using synthetic sign-ins, and verified focus after closing the sign-in dialog and after sign-out. A 390 px capture confirmed the footer placement.

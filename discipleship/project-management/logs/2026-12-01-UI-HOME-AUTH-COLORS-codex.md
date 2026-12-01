# Homepage account pill colors

Codex · December 1, 2026 · codex/home-auth-pill-colors

The top-right homepage button uses the 301 coral for Sign in and the 202 green for Sign out. CSS reads the authentication state already set by account.js. The existing size, placement, wording, actions, and keyboard focus styling are preserved.

`bash scripts/qa_foundation.sh` passed. Chromium at 320px, 390px, and 1280px verified both visible labels and colors, sign-in and sign-out transitions, sign-in state on reload, and a geometry match with main. The browser test used synthetic Firebase responses to exercise the real account-state renderer. Both labels meet the 4.5:1 text contrast target. Inspected the phone screenshots for both states.

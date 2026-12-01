# Homepage account pill colors

Codex · December 1, 2026 · codex/home-auth-pill-colors

Dave provided a crop of the homepage logo. The top-right button uses the rendered coral circle fill (#F6A4A4) for Sign in and the pale green Growing Deep band (#BAE4B1) for Sign out. Both use dark text. CSS reads the authentication state already set by account.js. The existing size, placement, wording, actions, and keyboard focus styling are preserved.

`bash scripts/qa_foundation.sh` passed. Chromium at 320px, 390px, and 1280px verified both visible labels and colors, sign-in and sign-out transitions, sign-in state on reload, and a geometry match with main. The browser test used synthetic Firebase responses to exercise the real account-state renderer. Both labels meet the 4.5:1 text contrast target. Inspected the phone screenshots for both states.

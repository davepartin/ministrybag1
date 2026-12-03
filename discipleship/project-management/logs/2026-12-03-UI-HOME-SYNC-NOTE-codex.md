# Remove the homepage sync success note

Codex · December 3, 2026 · codex/remove-home-account-footer-note · REVIEW

When account sync completes successfully, the homepage now clears and hides the message below the course list. The existing connecting and error messages still use the same element. Updated the two emulator browser assertions that previously waited for the success text.

`bash discipleship/scripts/qa_foundation.sh`, `node discipleship/scripts/test_account_helpers.js` (26 checks), `node discipleship/scripts/test_answer_sync.js` (39 checks), and `git diff --check` passed. A Playwright check with synthetic Firebase responses verified successful sync, restoration of a synthetic answer, and the visible error message at 390px and 1280px. The broader emulator browser suites were outside this targeted check.

# Mobile tree favicon

Codex · 2026-12-03 · codex/declare-mobile-tree-favicon · REVIEW

Home and Growing Apps now advertise the existing 192 × 192 tree PNG with a direct icon link. The multi-size ICO, Apple touch icon, and manifest remain available. The original files are served successfully on the live domain.

Ran `bash discipleship/scripts/qa_foundation.sh` and `git diff --check`. A Playwright mobile Chromium check verified the icon links on Home and Growing Apps and decoded the square PNG at its declared dimensions. Chrome's pinned shortcut on Dave's phone was not available to inspect.

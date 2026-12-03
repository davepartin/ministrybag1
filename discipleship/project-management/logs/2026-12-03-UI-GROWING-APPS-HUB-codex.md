# Your Growing Apps refresh

Codex · December 3, 2026 · codex/growing-apps-hub-refresh · REVIEW

The hub uses a compact header with the lesson screens' circular back and hamburger controls. The hamburger contains Browse All Lessons, About Growing Together, and the existing MinistryBag attribution link. Three full-width cards distinguish the apps by purpose, icon, and accent. The hub has its own stylesheet and uses the existing keyboard-focus helper.

`bash discipleship/scripts/qa_foundation.sh` and `git diff --check` passed. Ran `node /tmp/gt-apps-refresh-layout.cjs` in Chromium at 320px, 390px, and 1280px. Verified layout, keyboard and pointer navigation, opening and closing the menu, and the three local routes from the header. Inspected phone and desktop screenshots.

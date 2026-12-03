# Homepage destinations

Codex · December 3, 2026 · codex/homepage-destinations · REVIEW

Browse All Lessons, Your Growing Apps, and About Growing Together now share one card aligned with the course list. Each row has an icon, an inset divider, and an inset keyboard focus ring. Moved backup download and file preview to Manage backups on About so learners can still restore saved work. Browser Back from About dismisses an open backup preview and returns focus to the About link. Updated browser checks for the moved controls and new panel.

- `bash discipleship/scripts/qa_foundation.sh` and `git diff --check` passed.
- `node /tmp/gt-destinations-layout.cjs` used local Chromium to check 320px, 390px, 768px, and 1280px. The three rows align with the course cards, fit without overflow, and open their intended destinations. Verified keyboard focus, backup download and preview, and Browser Back from the preview. Inspected the 390px and 1280px screenshots.
- `node discipleship/scripts/ux005_browser_check.js` with local Chromium passed all 84 synthetic export, backup, restore, and recovery checks at phone and laptop widths.
- The older `ux006_browser_check.js` expects “30 years” in the bio. The same baseline About copy on main says “25 years.” The focused layout check exercised the About route and focus behavior.

# Space below lesson widgets

Codex · November 30, 2026 · codex/widget-lesson-spacing · base 7f3a37c

The inline iframe left a baseline gap, and headings and questions had larger top margins after a widget. The iframe now displays as a block, with 20px between its bottom edge and the next lesson block. The normal spacing above the widget and its internal controls are preserved.

Playwright measured all 36 live embeds at 390px and all 10 embeds in 203 at 1280px. Compared with the live site, the local build reduced the space outside each widget from 31 to 47px down to 20px. Frame heights matched within 1px. At 390px the gap from the last control to the next heading fell from 57 to 30px in 203-07 and from 62 to 34px in 203-08.

`bash scripts/qa_foundation.sh` and 34 checks from `scripts/l203_08_browser_check.js` passed. The older `scripts/eng003_browser_check.js` flags the 202-10 iframe title. The script expects the earlier ordinances widget and the current lesson renders Baptism. Its other checks, including controls and observer behavior, passed.

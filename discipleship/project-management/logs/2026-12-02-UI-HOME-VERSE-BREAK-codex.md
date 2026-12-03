# Homepage verse line break

Codex · December 2, 2026 · codex/home-verse-line-break

Dave asked to start the second line of the homepage verse with “and Multiply” and keep Mark 4:20 with it. The markup uses a line break before the phrase and keeps the phrase and reference together. The tagline uses the existing homepage gutters so the first line fits at 320px.

`bash discipleship/scripts/qa_foundation.sh` and `git diff --check` passed. A local Playwright check in Chromium at 320px, 360px, 390px, 768px, and 1280px verified the existing verse text and punctuation, exactly two lines, the phrase and reference on line two, and no horizontal overflow.

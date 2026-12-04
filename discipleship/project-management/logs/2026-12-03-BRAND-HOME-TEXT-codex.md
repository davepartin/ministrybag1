# Live-text Growing Together homepage title

Codex · December 3, 2026 · codex/homepage-live-text-title · REVIEW

Styled the existing homepage title as responsive sans-serif text with a smaller, widely spaced uppercase subtitle. The CSS prefers Proxima Nova when available. The preview loads Manrope from the site's existing Google Fonts service. The repository has no Proxima Nova webfont source or Adobe Fonts web project configured.

Ran `bash discipleship/scripts/qa_foundation.sh` and `git diff --check`. Chromium at 320px, 390px, 768px, and 1280px verified the real heading text, the rendered Manrope font, single-line title and subtitle, sign-in pill clearance, centering above the circles, and no horizontal overflow. Inspected phone and desktop header screenshots.

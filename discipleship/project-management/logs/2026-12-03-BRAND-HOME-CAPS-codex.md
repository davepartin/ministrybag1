# Uppercase homepage wordmark preview

Codex · December 3, 2026 · codex/homepage-uppercase-wordmark · REVIEW

Added the transparent uppercase PNG from Dave's ZIP as the accessible heading above the three-circle artwork. The display width matches the smaller wordmark preview closely for comparison. CSS clips the extra transparent space beneath the lettering. The original file is preserved byte for byte. This preview is independent of PR #445.

Ran `bash discipleship/scripts/qa_foundation.sh` and `git diff --check`. Chromium at 320px, 390px, 768px, and 1280px verified the size, centering, sign-in clearance, image loads, and two-line verse. Inspected the responsive homepage header screenshots.

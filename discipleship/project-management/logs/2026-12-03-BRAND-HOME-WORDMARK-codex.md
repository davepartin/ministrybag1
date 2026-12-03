# Growing Together homepage wordmark

Codex · December 3, 2026 · codex/homepage-growing-together-wordmark · REVIEW

Placed Dave's transparent 880 × 242 PNG above the existing three-circle image. The wordmark serves as the page heading with accessible text. Its visible lettering is centered by accounting for the original PNG's uneven transparent padding.

Verified the repo file matches the uploaded PNG byte for byte. Ran `bash discipleship/scripts/qa_foundation.sh` and `git diff --check`. Chromium at 320px, 390px, 768px, and 1280px checked the wordmark and three-circle images, alignment, clearance from the sign-out pill, the two-line verse, and page width. Reviewed the 390px and 1280px header screenshots.

Dave asked to reduce the wordmark by 30 percent in the preview. Changed both width limits in proportion and added 2px of top clearance for the sign-in pill on narrow phones. Chromium verified 70 percent of the prior width and height at 320px, 390px, 768px, and 1280px.

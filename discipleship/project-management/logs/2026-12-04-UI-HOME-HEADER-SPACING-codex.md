# Tighten the Growing Together homepage header

The title, subtitle, and three-circle artwork sit 4 px closer together at each gap. The first course starts 8 px higher. The font sizes, artwork size, sign-in placement, and Mark 4:20 line break keep their existing values.

`bash discipleship/scripts/qa_foundation.sh` and `git diff --check` passed. Playwright compared the original and updated homepages in Chromium at 320, 390, 768, and 1280 px. It confirmed both new gaps, the 8 px course shift, the original artwork and lettering sizes, and the absence of overflow or overlap with either account pill label. The 390 px layout was also visually checked.

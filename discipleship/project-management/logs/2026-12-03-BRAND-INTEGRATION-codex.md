# Preview the new Growing Together brand assets

Codex · December 3, 2026 · codex/growing-together-brand-integration · REVIEW

Uses a small copy of the text-free tree on the homepage About button. The homepage and Growing Apps hub link to a multi-size favicon, an Apple home-screen icon, and the site manifest. The square logo with the name is available in the source assets. The landscape PNG was exported to a 1,200 × 630 JPEG on white for share previews. Open Graph metadata and the large Twitter card use the production domain and include image alt text.

Generated the ICO (16, 32, and 48 pixels), Apple touch PNG (180), manifest PNGs (192 and 512), and link-card JPEG using ImageMagick. Verified their sizes and formats with `magick identify` and kept the three supplied PNGs from PR #442. Ran `bash discipleship/scripts/qa_foundation.sh` and `git diff --check`. A Chromium check at 320px, 390px, and 1280px verified About navigation, manifest parsing, metadata, and successful image requests and decoding. A live text-message or email preview depends on production deployment and the receiving app.

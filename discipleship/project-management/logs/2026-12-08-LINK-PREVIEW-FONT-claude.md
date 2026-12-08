# Link preview card in the homepage font

Claude · December 8, 2026 · claude/link-preview-font · DONE (Dave asked to merge; PR #483)

## Request

Dave sent a text-message screenshot of the link card that appears when growingtogetherdiscipleship.com is pasted into a message. He asked for the card's words to use the new homepage title font.

## Change

`images/brand/link-preview.jpg` is rebuilt at 1,200 × 630. The tree circle (`images/brand/GT-LOGO-no-words.png`, cropped to its edges, 384 px wide) sits on the left as before, on white. The words on the right now match the homepage `.home-title` and `.home-title-series` styles:

- "Growing Together": Manrope 400, 76 px, letter spacing -0.034em, #1A1A1A (the homepage text color).
- "DISCIPLESHIP SERIES": Manrope 500, 28 px, letter spacing 0.32em, uppercase, #4E8645 (the green sampled from the old card).

The subtitle is slightly larger than the homepage ratio (about 2.7 instead of 2.95 to the title) so it stays readable at phone size. The homepage CSS names Proxima Nova first, but the site does not load it, so visitors see Manrope; the card uses Manrope.

The card was drawn as a 1,200 × 630 HTML page with Google Fonts Manrope, screenshotted in Chromium at scale 1, and saved as a progressive JPEG at quality 90 (51,853 bytes, down from 66,855).

`og:image` and `twitter:image` now point at `link-preview.jpg?v=2` in `index.html` and `scripts/build_seo_pages.js`, so chat apps and Facebook fetch the new picture instead of a cached copy. The 37 lesson pages and `lessons/index.html` were regenerated; the only change in each is that one line.

## Checks

- `node scripts/build_seo_pages.js`: 37 lesson pages, lessons/index.html and sitemap.xml up to date.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed.
- `node scripts/seo_crawl_check.js`: 361 SEO crawl checks passed.
- `git diff --check`: clean.
- Chromium confirmed both Manrope weights loaded before the screenshot (`document.fonts.check`).
- Visual side-by-side of the old and new card reviewed.

## Limits

The preview channel's pages still point `og:image` at the production address, so a pasted preview link shows the old card until this merges and deploys. Messages already sent keep the picture they were sent with; iMessage and other apps build the card when the link is sent.

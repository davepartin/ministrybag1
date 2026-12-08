# Homepage title in Manrope only

Claude · December 8, 2026 · claude/manrope-only · DONE (Dave asked to merge; PR #484)

## Request

After the link preview card moved to Manrope (LINK-PREVIEW-FONT, PR #483), Dave said he likes Manrope and asked whether the homepage should just use it.

## Change

`index.html` `.home-title, .home-title-series` font stack changed from `proxima-nova, "Proxima Nova", Manrope, system-ui, sans-serif` to `Manrope, system-ui, sans-serif`. The site never loaded Proxima Nova (no Adobe Fonts kit), so it showed only on computers that happen to have it installed; everyone else already saw Manrope. Now every visitor sees Manrope, matching the link preview card. Sizes, weights, spacing and color are unchanged. Manrope 400 and 500 are already loaded from Google Fonts.

This supersedes the "Proxima Nova preferred" note in the BRAND-HOME-TEXT row, which belongs to Codex and was left as written.

## Checks

- Chromium at 390 px and 1,280 px: DevTools `CSS.getPlatformFontsForNode` reports Manrope for `#home-title` and `.home-title-series` (named "Manrope ExtraLight", the default name of Google's variable Manrope file; weights 400 and 500 render through the weight axis).
- Screenshot of the local page at 390 px compared with the live site: the title and subtitle pixels are identical; the only difference is the Sign in button, which shows only on the live domain.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed.
- `git diff --check`: clean.

## Limits

Visitors who have Proxima Nova installed will see Manrope after this deploys; that is the intended change and could not be shown here because this machine does not have Proxima Nova.

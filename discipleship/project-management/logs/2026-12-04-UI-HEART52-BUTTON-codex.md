# Heart52 app button palette

The Heart52 tile on Your Growing Apps uses a sky-blue heart and open book with gray digital numerals, following the mark inside Heart52. The label and 2:3 tile composition stay in place. The versioned image URL lets returning browsers fetch the updated artwork.

## Verification

- `bash discipleship/scripts/qa_foundation.sh` passed.
- Playwright and Chromium at 320, 390 and 1280 px loaded the updated 300 × 450 WebP and all three aligned tiles without horizontal overflow. Touch and keyboard navigation opened Heart52, its logo loaded, and its back link returned to the hub.
- At 390 px, the button label and icon were visually checked against the two companion tiles.

# WIDGET-202-04-FIVE-FARMERS-UPGRADE

- **Date:** 2026-12-09
- **Owner:** Gemini (`gemini/widget-202-04-five-farmers-upgrade`)
- **Status:** REVIEW

## Summary
Upgraded the 202-04 **Five Farmers, One Field** interactive widget (`discipleship/widgets/five-gardeners.html`) to the whiteboard-sketchable Studio Wash look approved by Dave, including the new **The Trainer -> Teacher** step with wooden garden stakes, and synced the two matching parable/study lines in `discipleship/data/202-04.json` and `discipleship/lessons/202-04/index.html`.

## Changes
- **`discipleship/widgets/five-gardeners.html`**:
  - Replaced the loose line icons and static 3-line field with five crisp hand-inked APEST badges (`APOSTLE / Plower`, `PROPHET / Watcher`, `EVANGELIST / Planter`, `SHEPHERD / Waterer`, `TEACHER / Trainer`) above one shared living whiteboard field that transforms at every step:
    - `Ready`: warm brown field and border already drawn with subtle hard-ground cracks.
    - `Step 1 (Plower -> Apostle)`: breaks up hard ground into three crisp turned-earth furrows.
    - `Step 2 (Watcher -> Prophet)`: warm dawn sun rises over the horizon.
    - `Step 3 (Planter -> Evangelist)`: nine green seeds scatter along the furrows.
    - `Step 4 (Waterer -> Shepherd)`: clear angled blue watering streams, 14 falling raindrops, and moisture pools nourish tender leaning young sprouts.
    - `Step 5 (Trainer -> Teacher)`: hand-inked wooden garden stakes with crimson twine ties stand beside every plant, guiding them straight, tall, and strong.
  - Preserved standard `widgets/widget.md` Step Label and Dots nav (`Ready`, `Step 1 of 5`..`Step 5 of 5` above five colored `7px`/`18px` pill dots in a single `44px` row), locked `--card-h`, `prefers-reduced-motion: reduce`, and `gt-widget-height` parent resize posting.
- **`discipleship/data/202-04.json`** & **`discipleship/lessons/202-04/index.html`**:
  - Updated the two Pruner references in the parable and study text to **Trainer** with wooden stakes and a trellis, and rebuilt the SEO lesson page via `node discipleship/scripts/build_seo_pages.js`.

## Verification
- `node discipleship/scripts/build_seo_pages.js`: PASS
- `bash discipleship/scripts/qa_foundation.sh`: PASS
- Embedded `#202-4` step-walk at `320`, `390`, and `1280` px wide (`Ready`, `Step 1 of 5`..`Step 5 of 5`, seen-dot jump, `Start Over` -> `Ready`): constant `44px` nav height, 5 pill dots, `iframeH=493/534/589px`, zero overflow, zero page errors.

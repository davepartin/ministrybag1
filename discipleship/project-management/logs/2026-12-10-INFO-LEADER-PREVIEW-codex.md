# INFO-LEADER-PREVIEW

December 10, 2026 · Codex · `codex/info-leader-preview` · REVIEW

## Scope

Dave asked to bring the Growing Together series logo up and build a preview of a more practical landing page for pastors and ministry leaders. This work builds on the stage-of-faith wording in PR #521 at `2c4140b` and changes only the public landing page and its task records.

## Changes

- Moved the official three-circle graphic from the course section to above the hero headline. The small tree still identifies the header.
- Rewrote the hero for ministry leaders with a first-meeting link and an interactive lesson preview. Kept a leader shortcut visible on phones and moved the desktop-only mockups out of the mobile opening.
- Put the first-meeting guide immediately after the hero with a one-page print action, two lesson links, and a text invitation that can be copied. The generic three-benefit panel is gone. The multiplication slider is farther down the page.
- Kept the existing course lists, stage entry links, contact actions, and Scripture. The app’s homepage, lessons, and widgets are outside this change.

## Checks

- `bash discipleship/scripts/qa_foundation.sh` and `git diff --check` passed.
- Chromium preview at 320, 390, 768, and 1280 CSS pixels. The logo appeared before the headline. The leader shortcut, first-meeting jump, and all 37 lesson entries were present. The invitation opened by keyboard and copied the correct text. A rejected clipboard request left the invitation visible and displayed instructions for copying it manually.
- The first-meeting print action produced a one-page PDF with the guide. The preview opened lessons 101-01 and 203-08. A 390 px text enlargement check and an automated axe pass found no horizontal overflow or reported accessibility violations in the tested states. Mobile dimensions were checked in Chromium emulation.

## Handoff

Review the Firebase `/info/` preview on a phone and desktop. The branch is based on Claude’s PR #521 so both versions can be evaluated together.

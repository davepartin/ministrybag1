# LAUNCH-KIT-BACKUP

Status: REVIEW
Branch: claude/launch-kit-backup
Date: 2026-12-10

## Request

Dave asked whether the launch plan, sermon and slides were in the repo (they were not; they are Claude artifacts in his claude.ai account), then: "yes, put a backup in the repo." Told the repo is public, he chose "Repo, minus personal bits."

## What was added

project-management/launch/ (not deployed; `project-management/**` is in the Firebase ignore list):

- `README.md`: what each file is, the live claude.ai link for each, and "edit there, not here."
- `launch-plan.md`: Markdown export of the launch plan doc. The email address and the employer IT details are replaced with `[placeholders]`.
- `sermon-it-starts-at-one-table.md`: Markdown export of the sermon doc.
- `slides/`: the deck's source files (deck.json, deck.css, 22 slide HTML files) and `slide-outline.md`, the on-screen text and speaker notes in slide order.
- `qr/`: the QR code to growingtogetherdiscipleship.com/info as PNG and SVG.

Exports were decoded from the Docs export results byte for byte, not retyped.

## Fixed in the live docs before the snapshot

The launch plan still had the old digest wording in two places ("By the third time you teach it, it becomes part of you" in the 2-minute version; "By the third time, it's part of you" in social post 2). Both now say that once someone is taken through it, they are usually ready to take someone else through it (Dave, 2026-12-10). Two "each lesson has a Bible story" lines now say "most" / "almost every".

## Verification

- No email addresses, employer name or `@Someone` mention left in the backup files.
- No em dashes in the backup files.
- `bash scripts/qa_foundation.sh` passes.

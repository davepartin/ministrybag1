# Retire superseded widget drafts

Seven old widget URLs now redirect to the current lesson diagrams. Relative links serve both Growing Together's `/widgets/` and MinistryBag's `/discipleship/widgets/` paths. Each page has a clickable fallback for browsers that disable automatic refresh. Git history retains the draft implementations. `great-command-cross.js` was used only by three of the retired drafts. SHAPE and The Wheel remain standalone diagrams because they have no matching replacements.

| Old page | Current page |
|---|---|
| `great-command-cross-201.html` | `great-command-v5-201.html` |
| `great-command-cross-202.html` | `great-command-v5-202.html` |
| `great-command-cross-203.html` | `great-commission-203.html` |
| `great-command-v5-203.html` | `great-commission-203.html` |
| `mirror-angles.html` | `reflect-glory-202.html` |
| `romans-road2.html` | `romans-road3.html` |
| `stewardship-three-ts.html` | `help-someone-up.html` |

`bash discipleship/scripts/qa_foundation.sh` and `git diff HEAD --check` passed. `git diff HEAD --exit-code -- discipleship/data` confirmed the same lesson files. Chromium at 390 px confirmed all seven redirects, their fallback links, and both standalone diagrams on local servers for the two hosting paths.

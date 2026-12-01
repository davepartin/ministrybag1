# FIX-HEADERS-CHECK-CRASH: renderer crashes in the widget headers check
Date: 2026-12-01
Agent: Claude
Status: DONE (Dave approved merge of PR #417, 2026-12-01)
Branch: claude/tender-lovelace-vy7wdl

Dave asked Claude to make `scripts/widget_headers_browser_check.js` reliable. On the cloud test machine the 202-05 case (`trust-the-artist.html`, 390 wide, motion on) often failed with "Page crashed", sometimes with 202-06 (`reflect-glory-202.html`) alongside, on main and on branches. Run one at a time, both pass.

## What was found

Reproduction: on this session's container (4 CPUs, 13.4 GB memory limit) the unchanged check passed 4 runs out of 4 (3828 checks), and passed again with six busy CPU loops running. The crash did not appear on an idle machine.

Memory, measured per widget with one worker (peak renderer RSS / peak Chromium total):
202-05 Trust the Creator 299 MB / 1030 MB; 201 Greatest Commandment 255 / 935; 202-06 Reflect His Glory 221 / 902; 202-07 208 / 888; 202-02 199 / 886; 202-04 197 / 887.
202-05 is the heaviest renderer in the check, and 202-06 is the next 202 widget. Chromium marks every renderer as first in line for the kernel's out-of-memory killer, and the kernel picks the biggest one first. So when the test machine runs short of memory for a moment, 202-05 is the page that dies, and 202-06 can go with it. That matches the reported pattern.

Not a widget bug: cycling each widget through all its steps eight times shows a flat JS heap (1.6 MB), flat DOM node count (605 and 329), and flat listener count (22 and 23). Nothing leaks. 202-05 is heavier because it is a full lesson page plus a 180-shard stained-glass SVG with an animated zoom. No widget, lesson or picture was changed.

A second problem made the crash worse: on this Chromium (158) and Playwright (1.57), a call already waiting on a page whose renderer has crashed does not fail. In a test it waited 87 seconds until an outside timeout killed the run. So a crash could stall a worker as well as fail the case.

## The fix (check only)

1. Each case races its steps against the page's `crash` event, so a crash ends the case at once instead of hanging.
2. A case whose renderer crashes is logged (`RENDERER CRASH <case>`), then run once more on its own after the parallel pass, in a fresh context with every check (`RE-RUN <case>`). Running alone gives it the machine's memory to itself.
3. A second crash on the re-run fails the whole run. Assertion failures are never retried. Nothing that checks content was removed or loosened.
4. Checks are counted per case and added to the total only when a case finishes, so the total stays exact (3828) and a crashed attempt's partial checks are not counted. The summary line names any case that was re-run.
5. `GT_WORKERS` sets the number of parallel cases (default 3, unchanged) for smaller machines.

Not chosen: one browser per worker. It isolates crashes but adds a browser and GPU process per worker, which raises memory use, the likely cause.

## Checks

Server: `python3 -m http.server 8804 --bind 127.0.0.1` in `discipleship/`. Chromium: `/opt/pw-browsers/chromium` (Chrome for Testing 158.0.8127.36).

| Command | Result |
|---|---|
| `GT_BASE_URL=http://127.0.0.1:8804/index.html GT_CHROMIUM_PATH=/opt/pw-browsers/chromium node scripts/widget_headers_browser_check.js` run 1 | exit 0, 3828 checks across 72 cases, 155 s |
| same, run 2 | exit 0, 3828 across 72, 155 s |
| same, run 3 | exit 0, 3828 across 72, 155 s |
| Simulated crash, first attempt only (scratch copy that sends `Page.crash` to 202-05 390 motion on) | exit 0: `RENDERER CRASH`, `RE-RUN`, case passes, 3828 across 72 with the re-run named |
| Simulated crash on every attempt | exit 1: `renderer crashed again`, run fails |
| `node scripts/widget_202_05_mosaic_browser_check.js` | exit 0, 200 passed |
| `REFLECT_BASE_URL=.../widgets/reflect-glory-202.html node scripts/widget_202_06_reflect_browser_check.js` | exit 0, 260 passed (served with an empty favicon reply; Python's server returns 404 for `/favicon.ico`, which the check counts as a console error, as noted in FIX-202-01-HEADERS) |
| `bash scripts/qa_foundation.sh` | exit 0 |

Limitation: the exact "Page crashed" was not reproduced naturally here, because this container has more free memory than the test machine. Tightening memory far enough to kill renderers took down the whole browser instead. The retry path was proved with a forced renderer crash. The next real crash on the test machine should show a `RENDERER CRASH` line followed by a passing `RE-RUN`.

Setup note: this session's environment setup script ran `cd discipleship` from the folder above the checkout and failed. It now runs `cd ministrybag1/discipleship` only when that folder exists (environment setting, not a repo file). Unproven until a fresh session starts.

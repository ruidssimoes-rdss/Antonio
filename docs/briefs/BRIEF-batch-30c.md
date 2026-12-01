# Batch 30c: the account name dims while the theme button is hovered

## Goal
Rui's note on Batch 30b, 1 Dec: in App Shell's foot row, when the pointer is over the icon button at the row's end (the moon or sun), the row's own text ("António Ferreira") should dim, so it is clear the click goes to the icon and not to the row.

## How this runs
One short headless session, continuing on branch `batch-30` in /Volumes/Rui-Storage/Projects/Antonio-w30. Port 3400: stop the server there, rebuild (clear `.next`; build with `NODE_OPTIONS=--dns-result-order=ipv4first`), start it again at the end. One commit for the change, one for the report, plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or any other port. No em or en dashes. No new dependencies. Nothing renamed or removed. `npm run check:merge -- 3400` must pass at the end. If you cannot make it pass, put back what you changed so the branch is as it was at the start (the brief commit aside), write the report with FAILED as its first line, and stop.

## The change
- In App Shell, a foot row that has an `action`: while that action button is hovered or has keyboard focus (focus visible), the row's own label and its own icon, if it has one, dim. Use an existing theme token for dimmed or disabled text if there is one that reads clearly dimmer than the quiet grey in Day and in Night; if there is none, dim with opacity 50 percent. The change eases on the theme's motion variables (the short one, 150) and is instant under reduced motion.
- The button itself does not dim, and keeps its own hover from 30b. When the pointer leaves the button, the label returns. Hovering the row (not the button) behaves exactly as today.
- Applies to every row with an action, so it is one rule in the piece, not something in the demo.

## Do NOT
Nothing else. No theme colour changes, no Night changes beyond this rule working in Night, no demo copy changes.

## Checks
check:merge clean. Blocks visual check: no baseline moves (the state only shows on hover); if one moves, stop and say why. Measure in Day and Night: the label's colour or opacity at rest, with the pointer on the row, and with the pointer on the button; and with keyboard focus on the button.

## Report
docs/briefs/REPORT-batch30c.md, first line PASSED or FAILED, then at most ten plain lines: what changed, how it dims (token or opacity, and the measured values), and one link: http://localhost:3400/library/app-shell#foot. Shots at device scale 2, cropped close on the foot, in screenshots/batch30c/shots: foot-rest-day.png, foot-button-hover-day.png, foot-button-hover-night.png. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch30c/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3400 > /tmp/w30-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3400/ answers (give up after 5 minutes and say so), then stop.

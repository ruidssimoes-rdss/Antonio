# Batch 25: Rui's answers on Batches 20 to 23, and three block bugs

## Goal
Bring in the approved Card (Batch 23), then fix everything Rui answered on the Batch 21 checklist, the Batch 22 landing, the Batch 23 picks and the Foundations audit sheet (LOOKS-for-Rui-2.md, S and E items), plus three bugs from the Batch 24 blocks audit. Nothing else changes. Stepper, Range Slider, audit items S21 to S30 and Batch 23's Feature grid pick are NOT in this batch: they wait for the blocks round, after Rui's Figma pass.

## How this runs
One headless session on branch `batch-25`, made off `batch-20` (which holds 1619, 21, 22, 18 and 20), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w25. Use port 3350 and a production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). The ONE merge allowed is Part 0's `git merge batch-23`; no other merge, no push, no remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3340. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3350` must pass at the end. Props are added, never renamed or removed. No new dependencies. Icons from iconmcp only. No outside names on the surface.

## 0. Recon, then bring in Batch 23
1. Read CLAUDE.md, CHANGELOG.md, and in docs/briefs: REPORT-batch18.md, REPORT-batch20.md, AUDIT-batch20.md, the Batch 21 and 22 reports (from those branches: `git show batch-21:docs/briefs/REPORT-batch21.md`, same for 22, 23), and /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch20/LOOKS-for-Rui-2.md (the S and E items quoted below come from it).
2. `git merge batch-23`. Expect a conflict in Card (and maybe its consumers) between Batch 18 (size tokens) and Batch 23 (Card rebuild from Rui's Figma). Resolve it so Batch 23's layout wins (padding 20, one left edge, no title band, no footer strip, title to description 4, action centred on the title line) and every raw size Batch 18 moved onto a size token stays on that token. Build, then compare /library/card and the Batch 23 consumer pages (Feature grid, Pricing, Dashboard header, Stat Card, Carousel, Message Scroller) at 1440 Day against the batch-23 server on :3340: 0 pixel change expected, except where an 18 token differs from 23's raw value; list each difference in the report. Commit the merge on its own.

## Part 1. Stepper: not in this batch
Rui is redesigning Stepper and Range Slider in Figma. Do not touch either piece or their demos.

## Part 2. Landing wordmark container (Rui: Batch 22)
Today the field thins its lines to nothing 24px around the wordmark (`data-field-clear`, CLEAR and SOFT in src/components/landing/mountain-field.tsx). In Day that reads as a large faded white box. Pick A:
- Remove the clearing: the attribute on the h1, the CLEAR constant, the Clear type, the measuring code and the thinning in draw(). The field draws under the wordmark like everywhere else.
- Put the wordmark in a solid Card, the piece, not hand styling: same surface, corner and shadow as the card bottom left, text unchanged. Rui wants it low, not tall: 12 above and below the text, 20 left and right, so the card is 52 tall with the 28 line. Use Card's own size option if one gives this; if none does, add a size option to Card (added, nothing renamed) rather than overriding padding on the landing. Say which in the report. Its bottom edge lines up with the left card's bottom edge from 768 up; below 768 it keeps its place above the card on the right, 16 in.
- Check Day and Night, reduced motion on and off, 1440, 1024, 768 and 390. Measure: wordmark card bottom minus left card bottom = 0 from 768 up, and the wordmark card is 52 tall. Shots of all eight.

## Part 3. Batch 21 and 23 picks
1. Marks: Updated (date of the run) for Popup, Text, Tooltip, Combobox, Chart, Message Scroller, Toolbar and Command (Rui: 2A).
2. Dashboard header's chart stays still on load (Rui: 3B). Confirm it does after the merge; no change expected.
3. Message Scroller demo: the thread runs edge to edge again inside the card, as before Batch 23 (Batch 23 pick 4B). Keep it 0px short at the end at 390 and 1440.
4. Batch 23 picks 1 and 2 stay as built (title to description 4, action centred on the title line).

## Part 4. Foundations audit, safe fixes (LOOKS-for-Rui-2.md)
Do each as the sheet describes it. Measure where the sheet gives a number.
- S1: leave. No change.
- S2: the remaining black shadows (Tabs pill, Popover, Hover Card, Navigation Menu, Sheet, Toast, chart tooltip) drawn in antonio 990.
- S3: Navigation Menu's open trigger on full muted.
- S4: Outline button's Night hover on muted.
- S5: leave the hover. In CLAUDE.md's hover rule, write Primary as the one fill that fades toward the page, and why (in Day the tint toward the text colour is Primary's own colour).
- S6: Secondary badge used as a link darkens on hover, like the Secondary button.
- S7: /foundations/states draws the real Ghost hover (read it from the piece, not a hand list).
- S8: fix the old cobalt comment in globals.css.
- S9: name the 2px corner in the theme; Link's focus corner and the legend swatches use it.
- S10: Dialog, Alert Dialog, Command and Lightbox arrive on the drum curve and leave on the even curve, same 150 and 100.
- S11: on overview pages the wordmark and search slide only on page change, never on resize.
- S12: leave the landing field moving. In CLAUDE.md rename the one motion exception to "the landing field, and the drum on its Motion page".
- S13: Pricing preview opened on Yearly shows yearly prices still, no roll on load. Switching inside the block still rolls.
- S14: Skeleton slows to a 3 second cycle with reduced motion, as the spinners do. No change with the setting off.
- S15: a block's stage fade and the Blocks miniatures fade in 150 on the drum curve. The stage's width change stays 300.
- S16: "Copied" lasts 1.5 seconds everywhere, from one helper (Copy Button, code panel, Code Block, block page Copy).
- S17: /foundations/type shows every step in use, each with its job (13, 12, 16, 20, 24, 32 and any other found), and drops "for the landing headline only".
- S18: "In the app's folder" on /get-started and in /llms.txt.
- S19: the Blocks line in /llms.txt sets the command as code.
- S20: the .md pages comment names Blocks too.

## Part 5. Foundations audit, Rui's eye (LOOKS-for-Rui-2.md)
- E1 A: Code Block's removed line tint from 10 to 5 percent. Measure keywords and numbers on it in Day: 4.5 or more.
- E2: Toggle's label in the quiet grey when off, the text colour when on, plus the fill (Segmented Control's cue). Toggle Group follows.
- E3: Popover, Hover Card and Navigation Menu on paper (12 corners, paper edge, warm shadow). The pickers and Filter Bar follow through Popover.
- E4: Date and Time Picker triggers do not hover, as Select.
- E5: small buttons in an Input Group 2px corners, Kbd in an Input Group 4px.
- E6: Toasts 12px corners.
- E7: Accordion opens and closes in 300 on the even curve, as Trace's fold.
- E8 A: keep Geist Mono on the landing clock, the licence texts on /credits and the booking reference in the Description List demo. Name all three in CLAUDE.md's type line as the only uses outside code.
- E9: Lightbox caption 20, Rolling Counter demo number 32.
- E10: /get-started step 1 says "and the typefaces".

## Part 6. Three block bugs (Batch 24 audit)
1. Table with filters scrolls 4px sideways at 1440 (table 1124 in a 1120 frame). Fix in Data Table: the table is never wider than its frame. Measure 0 sideways scroll at 1440.
2. "0 of 12 rows selected" shows on a table with no checkboxes. Fix in Data Table: the count shows only when rows can be selected.
3. Site nav links sit 17px left of the page centre. Three columns, the outer two equal, so the links' middle is the page's middle. Measure 0px off at 1440 and 1024.
These are piece fixes only. No other block layout changes (the blocks round comes after Rui's Figma pass).

## Do NOT
- No S21 to S30, no Feature grid change, no other block layout work. No new pieces. No other visible change. No push, no remotes, no merge other than Part 0's.

## Checks
check:merge clean. Every route 200 in Day and Night with no console errors (the route scan), except the deliberate 404s. Blocks visual check: only shots changed by the merge, Part 3.3 and Part 6 move; list each one.

## Report
docs/briefs/REPORT-batch25.md, first line PASSED or FAILED. Then a numbered checklist for Rui, one line per part item, each with a full clickable link on http://localhost:3350 and what he should see. Then the merge notes (Rui approved the local merge of batch-23 on 30 Nov) (conflicts and how each was resolved), measurements, refreshed baselines, and any call you made. CHANGELOG lines dated the day of the run. Marks: Updated for every piece or page whose look or behaviour changed (and Part 3.1's eight). Copy the report and the shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch25/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3350 > /tmp/w25-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3350/ answers (give up after 5 minutes and say so in the report), then stop.

# Batch 26: Stepper from Rui's Figma

## Goal
Rebuild Stepper's look from Rui's Figma frame "Stepper NEW" (António direction, node 32:3), both looks (default and plain), and tidy the small irregularities he asked us to fix. Nothing else changes, except one leftover from Batch 25 (Part 4).

## How this runs
One headless session on branch `batch-26`, made off `batch-25`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w26. Use port 3360 and a production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. Do not touch the main folder, other worktrees, or ports 3210 to 3350. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes anywhere. `npm run check:merge -- 3360` must pass at the end. Props are added, never renamed or removed. No new dependencies. Icons from iconmcp only.

## 0. Recon
Read CLAUDE.md, CHANGELOG.md, docs/briefs/REPORT-batch21.md (the plain look), REPORT-batch25.md, src/components/ui/stepper.tsx, src/app/library/demos/stepper.tsx, src/components/blocks/steps.tsx and slider.tsx's tick. If the Figma MCP is available, read node 32:3 in file PBpgfP359nOBMaILVp1FGg; the spec below is the source either way. Every hex below came from Rui's frame: use the theme token each one is (name them in the report); never type a hex.

## Part 1. Default look
**Marks:** rounded squares, 24 by 24 (the frame has 24 by 22: square it), corner 4, a 1px border (the frame's 0.75 rounds to the site's 1). Content centred.
- Done: fill and border the text colour (#353535), the check icon in the page colour, 14.
- Current: fill muted (#efefee), border #cccccb, the step number 12 regular in the quiet grey (#696968), tabular.
- Upcoming: no fill, border #cccccb, the number 12 regular in the quiet grey (#696968), not the frame's #cccccb: text must reach 4.5 (Batch 20 rule). Upcoming still reads as not yet through no fill and the light border; current has the muted fill. Measure the number's contrast Day and Night.
- Error: fill the destructive tint (#fae3e3), border destructive (#bc0000), "!" 12 medium in destructive.
**Connectors:** 2px thick, round ends, 4 from each mark. Rule: a connector carries the colour of the step it leaves. It runs solid when the next step was reached (done or error). It fades along its length to the track colour (muted, #efefee) when the next step is current or upcoming. A connector leaving a current or upcoming step is the track colour. So: done to done solid dark; done to current dark fading out; done to error solid dark; error to anything red tint fading out; after current, track. Across and down alike.
**Text:** title 13; done, current and error titles medium (500), upcoming regular. Done and current titles in the text colour, error in destructive, upcoming in the quiet grey. Description 12 in the quiet grey. Title to description 2. Copy in sentence case ("Check prices", "Map schools").
**Spacing across:** marks row, then 10, then the labels; every step the same width, the label starting at its mark's left edge.
**Spacing down:** mark column 24, text 10 to its right, the title's first line centred on the mark. Steps 75 apart at the mark (22 plus the connector run in the frame, now 24 plus 4, connector, 4).
Every status keeps its screen reader text as now.

## Part 2. Plain look
- Number 13 regular in the quiet grey, tabular, in a 24 column, then the title 13 medium in the text colour. Description 13 regular in the quiet grey, starting under the title (past the number column).
- Mark: the Slider's tick, 1 by 7 in the quiet grey, upright across, lying down down (as now). Connector 2px in the track colour (muted; the frame's #eaeae9 and #efefee are one token), round ends, from the tick to the next tick: across beside the ticks, down under them.
- Ticks row to the number and title: 10 across. Down: steps spaced as Part 1.

## Part 3. Demos and docs
- /library/stepper rows, in this order: "Plain and responsive" first, then "Horizontal: done, current, upcoming", "Horizontal, with an error step", "Vertical, with descriptions".
- Error row: Upload (done), Check prices (error), Map schools, Publish.
- Plain row, four steps: Pick a beach / Seven schools, Ericeira to Sagres. Catch a wave / Surf lessons for beginners and pros alike. Taste local seafood / Fresh catches served at seaside restaurants. Explore coastal trails / Hiking paths with panoramic ocean views.
- The Steps block uses plain Stepper: refresh its baselines and list them. Update the Library entry and the miniature.

## Part 4. Leftover from Batch 25
The Library miniature of Rolling Counter shows its number at 32, like its demo.

## Do NOT
No other piece, block or page changes. No Range Slider work (Rui has not designed it yet). No push, merge or remote.

## Checks
check:merge clean. Every route 200 Day and Night, no console errors. Blocks visual check: only Steps (and anything else that uses Stepper; list it) moved. Measure at 1440 Day: every mark 24 by 24, every connector 2 thick and 4 from its marks, label gap 10. Check Night: every colour from a token, nothing pure black, the upcoming number at 4.5 or more. Check 390: the responsive plain row goes down; nothing cut off.

## Report
docs/briefs/REPORT-batch26.md, first line PASSED or FAILED. A numbered checklist for Rui with full clickable links on http://localhost:3360, then the tokens used for each hex, measurements, refreshed baselines, calls you made. Shots: /library/stepper at 1440 and 390, Day and Night, plus the Steps block; also a side by side at 1440 Day of the stepper demo next to a render of Figma node 32:3 if the Figma MCP is available. CHANGELOG lines dated the day of the run. Marks: Updated for Stepper, Steps and Rolling Counter. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch26/.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3360 > /tmp/w26-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3360/ answers (give up after 5 minutes and say so in the report), then stop.

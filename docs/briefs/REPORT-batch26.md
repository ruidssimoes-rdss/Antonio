PASSED

# Batch 26 report: Stepper from Rui's Figma

Branch batch-26, worktree /Volumes/Rui-Storage/Projects/Antonio-w26, 30 Nov 2026. A production server of this branch is running on port 3360 (log /tmp/w26-server.log). Nothing merged or pushed, no remotes, no new dependencies, no new icons, no prop added, renamed or removed. Range Slider untouched.

## Checks
- `npm run check:merge -- 3360` on a cleared `.next`: lint and rules (307 files) clean, build clean, type check clean, blocks visual check 88 shots match, "all clean", exit 0.
- Route scan, Day and Night at 1440: 282 routes and 9 unknown addresses, 582 page loads, 0 problems (every route 200 with no console errors; the unknown ones 404 with the not found page). List: screenshots/batch26/routes-scan.txt.
- Blocks visual check before refreshing: only Steps moved (Day and Night, 1440 and 390). Nothing else in the blocks uses Stepper. Outside the blocks, Stepper is used by its own Library page and its Library miniature, both changed on purpose.
- Figma: the Figma tools were not allowed in this headless session (the permission was declined), so node 32:3 was not read and there is no side by side with a render of it. The brief's spec was the source, as it said.

## Checklist for Rui
Day and Night are the moon or sun button top right of each page.

1. Part 1, across: http://localhost:3360/library/stepper, row "Horizontal: done, current, upcoming". Square marks with 4 corners; Draft and Review filled dark with a light check; Tag on a light grey fill with a grey 3; Publish only outlined. Draft to Review solid dark; Review to Tag dark fading out; Tag to Publish the light track.
2. Part 1, error: same page, "Horizontal, with an error step": Upload, Check prices, Map schools, Publish. Upload to Check prices solid dark; Check prices red tint fill, red border, red "!" and red title; its line a faint red fading to the track.
3. Part 1, down: same page, "Vertical, with descriptions": each title's first line sits on the middle of its mark, text 10 to the right, marks 75 apart, the same line rules running down.
4. Part 2, plain: same page, "Plain and responsive", first row: a tick row, then the number in its own column and the title, the description starting under the title. Click the phone button in the stage bar (or open http://localhost:3360/library/stepper/preview, which is 652 wide): it goes down, ticks lying down, the line running under them.
5. Part 3, Steps block: http://localhost:3360/blocks/steps, the same plain look at full width; switch the stage to phone: it goes down.
6. Part 4: http://localhost:3360/library, the Rolling Counter tile's number at 32.
7. Marks: http://localhost:3360/library shows Updated on Stepper and Rolling Counter; http://localhost:3360/blocks shows Steps with its New (New wins).
8. Night: repeat 1 to 4 in Night; nothing glares, the done squares are the light text colour with a dark check.

## The frame's colours and their tokens
No hex typed; every colour reads a token.
- #353535 (done fill and border, done line, titles): `--foreground` (Day). Night: #e2e2e1.
- Check icon "page colour": `--background` (#fcfcfb Day, #1f1f1e Night).
- #efefee (current fill, the track the lines fade to, plain lines; the frame's #eaeae9 counted as the same): `--track`. Night #353535. (`--muted` is #f8f8f7 in this theme, so the hex, not the word, decided it.)
- #cccccb (current and upcoming border): `--control-edge`. Night #40403f.
- #696968 (numbers, upcoming titles, descriptions, ticks): `--muted-foreground`. Night #adadac.
- #bc0000 (error border, "!" and title): `--destructive-ink` (oklch 0.46 0.245 27.3 is exactly #bc0000). Night #ff8a8a.
- #fae3e3 (error fill and the start of the error line): `--destructive` at 10 percent on the page, as the destructive Button and Badge tint it (20 percent in Night, as they do).

## Measurements (file: screenshots/batch26/measure.txt)
At 1440 Day on /library/stepper:
- Every default mark 24 by 24, corner 4, border 1. Every plain tick 1 by 7 across, 7 by 1 down.
- Every line 2 thick, 4 from the mark it leaves and 4 from the next, round ends; across and down, default and plain.
- Label gap 10 under every mark across, 10 beside every mark down. Every step the same width (168 in the demo, 276 in Steps).
- Down: mark to mark 75 on every step (default and plain).
- Text: titles 13, 500 for done, current and error, 400 for upcoming; descriptions 12 (plain 13, 24 in, past the number column); plain number 13 regular in a 24 column.
- Line colours read back: done to done foreground to foreground; done to current foreground to track; done to error foreground to foreground; error to upcoming red tint to track; after current and upcoming track to track.
Contrast, the number in its mark:
- Upcoming: 5.35 Day, 7.34 Night. Current (on the track fill): 4.78 Day, 5.46 Night. Plain number: 5.35 Day, 7.34 Night.
- Error "!" on its tint (read as pixels): 5.42 Day, 5.38 Night.
Night: every colour above from a token; nothing pure black (darkest is the page, #1f1f1e).
390: the plain row and Steps go down, no sideways scroll, nothing cut off, Day and Night. Rolling Counter miniature: 32, Day and Night (screenshots/batch26/extra.txt).

## Refreshed baselines
In the Parts 1 and 2 commit: tests/blocks/steps-day.png, steps-night.png, steps-day-390.png, steps-night-390.png. Nothing else.

## Marks
Updated (30 Nov, release 0.1.0): library/stepper, blocks/steps, library/rolling-counter. Their earlier Updated entries (Batch 21 for Stepper and Steps, Batch 25 for Rolling Counter) cleared. Steps keeps its Batch 17 New, which wins until it ends.

## Calls I made (say if you want them the other way)
1. Error lines: the brief's rule says a line runs solid into a reached step, but its list says "error to anything red tint fading out". I followed the list: a line leaving an error always fades. Only the done to done and done to error lines run solid.
2. The red tint: #fae3e3 has no token of its own; it is `--destructive` at 10 percent, the tint the destructive Button and Badge already use, so the mark matches them (20 percent in Night, as they do).
3. Plain look, down: the tick sits 11 from the step's top so it lines up with the title's first line (text 4 down, as on the default look); the line reaches 7 into the next step so it stops 4 above the next tick, not 4 above an empty 24 box.
4. Plain look, across: the tick row is the tick's own height (7), then 10, then the numbers and titles; the line is centred on the tick (half a pixel off, since 7 is odd and the line is 2).
5. A plain step given a status still draws the plain tick and a track line; status only changes the default look.
6. The plain row's title is "Plain and responsive", as the brief names it (it was "Plain and responsive: how something works, across from 672px, down below"). Its aria-label is "A day on the coast", since the new steps are a day out, not booking.
7. The Library preview frame is 652 wide, under the 672 switch, so the plain row reads down in the preview and across on the piece page (672 there). As before this batch.
8. A long description down still gets 20 below it before the next step, so steps grow past 75 only when the text needs it.
9. One new size token, `--size-step: 75px`, in globals.css beside the tick (the rules check wants sizes from tokens).

## Worth your eye
- The error line (#fae3e3 fading to #efefee) is very quiet in Day; in Night it reads a little warmer. As in the frame.
- The block previews (/blocks/x/preview) take their theme from the address (?theme=dark), not from the stored choice; the body follows the stored choice. Not new, not touched.

## Commits
Parts 1 and 2 (with the Steps baselines); Part 3; Part 4; marks; this report and the changelog.

## Shots
screenshots/batch26 (also copied to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch26): shots/ with /library/stepper at 1440 and 390 (full page), its preview, the Steps block preview and the Rolling Counter tile, Day and Night; measure.txt, extra.txt, routes-scan.txt, and the scripts that made them.

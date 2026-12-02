PASSED

# Batch 37 report: Right panels, round two

Branch batch-37, worktree Antonio-w37, site running on port 3440. Six commits: Part 1 pieces, Part 2 App Shell, the block and review page, one fix, the marks and baselines, this finish.

## For Rui to check

- http://localhost:3440/blocks/right-panels (the block: a kind in the first Select, a state in the second)
- http://localhost:3440/blocks/right-panels/all (all 98, Night first, the sun button top right switches to Day, the Widths row at the end)

Shots are in screenshots/batch37/shots.

- The block, A1: block-a1-1920-day.png, block-a1-1920-night.png. The stepper "3 of 14" with up and down, then Close, in the head; the key hints under the foot.
- Collapse: block-collapsed-1920-day.png. Close gives the table the full width; the panel button at the end of the top row (Show panel, Hide panel) brings it back. Esc inside the aside or on the table closes it too.
- Widths: block-a1-560-day.png (stepped there with the arrow keys; the edge shows its focus ring), widths-row-night.png (A1 at 280, 360, 480, 560). Drag the edge: it lets go on the nearest of the four. Double click goes back to the kind's width. Reload keeps the width.
- Review page: review-full-day.png, review-full-night.png.
- A Record details, a-row-night.png: "Sea at 09:00" as three columns; A6 Date "Mon 30 Nov, 09:30, was 09:00"; A7 Done, How it went, Book Marta again.
- B Person, b-row-night.png: B6 the new phone with the old one struck; B7 Restore Marta.
- C Activity, D Comments: c-row-night.png, d-row-night.png. Avatars now at the top of each comment; C6, C7, D6, D7 say "Not used for this kind."
- E Edit form, e-row-night.png: no own Close any more (every kind has Close); E6 Time "was 09:00"; E7 read only fields, no foot.
- F Filters, f-row-night.png: F4 uses Alert warning.
- G Inspector, g-row-night.png: G6 "6 of 10, was 8"; G7 Duplicate.
- H File preview, h-row-night.png: 560 wide, the waiver as real text on Card paper, File and Versions under it, the foot with page and document hints.
- I Multi-select, i-row-night.png: Cancel 3 bookings on Item destructive; I6 moved to Sun 6 Dec.
- J Analytics, j-row-night.png: 480 wide; the bar chart now one series with Sat 28 Nov highlighted by Chart Bar.
- K Logs, k-row-night.png: WARN and ERROR through Text tone.
- L Access and roles (new), l-row-night.png: the role as Radio Group cards, Schools, Can; L5 Changes; L6, L7.
- M Nested record (new), m-row-night.png: Ericeira and Instructors go back to A; the week as Badges; Reviews with the read only Rating.
- N Cancel with hold (new), n-row-night.png: Hold to cancel; N4 the failed refund with the refund card marked invalid; N6 no Undo.
- Empty and Error centre in the body in every kind (46 of 46 measured).
- New piece looks from their Library demos, one Day shot: pieces-new-looks-day.png.

## Checks

1. `npm run check:merge -- 3440`: all clean. Lint and rules (349 files, 30 allowlisted, was 35), build, type check, "check:blocks: 92 shots match their baselines". Only the four right-panels baselines moved (refreshed and committed); no other block moved.
2. `grep -n right-panels scripts/check-rules.mjs` prints nothing. The five Batch 35 lines are gone, including `<strong>` (C now uses Text inline strong).
3. Playwright, screenshots/batch37/tools/behaviour.mjs, output in shots/behaviour.txt, Day and Night:
   - right head: 196 of 196 (14 kinds by 7 states by 2 themes)
   - nothing scrolls sideways in the aside: 196 of 196
   - Empty and Error centred within 4 px: 46 of 46 (the Error states that are an Alert in the form, E, F, I, N, are not measured)
   - Close then Show, focus back on the toggle, aria-expanded true: 196 of 196
   - drag snaps to 280, 480, 560, 360: 8 of 8; arrow keys step: 10 of 10
   - width kept after a reload: 2 of 2; double click back to 360: 2 of 2; H opens at 560, J at 480, A at 360: 6 of 6
   - ↑, ↓ and Next move the row and the stepper: 2 of 2; Esc closes (on the table, and inside the aside with focus to the toggle): 4 of 4
   - review page: 102 frames (98 plus 4 widths), none of the Widths frames scrolls sideways; no console errors on either page, Day and Night.
4. Guardrail diff:

```
$ git diff --stat batch-36 -- src/components/ui
 src/components/ui/alert.tsx            |   3 +
 src/components/ui/app-shell.tsx        | 452 ++++++++++++++++++++++++++-------
 src/components/ui/card.tsx             |   6 +-
 src/components/ui/chart.tsx            |  51 ++++
 src/components/ui/description-list.tsx |  13 +-
 src/components/ui/item.tsx             |   3 +
 src/components/ui/message.tsx          |  10 +-
 src/components/ui/radio-group.tsx      |  31 ++-
 src/components/ui/skeleton.tsx         |  12 +-
 src/components/ui/text.tsx             |  35 ++-
 10 files changed, 507 insertions(+), 109 deletions(-)
$ git diff --stat batch-36 -- src/app/globals.css
(nothing)
$ git diff --stat batch-36 -- src/app/site-shell.tsx src/app/site-nav.tsx src/app/top-search.tsx src/app/foundations src/app/motion
(nothing)
```

   In src/app/library only the nine demos of the changed pieces gained a row.
5. Shots: taken by screenshots/batch37/tools/shots.mjs (the Batch 33 tools' Playwright pattern).

## Recon (before any change)

- Text: default, strong, small, figure, eyebrow, reading. No title, mono, tone or quiet.
- Card: default, plain, section. No paper.
- Alert: default and destructive. Skeleton: one shape. Item: default, outline, muted.
- Chart: no bar part, so no highlight and no corner token.
- Description List: vertical and columns. Message Avatar: bottom only.
- Radio Group: the dot only (Field's choice card fills with Primary at 5 percent, not the selected fill).
- Enough already: Rating Display, Hold to Confirm (tone danger), Kbd, Breadcrumb, Toggle Group, Timeline, Field, Input and Select read only (Batch 36).
- Slider and Range Slider: no read only look, and not named in Parts 1 and 2.
- App Shell: the docked aside a fixed 360 column, its parts inline and not exported, no close, the body not full height. Resizable: drag learns a width, arrows move 8 and never snap.

## Pieces changed

- Text: variant title (16, 500) and quiet (12, quiet colour); props mono, tone (success, warning, destructive, cobalt) and inline (a span that takes the size and colour around it unless a variant is given).
- Card: look paper (Popover Content's surface: fill, edge, paper shadow).
- Alert: variant warning (the warning ink).
- Skeleton: shape circle.
- Item: variant destructive (icon and words in the destructive ink).
- Chart: ChartBar, corners read from --radius-xs, highlight puts one bar in Primary and the rest in the quiet grey.
- Description List: layout half (two equal columns).
- Message Avatar: align top.
- Radio Group: RadioGroupCard, the card look (bordered row, title and description, checked on the selected fill, invalid edge in red).
- App Shell: AppShellAsidePanel exported; full height aside body that centres Empty and Error; aside.closable with the top row toggle and Esc; aside.width (280, 360, 480, 560) with a Resizable edge that snaps, keeps a hand set width per shell id, goes back on double click and steps with the arrow keys; aside.stepper; asideOpen and onAsideOpenChange.

## Gaps

- Read only Range Slider: no look (disabled fades to 50 percent). The tide strip in A is left out, as the brief says.
- Read only Textarea, Switch, Radio Group: they take readOnly but keep the editable look. Toggle Group has no read only, so L7 uses disabled (50 percent).
- Date Picker has no read only: E7 shows the date in a read only Input.
- The New mark on G's tags is still Badge default (Batch 35's gap, not in this brief).

## Calls

- States picked with a Select, not a Segmented Control: seven do not fit at the block's 390 width (the phone baseline). Other: a Segmented Control that scrolls on a phone.
- The edge snaps on let go: the drag is free, then it settles on the nearest width. Other: jumping between the four while dragging.
- A width set by hand is kept per shell id and applies to every kind; double click forgets it, so each kind opens at its own width again. Other: one kept width per kind.
- The stepper's count moves with the table row from the kind's own start ("3 of 14" on Marta's row, "4 of 14" one row down); the panel content stays Marta's. Other: a panel per row.
- A: Date moved to the end of the details list so "Sea at 09:00" follows the Date row. Other: splitting the list around the section.
- A: the sea as a three column Description List (each a label, a value and a quiet line). Stat Cards at about 96 wide could not hold "8 km/h E" at the figure step.
- M drill in: Ericeira and Instructors switch the block back to A, the booking the instructor was opened from. Other: a back stack.
- E: its own Close control removed, since every kind now has the head's Close. Other: two Close buttons.
- Every kind is closable (the brief's close and show test runs on all 14).
- quiet is one variant at 12 in the quiet colour; it serves both "quiet" and "small quiet". Other: a quiet at 13 too.
- At 280 the stepper's count is read to screen readers but not drawn, so "Booking" is not cut. Other: a truncated title.
- Text inline was added (not named in the brief) for @Miguel, codes inside values and the receipt link. Other: a <span> look, which the rules forbid.
- A kind without Saved or Read only keeps its head in the block, with the quiet line in the body; on the review page the frame is empty with the line.
- H Scrolled has no extra content (the brief gives none); its page and two columns already scroll in 760.
- G6 says "4 places left" with capacity 10 (the sum, not new copy). I6 shows Sun 6 Dec with "was Sat 5 Dec" on Day.
- L5 Changes: the Timeline without a day label, the section title says it.
- N: Hold to Confirm's done label is "Cancelled".
- The table's rows are clickable and the selected one takes focus, so ↑ and ↓ work from the table.

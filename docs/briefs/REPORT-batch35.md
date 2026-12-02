PASSED

# Batch 35 report: Right panels, built from real António pieces

Branch batch-35, worktree Antonio-w35, site running on port 3420. Three commits: the block, the review page, this finish.

## For Rui to check

- http://localhost:3420/blocks/right-panels (the block: pick a kind in the Select, a state in the Segmented Control)
- http://localhost:3420/blocks/right-panels/all (all 55, Night first, the sun button top right switches to Day)

Shots in screenshots/batch35/shots: block-a1-1920-day.png and block-a1-1920-night.png (the block, A1), review-2000-day.png and review-2000-night.png (the whole review page), and one row per kind in Night:

- A Record details, a-row-night.png: the name at 16 with its Confirmed tag, BK-20931 in mono, the Payment and Note sections on thin rules; A5 adds History and Waiver with the file under its label.
- B Person, b-row-night.png: the three figures as a three column Description List; Upcoming and Past as Item rows with status tags.
- C Activity timeline, c-row-night.png: the Timeline piece, the instructor change on a muted Item inset; C5 adds Fri 27 Nov.
- D Comments, d-row-night.png: Message rows with ghost bubbles, @Miguel in cobalt, the Prompt Box in the foot (greyed in D2, "Write the first note" in D3).
- E Edit form, e-row-night.png: labels above fields; E4 is the failed save with Time and Instructor invalid and the foot kept.
- F Filters, f-row-night.png: counts in mono, the Toggle Group, the Range Slider; F3 is the search for Rita, F4 has no counts and "Show bookings".
- G Inspector, g-row-night.png: the Meter for capacity, mono dates, the Copy Button on the ID; G5 adds the raw record.
- H File preview, h-row-night.png: the page on paper with nine Skeleton lines; H4 keeps Download as its action.
- I Multi-select, i-row-night.png: rows with ticked Checkboxes; actions as Item rows; I4 is the half failed reminder.
- J Analytics, j-row-night.png: €12,480, the bar chart with Sat 28 Nov in Primary, three Meters, four Stat Cards.
- K Logs, k-row-night.png: mono lines that wrap, WARN and ERROR in their inks, the declined card opened in a Code Block.

One thing to know before looking at Scrolled in the block: at 1920 by 1080 the long content of C, D, E, G, H and K fits the panel, so there is nothing to scroll and no rule shows (at 1440 by 900 only C and D fit). In the review page's 760 frames all eleven scroll and show the rule.

## Checks

1. `npm run check:merge -- 3420`: all clean. Lint and rules, build, type check, and "check:blocks: 92 shots match their baselines". The only baselines added are the four new right-panels ones (Day, Night, 1440 and 390); none moved.
2. Both pages load with no console errors in Day and Night (shots/console.txt). In the block, all 11 kinds times 5 states, Day and Night, render with the right head: 110 of 110. The script also tests the Scrolled rule and counts 98 of 110: the 12 misses are C, D, E, G, H and K Scrolled at 1920 by 1080, Day and Night, where nothing overflows (shots/choices.txt; screenshots/batch35/tools/choices.mjs).
3. The guardrail diff, against batch-34:

```
$ git diff --stat batch-34 -- src/components/ui
(nothing)
$ git diff --stat batch-34 -- src/app/globals.css
(nothing)
$ git diff --stat batch-34 -- src/app/site-shell.tsx src/app/site-nav.tsx src/app/top-search.tsx src/app/foundations src/app/library src/app/motion
(nothing)
```

4. Shots: 15 PNGs listed above, taken by screenshots/batch35/tools/shots.mjs (the Batch 33 tools' Playwright pattern).
5. The count (screenshots/batch35/tools/count.mjs, shots/count.txt). Every panel also uses icons from icons.tsx. "Layout" is plain divs with flex, grid, gap and padding.

| Kind | Pieces by import | Local markup that is not a piece |
| --- | --- | --- |
| A | attachment, avatar, badge, button, card, description-list, empty, error-state, link, skeleton, text (11) | layout divs; Name, Mono |
| B | avatar, badge, button, card, description-list, empty, error-state, item, segmented-control, skeleton, text (11) | layout divs; Name, Mono |
| C | attachment, avatar, empty, error-state, item, segmented-control, skeleton, status-dot, text, timeline (10) | layout divs; strong inside Timeline Title (the piece's own API) |
| D | attachment, avatar, bubble, button, empty, error-state, field, message, prompt-box, segmented-control, separator, skeleton (12) | layout divs; Ink |
| E | alert, button, date-picker, empty, field, input, select, skeleton, switch, textarea (10) | layout divs |
| F | alert, button, card, checkbox, date-picker, field, range-slider, search-input, skeleton, switch, text, toggle-group (12) | layout divs; Mono |
| G | avatar, badge, button, card, code-block, copy-button, description-list, empty, error-state, meter, skeleton, text (12) | layout divs; Name, Mono |
| H | avatar, badge, button, card, description-list, empty, error-state, item, separator, skeleton, text (11) | layout divs; Mono, Paper |
| I | alert, badge, button, card, checkbox, description-list, empty, item, separator, skeleton, text (11) | layout divs; button as Item's render target; Ink |
| J | avatar, button, card, chart, empty, error-state, item, meter, segmented-control, skeleton, stat-card, text (12) | layout divs; Ink; Bar, BarChart, XAxis from the chart library inside Chart's container |
| K | button, code-block, empty, error-state, search-input, segmented-control, select, skeleton, text (9) | layout divs; Ink, Mono |

Name, Mono, Ink and Paper are the four local looks, one line each in the block, each allowlisted in scripts/check-rules.mjs with its reason. They are the Gaps below.

## Gaps

- A name at 16 medium: no Text variant has it. Used Name, a span with the theme's text-base and font-medium. Piece: Text, a "title" variant.
- Mono on a line of text (codes, times, counts, log lines): no piece sets it. Used Mono, a span with font-mono. Piece: Text, a mono prop.
- Text in an ink (+8% on October, WARN, ERROR, @Miguel, Cancel 3 bookings): no piece takes a tone for plain text. Used Ink, a span with the theme's text-success-ink, -warning-ink, -destructive-ink or text-cobalt. Piece: Text, a tone prop.
- The page preview on paper (H): no paper piece in the flow. Used Paper, a div with Popover Content's own surface classes. Piece: Card, a "paper" look.
- App Shell's aside parts are not exported: the review page's frame copies the aside's head, body and foot classes. Piece: App Shell, an exported AppShellAsidePanel the docked aside and the review both use.
- Alert has no warning tone (F4): used Alert default with the warning triangle. Piece: Alert, variant warning.
- The New mark (G's tags) is site code (change-tag.tsx), not a piece: used Badge default, filled. Piece: Badge, a "new" look, or the mark as a piece.
- Skeleton has no circle: avatar placeholders are 6 cornered squares. Piece: Skeleton, shape circle.
- Item has no destructive look (I's Cancel 3 bookings): an Item row with its icon and words in Ink destructive. Piece: Item, variant destructive.
- Chart has no "one bar highlighted": two stacked Bars, the other days in the quiet grey and Sat 28 Nov in Primary, its label as a small line above the chart. Bars are square: a corner number on a chart part is not allowed in a block. Piece: Chart, a highlight and a bar corner token.
- "Small quiet" text (K's foot): Text has no quiet variant, used Text small (muted). Piece: Text, variant quiet.
- Description List's columns layout gives labels 160 of the 312, so dates and names wrapped: set grid-cols-2 on it (a layout class) for 144 and 144. Piece: Description List, a "half" layout for narrow panels.
- Empty and Error State sit at the top of the aside's body, 40 under the head: the body is not full height, so they cannot centre. Piece: App Shell, a full height aside body.
- Message Avatar sits at the bottom of each comment (the piece's own alignment). Piece: Message Avatar, an align top.

## Calls

- One file for the block, not a module per kind: the registry ships a block as one file and blocks import only from pieces, icons, react and recharts. Other: a module per kind, with a registry change and an import allowlist.
- The two controls sit inside the block above the shell, not in the stage's toolbar (it takes one list of states). The block has no registry states, so the visual check shoots A1 only (4 baselines). Other: 55 states in the toolbar, 220 baselines.
- The review page covers the window from a portal: the site frame keeps every route but /preview and /phone in its shell, and the shell may not change. Night by default is the page's own class, so the site's setting is untouched. /blocks/(any other block)/all answers 404 (src/proxy.ts). Other: a /preview address, or setting the site theme.
- Field labels above their controls, as the brief asks ("as Field does it"). Other: labels inside, Rui's tweak 9.
- The content's top row reuses Table with filters' words (Bookings, Search, New booking) so the aside's head sits on the top row's line. Other: no top row.
- Feet on Empty and Error only where the brief keeps them (D3, E4, F, I4); elsewhere the actions make no sense without a record. Other: the feet disabled.
- I3's head reads "0 selected", with no Clear. Other: "3 selected" over "No rows selected".
- B's figures as a three column Description List: a Stat Card at 96 wide cannot hold "Improver" at 24. Other: Stat Cards.
- G's capacity on Meter, not Progress (a known amount used). H's next page is an icon Button, not Pagination (one control, not a row of pages).
- J: Stat Cards size sm, two by two (no compact variant). Their change shows the piece's arrow and the number: ↑ 12, ↑ 4, ↓ 1 (good) for +12, +4, -1. The other days are on the quiet grey because chart-1 equals Primary in Night.
- F: the Range Slider's own value box is off; the head already says €30 to €90.
- C5: Tomás Amaro's note (18:30) and the waiver (14:02) go in Yesterday by time; the brief gave no day.
- Select options: the brief's value plus names the brief already uses (Group, Improver and Private; 09:00, 10:30, 12:30; the six instructors; the log levels). No new copy.
- K: no Status Dot beside the levels; the word in its ink says it.

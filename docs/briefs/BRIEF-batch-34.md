# Batch 34: the Foundations rebuild, from Rui's own frames

## Goal
Rui redrew all 12 Foundations pages himself in Figma on 1 and 2 Dec. This batch builds those 12 pages live, as he drew them, so he can review each one on the site in the morning. Batch 32 made the facts right; Rui found the pages themselves weak. These frames are his answer. Build what he drew, with real António pieces and with every number read from the code.

## The guardrail (it outranks every other line)
- No file under src/components/ui changes. `git diff --stat batch-33 -- src/components/ui` must print nothing, or the report's first line is FAILED.
- No token is added, removed or changed in globals.css. If a page seems to need one, build without it and list it under Calls.
- The site shell does not change: site-shell.tsx, site-nav.tsx, top-search.tsx, the header, the sidebar. Only src/app/foundations/** and helpers it alone uses.
- Library, Blocks and Motion pages do not change. Their tiles from Batch 33 stay.

## What you have (Claude Code cannot open Figma)
In docs/briefs/batch34/:
- `<slug>-day.png` for the 12 slugs: colour, type, size, corners, spacing, layout, states, focus, marks, icons, elevation, day-and-night. Each is the full page frame at 1440 by its height, 1 pixel per pixel. The sidebar and header in the picture are the existing shell: ignore them, build only the page inside the panel.
- `spacing-hover-8-day.png`: the Spacing page with the 8 step hovered.
- `TEXT-1.md` (pages 1 to 6) and `TEXT-2.md` (pages 7 to 12): the exact copy of every page, section by section. Copy text from these files, never from reading the picture.
- `NOTES.md`: written by the sessions of this batch. Read it first, add to it last.
To read a picture, crop it first. A whole frame is too tall to read in one go: `sips -c <height> <width> --cropOffset <y> <x> in.png --out /tmp/crop.png` and read crops of about 1440 by 1000, one section at a time. Measure sizes from the crops when the brief gives none (1 pixel is 1 CSS pixel).

## How this runs
Worktree /Volumes/Rui-Storage/Projects/Antonio-w31, branch batch-34, cut from batch-33. Never commit to main, batch-32 or batch-33. The batch runs as 14 headless sessions, one after another, each started with a session name: `setup`, then the 12 slugs in the order above, then `finish`. Do only the session you were given, then stop. Each session reads this brief and NOTES.md, does its part, commits (plain message, for example "feat: Batch 34, Spacing page", no AI attribution lines), and appends a short dated entry to NOTES.md: what was built, every place the page differs from the frame and why, every fact where the code disagreed with the frame.
Port 3410: stop the server there, build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it again and leave it running (`nohup npx next start -p 3410 > /tmp/w31-server.log 2>&1 < /dev/null &!`). Never merge, push or touch remotes. Do not touch the main folder, other worktrees or other ports. No em or en dashes anywhere, in code comments, copy or docs. No new dependencies. Icons from src/components/icons.tsx only. Public copy has no personal pronouns.
If a session cannot finish its page, commit what builds cleanly, write exactly what is missing in NOTES.md, and stop. Never leave the tree dirty or the build broken for the next session.

## Session `setup`
1. Recon, read only: CLAUDE.md, CHANGELOG.md, globals.css, everything in src/app/foundations, docs/briefs/REPORT-batch32.md and REPORT-batch33.md, screenshots/batch33/tools. Write into NOTES.md: how the current pages are routed and composed, which helpers already read facts at build time (theme.ts) and which already count uses in src, what redline or measuring code exists, how click to copy works (useCopied), how the Batch 33 tile stage is applied to Foundations, and the stage rule from Batch 29 that centres short content.
2. Build the shared page parts once, in src/app/foundations, for the 12 page sessions to use. From the frames, the anatomy every page shares (sizes at the 1054 column):
   - Page: one column, 40 between blocks. Text is 13 on 20 (`text-sm leading-5`) for running copy, 12 on 16 for meta, Geist Mono 12 on 16 for tokens and values.
   - Page head: a row, bottom aligned, space between. Left, at most 520 wide: the title at 18 on 24 medium, 4 below it the intro in muted-foreground. Right: the facts, 24 apart, each a 12 muted label with a mono 12 value 2 under it.
   - Section: 16 between its head and its body. Head: title 13 medium left, caption 13 muted-foreground right, on one line.
   - Side list and stage: a 320 list on the left, 24, then the stage taking the rest. The list has a 13 muted lead line, 12 below it rows with a top rule on the list and a bottom rule on each row, row padding 12 by 8.
   - Stage: a 1px border, corner 6, the page colour, the demo centred in it, padding 32 by 64 (40 all round in Do and don't). The demo inside is a real piece.
   - Redline and tag: a 1px line with end ticks and a small tag with the measured number. Use the redline or tag code that exists if recon finds one. The tag is annotation, not UI.
   - Table: 13 text, 12 muted column heads, row rules, mono for tokens, classes and values, a muted group label row where the frame has one. The description column takes the slack. Below md a table scrolls in its own box (the Batch 33 pattern).
   - Do and don't: two equal figures, 24 apart. Each: a stage 288 tall, then 12, then a caption: a check icon and "Do" in medium, or an x icon and "Don't" in destructive-ink, then the sentence.
   - Rules: two columns, 24 apart, a top rule on the list and a bottom rule on each item, item padding 12 by 0, a mono 12 muted number in a 24 column, the sentence at 13 on 20.
   - "In the code" notes: the same list with letters a, b, c, d.
   - Foot: previous page left, next page right, as the frames show.
3. Remove the Batch 33 tile stage and the Batch 29 centring rule from Foundations pages only: a Foundations page starts at the top of the panel and is laid out by these parts.
4. Width: the page column is max-w-(--size-page), 1280. At a 1440 window it is 1054, as drawn. At 1920 it is 1280: the side list stays 320 and the stage takes the rest, two and three column rows stay equal columns, tables fill, strips of equal cells stay equal. Below md everything stacks, list above stage.
5. Leave the 12 existing pages building and routed. Commit. Build, restart 3410, check /foundations and one page load with no console errors.

## Sessions `colour` to `day-and-night`
One page each. For the page named:
1. Read NOTES.md, then that page's part of TEXT-1.md or TEXT-2.md, then crop and read its picture section by section.
2. Build the page with the shared parts, section by section, in the frame's order, with the frame's copy.
3. Rules for content:
   - Every demo is made of real pieces from src/components/ui (Button, Card, Field, Input, Select, Switch, Checkbox, Radio, Tabs, Dropdown Menu, Tooltip, Dialog, Slider, Avatar, Kbd and so on), in the state the frame shows. Never a drawn imitation. A "Don't" example may break a rule with local classes, since breaking it is the point.
   - Every number, hex, ratio and use count is read or computed at build time, the way the current pages do it through theme.ts, or counted from src at build time. Type no fact by hand. Where the frame's value and the code's value differ, the code wins: note each in NOTES.md.
   - Captions that claim something ("measured from the page", "read from the computed corner", "13 gaps, 7 of 11 steps, none off the scale") must be true. Redline numbers and corner tags are measured from the rendered demo, not typed. If a claim is false in the code, change the sentence to what is true and note it.
   - Hover: where a caption says "Hover a role", "Hover a step", "Hover a height" and so on, hovering or focusing a list row marks the matching parts of the demo, and the reverse. spacing-hover-8-day.png shows the look: the row takes the selected fill, its redlines and tags turn cobalt, the gaps it names get a cobalt tint, the rest stay grey. Keyboard focus does what hover does.
   - "Click to copy" uses the copy code the site already has.
   - "In the code" notes are findings about the code. Check each against the code now. Keep the true ones, drop the false ones, note which.
   - Icons page: keep the existing icon browser's search and copy; restyle it to the frame. Icon names stay at text-xs.
   - Known since the frames were drawn: --size-row is 28; the radius tokens read --radius; the Layout page exists. TEXT files already carry these.
4. Check your page before committing: lint and type check clean, the page loads at /foundations/<slug> with no console errors in Day and Night, nothing scrolls sideways at 1920, 1440, 820 and 390. Take Day and Night shots at 1920 by 1080 and 1440 by 900 (full page) into screenshots/batch34/shots with the Batch 33 tools, look at them beside the frame crops, and fix what differs. Night comes from the roles: never write a Night colour.
5. Commit, append to NOTES.md, stop.

## Session `finish`
1. `npm run check:merge -- 3410` on a fresh build. Fix what it finds in Foundations code. If a block baseline moved, something outside Foundations changed: find it and undo it.
2. Load every route as Batch 33's check 3 did. All 200, no console errors.
3. The guardrail diff. Print it in the report.
4. Write docs/briefs/REPORT-batch34.md: first line PASSED or FAILED. Then "For Rui to check": the 12 pages in order, each with its link http://localhost:3410/foundations/<slug>, one line on what to look at, and its shot names. Then "Differs from the frame": every difference, page by page, from NOTES.md. Then "Facts the code corrected". Then "Calls": anything that needed a decision, with the option taken and the other option. Keep it short and plain.
5. One dated line at the top of CHANGELOG.md. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch34/. Leave 3410 running on the final build.

## Do NOT
- Do not change a piece, a token or the shell to make a page match. Note it instead.
- Do not add a type size, a spacing value in brackets or a colour in brackets. Stock Tailwind steps and the theme's tokens only. The redline tag keeps whatever size the existing code gives it.
- Do not decide the open design questions. They are Rui's: whether 13 on 20 becomes a named reading step, whether 32 and 48 join the spacing scale, whether tags go to 10px. Build as drawn within the rules above and list these under Calls.
- Do not invent copy. If text is missing from the TEXT files, read it from the picture and mark it in NOTES.md for checking.
- Do not centre a page or a short page in the panel. Content starts at the top.

## Common pitfalls
- The pictures include the shell. The page starts under the header, at the title.
- Uses counted at build time must not count the Foundations pages' own class strings shown as text.
- Hover marking must not move layout: tone and colour only.
- A demo pinned to Night or Day uses .dark or .light on its box, as the Day and Night page explains.
- Long mono strings (shadow values, class lists) wrap or scroll inside their cell; they never widen the page.

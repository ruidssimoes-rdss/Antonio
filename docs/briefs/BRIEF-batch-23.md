# Batch 23: Card rebuild and demo section titles

Status: brief, written by Claude, 30 Nov 2026. This is the Card and titles brief. Branch batch-23 in worktree Antonio-w23, off batch-21 (Batch 21 is finished and committed). The worktree and node_modules already exist. Serve on :3340.

## Goal
The Card matches Rui's Figma redesign: one left edge, even padding, no grey title band, no grey footer strip. The demo section titles on every library piece page read clearly as headings, with even spacing. One template fix, 110 pages.

Figma (reference only, you may not have the tool): https://www.figma.com/design/PBpgfP359nOBMaILVp1FGg/Ant%C3%B3nio-direction?node-id=21-5 . The spec below is complete without it. The blue labels in that file were only markers for "new", not a style.

Before you start: use the premium-ui skill. Read António's CLAUDE.md, CHANGELOG.md and src/app/globals.css. Theme first: edit the Card component only where the theme cannot do it. No literal colours, radii or type values; use António variables and tokens.

## 0. Recon (read-only, no writes)
Report first, then continue to step 1 unless something contradicts this brief (then stop and report):
1. Where the Card lives (component file, its parts, its look props or variants) and where its demos live (the piece's demo file and the library page template that renders demo titles such as "No footer", "Range", "Looks and slots").
2. What causes today's grey title band and the grey footer strip with its top border: theme variable, or classes in the component. Say which.
3. Every consumer of Card (pieces, blocks, library pages). List them. They all change look with this brief, so they all get checked in step 3.
4. How earlier worktrees serve their build (look at package.json scripts and /tmp/w21-server.log). Use the same, with the server note under Do NOT.
5. Whether the Card page route is /library/card or something else. Give the full localhost link once the server is up.

## 1. Implementation

### A. Worktree
You are already in Antonio-w23 on branch batch-23, off batch-21. Do not create another worktree or branch.

### B. Card, the spec
Keep the component API and the look names (default, plain, icon, media). Change the styling and structure only. Write whole files, no patches.

Rules for all looks:
- One left edge. Title, subtitle, description and footer buttons all start at the same x. Nothing is indented relative to the others.
- No tinted band behind the title. No tinted footer strip. No top border on the footer. The footer is just a row inside the card's padding.
- Padding is the same on all four sides. Figma shows 20px plus the hairline border; use the António spacing step that equals 20px.
- Blocks stack with the same 20px step between them (header to description, description to footer, media to header). Title to description is the tight gap António already uses between a title and its text.
- Radius and border come from the António card tokens, unchanged.

Looks (measurements are Figma references; map to António steps, introduce no arbitrary values):

| Look | Structure |
|---|---|
| A Default | Header: title left, empty. Description under the title. Footer row: primary button fills the row, a 28px square icon button (ellipsis) sits on its right. |
| B Plain | Title and description only. No footer, no actions. |
| C Icon | Header: title with a muted subtitle stacked under it on the left; a 44px square tile (muted background, António radius, 16px icon centred) on the right, top aligned. Description below. Footer: one full width primary button. |
| D Media | Image inset inside the padding, 112px high, António radius, full content width. Then title, description, footer with one full width primary button. |
| E Plain with media | Same as D without the footer. |
| With action and footer (large demo) | Header: title left, 28px square ellipsis icon button right. Description under. Footer row: 28px square icon button (eye) on the left, primary button fills the rest. |

The footer accepts any children; button order in the row is the consumer's choice (A has the icon button last, the large demo has it first). Do not hard code the order.

Icons: iconmcp only (ellipsis, eye, waves for the C tile). Reuse what the current demos already use if it came from iconmcp. If iconmcp is not connected, stop and say so.

### C. Card demos
Replace the Card demo set with exactly: "With action and footer" (large, 400 wide), A Default, B Plain, C Icon (each 300 wide), D Media, E Plain with media (each 400 wide). Delete the "No footer" row of three cards and the single Bookings card, and delete the "Looks and slots: A default, B plain, ..." intro line. Keep the existing demo copy (Maré 2.4, Ericeira Saturday, Swell 1.2 m offshore) and the existing dithered image for D and E.

### D. Demo section titles (library page template)
One change in the library page template, so every piece page gets it:
- Title text one step larger than the body text and in the full foreground colour (today they are small and muted). Medium weight.
- One consistent gap above every title and one consistent gap below it, the same on every demo block on every page. Today the gap above is uneven (tight after a card, wide at the start of a block). The gap above a title is larger than the gap below it, so a title belongs to the demo under it.
- No other change to the template.

### E. Housekeeping
Add a CHANGELOG.md entry. Write the report to docs/briefs/REPORT-batch23.md. Update claude/STATUS.md only if the repo has that file.

## 2. Do NOT
- Do not merge, push, deploy or touch any remote. Do not use git push, git merge or git remote.
- Do not rename Card parts, props or looks, and do not change any other piece's own code. Consumers may only change by inheriting the new Card look.
- Do not add dependencies, icon packages, new tokens or literal values. If a needed token is missing, stop and report.
- Do not add one-sided borders or accent bars.
- Do not use em or en dashes in code comments, copy or docs.
- Do not touch Batch 21's files beyond what the Card and the page template require.
- Server note: start servers with `nohup <command> > /tmp/w23-server.log 2>&1 &!` on port 3340. macOS has no setsid. If the dev or start command from recon needs a build first, run the build in the foreground, then start the server.

## 3. Verification checklist
- [ ] Type check and lint pass; build is clean. Run `npm run check:merge -- 3340` if it applies as it did for Batch 21.
- [ ] Card page: all six demos render in light and dark. Never pure black in dark.
- [ ] Left edges line up in every look (title, subtitle, description, buttons). Check by measuring in the browser, not by eye.
- [ ] No grey title band, no footer strip, no footer top border anywhere.
- [ ] Every consumer from recon (blocks and pieces that use Card) still renders, nothing clipped or misaligned, light and dark.
- [ ] Section titles: check at least five piece pages, including Card, Slider ("Range"), Toast, Table and one block page. Same gaps above and below on every one.
- [ ] Search (the command palette) still opens and its results are unaffected.
- [ ] Server is up on :3340 and serves the Card page.
- [ ] Screenshots of the Card page (all six demos, Day and Night) and of the five title pages go in screenshots/batch23.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Title and description misaligned by about 10px | Inner wrapper still has its own padding or a tinted band's inset | Remove the wrapper padding, one padding on the Card root only |
| Footer still looks like a strip in dark | Footer uses a muted background token | Remove the background, not just the border |
| Media image touches the border | Image kept a negative margin | Inset it inside the card padding |
| Titles changed on some pages only | Title style lives in a piece demo, not the template | Move it to the template, remove the per-piece override |
| Dev server dies when the run ends | Started with setsid or without nohup | Use nohup with &! |

## 5. Report back
Commit on batch-23. Then write a short card for Rui in the report:
1. Full clickable localhost links on :3340: the Card page, and the five title pages you checked.
2. Per look (With action and footer, A to E): one line on what changed from before. Pick by letter where there is a real choice, with your pick.
3. Files changed, anything skipped or uncertain, any consumer that looks different in a way Rui should decide on.

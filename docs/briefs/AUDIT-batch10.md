# Audit: Batch 10, foundations, second pass

Branch batch-10, 29 Nov 2026. Everything Batch 07, 08 and 09 added or changed, checked against CLAUDE.md, globals.css and Rui's four Blocks habits: the registry and brand files (scripts/registry.mjs, scripts/brand.css, docs/brand.md), Get started, /llms.txt and the .md pages, App Shell, Brand Mark, Text, the Table and Data Table options, Page Header's section size, Empty's edge, Password Input's label, the Blocks section (overview, block pages, stage, previews), the five blocks, and the new checks (the blocks rule in check-rules.mjs, the API snapshot, check-blocks.mjs). Then the first audit's 40 Look items, one by one.

Measured on the production build at port 3300 in Chromium: 158 pages (every Library, Foundations, Motion and Blocks page, each block's preview and its states, the App Shell, Brand Mark, Text and Table previews, the overviews, / and /get-started) in Day and Night at 1440 and 390: 632 runs, all 200, no console errors, no sideways scroll. App Shell and the blocks were also driven by keyboard and opened (panel, takeover, menu, folded sidebar, phone sheets) in Day and Night, and the layout measured at 1920.

Same classes as the first audit. **Rule**: the rules already decide the fix, and nothing visible changes or the change only restores the rule. **Look**: the fix changes how something looks or behaves, so Rui decides. "Stock" means shadcn's own code. "Old n" points at the first audit's item n (docs/briefs/AUDIT-batch06.md).

Scripts and raw results sit in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch10/: scan10.py with probe.js (every page: status, console errors, contrast, Night ceiling, unnamed controls, copy, motion on load and resize, overflow) and scan-1440-390.json with summary.txt; interact10.py and interact.json (App Shell and the blocks: keyboard, open panel, takeover, menu, folded sidebar, phone sheets, reduced motion, the 1920 layout); panel10.py, esc10.py and panel.json (the right panel from the keyboard); contrast-tokens.mjs and contrast-tokens.json (every token pair); row-focus-day.png, row-focus-night.png and layout-1920-*.png.

## 1. Raw values
1. src/app/globals.css: unchanged since the first audit; no new token, no new raw value in any new piece or block (the rules check reads 289 files clean). Nothing to fix.
2. scripts/brand.css:16 to 36: the brand starter writes António's own values a second time as fallbacks (`#353535`, `#fcfcfb`, `#e2e2e1`, `#bebebd`, `#1f1f1e`, both cobalt oklch values). If globals.css changes one, brand.css keeps the old one and an app that imports it silently drifts; the rules check does not read scripts/. Fix: registry.mjs (which already reads both files) stops the build when a fallback no longer matches globals.css. Nothing visible changes. **Rule**
3. scripts/check-rules.mjs:39 to 43: five new colour allowlist entries, all example text (the starter brand.css on Get started, the Night ceiling written in /llms.txt). No fix. **Rule (kept, allowlisted)**
4. src/app/blocks/stage.tsx:304 `h-[max(560px,calc(100dvh-208px))]`, stage.tsx:350 `max-h-[560px]`, blocks/page.tsx:20 and get-started/page.tsx:68 `max-w-[calc(1280px+3rem)]` (the Library's own width): sizes in brackets, the same family as old 22. No fix now; part of a size token pass. **Look (old 22)**
5. src/components/ui/brand-mark.tsx:11, 12: `rounded-md` at 32 and `rounded-lg` at 40 are both 6px (the theme sets lg to 6), the control corner. On the radius scale. Nothing to fix.

## 2. Night ceiling and pure black
6. Night ceiling (scan): no page added since the first audit has a colour over antonio 300. The only hits are the first audit's (code colours on /library/code-block, the Day samples on /foundations/colour and /foundations/day-and-night, the sidebar labels rounding up by one, old 24 to 26) and one more of the same rounding kind on /library/context-meter. Nothing new to fix.
7. App Shell below 1024 (sidebar) and below 768 (right panel) opens Sheets, so the Sheet's `bg-black/10` scrim (old 27) now shows in every app block on a phone or tablet. **Look (old 27)**
8. Block pages show the block's file in a Code Block with no code colours at all: every character is the foreground (#e2e2e1 in Night, measured on /blocks/sign-in), so old 24 and 57 do not reach them. Nothing to fix for the ceiling.

## 3. Weights and fonts
9. Every new piece and block: weights 400 and 500 only (Page Header's section title, Text, App Shell's bar title, Get started's steps). Inter for text, Geist Mono only in code. Nothing to fix.

## 4. Motion
10. src/components/ui/sidebar.tsx:230 and 247 (the `collapsible="icon"` branch, which App Shell uses): with reduced motion on, folding the App Shell sidebar with Cmd+B still animates its width over 200ms (measured: sidebar-gap and sidebar-container width transitions running). The rule says reduced motion turns it off; the offcanvas branch two lines up already has `motion-reduce:transition-none`. Fix: the same on the icon branch. Normal motion unchanged. **Rule**
11. The same fold runs 200ms on a linear curve with motion on (measured), so App Shell and the four app blocks carry old 37. **Look (old 37)**
12. src/components/ui/app-shell.tsx:309 to 311: the skip link slides down 48px into view on focus, in 150 on Button's `transition-all` (measured: translate, outline and shadow all animating). It is a focus cue that travels, where the rule keeps one moving highlight per control and 300 for anything that travels. Reduced motion already makes it jump. Fix: it appears in place (a fade in 150, or at once). **Look**
13. src/components/ui/app-shell.tsx:411: the takeover fades in (150, drum curve, right) but disappears at once on close; the right panel comes and goes with no fade at all. The rule gives overlays leaving 100 on the even curve. Fix: the takeover fades out in 100; the panel fades its content in 150 and out in 100, or both stay as they are. **Look**
14. src/app/blocks/stage.tsx:324: the stage frame's fade rides on its width transition, so it fades in over 300 on the even curve (measured on load). Content arriving is 150 on the drum curve; the width change stays 300 even. Fix: opacity 150 drum, width 300 even. **Rule**
15. src/app/blocks/overview.tsx:65: block miniatures fade in over 150 on the even curve (measured on load). Arriving takes the drum curve. Fix: `ease-drum`, same 150. **Rule**
16. Both fades run once on load, when a frame has painted: a fade instead of a blank flash, nothing travels. Dashboard header's chart has no load animation; its Rolling Counter and the Segmented Control's highlight move only when the range changes (measured). The Data Table row hover still fades its colour with reduced motion on, which the rule allows (colour only). Nothing to fix.
17. On load and on resize (scan): new pages run only the frame fades (items 14 and 15) and the code blocks' scroll fades settling once, as before. Nothing else moves.

## 5. Contrast (measured, WCAG AA)
18. Night muted text on #353535 at 4.45 (old 54) now reaches App Shell: the count on the active nav item ("104" on Bookings) in all four app blocks and the phone sheet, and the field name in Filter Bar chips ("Status:") in Table with filters and Empty states. **Look (old 54)**
19. Day success on the background at 3.93 (old 51) shows in Dashboard header: Stat Card's "Up" on Average group. **Look (old 51)**
20. Destructive text on its tint (old 52) shows in Settings, Danger zone: "Hold to delete school" at 3.87 Day, 4.24 Night. **Look (old 52)**
21. With the brand layer, --cobalt follows --brand (scripts/brand.css), so in an app old 51's cobalt figure becomes the brand's own, and the brand.css checklist (4.5:1 on the background) already covers it. Nothing to fix.
22. Every other text on the new pages passes (scan, 1440 and 390, Day and Night). The other contrast hits in the scan are the first audit's, on the same pages: the Command and Combobox placeholders (old 58), Night muted text in Table's selected rows (old 54) and the like.
23. Passing, for the record: Brand Mark (Primary foreground on Primary) 11.95 Day and 12.73 Night; Text and Page Header descriptions (muted on background) 5.35 and 5.99; App Shell's account detail and bar title on the sidebar and background pass; Sign in's field error passes; every Get started and /llms.txt link passes.

## 6. Keyboard and focus
24. src/components/ui/data-table.tsx:705 to 726: rows with `onRowClick` take focus, but show the browser's own faint outline (style auto, 1px, the field focus grey at 50 percent, about 1.7:1 Day and 1.9:1 Night; row-focus-day.png) instead of Focus E. Batch 08's report says Focus E; the measure says not, because Focus E's selector in globals.css lists buttons, links and marks only. Fix: Focus E on focusable table rows (1.5px solid --ring), in that selector. **Rule**
25. src/components/ui/app-shell.tsx:303 and 403 to 425: the takeover says `aria-modal`, but Tab leaves it. Shift+Tab from its first field reaches "Skip to main content", and Tab past its last field falls to the page and then the skip link (measured, Day and Night). Only the SidebarProvider is inert, not the skip link beside it. Fix: the skip link is inert too while the takeover is open, and Tab wraps inside the takeover. **Rule**
26. src/components/ui/action-bar.tsx (used as Settings' save bar, settings.tsx:305): its X is named "Clear selection" (measured) in a bar with no selection, where it does what Discard does. Batch 08 listed the duplicate. Fix: Action Bar takes the X's name as a prop, or a save variant with no X. **Look**
27. src/components/blocks/settings.tsx:285: Danger zone's heading is a FieldLabel (a `<label>`) that labels nothing. Field already has FieldTitle for a title with no control. Fix: FieldTitle, then the visual check confirms nothing moved (FieldTitle drops `leading-snug`; if a pixel moves, it becomes Look). **Rule**
28. Clickable Data Table rows have no pointer cursor and no cue beyond the row hover (Batch 08's Look, still open). **Look**
29. Passing (interact.json, panel.json): the first Tab is the skip link and Enter lands on main; Enter on a row opens the right panel with focus on its title, Esc and Close both give focus back to the row; the takeover opens with focus inside and Esc gives it back to New booking; Cmd+B folds the sidebar; on a phone the sidebar Sheet takes focus and Esc gives it back to the toggle; folded nav items keep their names; Sign in's wrong password sets `aria-invalid` and points at its error; block pages show Focus E at all 16 stops walked and Option with the arrows moves to the next block. No unnamed controls on any new page (scan).

## 7. Icons
30. Every new icon is vendored in src/components/icons.tsx from iconmcp (waves, log out, credit card, layout header sidebar, brand, pilcrow and the stage's icons); no lucide import, no inline SVG in any new file. Nothing to fix.

## 8. Copy
31. src/app/llms.txt/route.ts:13, 49 and src/app/get-started/page.tsx:73, 74: /llms.txt and Get started name outside tools (Next.js, Tailwind CSS, shadcn, Base UI, iconmcp). Batch 07 decided installs cannot be explained without them; CLAUDE.md still says never name outside libraries. Fix: write the exception into CLAUDE.md (install instructions only), or drop the names. **Look**
32. src/app/blocks/prompt.ts:7: a block's Copy prompt ends with "no new colours, sizes or radii", the Blocks page says "no new colours, sizes, radii, shadows or motion", /llms.txt gives the four habits. Fix: one wording, and the block prompt names the habits. **Look**
33. src/app/get-started/install.ts:4: every command on Get started, in /llms.txt, the .md pages and Copy prompt points at http://localhost:3270, so they are right only while the site runs there (this audit ran at 3300). Batch 07's call until there is a domain. No fix now. **Look**
34. src/components/blocks/sign-in.tsx:164: the reset form keeps an empty Text (its live region) before the link is sent, so "Back to sign in" sits one 24px gap lower than in the other two forms until something is sent. Fix: the live region takes no space while empty. **Look**
35. src/app/md/markdown.ts:1, 2: the comment says the .md pages are Library, Foundations and Motion; Blocks are in too. Fix: the comment. **Rule**
36. Scan, every page: no em or en dashes, no personal pronouns. Outside names only on Get started (item 31) and in code samples (React in import lines). All block content sits in the Maré world.

## 9. Code health
37. `npm run build`, `npm run lint` (ESLint and the rules check), `npx tsc --noEmit` and `npm run check:blocks -- 3300` (22 shots match) all clean on the branch, unchanged.
38. Unused (knip): nothing new in our own code beyond types exported for apps (App Shell's types, SignInState, EmptyStatesState: a block's public API, keep). src/app/blocks/blocks.tsx `BlockProps` is site only. Fix: drop the export keyword. **Rule**
39. src/components/ui/data-table.tsx:599, 677, 740: Data Table's own header rows still carry `hover:bg-transparent`, which Table now does for every header row (Batch 09 left it). Fix: remove the three; nothing changes. **Rule**
40. The rules check's blocks rule (scripts/check-rules.mjs:197 to 231) reads `className` only. A block could pass a look through `style={{...}}`, through a chart's own props (Dashboard header's `radius={4}` and `fill`, Batch 09's note) or through a bare `<h2>` or `<p>`, which would take the browser's own size and weight 700 and slip past the weight rule. None does today. Fix: the rule also fails on `style` attributes and on bare text elements in blocks, with chart props allowlisted by name. **Look**
41. Habit 4 depends on remembering: check-blocks runs neither in the build nor in lint (it needs a running site), and it shoots 1440 only, so App Shell's phone and tablet Sheets have no baseline. Fix: add a 390 shot per block, and run it as a step after `next start` in a pre-merge script. **Look**
42. Each app block repeats the same nav sections and account menu (dashboard-header.tsx, empty-states.tsx, settings.tsx, table-with-filters.tsx). A block is one installable file by design, so the copies are the price of that. No fix. **Look (leave)**

## 10. Consistency
43. Hover fills (old 83) now count six: `hover:bg-muted` 18, `hover:bg-muted/50` 6, `hover:bg-sidebar-accent` 5 (App Shell's account button and the stock sidebar), `hover:bg-selected` 2, `hover:bg-accent` 1, `hover:bg-popover-accent` 1. **Look (old 83)**
44. src/components/ui/app-shell.tsx:157 to 161: the account button at the foot is hand-made (rounded, sidebar hover), close to the Sidebar's own large menu button (Batch 09's note). Fix: the Sidebar's menu button, size lg. **Look**
45. Layout: on piece, Foundations, Motion and block pages at 1920 the page column starts at 451px and the header's brand at 320, 131px apart, and the right edges differ the same way (1731 against 1600). The header centres in the window; the page centres in the space right of the 262px sidebar. Overview pages (Library, Foundations, Motion, Blocks, Get started) line up. **Look (in LOOKS-for-Rui.md)**
46. Block pages follow piece pages: the same title row ("name / description"), the same Previous and Next links, the same section sidebar with New marks. Nothing to fix.

## 11. Rui's four Blocks habits
47. Habit 1, pieces imported, never pasted: every import in the five blocks comes from @/components/ui, @/components/icons, react or recharts (rules check). One pattern is assembled by hand in three blocks: the label inside a field (InputGroup, a block-start addon, a Label), as Sign in's `LabelInside` helper (sign-in.tsx:30), twice in Settings (settings.tsx:182 to 200) and in the takeover of Table with filters (table-with-filters.tsx:239 to 244). Password Input already takes `label`. Fix: Input Group (or a labelled input piece) takes `label`, and the blocks pass it. **Look**
48. Habit 2, no one-off styling: the rules check passes, but two looks still live in blocks as layout classes. table-with-filters.tsx:130 right-aligns the price cell itself, because Data Table's `align: "end"` aligns only the header. empty-states.tsx:104, 113 pad the first column (`pl-4`) to sit inside the bordered Table, which Data Table does for itself. Fix: Data Table aligns cells by `align`; Table `bordered` insets its first and last cells. **Look**
49. Habit 3, stable APIs: docs/api-snapshot.json holds 113 files; the build regenerated it with no change. Batch 09 proved it fails on a rename. Nothing to fix.
50. Habit 4, a quick visual check: 22 shots match at port 3300. Its gaps are item 41.

## 12. The first audit's 40 Look items, again
None was fixed between the audits: globals.css and every file they name are unchanged, except where noted. "Reach" means the same issue now shows in more places.

| Old | What | Now |
|---|---|---|
| 9 | Slider thumb 5px | Still true (slider.tsx:454, slide-to-confirm.tsx:213, image-compare.tsx:126, miniatures.tsx:2863, 2928; lines moved). |
| 10 | Tile wells 10px | Still true (tile.tsx:35, 61). Blocks overview tiles use the same Tile. Reach: /blocks. |
| 11 | Landing panel 14px | Still true. |
| 13 | Small text 12.8px | Still true (button.tsx:25, toggle.tsx:18, calendar.tsx:93, 102). |
| 14 | Questionnaire 10px | Still true. |
| 15 | Display sizes | Still true. |
| 16 | Tinted bubble | Still true. |
| 17 | 5 percent hover written five times | Still true, same five places. |
| 22 | Sizes in brackets | Still true; item 4 adds four. |
| 24 | Code theme over the ceiling in Night | Still true (/library/code-block, measured). Block pages show uncoloured code (item 8). |
| 27 | Pure black scrims | Still true. Reach: App Shell's Sheets (item 7). |
| 28 | Pure black shadows | Still true (globals.css:236, 287, 288). |
| 30 | Geist Mono for code | Still true. |
| 36 | Dialog opens in 100 | Still true. |
| 37 | 200ms and linear | Still true; sidebar lines moved to 230, 247, 306, 401, 404, 428. Reach: App Shell (item 11). |
| 38 | Landing drum 700 | Still true. |
| 39 | Navigation Menu 350 | Still true. |
| 40 | Drawer 450 and its curves | Still true. |
| 41 | Message Scroller's curves | Still true. |
| 42 | Switch 320 | Still true. Reach: Settings' Notifications. |
| 43 | Reveal on ease-in-out | Still true. |
| 47 | Drawer slides with reduced motion | Still true. |
| 48 | Drum rolls on load | Still true: transform, filter and opacity running right after load on /motion/drum (scan). |
| 51 | Day status colours | Still true, same figures. Reach: Dashboard header (item 19). |
| 52 | Red on its tint | Still true. Reach: Settings (item 20). |
| 53 | Red at reduced strength | Still true. |
| 54 | Night muted on #353535 | Still true. Reach: App Shell nav count, Filter Bar chips in two blocks (item 18). |
| 55 | Inactive tabs | Still true. |
| 56 | Trace | Still true. |
| 57 | Code red in Day | Still true. |
| 58 | Placeholders | Still true. |
| 59 | Disabled controls | Still true (exempt). |
| 60 | Control edges | Still true, same figures. |
| 61 | Chart ramp | Still true. Dashboard header uses --chart-3 only, which passes. |
| 71 | "the Mac's setting" | Still true (motion.tsx:433, 446). |
| 72 | Timings table says ease-in-out | Changed in part: the Day and Night row is right (the reveal does run on ease-in-out, old 43); the Code panel and Sidebar give back rows are still wrong (timings.tsx:12, 21). |
| 79 | Unused exports in our code | Still true, same four. |
| 81 | Reduced motion read in two places | Still true. |
| 83 | Hover fills | Changed: six fills now (item 43). |
| 84 | Overlay timings | Still true; App Shell adds two more (item 13). |

## Counts
Rule to fix: 2, 10, 14, 15, 24, 25, 27, 35, 38, 39 (10). Rule kept: 3 (1). New Look: 12, 13, 26, 28, 31 to 34, 40 to 42, 44, 45, 47, 48 (15). Look that carry an old item further: 4, 7, 11, 18 to 20, 43 (7). The first audit's 40 Look items: all still open (item 12's table). The rest are checks that passed.

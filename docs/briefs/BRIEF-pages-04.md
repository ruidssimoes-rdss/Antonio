# Pages 04: Menu B, Slider C, Foundations B (branch `pages-04`)

Before anything: read CLAUDE.md, CHANGELOG.md and src/app/globals.css in /Volumes/Rui-Storage/Projects/Antonio, and docs/briefs/REPORT-pages-03.md. Use the premium-ui skill. Colour, radius, type and spacing come from António's variables and components. Literal values are allowed only where section 1.1 adds theme variables to globals.css. Icons come only from src/components/icons.tsx (see the last point of 1.1). Never read the archived Soma folder. Commit messages stay plain: no Co-Authored-By, session or "Generated with" lines.

Design references, Figma file gllRfilaqkgvVeCmv8WoNx, page 22:2 (Rui picked these on 27 Nov):
- Menu B: node 63:2 (Library filter and the Token options action menu, Day and Night).
- Slider C, ticks only while sliding: node 71:2. The earlier C with the ruler always on is 68:2 (not picked).
- Foundations B: node 74:2 (the index, then the Colour page). The content of every foundation page is drawn section by section in node 72:2 (Foundations A): take each page's content from its section there, laid out in the B page shell.
If the Figma MCP is connected, look at all four with get_screenshot first. If not, build from this brief alone.

## Goal
Menus become António paper with grey-fill selection, group icons and key caps. The Slider becomes a fader with a ruler that only shows while sliding, with the one spring in António. Foundations becomes an index of twelve plates, each opening its own page in the piece-page layout, with every value read from the theme.

## 0. Recon (read-only, no writes)
- From main (expect head 2808c38, tree clean apart from this brief), run `git switch -c pages-04`. Report the head commit.
- Report: every file that imports from src/components/ui/dropdown-menu.tsx, context-menu.tsx, menubar.tsx, select.tsx and combobox.tsx; the item, label, separator and shortcut classes in those files; how Kbd is built.
- Report: src/components/ui/slider.tsx today; every file that renders `<Slider`; the Slider demo's rows.
- Report: what src/app/foundations/page.tsx renders and how readTheme() reads globals.css; where the header's Library and Foundations dock decides which segment is active; what isPiecePage() in src/components/site-header-bar.tsx is used for.
- Report whether `motion` or `framer-motion` is installed (expected: neither).
- Continue to step 1 unless recon contradicts this brief. In that case stop and report.

## 1. Implementation

### 1.1 Theme (globals.css) and icons
Add these to `:root, .light` and `.dark`, and wire each into `@theme inline` the way the existing tokens are, so `bg-popover-accent`, `bg-popover-selected`, `border-popover-border`, `bg-range`, `shadow-paper` and `shadow-thumb` work:

| Variable | Day | Night | Use |
|---|---|---|---|
| --popover (change Night only) | stays #fcfcfb | #2b2b2b (950) | Paper surface for menus, select lists, popovers, dialogs |
| --popover-border | #e2e2e1 (300) | #40403f (875) | Paper edge |
| --popover-accent | #f5f5f4 (150) | #353535 (900) | Row hover inside paper |
| --popover-selected | #efefee (200) | #40403f (875) | Chosen row inside paper |
| --paper-shadow (as --shadow-paper) | `0 1px 2px rgb(53 53 53 / 6%), 0 10px 28px -8px rgb(53 53 53 / 16%)` | `0 1px 2px rgb(0 0 0 / 30%), 0 12px 32px -8px rgb(0 0 0 / 55%)` | Menus, select lists |
| --thumb-shadow (as --shadow-thumb) | `0 0 0 0.5px rgb(0 0 0 / 10%), 0 1px 2px rgb(0 0 0 / 12%), 0 3px 8px rgb(0 0 0 / 10%)` | `0 0 0 0.5px rgb(0 0 0 / 40%), 0 1px 2px rgb(0 0 0 / 40%), 0 3px 8px rgb(0 0 0 / 35%)` | Slider thumb |
| --range | #353535 (900) | #bebebd (450) | Filled part of the Slider |

- Add the antonio scale as variables in `:root` only (mode independent): `--antonio-50: #fcfcfb` through `--antonio-990: #191918`, all 23 steps exactly as the comment block lists them. Change the comment to say the scale lives in these variables. The Foundations Colour page reads them.
- Add a "Paper" line to the comment block: menus and select lists sit on --popover with the --popover-border edge and the paper shadow; rows inside use --popover-accent on hover and --popover-selected when chosen.
- Every new Night value respects the Night ceiling (nothing lighter than #e2e2e1).
- CLAUDE.md: add one rule line: "Motion: fades and short transitions only, no springs. The one exception is the Slider (thumb spring, swaying value tag, rubber stretch past the ends). Reduced motion turns all of it off."
- icons.tsx: nothing new is expected. This brief uses only icons that exist (ButtonIcon, TextInputIcon, PopoverIcon, BreadcrumbIcon, LayoutCardsIcon, CircleAlertIcon, MessagesIcon, LayoutSplitIcon, LibraryIcon, PencilIcon, CopyIcon, EyeIcon, SunIcon, MoonIcon, MonitorIcon, TrashIcon, LayersIcon, ArrowUpRightIcon). If recon finds any of these missing, get it from iconmcp at 16 grid and add it; if iconmcp is not connected, stop and say so.

### 1.2 Menu B (dropdown-menu.tsx, context-menu.tsx, menubar.tsx)
Same look in all three:
- **Paper:** content and sub content use `bg-popover`, a 1px `border-popover-border` (replace the ring), `rounded-xl` (12), `p-1.5` (6), `shadow-paper`. Keep the existing open and close animation classes. Default min width 256 (`min-w-64`) unless a caller sets a width.
- **Label:** `text-xs text-muted-foreground`, 26 tall, 8px left padding.
- **Rows** (item, checkbox item, radio item, sub trigger): 30 tall, `rounded-md`, 8px side padding, 10px gap, `text-sm`. A leading icon is 14px (`size-3.5`) in `text-muted-foreground`. Hover and keyboard highlight: `bg-popover-accent`. Remove every `focus:bg-accent` in these files.
- **Radio item:** no indicator at all. The checked row gets `bg-popover-selected`, `font-medium`, and its leading icon in `text-foreground`. Delete the CheckIcon indicator.
- **Checkbox item:** no tick. At the right end, a static small Switch drawn exactly like António's Switch at size sm (same classes, `aria-hidden`, not focusable), on when checked. The row stays the one control.
- **Trailing text** (a count, a value): right aligned, `text-muted-foreground`, `tabular-nums`, via `ml-auto`.
- **Shortcut:** DropdownMenuShortcut (and the context and menubar ones) becomes a `ml-auto flex gap-0.5` holder for António Kbd key caps. Callers pass one Kbd per key.
- **Separator:** 1px `bg-popover-border`, `-mx-1.5 my-1`.
- **Destructive:** text and icon in the destructive token; hover `bg-destructive/10` (Night `/20`).
- **Select and Combobox popups:** give their list container the same paper (surface, edge, radius 12, padding 6, shadow) and their rows the same 30 height, padding, hover and chosen fills. Keep each one's own mark. Nothing else in those files changes.

### 1.3 Library filter (src/app/library/overview.tsx, pieces.tsx)
- In pieces.tsx export a map from each group to its icon: Actions ButtonIcon, Inputs TextInputIcon, Overlays PopoverIcon, Navigation BreadcrumbIcon, Display LayoutCardsIcon, Feedback CircleAlertIcon, Conversation MessagesIcon, Layout LayoutSplitIcon. All Types uses LibraryIcon.
- The filter menu: width 256; a "Type" label at the top; "All Types" row; a separator; then the eight groups. Each row: its icon, its name, its count at the right. The chosen row shows as Menu B's checked radio row. The trigger button does not change.

### 1.4 Menu demo (src/app/library/demos/menu.tsx)
Rebuild the Dropdown Menu row as Rui's frame: trigger "Token options" (secondary button). Content: label "Token"; Rename (PencilIcon, keys ⌘ R); Duplicate (CopyIcon, keys ⌘ D); separator; "Show in Library" checkbox item (EyeIcon, on); separator; label "Theme"; radio group Day (SunIcon, checked), Night (MoonIcon), Both (MonitorIcon); separator; Delete (TrashIcon, keys ⌘ ⌫, destructive). Update the piece's `code` string in pieces.tsx to match. Check the context-menu and menubar demos still read well and adjust only their markup if they relied on the old tick.

### 1.5 Slider C (src/components/ui/slider.tsx)
Rebuild on the existing `@base-ui/react/slider` primitive. Credit the source in a comment at the top of the file: motion idea from the Elastic Slider by Elia Kuratli, Arc (uiarc.dev/components/elastic-slider), MIT licence. Add a "Credits" section to README.md with the same line.

Props on top of the primitive's: `label?: string`, `marks?: { value: number; label: string }[]`, `format?: (value: number) => string`, `showValue?: boolean` (default true).

Horizontal, one thumb (the main case):
- **Label row** (when `label` is set): label at left in `text-sm`, 12px above the control row.
- **Control row:** the track, then 16px gap, then a value box 44 wide, 28 tall, `rounded-md`, `bg-secondary`, `text-sm tabular-nums`, centred, showing `format(value)` or the mark label when on a mark.
- **Track:** 4px tall, `rounded-full`, `bg-track`; the fill in `bg-range` from the start to the thumb's centre.
- **Thumb:** 14 wide, 22 tall, `rounded-[5px]`, `bg-background` in Day and `bg-foreground` in Night, `shadow-thumb`, with a 1px by 8px grip line centred in the control-edge token. Hit area at least 28 by 28.
- **Ruler** (under the track, 4px gap): 21 ticks at every 5 percent, or one tick per mark when `marks` is set. Ticks are 1px wide. Minor ticks 4px in the control-edge token; ticks at 0, 25, 50, 75 and 100 percent (or every mark) 7px in the muted text token. While sliding, the tick nearest the thumb grows to 14px in the foreground token and its two neighbours to 10px in the muted text token, graded like Scroll Progress.
- **Ticks only while sliding:** the ruler is hidden at rest. It fades in (150ms) when the thumb is pressed or a key changes the value, and fades out (300ms) 800ms after the last change, the same timings as Scroll Progress. Mark labels stay visible at rest.
- **Mark labels:** under the ruler, `text-xs`, muted text token, centred on their tick; the current one in the foreground token.
- **Held:** the thumb springs to 18 by 26. A value tag floats 6px above the thumb: 22 tall, 8px side padding, `rounded-md`, `bg-primary text-primary-foreground text-xs font-medium tabular-nums`. The tag tilts with drag speed, up to 8 degrees either way, and springs back to upright when the thumb stops.
- **Marks act as detents:** on release the value snaps to the nearest mark and the thumb gives a small pop (scale 1.08 back to 1).
- **Past the ends:** dragging beyond either end stretches the track up to 12px further with growing resistance (square root falloff) and thins it to 3px; on release it springs back.
- **Springs:** no new packages. Write one small requestAnimationFrame spring helper inside slider.tsx (stiff, quick to settle, about 250ms, no visible wobble on the thumb; one soft overshoot on the rubber snap back). These are the only springs in António.
- **Keyboard:** keep the primitive's arrows, Shift+arrows (large step 10), PageUp, PageDown, Home, End. Keyboard changes show the ruler but not the tag.
- **Reduced motion:** no springs, no stretch, no tilt, the ruler shows and hides with no fade.
- **Two thumbs:** same look, the value box shows "20 to 80" (no dash). The ruler grades around the thumb being moved.
- **Vertical:** keep it working with the new track, fill and thumb (thumb turned 90 degrees). No ruler, no tag, no value box.
- **Disabled:** 50 percent opacity, no hover.

Slider demo (src/app/library/demos/slider.tsx), rows: "Volume" at 64; "Text size" with marks XS, S, M, L, XL at 0, 25, 50, 75, 100, on M; "Brightness" at 100; a range 20 to 80; disabled; vertical. Update the piece's `code` string to match.

### 1.6 Foundations B (/foundations)
Twelve foundations, in this order, with these slugs, sidebar names and one-line whys (site copy, no personal pronouns, no dashes):
1. colour, Colour: "One warm grey scale, 50 to 990. Every token is a step on it; red is the only hue."
2. type, Type: "Inter, two sizes, two weights. Nothing else in app UI."
3. size, Size: "Four control heights. 28 is the default for buttons, fields and selects."
4. corners, Corners: "Three radii. Outer corner equals inner corner plus padding."
5. spacing, Spacing: "A short scale, so gaps repeat and pages line up."
6. states, States: "Tone shifts only, no edges or rings, except keyboard focus."
7. focus, Focus: "Keyboard only, never after a click."
8. marks, Marks: "One solid square mark, one ring, one Switch."
9. icons, Icons: "iconmcp only, 16 grid, strokes always 1px."
10. elevation, Elevation: "Flat by default. Paper for things that float."
11. motion, Motion: "Short fades. Springs on the Slider only."
12. day-and-night, Day and Night: "Night is never brighter than 300."

Put the list in a new src/app/foundations/foundations.tsx: `{ slug, name, why, Art, Specimen, code }`, the same shape idea as pieces.tsx.

**Index (/foundations, node 74:2 top):** no sidebar, the Library overview's shell (max 1280, centred, 40px top padding, PageScrollProgress). Title row "Foundations" in `text-sm font-medium`. 40px below, a grid of 12 tiles: four columns (three below 1024, two below 640), 20px column gap, 32px row gap. Each tile is one link to /foundations/<slug>: a plate 150 tall, `rounded-xl`, `bg-accent`, with its Art centred; 10px below, the name in `text-sm font-medium`; under it the why in `text-sm text-muted-foreground`. Hover and keyboard focus as the Library grid plates (inset 1px edge in the foreground token at 15 percent, ArrowUpRightIcon at the right end of the name row). Art, as drawn in 74:2, built from real António pieces where there is one: Colour, the 23 steps as a band; Type, "Aa" at 40px weight 500; Size, four blocks 20, 24, 28, 32 tall; Corners, a 12 radius card holding a 6 radius row; Spacing, bars 4 to 40 wide; States, Primary buttons at rest, hover and disabled; Focus, a field with label inside in its typing state; Marks, Checkbox on, Radio on, Switch on; Icons, five icons at 20px; Elevation, a flat card under a paper card; Motion, a single eased curve line; Day and Night, a Day half and a Night half.

**Foundation pages (/foundations/<slug>, node 74:2 bottom):** the piece-page layout. Reuse the Library's shell, sidebar, PieceView title row and Workbench rather than copying them: make LibraryShell and LibrarySidebar take their links and an aria label so both sections use them, and give /foundations a layout that passes the twelve links (Overview first, to /foundations). Title row "Name / why". The Workbench stage holds the Specimen; its code panel shows `code`. Previous and Next walk the twelve, with the same Option + arrow keys. The header dock shows Foundations as active on every /foundations route; isPiecePage (or its equivalent) must treat /foundations/<slug> like a piece page wherever the sidebar or header depends on it.

**Specimens:** take the content of each from its section in node 72:2. Read every value from the theme at build time (extend readTheme(), it already reads globals.css), so the pages never go stale:
- Colour: the 23 step band from the `--antonio-*` variables with step and hex under each, a line marking the Night ceiling at 300; then a roles table (Role with its token name under it in mono, Day value and step, Night value and step, Used for) for: Text --foreground, Muted text --muted-foreground, Background --background, Primary --primary, On primary --primary-foreground, Secondary --secondary, Hover --muted, Selected --selected, Border --border, Control edge --control-edge, Field focus --field-focus, Track --track, Paper edge --popover-border, Destructive --destructive. Steps are found by matching each hex to the scale. `code`: the colour tokens of `:root, .light` and `.dark` as written in globals.css.
- Type: Body 13/16 400, Medium 13/16 500, Small 12/16 400, Small medium 12/16 500, Display 32/40 500 (landing headline only); each row a sample line, its spec and its use. `code`: the text size variables.
- Size: Secondary buttons at xs, sm, default and lg with their heights, and a field with its label inside. `code`: the button size classes.
- Corners: 4, 6, 12 with uses (marks, Kbd, Switch knob; controls, rows, chips; cards, menus, dialogs) and the concentric demo (a 12 card, 6 padding, holding a 6 row). `code`: the radius variables.
- Spacing: 2, 4, 6, 8, 10, 12, 16, 20, 24, 40, 64 as bars with their number.
- States: the matrix of Primary, Secondary, Ghost, Outline, Destructive by Rest, Hover, Pressed, Focus, Disabled, drawn with real Buttons forced into each state (data attributes or a static class per state), plus a Rows line: rest, hover, selected.
- Focus: a field in its typing state; a button with the keyboard ring; the same button after a click, with nothing.
- Marks: Checkbox off and on, Radio off and on, Switch off and on, real components.
- Icons: twelve icons at 14, 16 and 24.
- Elevation: Flat (Card), Paper (the new paper surface and shadow), Overlay (the Dialog surface and shadow), each with its use.
- Motion: the timings in code today (overlays 100ms, hover and colour changes 150ms, ticks in 150ms, ticks out 300ms, the Slider spring) with a bar per timing and its use, and the line "Reduced motion: every fade becomes instant, the spring is off." Add a live Slider so the spring can be felt.
- Day and Night: the same small card in Day and in Night (text, muted text, Primary and Secondary), and the Night ceiling rule.
- Delete the old single foundations page content; nothing from it stays except readTheme().

Scope guard: touch only globals.css, CLAUDE.md, README.md (Credits), icons.tsx (only if recon finds an icon missing), dropdown-menu.tsx, context-menu.tsx, menubar.tsx, the list container and row classes in select.tsx and combobox.tsx, kbd.tsx only if the shortcut needs it, slider.tsx, the library overview, pieces.tsx (group icons and the two code strings), the menu, context menu, menubar and slider demos, LibraryShell, LibrarySidebar, the header's active-dock logic, and everything under src/app/foundations. Do not touch the landing, the workbench internals, or any other ui component.

## 2. Do NOT
- No new packages. No motion libraries.
- No springs anywhere but the Slider.
- No literal colours outside the globals.css additions in 1.1.
- No push, deploy or remote. No merge into main: that waits for Rui.
- No em or en dashes in copy, comments or docs. No personal pronouns in site copy.
- No new pages beyond /foundations and its twelve.

## 3. Verification
- `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean (apart from known stock errors, named).
- Restart the server: stop whatever is on port 3210, `rm -rf .next/cache`, build, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log 2>&1 &` and wait 8s.
- With Python Playwright, save to screenshots/ with prefix `pages04-`, at 1920 x 1080 unless stated, Day and Night for each:
  - /library with the filter menu open, the pointer on Overlays.
  - /library/menu with the Token options menu open, the pointer on Rename.
  - /library/context-menu and /library/menubar with their menus open.
  - /library/select with its list open.
  - /library/slider at rest; with the Volume thumb held mid drag (tag and ruler showing); the Text size slider at rest on M; the Brightness thumb pulled past the end.
  - /foundations (the index), and every one of the twelve foundation pages.
  - /foundations at 1440 x 900 and at 390 x 844.
- Check: no `CheckIcon` left in dropdown-menu, context-menu or menubar; menu rows are 30px tall; the chosen filter row has the popover-selected fill; ruler opacity is 0 at rest and 1 while held; with reduced motion emulated, no transform transitions run on the Slider; keyboard: arrows, Shift+arrows, Home and End move the Slider and show the ruler; all twelve foundation slugs render, Previous and Next wrap; the Colour table's Night values are none lighter than #e2e2e1; the Foundations dock segment is active on all /foundations routes.
- Run `/usr/bin/python3 screenshots/audit27/audit.py` and `python3 screenshots/audit27/summarise.py`; paste the summary into the report.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Menu row hover invisible in Night | Rows still use bg-accent, which equals the Night paper | Use bg-popover-accent |
| Checked radio row shows a tick and a fill | Old indicator kept | Delete the indicator; fill and weight only |
| Ruler flickers on every key press | Fade restarts on each change | Keep it shown while changes keep coming; start the 800ms idle timer on the last one |
| Thumb wobbles at rest after a drag | Spring underdamped | Raise damping on the thumb spring; only the rubber snap back may overshoot once |
| Value tag clipped at the top | Workbench stage padding | Leave room above the thumb in the slider's own box |
| Foundations pages lose the sidebar | isPiecePage only matches /library | Match /foundations/<slug> too, or pass the rule into the shell |
| Colour steps show "?" | Hex not matched to the scale | Compare lowercase hex against the --antonio-* values |

## 5. Report back
Write docs/briefs/REPORT-pages-04.md. Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Pages 04: Menu B, Slider C with ticks while sliding, Foundations as an index and twelve pages." Commit "Pages 04: Menu B, Slider C, Foundations B", then commit the brief and the report on their own. Report the files changed, the theme variables added, anything in 1.2 that did not apply cleanly to context-menu, menubar, select or combobox, how the spring helper is tuned, the screenshot paths, the audit summary, and anything uncertain.

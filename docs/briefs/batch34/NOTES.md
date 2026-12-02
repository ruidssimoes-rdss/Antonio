# Batch 34 notes

Each session adds a dated entry below: what was built, where the page differs from the frame and why, facts the code corrected.

## 2 Dec 2026, session setup

### Recon: how Foundations worked before this batch
- Routing: `src/app/foundations/page.tsx` is the index (one Tile per foundation, with its `Art` from art.tsx). `src/app/foundations/[slug]/page.tsx` serves the 12 pages from the list in `foundations.tsx` (slug, name, icon, why, Art, Specimen, code). `src/proxy.ts` 404s any `/foundations/<slug>` not in `src/routes.json` (written before every build by scripts/routes.mjs from the lists), so a test route must live outside `/foundations/<slug>`.
- Composition before: the slug page rendered the Library's `PieceView` (library/piece-view.tsx): PageActions (Copy prompt, Install in the top row), the `Workbench` stage (library/workbench.tsx: a toolbar with the preview widths and the Code popover, then the demos), Previous and Next. Each `*Specimen` in specimens.tsx was the stage content, built from `Row` tiles (library/demos/row.tsx).
- Batch 33 tile stage: Workbench sets `data-demo-stage`; inside it every `Row` becomes a tile (`in-data-[demo-stage]:` classes: border, corner 12, padding 16, name top left, demo 32 under it) and the stage itself is one tile when no Row is named (`not-has-[[data-slot=demo-row]]:` classes). It reached Foundations only through PieceView and Workbench.
- The centring rule (described as Batch 29 in the brief; the stage version came in 31b): Workbench's `flex flex-1 flex-col justify-center py-7` centres the demos top to bottom between the toolbar and Previous and Next, and the stage is `mx-auto w-fit min-w-[min(--spacing(180),100%)]`, so short content sits in the middle of the panel. Batch 29's own rule is App Shell's Strip (content centred under the top row while shorter); it never applied to the site's pages.
- Facts read at build time: `theme.ts` reads globals.css (Day `:root,\n.light`, Night `.dark`, the antonio scale in `:root`, the type steps in the first `@theme`, the named sizes in the second `@theme`, `@theme inline` for radius), button.tsx (the size and variant blocks: heights from `h-N`) and tailwindcss/theme.css (breakpoints). `pxOf` resolves px, rem, var() and calc() to px. `stepOf(hex)` names the scale step. Returns day, night, scale, type, radius, size, breakpoints, heights and code slices. `motion/source.ts` does the same for the Motion pages.
- Use counts: nothing counted uses in src before this batch (Batch 32 counted by hand for its report). Added `uses.ts`, see below.
- Redline or measuring code: none existed. The only in-browser measuring was colour-roles.tsx (contrast: a probe element in .light and .dark reads each token's computed colour, a 1 by 1 canvas flattens tints over the page, WCAG ratio). Batch 32 and 33 measured in Playwright scripts only (screenshots/batch33/tools). The Redline and Tag are new, in page-marks.tsx.
- Click to copy: `useCopied()` from `@/components/ui/copy-button` returns `{ copied, copy(value) }`; copy writes the clipboard and holds `copied` for 1.5s. icon-browser.tsx and PageActions use it; pair it with a polite sr-only live region, as both do.

### Built: the shared parts
`src/app/foundations/page-parts.tsx` (server safe):
- `FoundationPage`: the column, 40 between blocks.
- `PageHead({ title, intro, facts })`: h1 at text-heading (18/24) medium, intro 4 under at 13/20 quiet, max 520; facts as a `dl`, 24 apart, label 12 quiet over a mono 12 value 2 under. Row bottom aligned, stacked below md. The h1 is the page's only h1 (the old sr-only one is gone).
- `Section({ title, caption, className })`: head 13/20 medium left, caption 13/20 quiet right, body 16 under. Below md the caption goes under the title.
- `Lead`: running copy, 13/20 quiet.
- `Stage({ className })`: border, rounded-md (6), bg-background, centred, px-16 py-8 (px-6 below md), `overflow-x-auto` so a wide demo scrolls in it. Note: overflow also clips tags that sit outside the stage's padding; keep redline offsets inside 64 sideways and 32 up and down, or pass a bigger padding.
- `ListAndStage({ list })`: grid 320 then the stage, 24 apart; stacked below md, list first.
- `SideList({ lead })` with rows: `SideRow` (client, below) or any `li` with `sideRowClass` (rule under, px-2 py-3, 13/20). The colour frame's rows are 8 top and bottom: pass `className="py-2"`.
- Tables: `SpecTable({ columns: [{ label, align: "end", wide }] })` on the Table piece (its container already scrolls sideways; the table has min-w-160, so it scrolls in its own box under 640), `SpecGroup({ label, span })` the quiet group row, `SpecRow`, `SpecCell({ mono, wide, align })`. Heads 12 quiet regular, cells py-3 (rows 41, as drawn), the wide cell wraps.
- `DoDont({ doDemo, doText, dontDemo, dontText, stageClassName })`: two figures 24 apart, stage h-72 (288, the brief's number) and p-10; caption a check and "Do" medium, or an x and "Don't" in destructive-ink, then the sentence quiet. The frames draw these stages shorter (Colour 230, Corners 170): pass `stageClassName` (for example `h-auto` or `h-42`) where the frame differs, and note it.
- `Rules({ items })` and `CodeNotes({ items })`: two columns read across, rule on top of each column and under each item, py-3, mono 12 quiet number or letter in a 24 column, 8 gap, sentence 13/20.
- `PageFoot`: Previous left, Next right, as on piece pages. The slug route draws it; pages do not.

`src/app/foundations/page-marks.tsx` ("use client"):
- `MarkScope`: wrap a section (or the page) whose rows and demo mark each other. One mark on at a time.
- `SideRow({ mark, copy, className })`: an `li`, focusable; hover or focus turns its mark on (`data-on`, bg-selected). With `copy`, click or Enter copies via useCopied, `data-copied` for 1.5s, and a live region.
- `Marked({ mark, inline, className })`: wraps a part of the demo (mark can be a list); when on, a 1px cobalt outline 2 outside; hovering it turns its first mark on.
- `Measure({ gaps, readings })`: wraps the demo (w-fit) and draws, measured from the page, again on resize, font load and theme change:
  - gaps: `{ mark, from, to, axis: "y" | "x", fromEdge, toEdge, side, offset }`, from and to are CSS selectors inside the demo (put `data-*` attributes on the pieces). Default from's bottom (or right) to to's top (or left); `fromEdge: "start"` measures a padding (card top to title top). Draws the tint over the gap (cobalt 15 percent when on), a hairline lead to a redline with end ticks `offset` (24) beyond the demo box, and a Tag with the measured number (rounded to 0.1).
  - readings: `{ mark, of, read: "height" | "width" | "radius", place }`: a Tag beside the element with its measured height, width or computed corner.
- `Tag({ on })`: mono text-xs (12/16), border, rounded-xs, px-1; on: cobalt fill, background-coloured text. No tag size existed in the code, so it is the smallest stock step; 10px is Rui's open question (Calls).
- `useMark(keys)` for anything else that should take part.
- `NeighbourKeys`: Option with the arrows walks the order, kept from PieceView.
- Checked on a throwaway page (deleted before the commit): label to input read 8 and input to button 12, both equal to the DOM; a button's corner read 6; hovering a row lit the row, its tags and its Marked part; Tab to a row did the same; no console errors.

`src/app/foundations/uses.ts`: `countUses(/pattern/g, dirs?)` counts matches over every .ts and .tsx in src/components and src/app, leaving out src/app/foundations (so the pages' own class strings never count). `tokenUses("muted")` counts utility classes ending in the token name (bg-muted, hover:bg-muted/50; not muted-foreground) plus `var(--muted)`. The readdir calls carry `turbopackIgnore`, otherwise the build warns that it traces the whole project. Check each count's pattern against the frame's caption claim (for example "class and var() references in src/components and src/app").

### The route
`[slug]/page.tsx` no longer uses PieceView or Workbench: PageTransition, the column (`max-w-(--size-page)`, flex col, 40 gap, pt-4 so the h1 sits at 137 at 1440, the frame's 138), PageActions (Copy prompt and Install stay: the Spacing frame shows them), NeighbourKeys, then the page, then PageFoot. A `Foundation` entry takes an optional `Page` (the rebuilt page, head included); until a session sets it, the route shows `PageHead(name, why)` over the old `Specimen`, which now renders as bare previews (no tiles). Each page session: write the page component (a new file per page is fine, e.g. `colour-page.tsx`), set `Page` on its entry, and drop its old Specimen and any helper only it used. The last page session (or finish) removes `Specimen` and the fallback branch once all 12 have a Page.
Measured: column 1280 at 1920, 1054 at 1440, 662 at 820, 358 at 390; no sideways scroll at any of them. /foundations, /foundations/colour and /foundations/spacing load 200 in Day and Night with no console errors.

### Differs from the brief or frames, and why
- The Code popover and the preview widths (Workbench's toolbar) are gone from Foundations pages: the frames draw no toolbar, and the stage they lived on is removed. The code still goes out through Copy prompt.
- Do and don't stages are 288 by default per the brief; the frames draw them shorter (see above).

### Calls for the report
- Tag size: mono text-xs (12) for now; 10px is Rui's open question.
- Code popover dropped on Foundations pages (other option: keep a Code button in the top row beside Copy prompt).
- Do and don't stage height: the brief's 288 against the frames' 170 to 230.

### Tools
screenshots/batch34/tools/load.mjs: `node screenshots/batch34/tools/load.mjs /foundations/<slug> ...` loads each path at 1440 in Day and Night, prints status, console errors and sideways scroll, and saves a full page shot to screenshots/batch34/shots. Frame crops: `ffmpeg -loglevel error -y -i in.png -vf "crop=W:H:X:Y" out.png` works where the brief's `sips --cropOffset` returned the wrong region in this session.

## 2 Dec 2026, session colour

### Built
- `colour-page.tsx` (the page, set as `Page` on the colour entry), `colour-scale.tsx` (client: the scale strip, hover readout, click to copy), `colour-values.ts` (build time: each role's Day and Night value from globals.css, oklch converted to hex and var() followed; WCAG contrast with tints flattened over the page; the lightest Night role for the ceiling fact).
- Head facts all computed: Scale (steps in the antonio scale), Roles (rows in the Roles table), Night ceiling (the lightest Night role by luminance and its step: 300 #e2e2e1).
- In a real piece: the booking card from real pieces (Card, CardHeader, CardAction, Badge status looks, Item size xs in ItemGroup, Field, FieldLabel, Input, Button secondary and default). Each list row (SideRow) marks the parts painted with its role; hovering a part marks back. background and border mark the stage (it is bg-background with border-border); card the card; muted-foreground marks 5 parts. List lead counts computed from the list.
- Scale: 23 cells, a dot under a step a role sits on in the current mode (Day dots hide in Night, Night dots show). Hover or focus a step: the line under the strip names the roles on it in Day and in Night (fixed height, nothing moves). Click copies the hex (useCopied, live region).
- Roles: 38 rows in the frame's 6 groups, swatch (Day half pinned to .light, Night half to .dark, painted with the role), Day and Night values computed, uses counted.
- Contrast: 16 pairs computed at build time; level from the lower of Day and Night: AAA 7+, AA 4.5+, "3:1 for edges" for edges at 3+, Decorative for the divider. Badge tints at 10 percent in both modes (the status look's bg-*/10).
- Old ColourSpecimen and colour-roles.tsx removed; `stepOf` in theme.ts removed (only the old specimen used it).

### Differs from the frame, and why
- List rows show the current mode's hex (Night hex in Night); TEXT says Day hex. Identical in Day.
- The New tag: no piece has a cobalt look. Built as Badge (secondary) with local `bg-cobalt/10 text-cobalt`. See Calls.
- Booking rows: Item has no selected state; Casa do Rio carries `bg-selected` and Alfama Loft `bg-muted` (the hover shown still) as local classes on the Item.
- Don't card: the solid fills and the cobalt button use text-primary-foreground, since the rule check forbids text-white. In Night that text is dark, not white, so "white on cobalt" reads true in Day only.
- Do and don't stages: h-auto with the brief's 40 padding, 262 tall; the frame draws 230.
- Scale readout line: the frame has no hover state for it; the hover names the roles in the line under the strip.
- Table column widths approximate the frame (Day and Night start about 35 further right at 1440).
- Shared part fix (page-parts.tsx): the Do and Don't caption icon now sits on the first line (mt-1 self-start) instead of centring across two lines.

### Facts the code corrected
- Uses: different from every frame count (background 81 not 107, foreground 168 not 208, destructive 145 not 147, and so on). `tokenUses` in uses.ts was tightened: it now counts only colour utilities that name the token exactly (bg-, text-, border-, ring-, outline-, fill-, stroke- and the like) plus `(--token)` references, so bg-sidebar-ring no longer counts as ring. Later pages using tokenUses get the stricter count.
- Ratios are rounded down to 2 decimals (so none reads past a threshold it misses): 5.49 not 5.50, 12.26 not 12.27, 4.86 not 4.87 and similar 0.01 differences.
- Every Day and Night hex matches the frame.

### Calls for the report
- Cobalt New tag: add a cobalt tone to Badge (a piece change) or keep the local classes on this page.
- Ratios: round down (taken) or round to nearest as drawn.

## 2 Dec 2026, session type

### Built
- `type-page.tsx` (the page, set as `Page` on the type entry; also exports `typeSizeCount` for the index line), `type-values.ts` (build time: each style's size and line height from globals.css, or Tailwind's theme.css for text-base, text-xl and text-2xl; weight from Tailwind's weight table; faces, subsets and their theme token from layout.tsx and globals.css; weights in use from src; use counts), `type-copy.tsx` (client: a class in the Styles table, click copies it with useCopied, "Copied" sits in the same grid cell so nothing moves, live region).
- Head facts computed: Faces (the next/font faces in layout.tsx), Weights (400 plus every font-* weight utility in src: 400, 500), Body (text-sm: 13/16). Intro numbers computed too (the style count, the two app sizes, the weights).
- In a real piece: Card holding Page Header (title level 2, description), two stat cards made of Card size sm, CardTitle and Text (figure and default), and the Table piece with TruncateLine names, Badge status (success, warning) and secondary. Six SideRows mark the parts set in their style; hovering a part marks back; focus does what hover does (checked: Body lights 9 parts, Medium 5, Small medium 3, Figure 2). List lead counts computed from the list.
- Styles: 10 rows, name set in its own style, size, weight, class (click to copy), job, uses.
- Faces: two stage boxes; the mono sample line is `--size-row: ` read from the theme. Numbers: Text figure, proportional-nums against the default tabular-nums. Truncation: real TruncateLine, Truncate lines={2} (Show more appears, the text is longer), Tabs. Do and don't: Card, CardTitle, CardDescription, Button secondary and destructive; the Don't adds local weights, caps and italics.
- Old TypeSpecimen, typeSteps, typeSizeCount and the specimens helpers only it used (px, Block) removed.
- scripts/check-rules.mjs: one allowlist entry (rule weight, the `const dontLooks =` line in type-page.tsx) so the Don't card can show 600, 700 and 800. The check failed the build without it. See Calls.

### Differs from the frame, and why
- Class column: the classes that actually make each style. Heading is `text-heading font-medium`, Figure `text-2xl font-medium tabular-nums`, Display `text-display font-medium`, Display large `text-display-lg font-medium` (the frame drops font-medium on these, but their 500 weight comes from it; text-heading alone is 400). Class column widened to fit the Figure class on one line.
- Stat card labels (Revenue, Nights) are CardTitle, 13 at 500 in the text colour, as the Stat Card piece sets them; the frame draws them lighter.
- Table cells keep the Table piece's 8 side padding, so the columns sit 8 in from the card's content edge (the frame has them flush).
- Table head (Guest, Nights, Total) uses local `text-xs font-normal text-muted-foreground` on TableHead, the Small style the frame shows; the piece's own head is 13 at 500.
- One line, full text on hover: the Tooltip is not drawn open. TruncateLine has no open prop; the Tooltip appears on hover or focus of the cut line.
- Do and don't stages: h-64 (256) with the brief's 40 padding so the taller Don't card fits and both stages match; the frame draws 220.
- Faces boxes, Numbers boxes and Truncation boxes use the Stage part (border, corner 6) with content from the top left, as drawn.

### Facts the code corrected
- Uses (class strings in src, foundations left out; Small and Body count strings without font-medium, Small medium and Medium those with it): Small 95 (frame 137), Small medium 18 (19), Body 207 (314), Medium 63 (79), Title 18 (21), Heading 1 (2), Page title 6 (8), Figure 3 (5), Display 5 (8), Display large 0 (4). Heading and Display also count the form that spells the size out as a length var() of the token.
- tabular-nums: 60 uses, not 75. truncate: 57, not 58. font-mono: 8, not 15.
- font-mono is not in Kbd, and its 8 uses are code blocks, the copy field, a chart value, the questionnaire's key hint, the licences, the landing clock and the booking reference (twice). The Geist Mono line now reads "Code and tokens. 8 uses of font-mono: code blocks, the copy field, chart values, key hints, the licences, the clock and a booking reference." (frame: "Code, tokens and keyboard keys. 15 uses of font-mono, all in code blocks, Kbd and token labels.")
- Inter loads the `latin` subset only, so the Inter line reads "Latin, 400 and 500 only." (frame: "Latin and Latin extended"). The sample's ã ç é õ ü ß ø are all in Latin.
- Inter is loaded as the variable font, so 600, 700 and 800 are loaded (the Don't card renders them). The Don't sentence now ends "600, 700 and 800 are not part of the system." (frame: "are not loaded").
- truncate is not only on rows and names: also titles (Card, Page Header), breadcrumbs, the Date Picker's field value and Popup's button look. Button and Tabs themselves never truncate. The Tabs card reads "57 uses, on rows, names, titles and field values. Button and Tabs never cut their label." (frame: "58 uses, all on rows and names. Buttons and tabs keep their full label.")
- Display large: 0 uses outside the Foundations pages (its one use is the Foundations index's Aa). Job kept as "The one hero line"; Rui to judge.
- Display's job reads its letter spacing from the theme (-0.02em, matches).
- Every size and line height matches the frame.

### Calls for the report
- Don't card weights: allowlist the Don't line in check-rules.mjs (taken), or draw the Don't with sizes, caps and italics only and drop "four weights" from its sentence.
- Class column: the full classes that make each style (taken) or the frame's shorter ones.
- Display large with 0 uses: keep the step or retire it (a token question, not touched).

## 2 Dec 2026, session size

### Built
- `size-page.tsx` (the page, set as `Page` on the size entry), `size-values.ts` (build time: control heights from button.tsx through theme.ts, every --size token and its value from globals.css, uses from src, the hit area classes from checkbox.tsx and whether Switch and Radio carry the same), `size-hit.tsx` (client: a mark with its after: hit area measured from the page and outlined in cobalt dashes, the "seen" and "hit" numbers measured), `size-menu.tsx` (client: a menu drawn open with the menuPaper, menuLabel and menuRow classes dropdown-menu.tsx exports; a client file because a server component gets client references, not strings, for those constants).
- Head facts computed: Default (28, h-7), Heights (20, 24, 28, 32), Named (24 tokens: every `--size-*` in the sizes @theme). Intro's "Four" and "28" computed.
- In a real piece: real Button (xs, sm, default, lg), Input, Select, Button secondary with icon, Button ghost icon, the drawn open menu, Tabs, Switch, Checkbox. Every tag is a Measure reading (height) taken from the page: 20 24 28 32, six 28s, the menu row 28, Switch 18, Checkbox 16.
- Shared part change (page-marks.tsx): a Reading can take `byValue`: its mark is the number it reads, so every reading of the same number lights together (the frame has no side list; "Hover a height" means the tags and the controls). Hovering or focusing the measured element, or its tag, turns the mark on; the element takes the cobalt outline. Readings without byValue behave as before. Checked: hover the input lights the seven 28 parts (outline and tag each, 14 marks), focus the Checkbox lights its own 2.
- Control heights: four rows from button.tsx plus the 36, 40 row; uses count `h-N` classes (with any variant prefix, not h-7.5 or size-7) in src, Foundations left out.
- Named sizes: the 24 tokens in the frame's two groups, value from globals.css (calc and var followed), click to copy the token name (CopyClass from type-copy.tsx), uses: every `--size-x` reference in .ts and .tsx outside Foundations plus `var(--size-x)` in globals.css.
- Hit targets: Checkbox, Switch, icon Button (secondary), each measured. Density: the drawn menu twice, the second box with `--size-row: 26px` set inline on its wrapper (rows measure 28 and 26). Do and don't: Input, Select, Button at 28; the Don't has local h-8 on Input, Select size sm, local h-9 on Button.
- Old SizeSpecimen and its sizeBox removed from specimens.tsx.

### Differs from the frame, and why
- The open menu is drawn with the piece's exported classes, not an open Dropdown Menu: a real open menu floats in a portal over the page. Same as the Library miniatures.
- First stage: content from the left (justify-start), as drawn, not centred; padding 64 by 52.
- Do and don't stages: h-auto with the brief's 40 padding (Do 109, Don't 117 tall); the frame draws 121 and 101.
- Hit target boxes use border, corner 6 and padding 20 with an inner 72 tall box, measured from the frame.
- Tags are the shared 12px mono Tag; the frame's look smaller (the open 10px question).

### Facts the code corrected
- Hit areas: the after: insets sit on the padding box, inside the 1px border, so Checkbox is 38 by 30 hit (frame 40 by 32) and Switch 54 by 32 (frame 56 by 34). Both measured.
- h class uses: h-5 14 (frame 16), h-6 22 (23), h-7 55 (56), h-8 10 (13), h-9 4 (4), h-10 3 (4).
- "Not a control height. Avatars and tiles only." is false: h-9 is Data Table's head row, Inline Edit's title field, Navigation Menu's trigger and a Motion drawing; h-10 is Table's head, Stat Card's sparkline and a Motion drawing. The row now reads "Not a control height. Used by table heads, a sparkline and two drawings, and by two controls that break the rule: Navigation Menu's trigger and Inline Edit's title."
- Named size uses all differ from the frame (frame counts included Foundations): size-row 27 (32), size-row-label 1 (2), size-pill 5 (6), size-thumb 5 (6), size-tick 4 (5), size-step 2 (3), size-beak 7 (8), size-beak-tuck 7 (8), size-tooltip-y 2 (3), size-tooltip-y-stacked 2 (3), size-focus 14 (16), size-page 6 (8), size-page-gutters 2 (3), size-library-nav 0 (1), size-aside 3 (4), size-tile 1 (3), size-tile-lg 1 (2), size-stage 0 (1), size-stage-block 1 (2), size-stage-offset 1 (2), size-stage-min 0 (1), size-code-panel 0 (1), size-code-block 1 (2), size-breadcrumb-section 0 (1).
- Five tokens have no use left: size-library-nav, size-stage, size-stage-min, size-code-panel, size-breadcrumb-section. Their jobs are kept as written (the theme's comments); the 0 shows it.
- Every value, height and the 24 token count match the frame.

### Calls for the report
- Navigation Menu's trigger and Inline Edit's title are controls at 36 (h-9), outside the four heights: leave them, or bring them to 28 or 32 (a piece change, Rui's).
- Five unused size tokens: keep (tokens are never removed, taken) or mark them unused in globals.css.
- Hover on a page with no side list: the tags and the controls themselves are the hover targets (taken), or add a side list of the four heights.

## 2 Dec 2026, session corners

### Built
- `corners-page.tsx` (the page, set as `Page` on the corners entry), `corners-values.ts` (build time: every radius token as globals.css writes it and in px through theme.ts, the --radius source, rounded-full's value from Tailwind's own utilities, the min() clamps and what they resolve to, the menu's padding from menuPaper and the card's from --card-spacing, uses and the files each step is used in), `corners-menu.tsx` (client: the View menu, the Nesting menu and the Do and don't menus drawn open with the classes dropdown-menu.tsx exports, as the Size page does).
- Head facts and intro computed: Working (sm, md, xl: 4, 6, 12), Tokens (10 radius tokens in the theme, plus full). Rules 1, 2 and 4 and the Do and don't sentences read the same numbers.
- In a real piece: the drawn menu (label, two rows with a real Checkbox and Kbd, separator, Go to today with its Kbd), Input, Button, Checkbox, Kbd, Switch, Radio, Badge status success, Avatar, Card. Every tag is a Measure reading of the computed corner (12 6 6 6 4 4 6 full 6 full 12), checked equal to getComputedStyle. Hover or focus any piece or tag lights every corner of the same value (byValue, as on Size): the card lights the menu and the card, the Switch lights the five 6s.
- Every radius in the code: 11 rows, a top left corner drawn at each step, click to copy the token (CopyClass), px from the theme, uses counted. "Unused" (destructive ink) and "Not in components/ui" are computed from the counts.
- Nesting: three boxes. Box 1 tags measured: 12 outer and 6 inner (computed corners), 6 padding (a gap from inside the paper's border to the row). Box 2 the same menu with a local rounded-xl row. Box 3 a real Card around an Input. Captions read xl, md, the menu's p-1.5 and the card's p-5 from the code.
- Shared part changes (page-marks.tsx): a Reading can take `place: "corner"` (tag centred on the top left corner, as drawn) and `label` (text after the number: "12 outer"); a radius past 9999 reads "full"; a Gap can take `label` and `insideFrom` (measure from inside from's border, so a padding reads 6, not 7 with the 1px border). Existing readings are unchanged; Size, Type, Colour and the index load 200 with no console errors in Day and Night.
- Old CornersSpecimen removed from specimens.tsx with its two imports only it used (Badge, SearchInput).
- Check tool: screenshots/batch34/tools/corners.mjs.

### Differs from the frame, and why
- The menu's checkbox rows: a real Checkbox before the label and a Kbd after it, as drawn. The shipped Dropdown Menu checkbox item shows a switch mark on the right instead, so "as shipped" is true of the corners, not of that row's anatomy. See Calls.
- The Nesting padding tag sits under the left padding (a 6px redline from the paper's inner edge to the row), not centred under the menu; the measured gap is the left padding. Box 1's menu is 200 wide and shifted left, so its tags fit inside the box.
- Do and don't stages h-42 (168, the frame's 169) with the brief's 40 padding.
- Table rows 45 tall as drawn (corner cell py-2); the px column is 64 wide to fit "infinite".
- Tags are the shared 12px mono Tag (the open 10px question).

### Facts the code corrected
- Uses (rounded classes naming the step, with side and variant prefixes, plus rounded-[...] classes that read the token; Foundations left out): sm 24 (frame 29), md 114 (111: 104 rounded-md plus the 10 min() clamps), xl 68 (74), 2xl 1 (2), full 47 (62). xs 9, thumb 5, lg 104, panel 1, 3xl 0, 4xl 0 match.
- rounded-full is `calc(infinity * 1px)` in Tailwind 4.3, not 9999: the px cell reads "infinite" (the computed corner is 33554400px in Chromium). The table row keeps the token "rounded-full".
- 2xl: one use, in the Library miniatures; the scratch page is gone. Where reads "Library miniatures only" (frame: "and one scratch page only"); note d reads "2xl appears only in the Library miniatures."
- Note c: the 10 clamps are not all on Button: Button xs and sm (4, in button.tsx), Toggle (1), Toggle Group (2), Select (1), Native Select (1) and the header tabs (1). Reads "Small controls clamp with rounded-[min(var(--radius-md),10px)] and 12px, 10 places: Button xs and sm, Toggle, Toggle Group, Select, Native Select and the header tabs. Both resolve to 6, so the clamp does nothing today." (frame: "Button xs and sm clamp with ...").
- Note a: true (md, lg and panel are var(--radius)); the frame's picture adds "since Batch 32", TEXT does not, TEXT kept. Note b: true (md, lg, panel, xl and 4xl read --radius; 0.375rem). Note d: true for 3xl and 4xl.
- Every px value, the 10 token count and 4, 6, 12 match the frame.

### Calls for the report
- Menu checkbox rows: leading Checkbox as drawn (taken), or the shipped switch mark on the right.
- 3xl and 4xl unused, 2xl in one miniature: keep (tokens are never removed, taken) or retire them (a token change, Rui's).
- --radius-lg and --radius-md are one value under two names (note a): leave, or fold one into the other (a piece and token change, Rui's).

## 2 Dec 2026, session spacing

### Built
- `spacing-page.tsx` (the page, set as `Page` and `Specimen` on the spacing entry), `spacing-values.ts` (build time: the base from Tailwind's `--spacing` in theme.css, each step's px as class number times base, uses of each step in src/components (gap, padding, margin and space classes with any prefix, plus `--spacing(n)`), the four pieces in src/components/ui that use it most, the rhythm places checked against their files, FieldLegend's bottom margin read from field.tsx, uses of an off scale step for the Don't sentence, and the Copy prompt code), `spacing-demo.tsx` (client: the scale strip and readout, the Notifications card and its list, the rhythm stage, the Do and don't cards).
- Head facts computed: Base 4px, Steps 11 (the page's list), Class "gap-2 is 8px". Intro's 4px computed.
- Scale: 11 cells (bar as wide as the step, px, mono class number, job). Hover or focus a cell: the cell takes the selected fill, its bar turns cobalt, every gap of that size on the page lights (card, rhythm, both lists), and the line under the strip becomes the readout (job, `--spacing(n)`, the four pieces that use the step most, uses in src/components). Click copies `gap-n` (useCopied, live region, the readout's first item reads "Copied gap-n").
- In a real piece: Card (Header, Title, Description, Content, Footer), FieldGroup, Field, FieldLabel, Input, Select, Field horizontal with FieldContent, FieldDescription and Switch, Button secondary and default. 13 gaps measured from the page: 20 4 20 8 10 12 8 12 2 20 6 20 20. The list is built from the measurements (one row per size, jobs, places), and so is the lead ("13 gaps, 7 of 11 steps, none off the scale."). Every gap's mark is its px, so the 8 row, the 8 step and the 8 redlines light together, as in spacing-hover-8-day.png.
- Vertical rhythm: Account heading, FieldSet Profile (FieldLegend, FieldGroup gap-3 with two Fields), FieldSet Sessions (Item outline), the Billing section at 40 percent. 7 gaps measured: 24 6 8 12 24 6 40.
- Do and don't: Card around FieldGroup gap-3 (20, 8, 12 measured); the Don't puts a p-4 wrapper inside the card, gap-4.5 between fields and gap-3.5 in each Field (36, 14, 18 measured, destructive ink, the 36 and 18 tinted as drawn).
- Shared part changes (page-marks.tsx, all additive, earlier pages unchanged and loading clean in Day and Night): a Gap can take `byValue` (its mark is the measured px), `side: "inline"` for x (the redline in the gap itself, the tag left of the demo), `tone: "destructive"`, `tinted` (the tint always shown), `toContent` (measure to an element's content edge, so an input's padding reads), `job` (passed out); `Measure` takes `onMeasure` (every gap's mark, value and job after each measure); `useMarkOn()` returns the mark that is on; `Tag` takes `tone`. Fixed the tag placement for `side: "start"` (no page used it): the tag now sits beyond the redline, not across its lead.
- Old SpacingSpecimen and its `spaces` list removed from specimens.tsx; the hand typed spacingCode in foundations.tsx replaced by `spacingCode()` from the steps (it listed 32 and left out 64).
- Check tool: screenshots/batch34/tools/spacing.mjs.

### Differs from the frame, and why
- Names: the TEXT's "Rui Simões" and "rui@antonio.design" are Rui's own name; the global rule says the placeholder person is Tomás Amaro, never Rui's name. Name field reads Tomás Amaro, the email tomas@mare.pt (the Maré world).
- Hover readout: only the 8 step's readout is drawn, with a longer job ("Label to control, button to button in a dialog") that TEXT does not carry. Every step's readout uses its TEXT job; the pieces and uses are computed.
- Hover: the frame fades the redlines that are not on; the brief says the rest stay grey, so they stay grey.
- The Button to button tag sits just under the buttons and touches the card's bottom edge (the frame's sits the same way, a few px higher).
- The scale strip is 11 cells from xl (1280 window) up; below it 6, 4 and 2 a row, so the cells keep room for "64px 16".
- Field to field in the card is 12 because FieldGroup carries `gap-3`, as the Settings block ships it; FieldGroup's own gap is 20. The caption's "as shipped" holds for the pieces; the 12 is the Settings block's override.
- Phone: the card shrinks to fit, the right hand tags run past the stage edge and scroll inside the stage; the page does not scroll sideways.

### Facts the code corrected
- Legend to its fields is 6, not 16: a legend is not a flex item of its fieldset, so FieldSet's gap-4 never reaches it; the space is FieldLegend's own `mb-1.5`. The row reads "6 Legend to its fields, mb-1.5 on FieldLegend" (frame: "16, gap-4 in FieldSet"), the redlines read 6 (frame 16), and the caption adds "The legend's 6 breaks it." since the levels no longer step down in order.
- The Don't's 36 is not unused: step 9 has 4 uses (Combobox twice, Nav Item's pl-9, the landing drum). The sentence reads "which only 4 other places use" (frame: "which nothing else uses").
- Step 2 uses in src/components: 172 (frame 177). Top pieces for step 2: Sidebar, Input group, Item, App shell (frame: Field, Label, Dialog footer, Page header actions).
- Every card gap, the 13 gaps and 7 of 11 steps match the frame. The other rhythm places (gap-10 in Pricing, Steps, Footer; gap-6 in App Shell; gap-3 in Settings; gap-2 in Field) are true.

### Calls for the report
- Legend spacing: leave FieldLegend at mb-1.5 (6, taken) or give it 16 so the rhythm steps down (a piece change, Rui's).
- What a scale click copies: `gap-n` (taken), or `--spacing(n)` as the readout shows.
- Names in the Do and don't and the card: Tomás Amaro and tomas@mare.pt (taken, per the global rule) or the frame's.
- The open questions stand: 32 and 48 are not on the page's scale (32 has no cell; the Steps fact counts the page's list, since the code allows any half step).

## 2 Dec 2026, session layout

### Built
- `layout-page.tsx` (the page, set as `Page` and `Specimen` on the layout entry), `layout-values.ts` (build time: the shell's class strings from site-shell.tsx and the page column's from the Foundations route, the px they make (4 a step), the panel at 1440 and the window the cap binds from, breakpoints and container sizes from Tailwind's theme.css, uses counted in src), `layout-shell.tsx` rewritten (client: `ShellMap`, the old App Shell drawings are gone with the old LayoutSpecimen and its breakpointUse list).
- Head facts computed: Page 1280 (--size-page), Gutters "16, 40 from md" (px-4, md:px-10), Sidebar "256 from lg" (lg:w-64). Intro's 1280 computed.
- The shell: list lead and rows computed (at 1440: panel 1136, cap from a 1666 window; p 12, gap 24; 256; 1136, r 6; pt 40, pb 15; pt 24, pb 40; 40 a side; max 1280). The map measures this page's own shell (sidebar, panel, header, scroll area and its padding, page column) and draws it to scale, again on resize, sidebar fold and theme change. Tags are measured: 12, 256, 24, 40, 40, plus "max 1280" from the token. At 820 the sidebar tag reads 28 (the rail); at 390 there is no sidebar and the gutters read 16. Hover or focus a row lights its region (and its tags); hovering a region lights its row. Checked: Gutters lights 2 regions and 2 tags, focus on Sidebar lights its region, hovering the page region lights the Page row.
- Regions: 7 rows, class strings read from the files, click to copy (CopyClass from type-copy.tsx), jobs with computed numbers.
- Breakpoints: a ruler from 0 to the cap plus 64 with ticks at the five breakpoints and the cap; the table with uses; the container query row computed (sizes, containers, uses).
- Other widths: 6 rows, widths and classes read (section-header.tsx for Blocks, App Shell's content cn(), the site's Sheet), uses counted.
- Do and don't: the Text piece (strong title, default paragraph); Do in max-w-sm, Don't across the stage.
- In the code: a and c checked true; b false, rewritten (below). Rules as TEXT, rule 2's numbers computed.
- Check tool: screenshots/batch34/tools/layout.mjs (status, errors, sideways scroll at 4 widths in Day and Night, window shots and full page shots at 1920 and 1440, list, tables, hover and focus, characters per line in Do and don't).

### Differs from the frame, and why
- Caption: "at half size" is not true and cannot be: half of a 1440 window is 720, wider than the stage beside a 320 list (the frame's own drawing is 0.46). The map is to scale, at most half (0.45 at 1440). Caption reads "This page, to scale, measured from the shell in site-shell.tsx. Hover a region."
- The map draws the window as it is, height included, so the full page shots (the tool grows the window to the page's height) show a very tall map. The `layout-<width>-<mode>-window.png` shots show it as a visitor sees it.
- Map look: border only, no shadow; the sidebar's bars sit centred, as the site nav does (frame: high); the page column is a dashed outline from the content's top padding down, with three bars for its head (frame: bars, then a solid box lower down). The gap tag (24) ends at the panel's edge and the left gutter's (40) starts inside it, on one line, as drawn.
- The list's values are the 1440 values the lead names; only the map follows the window.
- Regions' Classes: the classes that size, space or shape each region (display hidden and block, width, height, max width, padding, margin, gap, corner, plain border), read from the file; colour, position, overflow and motion are left out. So Shell reads "h-dvh w-full md:gap-6 md:p-3" (frame "relative isolate flex h-dvh md:gap-6 md:p-3"), Sidebar "hidden h-full md:block md:w-7 lg:w-64", Content adds "pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]", Page "mx-auto w-full max-w-(--size-page) gap-10 pt-4" (the Foundations route's column), Gutter "px-4 md:px-10" (frame "md:px-10"). Blocks shows the full section string "mx-auto w-full max-w-6xl px-6 py-16 md:py-24"; Phone nav "Sheet w-72 p-3 pt-[calc(--spacing(3)+env(safe-area-inset-top))]".
- Region names are medium, as in Other widths (TEXT marks only the latter).
- Do and don't: the paragraph is the Text piece at its own 13 on 16 (frame 20). Stages h-auto, content top left, the brief's 40 padding. Do's column measures 63 characters a line (max-w-sm). At 1440 the Don't stage is only 433 inside, so its lines are also about 63 characters and the two look alike; the contrast shows from wider windows (see Calls).
- Foot reads "Spacing" on the left (the code's order); the frame says Corners.

### Facts the code corrected
- Breakpoint uses (sm: and max-sm: as class prefixes, Foundations left out): sm 39 (frame 51), md 91 (102), lg 23 (29), xl 0 (1), 2xl 0.
- xl: "One use, a label in the site header" is false: no xl: class outside the Foundations pages (the only use is the Spacing page's scale strip). The row reads "No uses", as 2xl does.
- Container queries: @sm/ @md/ @lg/ @2xl/, 384, 448, 512, 672 (frame: @md/ @2xl/, 448, 672), on Field group, Page header, Stepper and Stage bar (the Blocks stage). Card header is a named container that nothing queries (frame named it). 42 uses, as drawn.
- Other widths uses: App Shell aside 2 (frame 4), Library nav 0 (1), Phone nav 2 (1: App Shell's phone Sheet has the same classes). Site pages 6 and Blocks 7 match (Site pages counts the Foundations route's own column, a real use).
- Note b: there is no Library nav any more and --size-library-nav has no use. Reads "One nav width: the site sidebar is lg:w-64, 256. --size-library-nav, 262, is left from the old Library nav and nothing uses it." (frame: "Two nav widths: ... the Library nav is --size-library-nav, 262."). Notes a and c are true.
- Every px value matches the frame: 1136, 1666, 1280, 12, 24, 256, 28, 6, 40, 15, 24, 16, 11, 1152, 360, 262, 288.

### Calls for the report
- Do and don't at 1440 look alike (the stage is narrower than a long line): keep the two figures side by side (taken), or stack them full width on this page so the Don't truly runs the panel.
- The intro says md is the one breakpoint that changes the shell; lg also widens the sidebar to 256. Rui's copy, kept.
- --size-library-nav is unused: keep (tokens are never removed, taken) or retire it (a token change, Rui's).
- Regions' classes: the sizing and spacing classes only (taken), or each region's full class string.

## 2 Dec 2026, session states

### Built
- `states-page.tsx` (the page, set as `Page` and `Specimen` on the states entry), `states-values.ts` (build time: Button's disabled opacity and pressed class, bg-tint-*'s mix from globals.css, Primary's hover fade, Toggle's pressed fill, Input's invalid ring width and strengths, Field Error's colour, Input's disabled fill, which pieces carry aria-busy and read-only, uses counted in src), `states-grid.tsx` (client: the bordered state grid, one row per piece, rules between rows).
- Head facts: Hover "one tone step", Selected "--selected", Disabled 50 (read from button.tsx).
- Buttons, Fields, and Tabs, links, rows and switches: every cell a real piece (Button, Spinner, Input, Select, Field Description, Field Error, Tabs, Link, Nav Item, Switch). Hover and Pressed set data-hover (the theme's hover variant matches it), Pressed adds translate-y-px; Loading is aria-busy with a Spinner before the label.
- Column marks: the three grids share one MarkScope; hovering or focusing a column head (focusable), or hovering a cell, lights that state's cells down the page with the cobalt outline (Hover lights 9 cells, Disabled 12, checked). Tone and colour only.
- How each state is made: 8 rows, classes click to copy (CopyClass), sentences built from the values above, uses counted.
- Do and don't: Nav Items in a column (Do: Lisbon active, Porto with the muted fill shown still; Don't: local bg-primary on Lisbon, a local 1px edge on Porto).
- Old StatesSpecimen and its variants list removed from specimens.tsx (keyboardRing stays, Focus uses it).
- Check tool: screenshots/batch34/tools/states.mjs. Shots: states-1920-day, states-1920-night, states-1440-day, states-1440-night.

### Differs from the frame, and why
- Focus cells: keyboard focus cannot be held on a still page, so the Focus cells carry local classes: the outline the unlayered Focus E rule draws (`outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid`) on buttons, tabs, links, rows and switches, and `border-ring ring-3` (the halo comes from the global field rule) on Input and Select. The outline is clearer than the frame draws it.
- The focused Input has no caret: a caret only shows in a really focused field.
- Read-only: local `border-transparent bg-muted` on Input and Select trigger, the frame's proposal (no style exists).
- Link has no selected or disabled look: Selected is local `font-medium no-underline` with aria-current, Disabled local `opacity-50` with aria-disabled.
- Nav Item takes hover from its list's fluid hover and has no disabled look: Hover is local `bg-muted`, Disabled local `opacity-50` with aria-disabled. Same for Porto in the Do figure.
- Switch hover in the code is a 1.035 scale, not a darker track as drawn; the cell shows the code's hover.
- The invalid message is Field Error, which is text-destructive, not destructive-ink as drawn: brighter red.
- Pressed class column shows the class as written in button.tsx, `active:not-aria-[haspopup]:translate-y-px` (frame "active: translate-y-px"); the column is wider for it.
- Do and don't stages h-auto with the brief's 40 padding (169 tall; frame 153).
- Foot reads "Layout" on the left (the code's order); the frame says Spacing.

### Facts the code corrected
- Uses (the class shown, in src/components and src/app, Foundations left out): Hover 29 (hover:bg-muted 24 plus hover:bg-tint-* 5; frame 124), Pressed 1 (Button only; frame 37), Selected 32 (33), Focus 92 (95), Disabled 37 (125), Invalid 29 (113), Loading 2 (2), Read-only 2 (9).
- Hover: Primary does not mix with bg-tint-*, it fades to 80 percent. Reads "One step of tone. Filled pieces mix 5% toward foreground with bg-tint-*; Primary fades to 80%."
- Disabled: "Nothing else changes" is false for fields: Input also takes bg-input/50 (and a not-allowed cursor). Reads "Half opacity and no pointer. Fields also take a faint fill, bg-input/50."
- Invalid: the message is Field Error in --destructive, not destructive-ink. Reads "... and a message in destructive (Field Error)." 3px, 20 percent and 40 in Night are true.
- Loading: aria-busy is on Inline Edit and Search Input; Toast shows a Spinner with no aria-busy. Reads "Only Inline Edit and Search Input have it. Button has no loading state." (frame: "Only SearchInput and Toast").
- Read-only: true that Input has no read-only style; read-only: is used in Inline Edit and Tags Input.
- Pressed and Selected sentences are true (Toggle's aria-pressed:bg-selected).

### Calls for the report
- Read-only look: the frame's proposal (muted fill, no edge) is local on this page only; adopting it is a piece change to Input and Select (Rui's).
- Link and Nav Item have no selected or disabled looks of their own; the page draws them locally. Add them to the pieces or leave.
- Invalid message colour: Field Error is --destructive; the frame draws destructive-ink (a piece change, Rui's).
- Switch hover: a scale (code) or a darker track (frame).

## 2 Dec 2026, session focus

### Built
- `focus-page.tsx` (the page, set as `Page` and `Specimen` on the focus entry), `focus-values.ts` (build time: the Focus E block in globals.css, its width from --size-focus, its offset, the pieces each rule's selector reaches, the declarations each indicator is drawn with, the halo's width from input.tsx and strength from --halo, contrast through colour-values.ts), `focus-demo.tsx` (client: the invite dialog and its Tab order list).
- Head facts computed: Width "1.5, --size-focus", Offset 1, Colour --ring.
- In a real piece: the dialog drawn open with the popup's classes from dialog.tsx (as the Library miniature does) around real DialogTitle, DialogDescription, DialogClose (ghost icon Button), Field, FieldLabel, Input, Checkbox, Button secondary and default. The six stops are real and in the page's Tab order. After render the page reads what the keyboard reaches inside the dialog in DOM order (tab index 0 or more, enabled, rendered): the numbers, the tags, each row's kind (Field for text fields, Outline for the rest) and the lead ("6 stops ... Nothing is skipped and nothing jumps.", which changes if a stop is missing, a tabindex is positive or the DOM order leaves reading order). Checked with a real Tab walk: close, name, email, refunds, cancel, send. Hovering or focusing a row lights its stop and tag; hovering or tabbing into a stop lights its row.
- Three indicators: Card pieces, each with a 72 stage; Export, Checkbox and the Week tab with the outline, an Input with the field focus, a Table row with the inside outline. Piece lists, numbers and code lines are read from globals.css.
- Contrast: 5 rows computed in Day and Night (rounded down, as on Colour); the level reads "Passes 3:1" from the lower of the two, the halo "Decorative".
- Overlays: the dimmed page (bars, Invite under --scrim), the dialog drawn open, the three notes as Tags. Below md the notes stack under the dialog.
- Do and don't: Export pairs (Do: the outline after Tab; Don't: a local cobalt glow after a click). Rules as TEXT.
- Old FocusSpecimen, keyboardRing and the InputGroup and Label imports only it used removed from specimens.tsx.
- Check tool: screenshots/batch34/tools/focus.mjs. Shots: focus-1920-day, focus-1920-night, focus-1440-day, focus-1440-night.

### Differs from the frame, and why
- Names: Tomás Amaro and tomas@ (the frame's "Rui Simões" and "rui@"), per the global rule, as on Spacing. Both dialogs.
- The Email field's focus is the field focus look as local classes (border-ring ring-3), as on States: focus cannot be held on a still page. No caret. Tabbing into Name shows Name's real focus beside it.
- Dialog title is DialogTitle's own text-base (larger than drawn); the dialog has the piece's ring and no shadow (the frame draws a shadow).
- Dialog buttons sit in a plain right aligned row, as drawn, not in DialogFooter (which adds a muted band across the foot). See Calls.
- The row demo's fill is the real hover, --muted, lighter than drawn.
- Outlines render 1px wide in the 1x shots: Chromium snaps a 1.5px outline to whole pixels at 1x; on a 2x screen it is 1.5.
- Overlay bars are plain bg-track bars: Skeleton pulses (a loading look), so it is not used. The dialog's note is DialogDescription at 13.
- Do and don't stages h-auto with the brief's 40 padding.
- Tags are the shared 12px mono Tag (the open 10px question).

### Facts the code corrected
- Overlays caption: "App Shell's phone nav does the same with its own trapTab" is false. trapTab is on App Shell's takeover; the phone nav is a Sheet (modal through Base UI like the others). Reads "App Shell's takeover does the same with its own trapTab."
- Field card: the field rule also reaches Native Select. Reads "Input, Textarea, Select, Native Select, Input Group, Combobox." (Combobox through its chips and Input Group).
- Field code line: `border-color: var(--field-focus); --tw-ring-color: var(--halo)`, both as written in globals.css (frame "ring: var(--halo)", not a CSS property). The edge itself comes from Input's focus-visible:border-ring, which the theme points at --field-focus.
- Field sentence: added "on any focus, a click included." Text fields match :focus-visible on a click too, so the edge and halo show after a click. The words follow the old page's line "A field shows its edge and halo on any focus." Rui to check.
- Ratios (rounded down): ring on background 12.26 and 12.72 (frame 12.27, 12.73), field-focus 3.27 and 3.56 (3.28, 3.57), mark-edge 3.94 and 3.56 (3.95, 3.57), halo 1.17 and 1.26 (1.17, 1.25). All indicators pass 3:1 in both modes, as drawn.
- Rule 4, "A confirm puts it on Cancel": true, but only by DOM order. Base UI focuses the first tabbable element and every Alert Dialog use puts Cancel first; nothing sets initialFocus.
- Width 1.5, offset 1, --ring, the outline's piece list, "1.5 solid ring, 1 away", 3px halo, 9% and the row's offset all match the frame.

### Calls for the report
- Intro "Keyboard only, never after a click" is true of the outline, not of fields (their edge shows on a click). Kept as Rui's copy; the other option is "The outline is keyboard only ...".
- Dialog foot: a plain row as drawn (taken), or DialogFooter with its muted band, as a real dialog ships.
- Alert Dialog's focus on Cancel rests on DOM order: leave it, or set initialFocus on Cancel in alert-dialog.tsx (a piece change, Rui's).

## 2 Dec 2026, session marks

### Built
- `marks-page.tsx` (the page, set as `Page` and `Specimen` on the marks entry), `marks-values.ts` (build time, from checkbox.tsx, radio-group.tsx and switch.tsx: sizes from size, h and w classes, corners through theme.ts, the check's icons, disabled opacity and which marks can fade, which marks keep a Primary edge when checked and invalid, in Day and in Night, the invalid ring width, the Switch's hover grow and both durations, the small Switch's uses, mark-edge's contrast through colour-values.ts), `marks-demo.tsx` (client: the side list and the notifications card).
- Head facts computed: Checkbox "16, r 4", Radio "16, round", Switch "32 by 18".
- In a real piece: Card, CardHeader, Field horizontal with FieldContent, FieldLabel, FieldDescription, Switch, Separator, Checkbox (parent and three children), FieldSet, FieldLegend, RadioGroup, CardFooter with Button secondary and default. Live: the parent is worked out from its children (all on is checked, some is indeterminate, "2 of 3" counts them), clicking it turns all on (all off when all are on). Each mark's mark is its state now, so ticking Reviews moves it from the unchecked row to the checked row; the Switch row reads "Switch, off" or "Switch, on". Hover or focus a row lights its marks; hovering a mark lights its row. Checked: checked lights 2, radio 2, unchecked 1, indeterminate 1, switch 1; focus on Radio row lights 2; parent mixed, tick Reviews makes it checked 3 of 3, one left mixed 1 of 3, click parent checked 3 of 3.
- Every state: the States page's StateGrid with a 7 column template added to states-grid.tsx (additive). Each cell a real piece held with checked, indeterminate and readOnly; Focus cells carry the Focus E outline as local classes, as on States. Column heads mark down the grid.
- Anatomy: four rows, every number and class read from the pieces.
- Switch or Checkbox: two Cards with a real Switch and Checkbox. Do and don't: a Cancel booking Card, Checkboxes left of the labels, or Switches right of them, Back secondary and Cancel booking destructive.
- Old MarksSpecimen removed from specimens.tsx with its Checkbox, RadioGroup and Switch imports. marksCode (Copy prompt) kept.
- Check tool: screenshots/batch34/tools/marks.mjs. Shots: marks-1920-day, marks-1920-night, marks-1440-day, marks-1440-night.

### Differs from the frame, and why
- Focus column: the frame draws no outline; the cells show the Focus E outline the code draws.
- Invalid Switch, off: the frame draws no red edge; the code gives the Switch a red edge whenever invalid (see facts).
- Disabled Checkbox and Radio do not fade (see facts); the frame draws them faded.
- Anatomy, Made of: `mark-edge` sits inline in the sentence; the frame puts it on its own line.
- Side rows py-2.5 (41 tall, as drawn). Child Checkboxes are 30 apart (Field gap-3 and their own line height); the frame draws 28.
- Do and don't stages h-auto with the brief's 40 padding (253 tall; frame 245 and 225).

### Facts the code corrected
- Disabled: Checkbox and Radio carry `disabled:opacity-50`, but Base UI draws them as a span, which `:disabled` never matches (checked in the browser: opacity 1, data-disabled set). Checkbox fades only inside a Field holding its disabled input (`group-has-disabled/field:opacity-50`); Radio never fades. Only the Switch fades (`data-disabled:opacity-50`). The caption now says so; the frame's "Disabled is 50%." alone is false for two of the three.
- Invalid, on: "once checked, the edge stays Primary" is true for Checkbox and Radio in Day only. In Night `dark:aria-invalid:border-destructive/50` wins over `aria-invalid:aria-checked:border-primary`, so the edge stays red; the Switch has no Primary rule and keeps its red edge in both modes. The caption adds "...stays Primary in Day ... In Night and on the Switch, the red edge stays."
- mark-edge contrast, rounded down: 3.94:1 Day, 3.56:1 Night (frame 3.95, 3.57).
- Switch: the 1.035 grow runs on --duration-quick, 150ms; 320ms is the fill's colour fade. Reads "Grows to 1.035 on hover in 150ms; the fill fades in 320ms" (frame "Grows to 1.035 on hover, 320ms").
- Switch sm: no uses outside Foundations. The row adds "No uses yet" after "Dense rows and table cells only".
- Sizes, corners (4, rounded-full, rounded-md with a rounded-sm thumb), check 14, dot 8, the 3px invalid ring, Night thumb muted-foreground, CheckIcon or MinusIcon: all match the frame.

### Calls for the report
- Disabled Checkbox and Radio do not fade outside a Field (Radio never): fix the pieces (data-disabled:opacity-50, a piece change, Rui's) or leave.
- Night invalid and checked: the red edge stays on Checkbox and Radio; add a dark: Primary rule to match Day, or keep. The Switch has no Primary rule in either mode.
- The Settings block's Notifications section is Switches in a form with a "Save notifications" button, which breaks rule 1. Change the block to Checkboxes, drop its Save button, or leave.
- Rule 4 says put the label on the right, while the Switch rows (as drawn and in the Settings block) put the Switch on the right of its label. Rui's copy, kept; the other option is "Put a Checkbox's or Radio's label on the right".
- Caption length: the Every state caption runs three lines at 1440 now it states the disabled and Night exceptions. Keep, or move the exceptions into a line under the grid.

## 2 Dec 2026, session icons

### Built
- `icons-page.tsx` (the page, set as `Page` and `Specimen` on the icons entry), `icons-values.ts` (build time: the set from icons.tsx, one entry per drawing with aliases folded in (XIcon counts as CloseIcon), grid, stroke and aria-hidden from the Icon base, the non-scaling stroke from `.icon *` in globals.css, each icon's references in src/components and src/app (imports included; icons.tsx and Foundations left out), explicit uses of each size, Button's icon size, gap, height and paddings from button.tsx, the menu row's icon size, gap and colour from dropdown-menu.tsx's menuRow (read as text, it is a client module), the body line box from the theme, and the named icon Buttons), `icons-demo.tsx` (client: the Rename row drawn open with menuPaper and menuRow, and the held open Tooltip).
- `icon-browser.tsx` restyled to the frame, search and copy kept: SearchInput "Search 228 icons", the count, the note on the right; a bordered grid of 80 tall tiles (11 a row at 1054, 13 at 1280, 7 at 820, 3 at 390), names without "Icon" at text-xs, A to Z by the shown name. Click copies the component name (useCopied, live region, "Copied" in place). The empty state is the TEXT line.
- Head facts and intro computed: Icons 228, Grid 16, Stroke "1, non-scaling".
- Sizes: five cells, the real CalendarIcon at each size with a cobalt outline on its box, the default cell on the muted fill, uses counted. With text: three Cards (Stage inside), real Button secondary with DownloadIcon, the drawn menu row, a line of text with ClockIcon `inline-block size-4 align-middle` (the same `align-middle` Code Block uses for its icons). Cobalt centre lines are annotation; checked that they sit on the button's and the clock's middle (equal, and 0.7 off for the clock). Labels: real ghost icon Button with the real Tooltip, and a Badge secondary with CheckIcon. Do and don't: Export and More from the set; the Don't pastes a 24 grid svg at stroke 2 and a filled three dot glyph (local svgs, as the rule breaking example).
- Old IconsSpecimen and the twelve icon and Tooltip imports only it used removed from specimens.tsx.
- Check tool: screenshots/batch34/tools/icons.mjs. Shots: icons-1920-day, icons-1920-night, icons-1440-day, icons-1440-night.

### Differs from the frame, and why
- Tiles show their reference number (mono 12, top right) on hover and focus only: the caption says "Numbers are references in src", the frame draws none. Each tile's aria-label carries the number too.
- The empty state shows only when a search finds nothing (the frame draws it under the full grid).
- The open Tooltip is a real Tooltip, which floats over the page: held open only while its button is in view and 120 or more below the window's top. Held open always, it rode over the header and flipped under the button at 390. So it is closed at load until scrolled into view, and closes as its button nears the header. The real Tooltip has its beak; the frame draws none.
- Labels box 2: the frame draws a small lock icon beside the Paid tag; TEXT does not have it, left out.
- The line of text uses ClockIcon as TEXT says; the frame draws an info circle.
- The Don't's pasted icon is a 24 grid drawing at stroke 2, so at 16 it draws about 1.33 wide: heavier than the set, lighter than the frame shows.
- With text cards: Card piece (ring, corner 12, padding 20), stage 88 tall, captions at 12 as drawn. Labels stages 160, Do and don't h-auto with the brief's 40 padding (110 tall both; frame 113 and 93).

### Facts the code corrected
- 228 icons and the 8 with no references (Coffee, CreditCard, ExternalLink, LayoutDashboard, Lock, LogIn, Mail, Volume) match the frame. icons.tsx exports 230 names: XIcon is an alias of CloseIcon, and the set counts drawings. Before this page the browser showed 229 tiles (X twice, as Close and X).
- Size uses (the class on an icon element, or on svg through a selector such as `[&_svg:not([class*='size-'])]:size-4`): size-3 10 (frame 6), size-3.5 31 (19), size-4 73 (40), size-5 5 (4), size-6 3 (2).
- Size jobs: 12 is "Extra small buttons, Badge, Kbd" (frame: "Extra small buttons"); 20 is "Brand Mark lg, Empty and Error State" (frame: "Brand Mark lg, Foundations art"; Foundations art is not counted, Empty and Error State use it); 24 is "Feature Grid in Blocks, Alert Dialog's media, a vertical Attachment" (frame: "Feature Grid in Blocks"). 14 and 16 are true as written.
- Sizes caption: the Icon base adds the class `icon`, and globals.css sets the non-scaling stroke on `.icon *`. Reads "the Icon base's icon class sets vector-effect: non-scaling-stroke." (frame: "the Icon base sets vector-effect non-scaling-stroke").
- Icon buttons: 85 of 89 Buttons with an icon size carry a name (aria-label on the Button or on the element it renders for, or sr-only words); frame 81 of 89. "Do it" in the frame includes the Tooltip, which is not counted, so the sentence reads "85 of 89 icon buttons in src carry a name." The four without: two Library miniatures, Collapsible's code sample in pieces.tsx, and Calendar's day buttons (named by their visible number).
- With text numbers all true and read from code: 16 at 6, 28 tall, 8 instead of 10 (button.tsx); 14 at 10 in muted-foreground (menuRow); 16 line box (text-sm).
- "the Icon base sets aria-hidden": true.

### Calls for the report
- Reference numbers on tiles: on hover and focus (taken), always shown, or drop "Numbers are references in src" from the note.
- The held open Tooltip: closes near the header and before it is scrolled to (taken), or draw it always open in place with copied classes (an imitation, which the brief rules out).
- Unnamed icon Buttons: the two miniatures and Collapsible's code sample could take an aria-label (Library code, Rui's).

## 2 Dec 2026, session elevation

### Built
- `elevation-page.tsx` (the page, set as `Page` and `Specimen` on the elevation entry), `elevation-values.ts` (build time: the shadow, scrim, blur and grain tokens from globals.css through theme.ts, the scale step each shadow colour is, whether Night shadows are stronger and Night paper a step above the Night page, the grain's noise, tile and strength decoded from its svg, the Tooltip's fill and border strengths and the beak's mix from tooltip.tsx, Image Compare's label classes, the stock shadow utilities in src/components/ui by piece and which carry no colour, the pieces with bg-scrim and shadow-thumb, whether Dialog and the Switch thumb have a shadow, use counts), `elevation-demo.tsx` (client: the booking card, the menus, the held open Tooltips, Image Compare).
- Head facts: Levels and Shadow as TEXT, Ink computed from the shadow colours ("antonio 990, 900").
- In a real piece: real Card (CardHeader, CardTitle, CardDescription, CardAction with a ghost icon-sm Button, aria-expanded so it shows the open look), real Slider (live, showValue off), its value in a real Tooltip held open on the thumb (live: moving the Slider changes "€ 54 of € 90"), the menu drawn open with menuPaper, menuRow and menuSeparator (Cancel booking is the destructive row). Rows: Flat marks the Card, Paper the menu, Glass the Tooltip's popup, Thumb the Slider thumb (cobalt outline on the thumb itself); hovering each part marks its row; focus does what hover does. Checked: each row lights its row and its part.
- Levels: three Cards with a stage each: an empty real Card, a box with the paper classes, a box with the Dialog's classes over a bg-scrim layer. Values: 5 rows from globals.css. Glass: a real Tooltip held open over a ghost icon Button, and a real Image Compare. Do and don't, In the code (all four notes computed and true), Rules as TEXT.
- Old ElevationSpecimen removed from specimens.tsx with the imports only it used (Slider, Row, cn, ReactNode, its Caption). elevationCode (Copy prompt) kept.
- Check tool: screenshots/batch34/tools/elevation.mjs. Shots: elevation-1920-day, elevation-1920-night, elevation-1440-day, elevation-1440-night.

### Differs from the frame, and why
- The Slider's value is a real glass Tooltip, so it has its beak (the frame draws none) and starts at the thumb (align start) so it clears "Cleaning fee share, 60%"; centred, it covered the "60%".
- Glass box 1: a Tooltip needs a trigger, so a ghost icon Button (link icon, "Copy booking link") sits under it; the frame draws the tooltip alone. Both Tooltips are held open only while their anchor is in view and clear of the header, as on Icons; the full page shots show both open.
- Image Compare's two pictures are grey gradients drawn from the scale (as the frame), not photos.
- Levels: the paper and overlay boxes carry the level's classes on a div (an empty open menu or dialog has no piece form); the flat one is a real Card.
- Do: the menu alone, as drawn (TEXT says "card with an open menu"). Don't: Card with local shadow-2xl and a bg-muted shadow-md box, as the rule breaking example.
- Do and don't stages h-50 (200) with the brief's 40 padding; the frame draws 198 and 178.
- Thumb: hovering anywhere on the Slider's row marks Thumb (the thumb is inside the Slider).

### Facts the code corrected
- Ink: the Day --paper-shadow is drawn in rgb(53 53 53), antonio 900, not 990 (Night paper and both thumb shadows are 990). Ink fact reads "antonio 990, 900"; the Values caption reads "Shadows are drawn in antonio 990, never black (the Day paper shadow in 900). In Night they deepen and the surface itself gets a step lighter." (both true: Night alphas are higher, Night popover 950 on a 975 page).
- Lead: "Nothing is pure black" is false: Tooltip's shadow-2xs carries no colour, so in Day it is Tailwind's black at 5% (dark:shadow-none in Night). Reads "Four surfaces, one shadow each at most. Only the Tooltip's stock shadow-2xs, in Day, is black."
- Uses (Foundations left out): Values: --paper-shadow 18 (frame 27), --thumb-shadow 8 (12), --scrim 6 (7), --blur-glass 4 (5), --grain 3 (7). Levels: ring-foreground/10 17 (27), shadow-paper 18 (22), bg-scrim 6 (6).
- Notes a to d: all four true and kept. Found beside them, not on the page: Sheet, Toast, the chart tooltip, Navigation Menu and Tabs colour their stock shadows shadow-antonio-990/10; Sidebar's shadow-sm (floating and inset variants only) and Tooltip's shadow-2xs are black. Navigation Menu's shadow-md is on its arrow. Dialog, Alert Dialog and Sheet also blur the page behind the scrim (backdrop-blur-xs).
- Every Day and Night value, 6px, the grain (fractal noise, 120 tile, 14%), "the same at 40%, 40% and 35%", the unchanged scrim and Night's #1f1f1e match the frame. "Dialog, Alert Dialog, Sheet, Drawer" is exactly the set with bg-scrim.

### Calls for the report
- Day paper shadow ink: 900 as the code has it, or 990 like every other shadow (a token change, Rui's).
- Tooltip's shadow-2xs is black in Day: colour it antonio 990 or drop it (a piece change, Rui's).
- Glass box 1: the Tooltip over its trigger (taken), or the tooltip alone as drawn (would need a drawn imitation).

## 2 Dec 2026, session day-and-night

### Built
- `day-and-night-page.tsx` (the page, set as `Page` on the day-and-night entry), `day-and-night-values.ts` (build time: the theme classes from theme-toggle.tsx, `attribute="class"` from layout.tsx, --duration-theme and the dark variant from globals.css, the toggle's view transition, circle, curve, reduced motion and one frame hold checked in its source, script theme tests and dark: classes counted in src/components/ui, the ceiling through colour-values.ts's lightest(), Night roles on each scale step, the lightest Night values by OKLCH L, the Avatar, icon, Brand Mark, Checkbox and Switch classes the Images and marks cards describe, the brand sample's two hexes).
- colour-page.tsx now exports `allRoles`, `pairs`, `ratio` and `roleGroups`, and colour-values.ts exports `resolved`, so this page counts over the same 38 roles and checks rule 3 against the same pairs. No change to the Colour page itself.
- Head facts computed: Switch "class on html", Change "circle, 400", Ceiling "300 #e2e2e1". The intro's and rules' 300 computed.
- In a real piece: one box, the Day half pinned .light, the Night half .dark, the same Card in each (CardHeader, CardTitle, CardDescription, CardAction with Badge status success, CardMedia, Avatar, Checkbox and Label, Switch, Input, CardFooter with Button secondary and default). Measured: the halves paint #ffffff and #1f1f1e in both site themes.
- How switching works: the real ThemeToggle on a box, a circle of the other theme (pinned .dark in Day, .light in Night) centred on it, the Tag "circle from the button, 400". Clicking it switches the site with the real reveal (checked). Five rows, each kept only while its check holds.
- The 300 ceiling: 23 cells, steps above the ceiling faded, a cobalt line after 300, the count of Night roles under each used step. Table: the four lightest Night values, roles with one value grouped.
- Images and marks: three Cards, each a split box (.light and .dark halves) with real Avatar, Brand Mark (plain, AiSparkleFilledIcon), Checkbox, Switch, and a Button inside `.brand-sample`. Do and don't: a real Card on a .dark box; the Don't adds pure black and white as local classes.
- This was the last page session: `Specimen` is gone from the Foundation type and every entry, `Page` is required, the route's fallback branch is gone, specimens.tsx (only the old DayAndNightSpecimen was left) is deleted.
- scripts/check-rules.mjs: one colour allowlist entry (the `const pureBlackAndWhite =` line in day-and-night-page.tsx), as Type did for its Don't weights.
- Check tool: screenshots/batch34/tools/day-and-night.mjs. Shots: day-and-night-1920-day, day-and-night-1920-night, day-and-night-1440-day, day-and-night-1440-night.

### Differs from the frame, and why
- The photos (card and Avatar) are scale gradients set as inline styles from var(--antonio-*): no photo exists in public, and the scale has no colour utilities except antonio-990 (adding them is a token change). The frame's photo is tinted green; these are grey.
- The demo toggle carries a local bg-background so it reads on the circle; the frame draws it with a dark fill inside the Night circle. In Night it shows the sun on a Day circle.
- Switch next to Late check in: needs a name, so aria-label "Remind the host" (not in TEXT, for Rui to check).
- Row 2's title and line, row 5's line show the variant with its brackets as in globals.css (see facts).
- Badge sits at the top of the header beside the title, as CardAction places it; the frame centres it on the title line.
- Images and marks text is 12 (text-xs), as drawn; split boxes 88 tall.
- Do and don't stages h-auto with the brief's 40 padding; the frame draws 238.

### Facts the code corrected
- "Tokens swap, nothing else ... Pieces never test the theme": no piece reads the theme in script (true), but 36 files in src/components/ui add dark: classes, 103 in all. Row 2 reads "Tokens swap, and no piece asks for the theme" / "The .dark block in globals.css re-points every role. No piece reads the theme in script; 36 files in src/components/ui add dark: classes, 103 in all, where a role alone falls short."
- Lightest Night values: --destructive-ink is oklch 0.82, lighter than --range (0.801) and --warning-ink (0.78). The table's third row is --destructive-ink, "The lightest status ink, under the ceiling"; --warning-ink drops out (it ties --success-ink at 0.780). 0.913, 0.845 and 0.801 match.
- Ceiling caption: no Night role on the Colour page's list sits on 990 (the darkest is 975, five roles); 990 is used in Night only by the shadow inks. The caption reads "from 975 up to 300" (frame "from 990"). Every other count under the strip matches the frame (300: 4, 400: 1, 450: 1, 500: 2, 600: 1, 700: 3, 875: 3, 900: 6, 950: 2, 975: 5).
- Every other claim checked true and kept: the theme classes, class on html, startViewTransition with a clip-path circle on --duration-theme 400 and --ease-even, at once with the one frame hold, the dark variant, Avatar's after edge and blends, currentColor, the Night Checkbox 300 with a 975 check, the muted-foreground thumb, #0f766e and #5fb8ac on #1f1f1e, a 975 page with 300 text and Primary clearing 4.5:1, and rule 3 (every Colour page pair clears its level in both themes).

### Calls for the report
- Intro "nothing else has to know which theme it is in": 103 dark: classes in pieces say otherwise in CSS. Kept as Rui's copy; the other option is "no piece reads the theme in script".
- Stand in photos: grey scale gradients (taken), or add a real photo to public (an asset, Rui's).
- Demo toggle: the live site toggle on the box (taken), or a still drawing of the button (an imitation, ruled out).

## 2 Dec 2026, session finish
- check:merge on a cleared .next, port 3410: lint and rules, build and type check clean, 88 block shots match their baselines, all clean. No baseline moved.
- The build printed one CSS warning: Tailwind scans NOTES.md and turned the Type entry's quoted class with "..." into a broken rule. That phrase is reworded; the rebuild has no warning. Keep bracketed class examples with placeholders out of docs Tailwind scans.
- Routes: 556 loads (278 addresses, Day and Night) all 200 with no console errors, the five unknown addresses 404 (screenshots/batch34/routes.txt).
- Guardrail: nothing under src/components/ui, globals.css, the shell or the Library, Blocks and Motion pages changed. Outside Foundations only scripts/check-rules.mjs (two allowlist lines) and src/lib/marks.ts: Batch 34 Updated on the 11 pages, replacing the Batch 32 Updated entries; Layout keeps its Batch 32 New.
- Wrote docs/briefs/REPORT-batch34.md and the CHANGELOG line; report and shots copied to the main folder's screenshots/batch34.

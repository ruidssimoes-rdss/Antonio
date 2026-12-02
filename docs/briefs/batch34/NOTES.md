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
- Uses (class strings in src, foundations left out; Small and Body count strings without font-medium, Small medium and Medium those with it): Small 95 (frame 137), Small medium 18 (19), Body 207 (314), Medium 63 (79), Title 18 (21), Heading 1 (2), Page title 6 (8), Figure 3 (5), Display 5 (8), Display large 0 (4). Heading and Display also count the spelled out `text-[length:var(--text-...)]` form.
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

# Batch 05: Rui's header, Blocks and Get started holding pages, grid first, new miniatures, shared spring

## How this runs
One headless session on branch `batch-05`, made off `review-0304` (Batch 03 plus Batch 04, not on main), in the worktree /Volumes/Rui-Storage/Projects/Antonio-wt. The main folder is serving review-0304 on port 3220 for Rui: do not touch it. Use port 3240 and a production build. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. Maré world for examples. No personal pronouns in site copy (no I, my, you, your). Save sheets to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch05/ (absolute path, via Bash).

## Read first
CLAUDE.md, top 15 lines of CHANGELOG.md, docs/briefs/REPORT-batch03.md (Part 1 header lab and its numbers), docs/briefs/REPORT-batch04.md, src/app/lab/header, src/components/site-header.tsx, site-header-bar.tsx, theme-toggle.tsx, piece-search.tsx, src/app/library/overview.tsx, src/app/library/miniatures.tsx, src/components/ui/slider.tsx, slide-to-confirm.tsx.

## Part 1. Rui's header, live on every page
Rui's design is lab version B with his changes. From left to right:
- Wordmark "António" (plain text, as now).
- Section switch, centred on the window: Library, Foundations, Motion, Blocks (new, iconmcp icon for a set of blocks or layout squares, vendored in icons.tsx). Same dock look and behaviour (fluid hover, selected fill, names on touch).
- Right group, in this order: "Get started" (ghost button, 28, text only), the theme toggle (28), then Search with ⌘K (28, as now).
- Contained as lab B: the header's content sits on one site container, the Library overview's (max width and side padding), so at /library the wordmark lines up with the page title and Search's right edge with the page's right edge. The header uses that one container on every page so it never shifts between pages; report where a section's own content (piece pages with the sidebar, Foundations, Motion) does not line up and by how much, do not change those layouts.
- Sizes stay António's: header 56, every control 28, one gap value. Bottom edge only once the page scrolls (fade 150, none with reduced motion), as in the lab.
- Applies to every page that shows the site header. The landing keeps its own layout and shows no header, as now.
- Remove /lab/header and anything only it needed. Keep PieceSearch's hotkey prop only if something else uses it.

## Part 2. Blocks holding page
/blocks, reached from the new dock icon and from Cmd K. Built with the Empty piece, in the overview page layout (title row "Blocks"). Copy: "Ready-made screens built only from António pieces. The first ones land soon." No other content. Page transition and the dock's selected state work like the other sections.

## Part 3. Get started holding page
/get-started, reached from the header button and Cmd K. Overview page layout, title "Get started". Empty piece with: "One command to add António to a project lands with the registry. Until then, every piece page has Copy prompt in its code panel." and a link to /library. No other content.

## Part 4. Grid first
On /library the view toggle shows Grid first, then List, and Grid is the default for a first visit. A stored choice is still respected.

## Part 5. Miniatures for the new pieces
Add miniatures in src/app/library/miniatures.tsx for Rolling Counter, Image Compare, Slide to Confirm, Hold to Confirm, Context Meter, Popup, Prompt Box, under the same rules as Batch 03 Part 3 (real piece scaled, inert, aria-hidden, still at rest, one natural motion on wake: the counter rolls one step, the compare handle moves, the slide thumb travels part way and springs back, the hold fill sweeps part way and drains, the meter fills a step, the popup is drawn open, the prompt tray shows one step). Search Input's miniature can show the expanding variant only if it reads clearly at its scale; otherwise leave it.

## Part 6. One spring
Export the Slider's Spring (no change to its constants or behaviour) and make Slide to Confirm use it, removing its own copy. Slider and Slide to Confirm must behave exactly as before.

## Do NOT
- No new dependencies. No changes to motion variables, hover colours, the Genie, the landing, or any piece other than the files named.
- No push, merge or remote. Do not touch the main folder or port 3220.

## Checks
Build, type-check clean; lint no worse than the start (3 errors, 4 warnings, none in touched files). Every page 200 in Day and Night, no console errors: /library (grid and list), a piece page, /foundations, a Foundations page, /motion, a Motion page, /blocks, /get-started, /. Keyboard: Tab order wordmark, Library, Foundations, Motion, Blocks, Get started, theme toggle, Search. Reduced motion pass. Sheets in screenshots/batch05/:
- batch05-header.png: header on /library, a piece page, /foundations, /motion, /blocks, /get-started at 1920 and 1440, Day and Night, top and scrolled; plus 1024 and 390.
- batch05-pages.png: /blocks and /get-started at 1920, Day and Night.
- batch05-tiles.png: the seven new tiles at rest and woken, Day and Night, and the Library toolbar with Grid first.
CHANGELOG lines dated 28 Nov, one per part. Report docs/briefs/REPORT-batch05.md: what changed per part, the alignment notes from Part 1, Calls I made.

PASSED

# Batch 31c: the nav sheet, search under the bar, demo alignment, page audit, two bugs, Night preview, Copy prompt, the mark

Branch batch-31, worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Port 3410, production build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, server left running. Nothing pushed, merged or sent to a remote. `git diff --stat main -- src/components/ui` prints nothing.

Read first: the page slide bug (Part 5) did not reproduce here. Before touching it I traced Action Bar to Accordion by the Previous link, a click in the list, Option with the arrows and the browser's Back, in Chromium, WebKit and Dia's own engine: the incoming page already started 12 to the left every time. I changed the one part that depends on the browser (the direction now sits in plain numbers per side instead of in variables the transition layers must inherit) and the measurements still hold, but I could not watch it fail first. Please try Previous in your browser; if it still slides the wrong way, tell me which browser.

## Checklist for Rui

1. Library index: http://localhost:3410/library. Look at: five icons with their words beside them, Library's icon and word filled as one row. Shot: library-1440-day.png
2. Into a page: http://localhost:3410/library, click Card. Look at: the words slide left and tuck behind the icons; the list underneath never moves; Library's square stays and rounds once the sheet has gone. Shot: sheet-halfway-1440-day.png (the sheet held at 50 percent)
3. Back to the index: http://localhost:3410/library/card, click the Library icon. Look at: the sheet slides back out from behind the icons over the list. Shot: library-1440-day.png
4. A page: http://localhost:3410/library/card. Look at: icons with their tooltips, the list beside them, Card in view. Shot: card-1440-day.png
5. Fold: http://localhost:3410/library/card, press Cmd+B. Look at: nothing in the sidebar moves, the panel slides over it to the rail. Shot: card-collapsed-1440-day.png
6. Search: http://localhost:3410/library/card, press Cmd+K and type "ca". Look at: results open right under the bar, centred on it, the page lightly dimmed; Esc gives focus back. Shot: search-open-1440-day.png
7. Demos on one edge: http://localhost:3410/library/card. Look at: every card starts at the same left edge, names level with the tops. Shot: card-1440-day.png
8. Focus: http://localhost:3410/foundations/focus. Look at: the three captions now names at the left, demos on one edge. Shot: foundations-focus-1440-day.png
9. A Motion page: http://localhost:3410/motion/springs. Look at: Replay and Reduced motion above the demos column, names at the left, Used by as a name. Shot: motion-springs-1440-day.png
10. The cut outline: http://localhost:3410/foundations/icons, Tab to the Icons row. Look at: the whole outline shows. Shot: foundations-icons-row-focused-1440-day.png
11. Slide direction: http://localhost:3410/library/action-bar, click Previous. Look at: Accordion comes in from the left. No shot (motion)
12. Other theme: http://localhost:3410/library/card, click the moon. Look at: one Night block around names and demos, toolbar outside in Day, no white fade over the block when you scroll. Shot: card-other-theme-1440-day.png
13. Copy prompt: http://localhost:3410/library/card. Look at: Copy prompt on the Secondary fill; at 390 it moves into the More menu. Shots: card-1440-day.png, card-390-more-day.png
14. The mark: http://localhost:3410/library. Look at: the new mark in the sidebar head and in the browser tab. Shot: library-1440-day.png
15. Tablet Sheet: http://localhost:3410/library at 820, click Expand. Look at: the same still layout, new mark. Shot: library-820-sheet-day.png

Shots: screenshots/batch31c/shots, 40 files (the nine views at 1440 by 900 and 1920 by 1080, Day and Night, plus Card at 390 with the More menu and the Library Sheet at 820). Raw outputs beside them: measure.txt, audit.tsv, s5.txt, s5-reduced.txt, s7.txt, routes.txt, check-merge.txt.

## Recon

- Motion rules read in CLAUDE.md; 31b's report, site-nav, site-shell, page-transition, piece-search, Workbench, PieceView, Row, the Foundations specimens and the Motion stages read.
- Page slide: PageNavMark marks `<html data-page-nav>` while the new page renders, from the two pages' places in the section orders built in layout.tsx (index first, then the pages A to Z). globals.css turns forward or back into the slide through variables read by the transition's own layers. Measured on the 31b build: Previous marked `back` and the new page's layer started at -12px (from the left); forward at +12px. Same for a list click, Option with the arrows, and Back (through the ghost copy). So the mark and the order are right; see the note at the top.
- Nothing contradicted the brief.

## Which pieces Part 2 is built from

Combobox (Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxItem, ComboboxEmpty) with Input Group addons for the search icon and the Cmd K key cap. It is the only one of the three that needs no piece change: ComboboxContent takes an anchor (the bar) and a centre alignment, and it has groups. Search Input with Popover and Command would have needed the Popover to take an anchor or the Command list to take keys from outside it; Autocomplete has no groups. The dim is site code (the scrim at 60 percent, no blur), so the Dialog's backdrop was not needed. Below 768 the icon still opens today's dialog.

## Measurements

4. Icon tops, Day:
4 1440x900 /get-started: icon tops 376 406 436 466 496 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1440x900 /library: icon tops 376 406 436 466 496 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1440x900 /library/card: icon tops 376 406 436 466 496 | diff 0 | page | words: (none, list shown)
4 1440x900 /motion: icon tops 376 406 436 466 496 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1440x900 /motion/springs: icon tops 376 406 436 466 496 | diff 0 | page | words: (none, list shown)
4 1440x900 /foundations: icon tops 376 406 436 466 496 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1440x900 /blocks: icon tops 376 406 436 466 496 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1920x1080 /get-started: icon tops 466 496 526 556 586 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1920x1080 /library: icon tops 466 496 526 556 586 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1920x1080 /library/card: icon tops 466 496 526 556 586 | diff 0 | page | words: (none, list shown)
4 1920x1080 /motion: icon tops 466 496 526 556 586 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1920x1080 /motion/springs: icon tops 466 496 526 556 586 | diff 0 | page | words: (none, list shown)
4 1920x1080 /foundations: icon tops 466 496 526 556 586 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12
4 1920x1080 /blocks: icon tops 466 496 526 556 586 | diff 0 | index | words: Get started, Foundations, Motion, Library110, Blocks12

5. The sheet, /library to Card at 1440, sampled every 50 ms from the moment the state changed (list rows' left,top; their opacity; icons' left:top; the sheet):
```
into Card
  {"t":0,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"0% visible inert tab:false"}
  {"t":49,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-56.1171% visible inert tab:false"}
  {"t":99,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-82.6701% visible inert tab:false"}
  {"t":149,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-92.9646% visible inert tab:false"}
  {"t":199,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-97.5366% visible inert tab:false"}
  {"t":249,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-99.4916% visible inert tab:false"}
  {"t":299,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":348,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":399,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":449,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":498,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
back to Library
  {"t":0,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% visible tab:true"}
  {"t":46,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-91.4757% visible tab:true"}
  {"t":97,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-54.2162% visible tab:true"}
  {"t":147,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-22.4157% visible tab:true"}
  {"t":197,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-7.90972% visible tab:true"}
  {"t":247,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-1.65934% visible tab:true"}
  {"t":296,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-6.3026e-07% visible tab:true"}
  {"t":346,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":396,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":445,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":497,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
```
With reduced motion (no intermediate frames; the sheet is at its end state from the first sample):
```
into Card
  {"t":0,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":47,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":99,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":150,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":198,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":248,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":298,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":349,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":400,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":449,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
  {"t":500,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"visible","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"-100% hidden inert tab:false"}
back to Library
  {"t":0,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":43,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":93,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":142,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":193,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":243,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":297,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":343,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":393,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":442,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
  {"t":493,"rows":"52,64 52,94 52,124","op":"1,1,1","list":"hidden/inert","icons":"12:376,12:406,12:436,12:466,12:496","sheet":"none visible tab:true"}
```

6. Server markup: /library/card has `data-site-body="page"`, /library has `data-site-body="index"`. Reloaded, the sheet holds one value over the first 480 ms: -100% and hidden on Card, none and visible on Library.

7. Cmd+B on /library/card at 1440 (panel's start edge, the list's first two rows, whether the full sidebar shows, the rail's items):
```
{"t":50,"panel":272.6,"rows":"52,64 52,94","full":true,"railIcons":"","icons":"376,406,436,466,496"}
{"t":101,"panel":187.8,"rows":"52,64 52,94","full":true,"railIcons":"","icons":"376,406,436,466,496"}
{"t":151,"panel":115.2,"rows":"52,64 52,94","full":true,"railIcons":"","icons":"376,406,436,466,496"}
{"t":201,"panel":82.1,"rows":"52,64 52,94","full":true,"railIcons":"","icons":"376,406,436,466,496"}
{"t":251,"panel":67.8,"rows":"52,64 52,94","full":true,"railIcons":"","icons":"376,406,436,466,496"}
{"t":301,"panel":64,"rows":"52,64 52,94","full":true,"railIcons":"","icons":"376,406,436,466,496"}
{"t":352,"panel":64,"rows":"0,0 0,0","full":false,"railIcons":"12,376,406,436,466,496,822","icons":"x,x,x,x,x"}
{"t":403,"panel":64,"rows":"0,0 0,0","full":false,"railIcons":"12,376,406,436,466,496,822","icons":"x,x,x,x,x"}
{"t":453,"panel":64,"rows":"0,0 0,0","full":false,"railIcons":"12,376,406,436,466,496,822","icons":"x,x,x,x,x"}
full sidebar focusable after fold: false
```

8. Search on /library/card, typing "acc": results' top 87, bar's bottom 81 (6 under); results' centre 860, bar's centre 860 (difference 0); bar 236 wide, results 400. Collapsed: top 87 under 81, centres 746 and 746. Cmd+K from the toolbar's Code button put focus in the bar with the results open; Esc closed them and focus went back to Code; Cmd+K, "acc", Enter opened /library/accordion (Accordion was highlighted).

9. /library/card: 7 rows, left edge spread 0, every name's first line 6 below its demo's top, demos column centre 860, page centre 860 (difference 0).

10. From the audit (audit.tsv): /foundations/focus 3 rows, spread 0, offsets 6; /foundations/icons 3 rows, spread 0, offsets 6; /motion/springs 3 rows, spread 0, offsets 6; /foundations/marks, /motion/reduced-motion and /motion/overlay-entrances the same (spread 0, offsets 6, column centre on the page centre). Across all 136 pages: every page with rows has spread 0 and offsets 6, except App Shell's 3.5, which is 6 scaled by its Wide zoom; column centres within 0.008 of the page centre.

11. /foundations/icons, Icons row reached by Tab (focus-visible): outline box 50, 524, 270, 556 inside the scroll area 48, 282, 272, 618 on all four sides.

12. Accordion to Action Bar by Next: the new page starts 12 to the right. Previous: 12 to the left. List click Action Bar: right; list click Accordion: left. Option+Right: right; Option+Left: left. Back (to Action Bar): right; Forward (to Accordion): left.

13. Preview in Night on /library/card in Day: the block is Night (rgb 31 31 30), corner 6 (`--radius-panel`), 824 wide of the page's 1054, centred (difference 0), the toolbar outside it, and the backdrop copy under the fade is there. Back to Day: no block (transparent).

14. 1440: Copy prompt shows, fill #efefee (= --secondary), no More. 390: Copy prompt hidden, More shows and its menu holds Copy prompt, Install shows. /blocks/pricing: Install only.

15. The new path in the sidebar head on /library, /library/card, folded, and in the Sheet at 820; the App Shell demo still draws the asterisk; /icon.svg answers 200 and the page's head links it. src/app/favicon.ico went to the Bin (Safari can prefer an .ico over an SVG when both are linked) and out of git.

## Other checks

1. `git diff --stat main -- src/components/ui`: prints nothing. blocks/stage.tsx, tests/blocks, the landing and /credits unchanged.
2. `npm run check:merge -- 3410` on a cleared `.next`: lint and rules, build, type check, blocks visual check (88 shots match their baselines), all clean. One earlier build failed on a network timeout fetching the Inter font; the retry and every build after passed.
3. Route scan: 428 addresses from the build's route list answer 200; /nope, /library/nope, /blocks/nope, /foundations/nope, /motion/nope answer 404; 279 pages loaded in Day and again in Night with no console errors.

## Part 4: every page

Measured columns: rows on the stage, left edge spread, name offsets, demos column centre minus page centre.

| Page | Result | Measured |
| --- | --- | --- |
| /foundations/colour | left as is: a scale and a table of tokens, 720 wide; with a name column it would not fit the page, so its captions stay above | rows 0 spread null offsets  centre diff - |
| /foundations/corners | converted: each caption is now a demo row's name | rows 1 spread 0 offsets 6 centre diff 0 |
| /foundations/day-and-night | left as is: two cards titled Day and Night inside, then a note; no caption above to move | rows 0 spread null offsets  centre diff - |
| /foundations/elevation | left as is: three tiles that carry their own name inside and their use under; no caption above to move | rows 0 spread null offsets  centre diff - |
| /foundations/focus | converted: each caption is now a demo row's name | rows 3 spread 0 offsets 6 centre diff 0 |
| /foundations/icons | converted: each caption is now a demo row's name | rows 3 spread 0 offsets 6 centre diff 0 |
| /foundations/marks | converted: each caption is now a demo row's name | rows 3 spread 0 offsets 6 centre diff 0 |
| /foundations/size | converted: each caption is now a demo row's name | rows 2 spread 0 offsets 6 centre diff 0 |
| /foundations/spacing | left as is: a table of spacing steps, each number beside its bar | rows 0 spread null offsets  centre diff - |
| /foundations/states | converted: each caption is now a demo row's name | rows 1 spread 0 offsets 6 centre diff 0 |
| /foundations/type | left as is: a table of type steps whose names are its first column | rows 0 spread null offsets  centre diff - |
| /library/accordion | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/action-bar | already right | rows 1 spread 0 offsets 6 centre diff 0 |
| /library/alert | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/alert-dialog | already right | rows 4 spread 0 offsets 6 centre diff 0.0078125 |
| /library/animated-icon | already right | rows 3 spread 0 offsets 6 centre diff 0.0078125 |
| /library/app-shell | already right | rows 5 spread 0 offsets 3.5 centre diff 0 |
| /library/aspect-ratio | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/attachment | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/autocomplete | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/avatar | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/badge | already right | rows 2 spread 0 offsets 6 centre diff 0.0078125 |
| /library/banner | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/brand-mark | already right | rows 2 spread 0 offsets 6 centre diff 0.0078125 |
| /library/breadcrumb | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/bubble | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/button | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/button-group | already right | rows 8 spread 0 offsets 6 centre diff 0 |
| /library/calendar | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/card | already right | rows 7 spread 0 offsets 6 centre diff 0 |
| /library/carousel | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/chart | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/checkbox | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/code-block | already right | rows 5 spread 0 offsets 6 centre diff 0.0078125 |
| /library/collapsible | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/combobox | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/command | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/confirm-popover | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/context-menu | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/context-meter | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/copy-button | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/data-table | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/date-picker | already right | rows 7 spread 0 offsets 6 centre diff 0 |
| /library/description-list | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/dialog | already right | rows 2 spread 0 offsets 6 centre diff 0.0078125 |
| /library/diff | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/drawer | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/empty | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/error-state | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/field | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/file-upload | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/filter-bar | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/form | already right: one demo with no name, centred on the page | rows 0 spread null offsets  centre diff - |
| /library/hold-to-confirm | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/hover-card | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/image-compare | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/inline-edit | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/input | already right | rows 6 spread 0 offsets 6 centre diff 0 |
| /library/input-group | already right | rows 7 spread 0 offsets 6 centre diff 0 |
| /library/input-otp | already right | rows 4 spread 0 offsets 6 centre diff 0.0078125 |
| /library/item | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/kbd | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/label | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/lightbox | already right | rows 1 spread 0 offsets 6 centre diff 0 |
| /library/link | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/marker | already right | rows 3 spread 0 offsets 6 centre diff 0.0078125 |
| /library/menu | converted: its note moved from under the row (across the name column) into the demo column | rows 1 spread 0 offsets 6 centre diff 0 |
| /library/menubar | already right | rows 1 spread 0 offsets 6 centre diff 0 |
| /library/message | already right | rows 4 spread 0 offsets 6 centre diff 0.0078125 |
| /library/message-scroller | already right | rows 1 spread 0 offsets 6 centre diff 0.0078125 |
| /library/meter | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/native-select | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/nav-item | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/navigation-menu | already right | rows 1 spread 0 offsets 6 centre diff 0.0078125 |
| /library/number-field | already right | rows 7 spread 0 offsets 6 centre diff 0 |
| /library/page-header | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/pagination | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/password-input | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/popover | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/popup | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/progress | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/prompt-box | already right: one demo with no name, centred on the page | rows 0 spread null offsets  centre diff - |
| /library/questionnaire | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/radio-group | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/range-slider | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/rating | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/resizable | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/rolling-counter | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/scroll-area | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/scroll-progress | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/search-input | already right | rows 6 spread 0 offsets 6 centre diff 0 |
| /library/segmented-control | already right | rows 6 spread 0 offsets 6 centre diff 0 |
| /library/select | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/separator | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/separator-with-label | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/sheet | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/sidebar | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/skeleton | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/slide-to-confirm | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/slider | already right | rows 6 spread 0 offsets 6 centre diff 0 |
| /library/spinner | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/split-view | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/stat-card | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/status-dot | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/stepper | already right | rows 4 spread 0 offsets 6 centre diff 0 |
| /library/switch | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/table | already right: one demo with no name, centred on the page | rows 0 spread null offsets  centre diff - |
| /library/tabs | already right: one demo with no name, centred on the page | rows 0 spread null offsets  centre diff - |
| /library/tags-input | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/text | already right | rows 4 spread 0 offsets 6 centre diff 0.0078125 |
| /library/textarea | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/time-picker | already right | rows 8 spread 0 offsets 6 centre diff 0 |
| /library/timeline | already right: one demo with no name, centred on the page | rows 0 spread null offsets  centre diff - |
| /library/toast | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/toggle | already right | rows 5 spread 0 offsets 6 centre diff 0 |
| /library/toggle-group | already right | rows 7 spread 0 offsets 6 centre diff 0.0078125 |
| /library/toolbar | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /library/tooltip | already right | rows 6 spread 0 offsets 6 centre diff 0 |
| /library/trace | already right | rows 2 spread 0 offsets 6 centre diff 0 |
| /library/tree-view | already right: one demo with no name, centred on the page | rows 0 spread null offsets  centre diff - |
| /library/truncate | already right | rows 3 spread 0 offsets 6 centre diff 0 |
| /motion/animated-icons | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 5 spread 0 offsets 6 centre diff 0 |
| /motion/curves-and-timings | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 3 spread 0 offsets 6 centre diff 0 |
| /motion/day-and-night | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 2 spread 0 offsets 6 centre diff 0 |
| /motion/drum | converted: the stage takes the three columns, its one demo on the demos column; Used by is a name | rows 1 spread 0 offsets 6 centre diff 0 |
| /motion/genie | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 3 spread 0 offsets 6 centre diff 0 |
| /motion/moving-highlight | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 5 spread 0 offsets 6 centre diff 0 |
| /motion/overlay-entrances | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 4 spread 0 offsets 6 centre diff 0 |
| /motion/page-transitions | converted: the stage takes the three columns, its one demo on the demos column; Used by is a name | rows 1 spread 0 offsets 6 centre diff 0 |
| /motion/reduced-motion | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 6 spread 0 offsets 6 centre diff 0 |
| /motion/resizable-snap | converted: the stage takes the three columns, its one demo on the demos column; Used by is a name | rows 1 spread 0 offsets 6 centre diff 0 |
| /motion/sidebar-give-back | converted: the stage takes the three columns, its one demo on the demos column; Used by is a name | rows 1 spread 0 offsets 6 centre diff 0 |
| /motion/spinners | converted: the stage takes the three columns, its one demo on the demos column; Used by is a name | rows 1 spread 0 offsets 6 centre diff 0 |
| /motion/springs | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 3 spread 0 offsets 6 centre diff 0 |
| /motion/ticks-ripple | converted: the stage takes the three columns, its one demo on the demos column; Used by is a name | rows 1 spread 0 offsets 6 centre diff 0 |
| /motion/tooltip-drop-in | converted: captions and headings are now names; Replay and Reduced motion above the demos column; Used by is a name | rows 2 spread 0 offsets 6 centre diff 0 |

## Calls I made

1. The name's first line sits 6 below its demo's top: it shares a line with a 28 control's label, so every short demo keeps the name where 31b had it, and it is inside check 9's 8. Other option: 20, which lines up with a Card's title but hangs below every button.
2. Off a page, the hover lights icon and word as one row: invisible full-width rows carry the hover, and the icons there are out of the tab order and hidden from screen readers (the words are the links; the icons still click). Other option: two separate highlights, half a row each.
3. Words start 8 after the icons' column (text at 36), the gap a Nav item with an icon has. Other option: line them up with the page list's text at 50.
4. Going from a page to another section's index, the list on screen stays under the sliding sheet and becomes the new section's only once covered. Other option: swap it at once, visible under the moving sheet.
5. Folding: the full sidebar stays under the travelling panel and the rail takes its place at the end, so Expand and the rail's foot appear when the slide ends, and the 12 px of list between the rail and the panel's new edge goes then too. Other option: one sidebar that never swaps, a larger rewrite.
6. Search filters by "contains" (Combobox's own), so "acc" finds Accordion only; the dialog's fuzzy match also found looser hits. Other option: my own fuzzy filter, more code.
7. The dim covers the sidebar and the panel but not the top row: the Page Header is a size container, which makes its own layer, so the bar cannot rise above a dim alone; the whole top row does. Other option: dim only the panel's content under the top row and leave the sidebar bright.
8. Page slide: kept the mark and the orders, wrote the direction as plain keyframes per side. Other option: none I could choose without a failure to look at.
9. The Night block holds names and demos only (the empty column that balances the names stays outside), so its inside space is 40 on every side and it is centred; the demos move 92 left while the block shows. Other option: keep the demos still and the block off centre.
10. The fade over the block: a copy of the block's colour and corner sits behind the panel's content, clipped to the scroll area, following the block as it scrolls or resizes, so the fade shows the block's own colour. Other option: stop the block before the fade, which a scrolling page cannot do.
11. Motion stages keep their 640 demos column (as before 31c); Foundations and Library take their widest demo. Other option: Motion at its widest demo too, which would stretch the Sidebar and Page transition frames.
12. Tooltips on the icons are turned off on an index rather than removed, so the icon never remounts and keeps focus. Other option: render the icon bare off a page.
13. The More button is Secondary, like the action it holds. Other option: Outline, as Page Header Actions had it.
14. The mark's link name is "António" as the brief says (31b had "António, home").
15. The halfway shot holds the sheet at 50 percent on the Card page; the live slide sits under the page's own view transition, which a screenshot could not catch mid-move.
16. Commit note: the Part 5 commit message mentions the list rows' room, but that change went in with Part 1's commit (same file); the Part 5 commit holds the slide fix only.

Left out because a piece would have had to change: nothing.

## Commits

- feat: Batch 31c Part 1, the nav: section icons always, a sheet of words over the page list that tucks behind them, folding slides the panel over the sidebar
- feat: Batch 31c Part 2, Search opens its results under the top row's bar
- feat: Batch 31c Part 3, demos share one left edge and their names sit level with their tops
- feat: Batch 31c Part 4, Foundations and Motion stages put their captions in demo row names
- fix: Batch 31c Part 5, the page slide's direction in plain keyframes per side; page list rows get room so their outline and fill are not cut
- feat: Batch 31c Part 7, Copy prompt is a filled Secondary button, in a More menu below 448
- feat: Batch 31c Part 8, António's mark in the sidebar head and the tab icon
- feat: Batch 31c Part 6, a preview in the other theme sits in one block around the names and demos
- fix: Batch 31c Part 6, the block's backdrop stays inside the scrolling area and the names start at the block's padding
- fix: Batch 31c Part 4, Menu's note sits in its demo column
- fix: Batch 31c Part 1, the word's part of the selected fill rides away with the sheet
- chore: Batch 31c changelog

# Report: Batch 05, Rui's header, holding pages, grid first, new miniatures, one spring

Branch batch-05, six commits (one per part, in the order 1, 2, 3, 4, 6, 5, since the Slide to Confirm tile uses the shared spring) plus this report. `npx tsc --noEmit` and `npm run build` clean. Checked on `next start` at port 3240, Chromium. Port 3220 and the main folder were not touched.
ESLint: 3 errors and 4 warnings, the same 7 as at the start. One of the warnings sits in a file this batch touched: overview.tsx line 181 (`aria-hidden` on the list's `role="none"` hover mark), which was there before and is not in a line I changed.
Sheets in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch05/: batch05-header.png, batch05-pages.png, batch05-tiles.png (none above 8000px). Scripts and raw results beside them: check.py and check.json (pages, header numbers and shots, keyboard, Cmd K, reduced motion), sweep.py and sweep.json (header fit at 14 widths, mouse and touch; alignment on section pages), tiles.py and tiles.json, spring.py and spring.json, spring-eq.mjs, sheet.py.

## Part 1. Rui's header
- site-header-bar.tsx: the header sits on the Library overview's container (`mx-auto max-w-[calc(1280px+3rem)] px-6`) on every page. Left to right: wordmark (now a 28 tall box), the section switch centred on the window (now 28: 22 tall segments, as in lab B) with Library, Foundations, Motion and Blocks, then Get started (ghost Button, text only, a link), the theme toggle, Search with ⌘K. Same dock look and behaviour: fluid hover, selected fill, tooltips.
- Bottom edge: transparent at the top, the border colour once the window scrolls, 150 on the even curve; `transition-property: none` with reduced motion (measured).
- Blocks icon: iconmcp layout-bento (four blocks of different sizes), vendored as LayoutBentoIcon.
- Cmd K lists Blocks and Get started after the three overviews (no New mark on either).
- Removed: /lab/header (both files), the header's `/lab` exclusion, the `sections` export, and PieceSearch's `hotkey` prop (only the lab used it). `isPiecePage` stays (the section shell uses it).

Measured (same in Day and Night):

| | header | controls | gaps | dock centre to window | wordmark to title | Search to content right |
|---|---|---|---|---|---|---|
| /library 1920, 1440, 1024 | 56 | 28 x5 | 8, 8 | 0 | 0 | 0 |
| /foundations, /motion, /blocks, /get-started, 1920 and 1440 | 56 | 28 x5 | 8, 8 | 0 | 0 | 0 |
| /library 390 (touch) | 56 | 28 x4 | 8 | 0 | 0 | 0 |

Keyboard: Tab goes António, Library, Foundations, Motion, Blocks, Get started, theme toggle, Search. Cmd K opens; typing Blocks or Get started and Enter goes there.

**Alignment notes** (not changed, as the brief asks). Piece pages, Foundations pages and Motion pages share one shell (262 sidebar, content up to 1280 centred in the room right of it, 40px sides), so all three measure the same:
- 1920: the content starts 131px right of the wordmark and ends 131px right of Search's edge (content 451 to 1731, header 320 to 1600). The whole column sits 131 to the right.
- 1440: the content starts 222px right of the wordmark and ends 40px right of Search's edge (content 302 to 1400, header 80 to 1360).
- The Foundations and Motion overviews, /blocks and /get-started line up exactly (0 and 0).

## Part 2. Blocks holding page
src/app/blocks/page.tsx: overview layout (the same main as the other overviews, title "Blocks"), a bordered Empty with the Blocks icon and the given line, nothing else. The dock's selected fill sits on Blocks (measured aria-current). Reached from the dock and Cmd K (both checked). Page change: a fade, as between other sections.

## Part 3. Get started holding page
src/app/get-started/page.tsx: overview layout, title "Get started", a bordered Empty with the terminal icon, the given line and an outline "Explore library" button to /library (the landing's wording). The header's Get started carries aria-current there. Reached from the header button and Cmd K; the button goes to /library (all checked).

## Part 4. Grid first
The toggle shows Grid, then List; with nothing stored the page opens on Grid (measured: `data-library-view` grid, Grid pressed, grid visible). A stored List still shows List before paint (the Library layout's script now marks only a stored List). Grid is also what the server renders, so the first paint is right either way.

## Part 5. Miniatures
Seven new tiles in miniatures.tsx, same rules as Batch 03 (scaled to fit inside 16px, aria-hidden, inert, still at rest, wake on hover or keyboard focus only):

| Tile | Built from | Wake | Scale |
|---|---|---|---|
| Rolling Counter | the real piece | 128 rolls to 129, only the units move | 1 |
| Image Compare | drawn with image-compare.tsx's classes | handle and cut move 40 to 68 percent, 300 drum | 0.60 |
| Slide to Confirm | drawn with slide-to-confirm.tsx's classes | thumb travels to 55 percent (450), held 150, let go on the shared rubber Spring, back at 0 about 200 later | 0.68 |
| Hold to Confirm | the real Button with hold-to-confirm.tsx's fill | fill sweeps to half at the hold's pace (600 of 1200), drains 300 even | 1 |
| Context Meter | the real piece | History 41k to 67k, so 84k to 110k of 200k, on its 150 width change | 0.68 |
| Popup | drawn open with popup.tsx's trigger and Select's rows | static | 0.56 |
| Prompt Box | the real piece | the tray opens with "Checking Saturday's swell", Step 1, field does not move | 0.61 |

Checked in Day and Night: every one still at rest (same value 600ms apart), wakes on hover, goes back to rest on leaving, wakes on keyboard focus; none wakes with reduced motion; a tap on touch opens the piece page. No miniature leaves its well. No console errors.

Search Input: left as it is. The expanding form at rest is a 28px square with an icon, which at tile scale reads as a lone icon, not a search field; the current full field miniature reads better.

## Part 6. One spring
slider.tsx exports `Spring` and `rubber` (no change to constants or behaviour). slide-to-confirm.tsx holds a `Spring` with the rubber constants in its ref and steps it each frame; its own integrator and constants are gone. The wall at the track's start and the settle test are the same as before.
- Frame by frame: the old loop and the new one give identical values (spring-eq.mjs: 28 runs at 30, 60, 120 and 144 fps with uneven frames, from 7 start and target pairs, worst difference 0).
- Live, matching Batch 04: 0px jump on grab; let go at 120px, back at 0 within 150ms with no overshoot past the start; reduced motion back at once; Arrow Right before taking hold does nothing (0), after Enter 25; four steps confirm; a drag to the end confirms.
- Slider: drag and Arrow keys work as before (64 to 91, then 92).

## Checks
- Every page 200 in Day and Night with no console errors: /library (grid and list), /library/button, /foundations, /foundations/colour, /motion, /motion/genie, /blocks, /get-started, / (20 runs). The landing shows no header, as before.
- No sideways overflow at 1024 and 390.
- Header fit sweep, 360 to 1280, mouse and touch: the dock never meets the wordmark or the right group (smallest gap 7px, touch at 390).
- Reduced motion: the header edge has no transition, tiles do not wake, the dock still navigates.

## Calls I made
- **Narrow widths (my change beyond the brief).** With four sections and Get started, the header did not fit: at 390 the dock overlapped the right group by 92px, and between 768 and about 910 the 240px Search field would have run into the dock. So: Get started hides below 640 (it is in Cmd K), and Search is the icon button below 1024 (it was below 768).
- **Touch names (my change beyond the brief).** On touch the dock used to show every section's name from 640, which with four makes it 374 wide and collides at 640 to 700 and at 1024. Now the current section shows its name from 390, every section from 1280, and below 390 only icons show (at 360 the current name did not fit).
- The /blocks and /get-started pages do not scroll in a 1000 tall window, so their "scrolled" shots were taken in a 360 tall window. The same went for /library/button and /foundations, which do not scroll in a 1000 tall window either.
- Get started uses the stock ghost Button weight (500), like the wordmark. Search keeps its 400.
- Both holding pages show the Empty piece's icon above the line (Blocks icon, terminal icon). The brief says "no other content"; I read the icon as part of the Empty piece. Easy to drop.
- Get started's link is an outline Button "Explore library", the landing's wording, rather than an inline text link.
- Blocks and Get started carry no New mark in Cmd K, since they are holding pages.
- `rubber` is exported along with `Spring`, so the constants also live in one place.
- Four tiles are drawn rather than the live piece (Image Compare, Slide to Confirm, Hold to Confirm, Popup): the real ones only move under a pointer or hold internal state with no prop to drive it. They use the pieces' own classes. The Slide to Confirm tile springs back on the real shared Spring.
- Image Compare's tile art is a shorter copy of the demo's Ericeira drawing (the demo does not export it).
- Popup's tile is the demo's booking row (Tomás Amaro, Sat 5 Dec, Improver). A sentence cut badly under the open list.
- The awake shots show the existing "New" tooltip above each tile's mark, since hovering the tile also hovers its row.

## Skipped or uncertain
- Chromium only, no Safari or Firefox pass.
- The header's scroll edge listens to the window's scroll. Pages whose content scrolls inside its own box would not show it; none do today.

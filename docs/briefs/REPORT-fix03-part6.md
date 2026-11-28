# Report: Fix 03 Part 6, Safari and Firefox

Branch fix-03. Production build, type-check and lint on the changed file are clean. Checked on `next start` at port 3276 (3210 and 3212 left alone).
Sheets: screenshots/fix03/part6/part6-sheet-day.png and part6-sheet-night.png. Scripts and raw results beside them: pages.cjs, moving.cjs, select.cjs, compare.py, sheet.py, and the .json files. Side by side review boards for every moving part: review-*.png; raw frames in frames/.

Safari here means WebKit 27.2, the engine inside Safari, run by Playwright 1.65 (installed in /tmp/pw, outside the project, so no new package in António). Chromium is Chrome for Testing 159.

## Firefox: not run (open)
Firefox would not start on this Mac (macOS 27.3) in any mode:
- Playwright 1.58's Firefox 146 hangs at launch (its graphics compositor fails: "RenderCompositorSWGL failed mapping default framebuffer"), headless and with a window.
- Playwright 1.65's Firefox 159 exits at once with "Could not find profile folder", whatever profile path, temp folder or settings it is given.
Both builds are newer than macOS 27.3 supports for automation. Nothing in Firefox is verified. What I checked by reading the code instead is under "Firefox risks". The quickest real check is Rui opening the site in an installed Firefox (none is installed on this Mac).

## 1. Every page
126 pages (landing, the three overviews, 99 piece pages, every Foundations and Motion page; this is everything in Parts 1 to 5 and every page the review list items point at), each at 1920 and 1180, Day and Night, in Chromium and WebKit: 1,008 page loads.
- Status 200, no console errors, nothing overflowing sideways (the page does not scroll sideways and no element pokes past the right edge outside a scrolling or clipping box): all pass in both.
- claude/REVIEW-LIST is not in the repo, so I could not read items 1 to 77 one by one; the sweep covers every page the site has, so every item's page is in it.
- Two things the first run flagged were the test, not the site: `/library/row` is a shared helper file in the demos folder, not a page (404 is correct; now skipped), and WebKit logs a prefetch it cuts short when the test jumps to the next page as an error ("Fetch API cannot load ...?_rsc= due to access control checks"). Each flagged page reloaded on its own with a 4s wait shows no errors, so the sweep ignores only that message.

## 2. Moving parts
| Feature | Chrome | Safari | Firefox | Fixed or open |
|---|---|---|---|---|
| Page transitions (slide in a section, Back and Forward) | slides, 100 out then 300 in | same timings and curves, measured per frame | not run | same |
| Page transitions without View Transitions (fallback) | page swaps, Back uses the still copy, marks clear | same | not run | same |
| Genie on a menu (Dropdown Menu) | pours on two springs | same | not run | same |
| Genie on a select | pours, 533ms | faded in over 150ms, no pour | not run | **fixed**, now pours, 533ms |
| Genie on Combobox, Autocomplete, Popover, Menubar | pours | pours, no flash before | not run | same |
| Fluid hover, nav (gap stays lit, glide, settle) | yes | same positions at every sample | not run | same |
| Fluid hover, menu | yes | same | not run | same |
| Ticks while scrolling | ripple to the current tick, settles | same widths at every sample | not run | same |
| Resizable learning (taught width holds within 10px) | holds at 310 | holds at 310 | not run | same |
| Slider spring and rubber stretch | yes | same (track 255 vs 257px mid stretch, timing) | not run | same |
| Switch squish | yes | same, settled identical | not run | same |
| Day and Night circle reveal | runs on the view transition | same pseudo animations | not run | same |
| Dock magnification | 1.25 under the pointer, falloff, no overlap, tooltip | same sizes to 0.2px | not run | same |
| Data Table resize and header drag | +60px, Date to the front, marker shows | same | not run | same |
| Nav filter (typing, case and accent, Esc, no matches, Enter, kept on next page) | yes | same | not run | same |
| Cmd click on a nav row | new tab, page stays; plain click navigates | same | not run | same |
| Reduced motion (menu, theme, page change) | no travel, no reveal, fade | same | not run | same |

Settled frames differ by under 2% of pixels between the browsers everywhere (font smoothing), except the dock board at 5%: the pointer lands a few pixels apart in the two runs, the sizes measured are the same.

## 3. The fix
- **Genie on Select in Safari** (src/components/ui/use-genie.ts). Safari marks the Select's list open one frame before it has been placed next to its field, so the Genie found no trigger to pour from and fell back to the fade it uses for reduced motion. Now, when opening and the popup is not placed yet, it stays hidden for up to three frames, then pours from closed (or falls back to the fade if it is still not placed). In Chrome the trigger is found on the first frame, so this path never runs and Chrome is unchanged (checked frame by frame: same 533ms pour as before). Checked after the fix in both browsers: the six popups with a Genie pour with no frame of the list showing before; keyboard on the Select (Arrow Down opens, Arrow Down and Enter pick Peniche, Baleal, Tab moves on); Day and Night; reduced motion keeps the plain 150ms fade with no shape.

## Firefox risks (read from the code, not run)
- Textarea grow mode and the auto sizing Textarea use `field-sizing: content`. Where a browser lacks it, the field keeps its default height and scrolls instead of growing. I did not add a script fallback because I cannot see Firefox to check it.
- Page transitions and the Day and Night reveal rely on View Transitions. Without them the fallback runs (pages swap, the theme changes at once), which is checked above by removing View Transitions in Chrome and Safari.
- `document.activeViewTransition` is read to know when a slide ends; where a browser does not have it, a 600ms timer clears the mark instead. That path is simple but not run anywhere here.

## Calls I made
- Safari checked through WebKit (Safari's engine) in Playwright, not the Safari app; it is the closest automated check.
- Playwright 1.65 and its browsers were installed outside the project (/tmp/pw and the usual browser cache) so António's packages did not change.
- Treated WebKit's cut short prefetch messages as a test artifact (only when the test leaves a page mid prefetch), after rechecking each flagged page on its own.
- Pass mark for "differed": numbers and frames compared at set times; small timing offsets between the runs (a frame sampled a few ms later) with the same settled state counted as the same.
- WebKit screenshots show the page under a running view transition rather than the transition layer, so the page transition and theme reveal were compared by their animations' timings per frame, not by pictures.
- Sheet holds only the Select, the one part that differed, Chromium and Safari, Day and Night; no before frame of Safari's old fade (the numbers above stand for it: opacity 0.43 at 12ms, full list at 40ms, no shape).

## Skipped or uncertain
- Firefox, all of it (above).
- The page transition in Safari is verified by timings, not by eye; worth one look in the Safari app.

## Icon swaps
None.

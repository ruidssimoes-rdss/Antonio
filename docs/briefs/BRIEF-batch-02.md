# Batch 02: fixes, Rui's five picks, the Motion tab, the icon pass

## How this runs
Four parts, each run by its own headless session, one after another, overnight. Your prompt names the part you do. Do that part only, then stop.
- Branch: `batch-02`. Part 1 creates it off main (main is at aa3eda8, Batch 01 merged). Parts 2 to 4 continue on it.
- Commit at the end of your part with a plain message (no attribution lines). Never merge, push or touch remotes.
- If the build fails and you cannot fix it inside your part's scope, commit what builds, write the report with FAILED as its first line, and stop.
- Rui asked for everything below (picks board 27 Nov 22:39, Motion tab 22:43, Batch 01 review 28 Nov). It counts as a screen needing it.
- Ports 3210 and 3212 hold stale `next start` servers from Batch 01. Leave them; use another port. The dev server stalls on this drive: check with a production build and `next start`.

## Read first (every part)
- CLAUDE.md, src/app/globals.css, the top 20 lines of CHANGELOG.md.
- docs/briefs/BRIEF-batch-01.md, section "Rules for every piece": all ten rules apply here too, except rule 3 (motion), which this brief replaces for the pieces it names, and rule 9 (no new packages at all in Batch 02).
- docs/briefs/batch02-board.html: Rui's picks with the exact reference code (timings, spring constants, learning maths). Build from it on António's variables; do not copy its CSS colours.
- docs/briefs/REPORT-motion-01.md section 1 (how motion is wired), and the Batch 01 reports REPORT-batch01-part1.md to part4.md.
- The premium-ui skill if it is installed.

## Checks at the end of every part
- `npm run build` and type-check clean. Delete .next first if a change seems to do nothing.
- Every new or changed page returns 200 and renders in Day and Night with no console errors.
- Keyboard pass on everything new or changed that takes input: Tab in, operate, Tab out.
- Reduced motion pass (emulate prefers-reduced-motion) on everything that moves.
- Screenshots at 1920 wide, Day and Night, method in screenshots/motion02/shoot.py, saved to screenshots/batch02/part<N>/. Contact sheets `part<N>-sheet-day.png` and `part<N>-sheet-night.png`: each tile cropped to the preview stage only (no site header, sidebar or code panel), named, at most three tiles per row.
- For anything that moves, also a frame strip in the sheet: three frames (start, middle, settled) side by side, captured at set times after the trigger, so Rui sees the motion in a still image.
- One dated line at the top of CHANGELOG.md for your part.
- Report: docs/briefs/REPORT-batch02-part<N>.md with what was built or fixed, **Calls I made** (every decision with no precedent, one line each, so Rui can overrule), skipped or uncertain items, icon swaps.

---

## Part 1: fixes (TIMELINE list E) and copy
1. **Landing drum edge.** Rui sees a faint edge above the top word and below the bottom word of the landing word drum (live site, before the Batch 01 drum fix). On a production build, screenshot both ends of the drum at 2x zoom in Day and Night. If any edge or line shows, fix the mask in src/components/landing/word-drum.tsx so the fade ends in the page background with nothing visible. Put the crops in the sheet either way.
2. **Message Scroller.** The jump to bottom button sits on the last bubble's text. The last bubble's text never sits under the button: while the button can show, the scroll content keeps a bottom gap of the button's height plus António's small spacing step. Nothing jumps when the button appears or goes.
3. **Form.** Before the first submit no errors show. After a submit, each field rechecks as it changes: its error clears the moment it is valid and returns if it becomes invalid again. A filled, valid field never shows an error.
4. **Timeline** shows status changes with the Status Dot piece. **Description List** copyable values use the Copy Button piece. Remove any one off markup they used instead.
5. **Confirm Popover** moves from group Actions to Overlays in src/app/library/pieces.tsx.
6. **Sheet copy.** The Sheet demo line becomes exactly: "Changes apply to Day and Night after saving." Sheet layout unchanged.
7. **Pronoun sweep.** Every demo in src/app/library/demos/, every description and code sample in pieces.tsx, and every Foundations text: no I, me, my, you, your. Reword, keep the meaning. List each change in the report. Example: "before you save" becomes "before saving".
Scope: the files named, src/app/library/, src/app/foundations/ (copy only), CHANGELOG.md, report, screenshots.

## Part 2: the motion pieces (TIMELINE list B)
1. **CLAUDE.md motion line.** Replace the sentence that starts "Physical controls:" with exactly:
   "Physical controls: the Slider (thumb spring, swaying value tag, rubber stretch), the Switch (squish) and the Genie (menus, popovers, selects and comboboxes pour out of their trigger on two springs) are the only springy pieces. Resizable learns the widths it is let go at. Spinners: six looks, Dots by default; reduced motion slows them to a 3s cycle instead of stopping them."
2. **Spinner.** src/components/ui/spinner.tsx becomes one component with `variant`: "ticks", "ring", "dots", "bars", "pixels", "arc". Default "dots". Shapes and timings from the board's spinner section, drawn in currentColor so it takes the text colour it sits in (Primary button text included). Sizes follow the existing size classes; default size unchanged. role="status", aria-label "Loading". Reduced motion: same look, 3s cycle. Every place that uses Spinner keeps working and gets Dots. Shimmer, Orbit and the lucide style loader are gone. Demo: the six large in a row with their names, each inside a Primary button reading "Saving", and three sizes of the default. pieces.tsx code sample matches.
3. **Resizable: learns (pick C).** In src/components/ui/resizable.tsx, so Split View and every resizable layout get it:
   - Every let go of a handle is a sample in pixels. A let go within 2s of the previous one replaces it. Keep the last 40.
   - The learned width is the board's `favourite()`: recency weights halve every 5 samples, Gaussian kernel with sigma 8px, a width needs support of 2.5 from samples within 16px. A new learned width replaces the old only if it differs by more than 10px.
   - While dragging within 10px of the learned width, the edge holds on it and the handle line thickens (the board's held state, on António's border and foreground tokens). Holding still for 300ms (hand moving under 2px) lets go: the edge follows the hand again, offset kept, for the rest of that drag.
   - While dragging only, a faint dashed marker shows the learned width. Nothing shows at rest.
   - Arrow keys move the edge 8px and never snap. Home and End as stock.
   - Works on horizontal and vertical groups, per handle. Learned widths persist per group in localStorage when the group has an `id`, else for the session only. Wrap storage in try/catch.
   - Reduced motion: the hold and release are positional, nothing animates, so no change.
   - Demo: Split View style list and detail, a quiet width readout, one line under the stage: "Let go near the same width three times. The edge then holds there; a short pause lets go." and a small "Forget learned width" button.
4. **Genie (pick A).** A shared hook, src/components/ui/use-genie.ts, used by the popups of Dropdown Menu, Menubar, Popover (and everything built on Popover: Date Picker, Confirm Popover, Filter Bar, Time Picker and others), Select, Combobox, Autocomplete and Tags Input suggestions.
   - Two springs, mass 1, constants exactly as the board: opening front stiffness 520 damping 34, back 260 and 28; closing front 300 and 30, back 520 and 40. Front edge is the popup edge far from the trigger, back edge the edge nearest it. The back spring also drives the cross axis: from half the trigger's cross size at the trigger's centre to the popup's full size and centre. Content fades in between back progress 0.45 and 0.75 when opening, out between 0.7 and 1 when closing.
   - Works for every side the popup can open on (below, above, start, end), including when it flips.
   - The popup's position and layout do not change: draw the moving shape by clipping or a shape layer, so border, corner and shadow follow the shape with no shadow pop when it settles.
   - Toggling mid animation reverses from the current position and speed. Focus moves exactly as today, on open.
   - Close keeps the popup mounted until the springs settle, then unmounts.
   - Reduced motion: no shape; the popup fades in 150 and out 100 on António's curves.
   - Tooltips and Hover Card keep the Motion 01 drop in. Context Menu (opens at the pointer, no trigger) and Navigation Menu keep theirs too.
   - The Library pages of the pieces above need no demo change; the Dropdown Menu page gets one line under the stage: "Opens out of its button and pours back in."
Scope: CLAUDE.md (that one sentence), src/components/ui/, src/app/library/ (demos, pieces.tsx), CHANGELOG.md, report, screenshots. Do not touch slider.tsx or switch.tsx springs.

## Part 3: page transitions and the Motion tab (TIMELINE lists B and D)
1. **Page transitions (pick C).** In Library, Foundations and Motion, moving from one page to another in the same section:
   - Only the main content column moves. Header, sidebar and dock stay still.
   - Direction from the two pages' order in that section's sidebar (Overview first): further down slides in from the right, further up from the left. Old page out in 100 on the even curve moving 8px toward the far side; new page in from 12px on the drum curve in 300. Same rule for sidebar clicks, Cmd K, links and browser Back and Forward.
   - Between sections, or from or to the landing: no slide; old out in 100, new in in 150.
   - Nothing moves on first load. Reduced motion: fades only, as between sections. Browsers without View Transitions: no animation.
   - Build: Next 16's experimental viewTransition with React's ViewTransition, or the browser View Transitions API driven from the router, whichever works in this Next and React version. No new packages. Say which in the report.
   - Add at the end of the CLAUDE.md line that starts "Motion:" the sentence: "Pages slide in from the side they sit on in their section's list (300, drum curve); between sections and with reduced motion they only fade."
2. **Motion tab.** A third section beside Library and Foundations.
   - Header dock (src/components/site-header-bar.tsx): third item, href "/motion", name "Motion", hint "Curves, springs and timings". Icon: the nearest existing icon for now; Part 4 vendors the real one.
   - Routes: src/app/motion/ with layout (same LibraryShell pattern as src/app/foundations/layout.tsx), an Overview page and /motion/[slug].
   - Overview: same layout as the Foundations overview, one plate per behaviour with a still drawing. Nothing moves on load or hover.
   - The Motion plate leaves Foundations: remove it from src/app/foundations/foundations.tsx and redirect /foundations/motion permanently to /motion/curves-and-timings. Its specimen table moves to that page.
   - Each behaviour page in the piece page layout: a stage with a Replay button that runs the behaviour on real António pieces; a "Reduced motion" switch on the stage that shows the reduced version on that stage only; the code panel with the timings, curves and variables from globals.css (or the spring constants) and a short code sample; and "Used by" with links to the Library pages of the pieces that use it.
   - The local reduced motion switch: pieces read reduced motion through one place (a hook plus a scoping data attribute or class) so a stage can force it. If pieces read it through CSS media queries today, mirror the reduced motion rules under the scope. Report how.
   - Pages, in this order, slugs from the names: Curves and timings, Moving highlight, Springs (Slider and Switch), Genie, Day and Night, Page transitions, Drum, Tooltip drop in, Ticks ripple, Sidebar give back, Resizable snap, Spinners. Facts on each page come from globals.css, CLAUDE.md, REPORT-motion-01.md, REPORT-motion-02.md and the code; nothing invented.
   - If Foundations pages show in Cmd K, Motion pages do too.
   - Copy: no pronouns, no em or en dashes, short and plain.
Scope: CLAUDE.md (that one sentence), src/app/ (motion, foundations, library shell and layouts), src/components/site-header-bar.tsx, src/components/ui/ only for the reduced motion hook, next.config.ts only for viewTransition or the redirect, CHANGELOG.md, report, screenshots.

## Part 4: icon pass (TIMELINE list G)
1. First check IconMCP answers (`mcp__iconmcp`). If it does not, write the report with FAILED as its first line ("IconMCP unreachable"), commit nothing, and stop.
2. Use the same IconMCP set and stroke style as the icons already in src/components/icons.tsx. Vendor into icons.tsx only.
3. A Library icon of its own for each of the 35 Batch 01 pieces (lists in TIMELINE C), so no piece borrows another piece's icon. The swaps are listed under "Icon swaps" in REPORT-batch01-part2.md to part4.md.
4. Inside pieces: a star for Rating (marks are dots now), eye and eye off for Password Input (text button now), folder and open folder for Tree View (box now), upload for File Upload.
5. Motion: the dock icon, and one icon per Motion page for its sidebar row and overview plate.
6. Any icon swap listed in REPORT-batch02-part1.md to part3.md.
7. Sheet: every changed icon in the Library list and in its piece, Day and Night.
Scope: src/components/icons.tsx, the files that use the swapped icons, pieces.tsx, src/app/motion/, src/components/site-header-bar.tsx, CHANGELOG.md, report, screenshots.

---

## Do NOT
- No new packages.
- No merge, push or remote changes.
- No changes to the motion variables' values, the Slider or Switch springs, the Sheet layout, or the landing beyond Part 1 item 1.
- No Library grid thumbnails (list F, Batch 03).
- Sidebar hover and selected greys in Day stay stock.
- Never read or reference the archived Soma work.

## Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Change seems to do nothing | stale .next | delete .next, rebuild |
| Popup vanishes before the close spring runs | Base UI unmounts after CSS animations only; a requestAnimationFrame spring is not seen | keep it mounted through Base UI's route for JS animations (actionsRef with unmount, see Base UI docs) and unmount when the springs settle |
| Genie shadow pops at the end | clip-path cuts the shadow during the animation | draw the shape on a layer that carries border, corner and shadow, or animate the shadow with the shape |
| Popup jumps on flip | shape computed from the requested side, not the final side | read the final side from the popup's data-side |
| Learned width drifts with window size | samples stored as percentages | store pixels; convert to the group's units on use |
| Page slides on first load | transition wired to every render | only on a navigation after hydration |
| Slide goes the wrong way from Cmd K | direction from history, not list order | direction from both pages' sidebar order |
| Night text too bright | raw white or light literal | Night text tokens |
| IconMCP tools missing | allowed tool named with the wrong case | the server is `iconmcp`; tools are `mcp__iconmcp__*` |

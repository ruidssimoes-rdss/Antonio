# Report: Batch 02 Part 3, page transitions and the Motion tab

Branch `batch-02`, on top of Part 2 (b024460). One commit for this part. Nothing merged, pushed or deployed; no remotes touched. No packages added.

## What was built

### 1. Page transitions (pick C)
- **Build: React's `ViewTransition` (React 19.3) inside Next 16.4's App Router**, which needs no `experimental.viewTransition` flag in this version (Next's bundled docs: "View transitions work in the App Router with no configuration"). next.config.ts is unchanged for this; it only gains the redirect.
- `src/app/page-transition.tsx`:
  - `PageNavMark` (in the root layout) works out the kind of change from both pages' places in their section's sidebar order (Overview first): `forward` (further down), `back` (further up) or `fade` (another section, the landing, an unlisted page, or reduced motion). It writes `<html data-page-nav>` while the new page renders, before React captures the old page, and clears it when the view transition finishes.
  - `PageTransition` wraps each page's content (the overviews' main, PieceView's column); `SidebarTransition` wraps the sidebar; `SiteTransition` in the root layout swaps the landing and the rest of the site as one.
- globals.css turns the mark into the moves: old page out in 100 on the even curve, 8px toward the far side; new page in after it from 12px, 300 on the drum curve. A fade moves nothing and the new page comes in over 150. The header is pinned above the moving page for the change (named only while `data-page-nav` is set, so the Day and Night circle is untouched). The sidebar stays still from page to page and only fades when it comes or goes (overview to page, or another section).
- **Back and Forward.** React renders a history change at once, inside the browser's popstate event, and runs no view transition for it (checked). So just before Next handles the event, a still, inert copy of the page on screen is laid over it; once the new page is in, the copy leaves and the page arrives with the same moves and timings (Web Animations on the motion variables). Direction comes from list order, not from history: Back from Badge to Card slides in from the right.
- Nothing moves on first load. Reduced motion: fades only. Browsers without View Transitions: links do not animate.
- CLAUDE.md: the brief's sentence added at the end of the "Motion:" line, word for word.

### 2. Motion tab
- **Dock**: third item, href /motion, name "Motion", hint "Curves, springs and timings", icon SliderHorizontalIcon (the old Motion foundation's icon) until Part 4.
- **Routes**: src/app/motion/ with layout.tsx (the Foundations pattern on LibraryShell), page.tsx (the overview, the Foundations overview layout, twelve still plates, nothing moves on load or hover), [slug]/page.tsx (the piece page layout through PieceView). Files: motion.tsx (the list, codes, Used by), stage.tsx (the stage frame), stages.tsx (the twelve stages), art.tsx (the plates), timings.tsx (the moved table), source.ts (reads globals.css and the pieces at build time for the code panels).
- **Pages, in order**: Curves and timings, Moving highlight, Springs (Slider and Switch), Genie, Day and Night, Page transitions, Drum, Tooltip drop in, Ticks ripple, Sidebar give back, Resizable snap, Spinners.
- **Each page**: a stage with Replay (runs the behaviour on real pieces, never on load) and a "Reduced motion" switch for that stage only; the code panel with the variables, curves or spring constants (quoted from globals.css, use-genie.ts, slider.tsx, scroll-progress.tsx, resizable.tsx and word-drum.tsx at build time, so they cannot drift) and a short sample; "Used by" with links to the Library pages.
- **Motion plate leaves Foundations**: removed from foundations.tsx (and its art, specimen and code); `/foundations/motion` redirects permanently (308) to `/motion/curves-and-timings`, where its timing table now sits under the two curve lanes. Foundations overview now says eleven plates; its description drops "motion".
- **Cmd K**: Foundations shows there as one "Foundations" page, not per page, so Motion is added the same way: "Motion" under Pages.

### 3. Reduced motion through one place (how the local switch works)
- `src/components/ui/use-reduced-motion.ts`: `prefersReducedMotion(element)` (the Mac's setting, or the element sits inside `[data-reduced-motion]`), `useReducedMotion()` for code that reads it while rendering, `ReducedMotionScope` (context), and `useReducedMotionAttribute()` so a popup rendered in a portal outside the stage carries the scope too.
- CSS: globals.css redefines Tailwind's `motion-reduce` and `motion-safe` variants to read both the media query and the `[data-reduced-motion]` scope. Every existing `motion-reduce:` and `motion-safe:` class now honours a stage's switch with no change to the pieces (checked in the compiled CSS). Specificity is unchanged (`:where`).
- Pieces moved onto the hook: Switch, Slider, Genie (reads the trigger and the popup), the glide highlight, Tooltip and Dropdown Menu popups (scope attribute), Spinner (its 3s rule mirrored under the scope), the theme toggle, and the landing drum.

## Calls I made
- globals.css changed (custom variants and page transition rules). It is in src/app/ but not named in the scope; the variants have to live in the Tailwind entry file.
- The landing drum (word-drum.tsx) and theme-toggle.tsx read reduced motion through the new function. One line each; the landing looks and behaves as before. Needed for the Drum and Day and Night stages' switches.
- LibraryShell now always keeps its row mounted (the overview sits in it without the sidebar). React only animates a ViewTransition that is itself added or removed, so without this, overview to page had no enter. Previews still pass straight through.
- Between an overview and a page in the same section, the main column slides and the sidebar fades in or out (it cannot stay still when it is not on one of the two pages).
- Back and Forward use the still-copy method above, not a view transition. Below the header only; for 100ms the copy can differ slightly from the live page (for example the code panel's empty area).
- The header is pinned only during page changes, so the Day and Night circle still covers it as before.
- The stage controls sit in a row at the top of the stage: Replay (outline, small, RefreshCcwIcon) at the left, the switch with its label at the right. "Used by" is a quiet row at the bottom of the stage, since piece pages have no slot under the workbench.
- Used by for behaviours no piece uses: Day and Night, "The header" (links to /); Drum, "The landing" (/); Page transitions, Library, Foundations and Motion.
- Stage copy and choices: Curves runs two Badges along tracks, 300 on each curve. Moving highlight steps Tabs and a Toggle Group three times, 500ms apart; the menu is live but not part of Replay. Springs flips the Switch on and back and plays a pointer drag of the Slider past the end. Genie opens the menu (below) then the Popover (above), then puts focus back on Replay. Day and Night presses the real toggle, so the whole site changes. Page transitions is a small frame with five Library pieces and their real descriptions. Drum restarts from its first word (and restarts when the switch changes, as it reads reduced motion when it starts). Tooltip opens for 1.4s. Ticks scrolls a list of the first 24 pieces three times. Sidebar closes and reopens. Resizable forgets, lets go near 250px three times 2.6s apart, then drags back through the learned width (about 8s). Spinners restart their cycles.
- Slider and Resizable replays are played as pointer events, so the pieces' own drag code runs.
- Plate drawings with no precedent: two curves; a three-cell toggle; a Switch and a Slider; a button with paper flaring from it; Night as a circle over Day; a sidebar and a sliding page; three drum words; a tooltip over an icon button; graded ticks; a sidebar and a page; two panes with a held line and a dashed marker; three dots.
- Motion page icons (Part 4 replaces them): Curves ClockIcon, Moving highlight SegmentedControlIcon, Springs ToggleOnIcon, Genie DropdownIcon, Day and Night MoonIcon, Page transitions ArrowRightIcon, Drum TypeIcon, Tooltip TooltipIcon, Ticks MouseScrollIcon, Sidebar SidebarLeftIcon, Resizable LayoutSplitIcon, Spinners LoaderCircleIcon.
- One-line descriptions (the "why" on each plate and page title) are mine, taken from the facts in CLAUDE.md and the reports.
- theme.ts no longer reads slider.tsx (its springs were only used by the removed Motion code); source.ts reads it instead.

## Checks
- `npx tsc --noEmit` clean. `rm -rf .next && npm run build` clean, no warnings. ESLint clean on every changed file.
- `next start` on port 3216 (3210 and 3212 left alone).
- check.py: /, /library, /library/button, /foundations, /foundations/colour, /motion and all twelve Motion pages return 200 in Day and Night with no page or console errors; Replay does what it says on every page (menu and popover open and close, tooltip opens and closes, tabs step, slider dragged to 100, sidebar closes and reopens, ticks scroll, Resizable learns 252 from 249, 255, 251, the theme flips); the switch puts the scope on each stage, Tabs' indicator goes to `transition: none` and Spinners to 3s under it. `/foundations/motion` returns 308 to `/motion/curves-and-timings`.
- Page transitions (probe): every click change within a section runs old out and new in; overview to page and back, section to section, landing to site and back all animate; Back and Forward run the copy and the page in with the right direction.
- keyboard.py: Tab to the dock, arrows to Motion, Enter goes to /motion; Cmd K "Motion" goes there; on a Motion page Tab reaches Replay (Enter runs it, focus comes back to it), the switch (Space toggles it), the pieces, the Used by links, Copy code, then Previous and Next; Option+arrows change page with forward and back slides.
- reduced.py (emulated reduced motion): every page replays with no errors; Genie only fades (150 in, 100 out), Day and Night swaps at once, Tooltip only fades, Spinners run 3s; page changes are marked fade.
- Screenshots: screenshots/batch02/part3/ (gitignored, as in Part 2), `part3-sheet-day.png` and `part3-sheet-night.png`: 16 tiles (overviews, dock, Cmd K, the twelve stages) then 20 frame strips taken with animations paused at set times (site forward, up, Back button, section fade, reduced fade; each stage's Replay, Genie and Spinners with the switch on).

## Skipped or uncertain
- Back or Forward to a page Next has to fetch again may run React's own view transition instead; then the old page leaves but the new one appears at once. Not seen in testing (every page here is prerendered).
- Chrome only was tested (Playwright Chromium). Safari and Firefox were not.
- The Curves and timings table is moved as it was (Motion 02), with no rows for Genie, Spinners, Resizable or page transitions; those live on their own pages.

## Icon swaps
- Dock: SliderHorizontalIcon for Motion (nearest existing). The twelve page icons above are borrowed too. All for Part 4.

PASSED

# Batch 30b report: fixes from Rui's review

Branch batch-30, worktree /Volumes/Rui-Storage/Projects/Antonio-w30, 1 Dec 2026. The production server is running again on port 3400 (log /tmp/w30-server.log). Nothing merged or pushed, no remotes, no new dependencies, no new icons.

## What changed
1. Base: in Day the page, sidebar, cards, menus and tooltips are now white (#ffffff), and so is the text on dark buttons. Night is unchanged.
2. Title: "Reading the waves" under "Lesson 3 of 8" is now 18 on 24, weight 500, in both demos. Every other title is unchanged.
3. Foot: the sidebar foot is one row, "António Ferreira", with a moon or sun button at its end that switches the demo between Day and Night.

## Look at
1. Base: http://localhost:3400/blocks/table-with-filters/preview. Open the "Overview" switcher. The sidebar, page, panel and menu are all the same white, with no yellow cast, and the panel is still outlined by its thin border. 1-base-table-menu-open.png (also 1-base-landing.png, 1-base-library.png, 1-night-unchanged.png)
2. Title: http://localhost:3400/library/text#eyebrow. "Reading the waves" is a step smaller than before and sits closer to "Lesson 3 of 8". 2-title-18.png
3. Foot: http://localhost:3400/library/app-shell#foot. At the bottom of the sidebar is "António Ferreira" with a moon at the row's end. Click the moon: it becomes a sun and its label changes to "Switch to Day". Clicking the name still opens the account menu. 3-foot-day.png, 3-foot-night.png

## Everything the white base touched
- The theme (globals.css), Day only: the page, card, popover (menus and select lists), sidebar and tooltip, plus the text on dark fills (Primary's text and the sidebar's primary text).
- The antonio 50 step stays defined. Its comment now says Day surfaces no longer use it.
- The theme's own notes in globals.css: the old "white only on the panel" note is replaced.
- The Get started page's brand sample: the Maré teal sample's text colour, both in the live sample and in the code shown.
- The starter brand.css (scripts/brand.css and the script that writes it, scripts/registry.mjs): the background value in check 2, the example text colour, the fallbacks, and Maré teal's numbers (5.5 and 5.5 Day).
- docs/brand.md: the background value in check 2, the Maré teal example, and its Day numbers (5.5:1).
- The rules check's allow list (scripts/check-rules.mjs): the Get started sample's colour.
- The registry files built from the theme (public/r, registry.json).
- CLAUDE.md: the white line now reads "the Day base is white (#ffffff, since Batch 30b); the warm greys start at the first step above it."
- Not touched, because nothing there was hard coded: the meta theme colour (there is none), the landing and the Library stage (both read the theme), the Foundations pages, and the check scripts' colour checks.

## Steps I had to make
none

## Calls I made
1. The 18 comes from a new optional `size="heading"` on Page Header's title, backed by one new type step in the theme, `--text-heading` (18 on 24). Other option: a size on Text.
2. Over the theme button, the sidebar's sliding hover steps away so only the button's own hover shows (one hover at a time). This is a small opt-out in the shared hover code that any row button can use. Other option: let both show at once.
3. The theme button uses the sidebar's hover colour and the nav rows' quiet grey, with corners matching the rows. Other option: the stock ghost button's muted hover.
4. The foot demo starts on the theme its preview is showing (moon in Day, sun in Night) and after that flips only itself. Other option: always start on Day, which shows "Switch to Night" while already in Night.
5. The old `#two-row-foot` link still works through a new optional `alsoAt` on the Library's demo rows. Other option: keep only the new link.
6. No new New or Updated marks. Batch 30's Updated marks for Text and App Shell are from today and still cover these pages. Other option: add Batch 30b entries.

## Measurements and moved baselines
Full output: screenshots/batch30b/measure.txt, routes-scan.txt. The scripts are beside them.
- Day, 1440, measured on the page: the page, the sidebar, the panel, a Card and the landing are #ffffff. The open Dropdown Menu's paper reads #ffffff on screen. The Tooltip's colour is #ffffff, drawn as its usual glass.
- The panel's border is #eaeae9, 1px on all four sides at 1440, 1.20:1 on white. At 390 the panel fills the screen with no border, as since Batch 30, so page and panel simply read as one.
- Quiet text #696968 on white: 5.50:1 (5.35 on the old off white).
- Selected nav row #f8f8f7 on white: 1.06:1 (1.04 before).
- Every other Day token on white, with the old reading in brackets: border and field edge 1.20 (1.17), Secondary, selected and track 1.15 (1.12), hover and sidebar hover 1.09 (1.06), menu and tooltip edge 1.30 (1.26), control edge 1.61 (1.57), mark edge 3.95 (3.85), field focus 3.28 (3.19). Every one separates a little more, so none needed a step.
- Title under the eyebrow: 18 on 24, weight 500, in the Text demo and the docked panel demo. Page Header's own titles are still 20 on 28.
- Foot row text at rest is #696968, the same as a nav row at rest (#adadac and #adadac in Night), both full opacity, weight 400 and 28 tall. They matched, so nothing needed fixing. I could not find a colour cause for the fainter look in Batch 30's shot. It may have been the shot's scaling: that one was taken through the scaled down stage, and these are taken at full size.
- Theme button: 28 by 28, the rows' height.
- Keyboard: from "António Ferreira", Tab goes to "Switch to Night". Enter changes it to "Switch to Day", and Space changes it back.
- Phone, 390: the account row shows its icon and the theme button stays beside it (extra-foot-390.png).
- Both links `#two-row-foot` and `#foot` open with the foot demo in view.
- Checks: `npm run check:merge -- 3400` on a cleared `.next` ran lint and rules, build, type check and the blocks check: 88 shots match, "all clean", exit 0. Route scan, Day and Night: 282 routes and 9 unknown addresses, 582 page loads, 0 problems. The API snapshot only grew: Page Header's title gained `size`. App Shell's foot rows gained `action`, which reuses the existing action type.
- Moved baselines: 44 files, all Day, across all 13 blocks and App Shell. Sign in and every site block (Site nav, Footer, Section header, FAQ, Feature grid, Steps, Pricing) moved on the base itself. The app blocks moved mostly at 1440, where the sidebar sits on the page.
- No Night baseline moved, App Shell's included. Its baseline is one 1440 by 900 frame of its preview, and the foot demo sits below that frame. The refresh had re-written one Night file (Pricing yearly, a difference under the check's limit), so I put the original back.

## Commits
Part 1; Part 2; Part 3; the registry and API snapshot; the foot demo's starting theme; the Day baselines; this report and the changelog.

PASSED

# Batch 31b: the two column nav, centred pages, plain demo names

Branch batch-31, worktree /Volumes/Rui-Storage/Projects/Antonio-w31. Port 3410, production build on a cleared `.next`, server left running. Nothing pushed, merged or sent to a remote.

Read first: access to the Figma file was declined again in this session, so I could not open frames 135:589, 135:945, 135:1081 or 135:1217. The build follows the brief's words; please hold the shots against the drawings.

## Checklist for Rui

1. The two columns on a long list: http://localhost:3410/library/card. Look at: the rail of five icons at the left, the Library list beside it, Card selected and in view. Shot: card-1440-day.png
2. Going from an index into a page: http://localhost:3410/library, then click Card. Look at: the five items stay at the same height; the words leave, the list arrives. Shots: library-grid-1440-day.png, card-1440-day.png
3. The Library index: http://localhost:3410/library. Look at: five worded rows, Library selected, no page list. Shot: library-grid-1440-day.png
4. A short list: http://localhost:3410/motion/springs. Look at: the Motion list centred on the rail's centre line. Shot: motion-springs-1920-night.png
5. Get started: http://localhost:3410/get-started. Look at: the worded nav, rows at the same heights as on a page. Shot: get-started-1440-day.png
6. Collapsed: http://localhost:3410/library/card, press Cmd+B. Look at: the list goes, the icons stay where they were. Shot: card-collapsed-1440-day.png
7. A centred page: http://localhost:3410/library/accordion at a tall window. Look at: equal space above and below the demos, Previous and Next at the foot. Shot: accordion-1920-day.png
8. Plain demo names: http://localhost:3410/library/card. Look at: "Default", "Plain", "Icon", "Media", no letters. Shot: card-1440-day.png
9. Three widths: http://localhost:3410/library/card. Look at: Phone, Tablet and Full width only; App Shell (http://localhost:3410/library/app-shell) still has Wide. Shot: card-1440-day.png
10. A block page: http://localhost:3410/blocks/pricing. Look at: Install alone in the top row; Copy prompt still in the block's code header. Shot: block-pricing-1440-day.png
11. Tablet: http://localhost:3410/library/card at 820 wide, click Expand. Look at: the Sheet with the rail and the list. Shot: card-820-sheet-open-day.png
12. Phone: http://localhost:3410/library/card at 390 wide, tap the menu. Look at: the same two columns in the Sheet, no sideways scroll. Shot: card-390-sheet-open-day.png

Shots: screenshots/batch31b/shots, 30 files (the seven views at 1440 by 900 and 1920 by 1080, Day and Night, plus Card at 820 and 390 with the Sheet open). Measurement, route scan and check outputs beside them: measure.txt, routes.txt, check-merge.txt.

## Recon

The stopped session left edits in six files. Kept: the Section Icons rail shared by the sidebar, the folded rail and the Sheet; the page list beside the rail in Scroll Progress; the folded rail's head and foot spacing that keeps its centre the same; the centred demo area in Workbench; the Wide button only on `defaultWidth="wide"`; Install only on block pages; the stage only name change in Row. Redone: the sidebar showed the two columns on the section indexes too (it keyed on "inside a section"). It now keys on "the address is one of the section's pages", so /library, /foundations, /motion and /blocks show the worded nav with no list, as the corrected rule says.

Demo letters: only src/app/library/demos/card.tsx has them ("A Default", "B Plain", "C Icon", "D Media", "E Plain with media", "F Section, inside an app panel"). All follow one pattern: a single capital, a space, then a capital. Names that start with a real word ("A selected item", "A line under a form, with a Link", "A message after an action") have a lowercase second word and stay whole. No exceptions.

## Measurements

4. Section item tops, Day (all five, top edge):
- 1440 by 900: 376, 406, 436, 466, 496 on /get-started, /library, /library/card, /library/truncate, /motion, /motion/springs, /foundations and /blocks. Difference 0 everywhere.
- 1920 by 1080: 466, 496, 526, 556, 586 on the same eight. Difference 0.
- /library, /motion, /foundations, /blocks: five worded rows (Get started, Foundations, Motion, Library 110, Blocks 12), no page list.
5. /motion/springs: list centre 450 and rail centre 450 at 1440 (difference 0); 540 and 540 at 1920. /library/card: the list fills the body (64 to 836 in a body of 40 to 860 at 1440; 64 to 1016 at 1920; the 24 is the body's padding), only the list scrolls, Card in view on load, the window never scrolls, scrolling the list by 400 moved the rail 0. /library/truncate: the same, the list opened scrolled to 2526 (1440) and 2346 (1920) with Truncate in view.
6. Collapsed on /library/card at 1440: icon tops 376 to 496 before and after (difference 0), the list gone. Reload: at DOMContentLoaded `data-site-nav="collapsed"` is already set and no list is visible (no flash). Cmd+B unfolds (list back), Cmd+B again folds.
7. /library/accordion at 1920 by 1080: 164 above the demos and 164 below (difference 0); Previous and Next ends 40 above the panel's bottom edge, which is the panel's padding, so it sits at the body's foot. Toolbar top 121 through Full, Phone, Tablet, Full (difference 0). At 1440 by 900: 74 and 74. /motion/springs: 291 and 291 (1920), 201 and 201 (1440). /foundations/colour is taller than the body: it starts 28 under the toolbar and the panel scrolls, as built.
8. /library/card names: "With action and footer", "Default", "Plain", "Icon", "Media", "Section, inside an app panel", "Plain with media". Card has no anchored rows, so I checked two pages that do: /library/text#eyebrow and /library/app-shell#full-mark both open on their row. Widths on Card: Phone, Tablet, Full width. On App Shell: Phone, Tablet, Full width, Wide desktop 1440.
9. /blocks/pricing top row: Install only.
10. 820: Expand opens the Sheet with the five icons and the 110 Library rows on /library/card, and the five worded rows on /library; Esc returns focus to Expand sidebar. 390: the menu opens the same; page scroll width 390 (no sideways scroll); Esc returns focus to Open menu.

## Other checks

1. `git diff --stat main -- src/components/ui`: prints nothing.
2. `npm run check:merge -- 3410` on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`: lint and rules, build, type check, blocks visual check (88 shots match their baselines) all clean. tests/blocks untouched.
3. Route scan: 427 addresses from the build's route list answer 200 (every page, preview, phone frame, .md page and /llms.txt); /nope, /library/nope, /blocks/nope, /foundations/nope and /motion/nope answer 404. 278 pages loaded in a browser in Day and again in Night: no console errors. (Batch 31 counted 389 and 155 from a different list; this one is the build's full prerender list.)

## Calls I made

1. "On a page" means the address is one of the section's own pages; an unknown address inside a section (a 404) gets the worded nav. Other option: anything under the section's path.
2. In the two columns the gap between the rail and the list is 12 (gap-3). Other option: 8, closer to the drawing perhaps; I could not check it.
3. The rail's icon for the current section is selected on its pages; on the worded nav the section's row is selected only on its index (and Get started on its own page), as before.
4. The demo name change keeps both forms in the markup and shows one by where the row sits (the stage shows the plain one), so the bare previews and the blocks check do not move. Other option: Row reads a context from the stage, a bigger change for the same result.
5. Previous and Next now has no space above it when a page has no lab under the stage: the centred area's own 28 below the demos is that space, so above and below come out equal. With a lab, the 28 above Previous and Next stays.
6. Block pages still build their prompt on the server and hand it to the block's own code header; only the top row's copy of it went.
7. Commits: Part 2 went in before Part 1 because Workbench's change for Parts 2 and 4 shared one hunk, which I split by hand. Each part is still its own commit.

Left out because a piece would have had to change: nothing.

## Commits

- feat: Batch 31b Part 2, piece pages centre their demos between the toolbar and Previous and Next
- feat: Batch 31b Part 1, the two column nav: a fixed rail of section icons and the section's page list beside it on pages, the worded nav on Get started and the indexes
- feat: Batch 31b Part 3, demo names on a page's stage drop their leading letter
- feat: Batch 31b Part 4, Wide desktop shows only on pages that open at wide
- feat: Batch 31b Part 5, block pages show Install only in the top row
- chore: Batch 31b report and changelog

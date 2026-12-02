PASSED (parts 1 and 2; part 3 not done, the photo file was not there)

# Batch 38: three small calls from Batch 36

Branch batch-38, on batch-37. Site running on http://localhost:3450, built on a cleared .next.

## For Rui to check
Shots are in screenshots/batch38/shots.

1. http://localhost:3450/blocks/pricing (and /blocks/faq, /blocks/feature-grid, /blocks/section-header, /blocks/steps, /blocks/sign-in): section titles are 18 again, Page Header's size "heading". Shots: pricing-1920-day, pricing-390-day.
2. http://localhost:3450/foundations/corners: Nesting's tags read 6 outer, 2 padding, 4 inner; the caption reads "6 = 4 + 2." with no "off the sum". Menubar first, the menu second. Shot: corners-1920-night.
3. http://localhost:3450/library/menubar: the bar is still 28 tall, the trigger now fills it (22 inside 1 border and 2 padding).
4. http://localhost:3450/foundations/day-and-night: unchanged, still the Batch 36 photo (see Needs Rui). Shot: day-and-night-1920-day.

## Checks
1. `npm run check:merge -- 3450` on a cleared .next: "check-rules: 349 files clean (30 allowlisted)", build, type check, "check:blocks: 92 shots match their baselines", "all clean". The first run flagged exactly the six blocks and nothing else: sign-in (12 shots), section-header (8), faq (8), feature-grid (8), steps (4), pricing (8), 48 in all; only those were refreshed. No block uses Menubar, so it has no baselines and none moved.
2. Console (screenshots/batch38/shots/console.txt): /foundations/corners, /foundations/day-and-night, /blocks/pricing, /library/menubar, Day and Night, all 200, 0 errors.
3. Guardrail, `git diff --stat batch-37 -- src/components/ui src/app/globals.css`:
   ```
   src/components/ui/menubar.tsx | 4 ++--
   1 file changed, 2 insertions(+), 2 deletions(-)
   ```
   Page Header already had the size prop (PageHeaderTitle size "heading"), so page-header.tsx is untouched. No token changed.
4. Nothing else moved: the block check covers every block at 1440 and 390, Day and Night; the default page title (13) is untouched, so App Shell and the app blocks held. Shots at 1920 and 390 for Pricing.

## Calls
- The Library's Menubar tile (miniatures.tsx) copies the bar and trigger classes, so it got the same two changes (p-0.5, py-0.75) / leave the tile on the old classes, one pixel off the real piece.
- Corners' Nesting caption now reads "Menubar, rounded-lg p-0.5 around rounded-sm triggers. 6 = 4 + 2." ("the closest real piece" dropped, since it is now exact) / keep the old wording.
- Marks: Updated for the six blocks, Menubar and Corners; their Batch 36 entries cleared.

## Needs Rui
- Part 3 not done: /Volumes/Rui-Storage/Projects/Antonio-scratch/surf-generated.jpg is not there. Day and Night still uses surf-silas-baisch.jpg with its code comment credit. Put the file at that path and the swap is one small batch.

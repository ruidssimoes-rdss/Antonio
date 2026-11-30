# Batch 23 report: Card rebuild and demo section titles

Branch batch-23, worktree /Volumes/Rui-Storage/Projects/Antonio-w23, 30 Nov 2026. One commit. Nothing pushed, merged or sent to a remote. No new dependencies, tokens or icons.

## Links (production build on :3340)
- Card: http://localhost:3340/library/card
- Slider ("Range"): http://localhost:3340/library/slider
- Toast: http://localhost:3340/library/toast
- Table: http://localhost:3340/library/table
- Stat Card: http://localhost:3340/library/stat-card
- Block, Feature grid: http://localhost:3340/blocks/feature-grid

Server: `nohup npx next start -p 3340`, log /tmp/w23-server.log.

## Recon
1. Card is src/components/ui/card.tsx: Card (size, look "default" or "plain"), CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, CardIcon, CardMedia. Its demo is src/app/library/demos/card.tsx. Demo titles come from Row in src/app/library/demos/row.tsx (104 demo files use it), stacked by the preview frame in src/app/library/workbench.tsx and in /library/[slug]/preview.
2. The grey title band and the footer strip were classes in the component, not the theme: CardTitle drew a bg-muted pill, CardFooter had border-t and bg-muted/50. CardContent and CardDescription were indented 10px to line up with the pill's text.
3. Consumers: Stat Card (piece); the Dashboard header, Feature grid and Pricing blocks; the Calendar, Carousel, Command, Context Menu, Message Scroller and Skeleton demos; the Library miniatures; the Day and Night specimen in Foundations; the Day and Night Motion stage.
4. Earlier worktrees: `npm run check:merge -- <port>` (lint, build, type check, blocks visual check), then `nohup npx next start -p <port>`.
5. The route is /library/card.

## Per look, what changed
- With action and footer: the title pill is gone. The description sits under the title and runs under the ellipsis button. The ellipsis is centred on the title's line. The footer strip and its top rule are gone. The eye button keeps its square and Export fills the rest.
- A Default: the description sits under the title, as in B, instead of in an indented content block. The ellipsis moved from the header into the footer, after a full-width Open (secondary, 28 square).
- B Plain: the same, now padded 20 on all four sides (it was 16).
- C Icon: the tile moved from before the title to the header's end. It is 44 on the muted fill (it was the 32 Brand Mark on the Primary tint). The subtitle sits under the title on the left. Open is full width.
- D Media: the picture is inside the padding and the content's full width (it was 6 in from the edge). The description sits under the title. Open is full width.
- E Plain with media: same as D, without the footer.

Measured in the browser, Day and Night: in every look the title, subtitle, description, picture and first button start 20 from the card's edge. Padding is 20 on all sides and 20 between blocks. The tile is 44 with a 16 icon. The picture is 112. Footer and title have a transparent background and the footer has no top border. Night card fill is #1f1f1e.

## Demo section titles
Row's title is 16 (text-base) at 500 in the text colour, with 12 under it. Whatever holds the demo sections (the frame, or a demo's own column, 10 of which used 32 and the rest 24) now puts 32 between them. Measured on every piece page: 369 titles, all 16/500/#353535, all 12 below. All 265 that have something above them sit 32 under it.

## Calls I made (say if you want them the other way)
1. Title to description: 4 (gap-1), Page Header's step between its title and line. The old Card used 8.
2. The header action is centred on the title's 16 line (it pokes 6 into the top padding: button top at 14). The other option, A: top at 20 with the title pushed down 6, which opens the title to description gap.
3. Footer: text buttons share the row and buttons with an aria-label (icon buttons) keep their square. Button has no size attribute to read, and every icon-only button needs an aria-label anyway.
4. size="sm" pads 16 (one step under the new 20). Used only by the Day and Night Motion stage.
5. look="plain" now draws the same as default. Kept so no API breaks.
6. C's tile icon is in the text colour on the muted fill. The C demo's body line is muted, to match the other looks' descriptions.

## Consumers that look different, for your eye
- Feature grid, icons: the icon now sits in a 44 muted tile at the card's top right, not before the title. This is the C look carried through.
- Feature grid, pictures: the picture is inset 20 instead of 6.
- Message Scroller demo: the thread is now inset 20 at the sides and bottom, inside the card's padding. It used to run edge to edge.
- Library grid's Card miniature: the tile moved to the end, beside the ellipsis.
- Pricing, Dashboard header, Stat Card, Carousel, Context Menu, Skeleton: same layout, padding 20, no title pill.
- Calendar and Command cards set p-0, so they are unchanged.

## Checks
- `npm run check:merge -- 3340`: lint and rules (306 files) clean, build clean, type check clean. The blocks check flagged Dashboard header, Feature grid, Pricing (the Card) and App Shell (its demo title). These baselines were refreshed with `npm run check:blocks -- 3340 --update dashboard-header feature-grid pricing app-shell`, then `npm run check:blocks -- 3340`: 88 shots match.
- No card overflows on Stat Card, Message Scroller, Skeleton, Carousel, Context Menu, Calendar, Command, the Library overview or the Motion stage, Day and Night.
- Cmd K opens on /library/card; "card" finds Card, Hover Card and Stat Card, and "pricing" finds Pricing.
- Screenshots in screenshots/batch23: card, slider, toast and table (full preview pages), the Card page in the workbench and the Feature grid block, each Day and Night.

## Files
src/components/ui/card.tsx, src/app/library/demos/card.tsx, src/app/library/demos/row.tsx, src/app/library/workbench.tsx, src/app/library/[slug]/preview/page.tsx, src/app/library/pieces.tsx (Card's notes), src/lib/marks.ts (Updated: Card, Stat Card, Dashboard header, Feature grid, Pricing; Batch 21's entries for Dashboard header and Pricing moved here), CHANGELOG.md, tests/blocks baselines (24), screenshots/batch23. No claude/STATUS.md in the repo.

Skipped: none. The "one block page" title check: block pages have no demo section titles, so the Feature grid page is in the shots for its cards only.

# Batch 17 report: Blocks wave 2, the site blocks

Branch `batch-17` (off `batch-15`), worktree Antonio-w17, port 3280. Seven site blocks, all from pieces with layout classes only, each with its page, preview, stage states, miniature, registry item, Copy prompt, New mark and baselines. The Blocks overview now groups blocks into App (wave 1) and Site (wave 2). `npm run check:merge -- 3280` passes (see Checks). A production server of this branch is left running on 3280.

Sheets: /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch17, one per block (`<slug>.png`): 1440 and 390, Day and Night, each state; Site nav also has its phone menu open. Single shots in `raw/`. `sheets.mjs` there redraws them against any port.

## The blocks

1. **Site nav** (`site-nav`). Brand Mark and Text strong ("Maré") as the home link, Navigation Menu with four links (Lessons, Schools, Pricing, Questions; the current one takes the link's own active fill and aria-current), Button "Book a lesson". Below 768 the links fold into a ghost icon Button that opens a Sheet from the end side, the links there as Nav List rows (44 tall, the current one selected). The primary action stays in the bar at every width. Pieces: Brand Mark, Text, Navigation Menu, Button, Sheet, Nav Item.
2. **Footer** (`footer`). Brand and one line, three columns of quiet links (Lessons, Schools, Maré) each in a `nav` with its name in Text strong, a Separator, then the small print: "© 2026 Maré, Lisbon" and the credit "Built on António" (to the site's home). Columns go 3 across from 640, 2 below, under the brand on a phone. Pieces: Brand Mark, Text, Link, Separator.
3. **Section header** (`section-header`). States Start and Centre. Page Header with `align`, title as an h2 at page size (`level={2}`), one line, an outline Button with an arrow. Start puts the action on the end; Centre stacks it under the line. Pieces: Page Header, Button.
4. **FAQ** (`faq`). States One column and Two columns. Page Header plus Accordion with six Maré questions (weather holds, gear, first timers, arrival at Foz do Lizandro, moving or cancelling, winter), the first answer open. One column: header centred over a 672 wide list. Two columns: header on the start side, questions in the other two thirds from 1024, stacked below. Pieces: Page Header, Accordion, Text.
5. **Feature grid** (`feature-grid`). States Icons and Pictures. Page Header plus six plain Cards, 3 across from 1024, 2 from 768, 1 on a phone. Icons: CardIcon beside title and line. Pictures: CardMedia with a 16:9 Aspect Ratio on the card's top edge. Pieces: Page Header, Card, Aspect Ratio.
6. **Steps** (`steps`). Page Header plus Stepper, plain look, responsive orientation: four steps for booking a lesson (Pick a beach, Choose a lesson, Hold the place, Meet on the sand), across from 672 of its own width, down on a phone. Pieces: Page Header, Stepper.
7. **Pricing** (`pricing`). States Monthly and Yearly; the block's own Segmented Control moves the state and tells the stage. Centred Page Header with the switch under the line, then three plain Cards: Weekend (€70, yearly €58), Regular (€180, €150, marked Popular with a Badge on its title row, the one Primary action) and Every swell (€260, €217). Yearly is ten months over twelve ("Yearly saves two months"). Prices roll on a Rolling Counter in Text figure; each plan has three points and one action. Pieces: Page Header, Segmented Control, Card, Badge, Text, Rolling Counter, Button.

## Piece changes (added props only; API snapshot shows additions only)

- **Page Header**: `align` ("start" default, "center"). PageHeaderTitle: `level` (1, 2 or 3), the heading tag, so a site's sections are h2 at the page size.
- **Text**: `variant` ("default" as before, "strong", "small", "figure"). Needed for the brand name and column names (strong), small print (small) and the price (figure, the same 24/500/tabular as Stat Card's number).
- **Link**: `variant="quiet"` (muted, no underline, the text colour on hover), for the footer.
- **Stepper**: `look` ("default", "plain") and `orientation="responsive"`. StepperItem's `status` may now be left out (it means upcoming); a plain step uses no status. Plain is CSS only (no context), since Stepper also loads in a server route (/md and /llms.txt); my first try with a React context broke the build there, caught and fixed.
- **Card**: CardMedia shows the muted fill, any icon inside in the muted text colour, until a picture covers it. No API change; Card's own demo looks the same (its picture covers the fill), so no Updated mark.
- Demos and Library entries updated for Page Header, Text, Link and Stepper (a row and a code line each, plus a use line). Updated marks on those four and the Blocks overview; earlier entries for the same pages cleared.
- Six iconmcp icons vendored: layout-footer (Footer), pricing-columns (Pricing), cloud-rain, pin, life-ring, surfboard (feature cards).

## Calls I made

- **Two columns in FAQ** means the header on the start side and the questions beside it, not the questions split into two lists. Splitting an Accordion into two lists breaks the reading order.
- **Popular plan**: the Badge sits on the title row, not in CardAction. CardAction keeps the description to the first column, so the Popular card's line wrapped and its price sat lower than the others. The Badge sits in the 16px title row with a negative layout margin, so all three prices line up.
- **Feature icons top aligned** (`self-start` on CardIcon, a layout class). Card centres its icon on the header, so a three line description moved one icon down and the row stopped lining up.
- **Pictures state has no photos**: no images exist in the project and none can be added without a source. Each picture is the muted fill with the feature's icon, the look a picture slot has before its photo loads. Real Maré photos replace them.
- **Section titles at the page size (20px)**, not the display size, keeping the type scale calm. A hero would use the display size; there is no hero block in this wave.
- **Site nav keeps "Book a lesson" in the bar on a phone**, beside the menu button, so the one action is never two taps away.
- **Pricing switch under the line**, centred, rather than at the header's end, since the plans below are centred as a set.
- **Sidebar unchanged**: the Blocks sidebar stays one list in the order added; only the overview groups App and Site.
- **No personal pronouns** in site copy ("the school checks", "the lesson moves", never "we" or "you"). The use lines on block pages say "people".

## Wants Rui's eye

- Feature grid, Pictures state: the icon placeholders. Fine as a scaffold; a real site wants photos.
- Pricing: Text figure at 24px for prices. One size up (the display step, 32) would read louder; I kept the Stat Card size.
- Footer: at desktop the column names sit 8px below the top of the 32px Brand Mark beside them, so the two do not share a top line. Lining them up would mean centring the brand row on the first line of text.
- Steps: the plain mark uses the outline circle with the number in the text colour. A filled mark (like done) would read heavier.

## Checks

- `npm run lint` (ESLint and the rules check, blocks rule included): clean.
- `npx tsc --noEmit`: clean.
- Build: passes. Registry writes the seven block items; the API snapshot shows additions only.
- Visual check: every wave 1 baseline still matches (the piece changes moved none of them); 44 new baselines for the seven blocks, each in its block's commit.
- Routes: /blocks, the seven block pages, Sign in, the Library pages of the five changed pieces, /llms.txt and /blocks/pricing.md, Day and Night: all 200, no console errors.
- Every block preview, Day and Night, at 1440 and 390, each state: loads with no console errors (sheets script).
- `npm run check:merge -- 3280`: all clean (lint and rules, type check, build, 88 shots match their baselines). One earlier run failed only at its last step: the built site took 230s to start while the machine ran at load 10 (Batch 16 in parallel), past the script's 30s wait. The same build passed check:blocks by hand, and the rerun at normal load passed end to end.

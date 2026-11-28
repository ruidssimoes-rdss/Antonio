# Report: Batch 01, Part 1 (audit fixes)

Branch `batch-01` (already checked out, made from main at 515e6b4). One commit at the end. Nothing merged, pushed or deployed; no remotes touched.

## What was fixed
1. **Landing drum fade cut off.** Cause: no overflow or mask anywhere (checked every ancestor). The blur sat on the same span as the 3D turn, and CSS always runs an element's filter before its transform. So the blur was squashed with the word: on the outer words (turned 72 degrees, 4px tall on screen) the soft fade became a hard 4px sliver. The word's own height clipped it. Fix (word-drum.tsx only): each word is now two spans. The outer span takes opacity and blur; the inner span takes the turn, with `perspective(600px)` inside the transform, turning about the box's middle. Measured tops and heights of all eight words are identical to before, so the drum moves exactly as it did, and the blur now shows in full in Day and Night. Reduced motion is unchanged.
2. **Command list ticks.** `CommandList` sits in a positioned box with Scroll Progress ticks at its right edge. This covers Cmd K in the site header, the landing search and the Command piece. Checked with arrow keys: the list scrolls and the ticks follow.
3. **Message Scroller ticks.** The viewport hides its native bar and shows the ticks. The stock bottom fade (`scroll-fade-b`) is kept.
4. **Scroll Area ticks.** The stock bar is replaced by ticks. A horizontal `ScrollBar` now draws a row of ticks along the bottom that grow upward. Same API: `<ScrollBar orientation="horizontal" />`. Checked by mouse and keyboard (PageDown, arrow keys).
5. **Demos that jumped.** I clicked every in-place control on 18 demos and measured the stage frame before and after each click. Three moved: **Tabs** (now `w-96`), **Accordion** (512 to 335px; now `w-lg`) and **Trace** (319 to 281px; now `w-md`). Collapsible, Toggle Group, Toggle, Checkbox, Radio Group, Switch, Sidebar and Navigation Menu did not move. Segmented Control does not exist yet (Part 2).
6. **Toast icons.** Success, info, warning and error icons each take a status tone; the rest of the toast is unchanged. The demo's Kinds row has all four. The Toaster shows three at a time, so the screenshots split them across `toast` and `toast-error`.
7. **Toggle Group corners.** Root cause: the moving highlight is the group's first child, so the items' `first:` rules (left edge and outer corner) never matched in single-choice groups. The first cell had no left border and square corners. Items now use `first-of-type:`. The shared highlight hook also copies the target cell's own corners (square where cells meet, rounded on the outer ends) and glides between them. Menus are unaffected, because their rows and highlight share one radius. New description: "A row of on and off buttons where several can be on, like formatting or filters."
8. **Nav item.** New `src/components/ui/nav-item.tsx`: `NavItem` (link row, `active` gives aria-current and the selected fill, `render` for Next Link), `NavItemTrailing` (count or short text) and `NavItemChildren` (nested rows, text lined up under the parent's text). The demo shows text only, leading icons, trailing counts and text, nested children, active and hover. The entry moved to its A to Z place (Native Select, Nav item, Navigation Menu), so the sidebar, Library list, Cmd K and previous/next all follow. The Sidebar demo and its code sample use the same NavItem.
9. **Sidebar rows.** `SidebarMenu` gap 0 to 2px (gap-0.5, the smallest step), so every sidebar gets it.
10. **Textarea.** New `mode` prop. `fixed`: 64px, keeps its height, resize handle. `grow`: starts at 64px, grows in 16px lines to 160px, then scrolls with ticks, no handle, and a fixed 24px right padding so text never rewraps when the ticks appear. Measured while typing 14 lines: 64, 66, 82 ... 146, 160, 160; back to 64 after deleting. With no mode it stays the stock textarea, because Input Group's textarea relies on its plain DOM.
11. **Table.** The demo has a footer row with totals, numbers right aligned in tabular figures, row hover and a selected row (`data-state="selected"`, already in the component). The code sample matches.

## Source per item
All are fixes to existing pieces. Ticks: the António Scroll Progress, refactored into `useScrollTicks` and `ScrollTicks` (exported) so any scrolling element can use them. Nav item: composed (Base UI useRender, the same pattern as the Sidebar buttons). Toggle Group: Base UI ToggleGroup as before. Table: shadcn Table as is.

## Calls I made (overrule any)
- **Status colours: António has no status tokens.** The brief says "from António's status tokens", but globals.css only has `--destructive`, and Part 1 does not mark globals.css for change. Error uses `--destructive`. Success, info and warning are `--destructive` turned to hue 150, 250 and 70 at 60 percent of its chroma (`oklch(from var(--destructive) ...)`), so they keep its lightness in Day and Night and stay under the Night ceiling. This lives in toast.tsx only. **Recommendation:** add `--success`, `--info` and `--warning` (Day and Night) to globals.css before Part 3 and 4. Stat Card, Status Dot, Banner and Meter all need them, and each part would otherwise invent its own.
- Ticks stand in for scrollbars only. The 64px edge fade of Scroll Progress is not added to Command, Message Scroller, Scroll Area or Textarea; it would dim a third of a 288px command list.
- Command list and Message Scroller get 8px right padding only while they overflow (a `data-overflowing` attribute set by the ticks hook), so the current tick never touches "This page" or a bubble. Scroll Area keeps Scroll Progress's placement (4px from the edge) with no padding, since its content is the caller's.
- Horizontal ticks (Scroll Area) are new: the same 13px pitch, sizes and ripple, laid on their side at the bottom edge.
- Nav item inside a Sidebar: hover uses the sidebar's own hover fill, because `--muted` equals the sidebar background in Day. In Day that hover equals the selected fill (#efefee, as in stock shadcn), so the active row is told apart by weight 500 and its foreground icon. In Night they differ.
- Nested Nav items have no guide line (no one-sided borders); a 36px indent lines their text up with the parent's text.
- Table: the "In review" badge is outline, because the secondary badge disappeared on the selected row (same fill). Dates stay left aligned; only counts are right aligned.
- Textarea grow maximum is 160px, which is 10 lines at 16px.
- The Textarea demo's auto grow field starts empty with a placeholder, so it shows the 64px start. The screenshot fills it to show the scroll.

## Checks
- `npx tsc --noEmit` clean. `npm run build` clean (from a deleted .next). eslint clean on every changed file.
- All 13 changed piece pages plus the landing: 200 in Day and Night, no console errors (28 loads).
- Keyboard: Nav item (Tab moves link to link, 1px focus outline), Toggle Group (arrows plus Space, highlight lands with the cell's corners, Tab out), Textarea grow (Tab in, type, delete, Tab out to the next field), Cmd K (ArrowDown 30 times: the list scrolls, 19 ticks, the current one follows), Scroll Area (Tab to each viewport, PageDown and ArrowRight scroll).
- Night: new colours are tokens or derived from `--destructive`; nothing is lighter than the ceiling.
- Screenshots (gitignored): screenshots/batch01/part1/, 1920 by 1080, Day and Night, with shoot.py and sheet.py. **Review images: `part1-sheet-day.png` and `part1-sheet-night.png`.**

## Skipped or uncertain
- The dev server would not compile on the external drive: the process sat waiting on disk at 0% CPU, and Next warned "slow filesystem". I used production builds (`next start` on 3210) instead. The stale `next start` already on 3210 was stopped; 3210 now serves this branch's build.
- The Library's own side list (src/app/library/sidebar.tsx) still draws its rows by hand rather than with the new NavItem. It looks the same; switching it over was not asked for.
- The Sidebar demo's content can be taller than its 480px box (Recents sits below the fold). That was already so; the 2px gaps add a little.

## Icon swaps
None. No new icons were needed: Nav item's icon (LinkIcon) and the demo icons were already vendored.

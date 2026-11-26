# REPORT pieces-01: Rui's piece page template

Claude Code, 27 Nov 2026, branch `piece-pages` (made from `landing`). Nothing pushed, merged, tagged or deployed.

## What I built
- **Layout.** Piece pages use a centred grid: sidebar 240, gap 48, main 1000, gap 48, an empty 240 track from 1600px up (1576 total). Below 1600 it is sidebar plus main, centred, and the main column shrinks when the window is narrower than 1336. Below `md` the sidebar is hidden and the main column is full width with 24px padding.
- **One screen high.** Below the 56px top bar the page is `h-[calc(100dvh-56px)]`. The sidebar scrolls on its own (thin scrollbar); the stage scrolls inside itself. 40px of space below the "When to use it" line so it does not touch the window edge.
- **Top bar.** No bottom border. On piece pages it uses the same grid, so "António" sits at the main column's left edge and the theme toggle at its right edge; 24px after the wordmark, 16px between links. On Foundations and the Library overview it is a centred 1000px container. Hidden on the landing and on the new preview route.
- **Sidebar.** Overview alone in a 100px block (text 40px from the top), pieces start 40px lower, so "Accordion" is level with the toolbar. Links 28px, 2px apart, text at 10px, `text-sm`, foreground. Hover and active are `bg-muted` rounded-md; only the active link shows its 16px icon, which moves the text to 36px. The old `font-medium` on the active link is gone (the frame shows the same weight).
- **Header row.** 100px, text at 40px: name in `text-sm font-medium`, "/" and the description in `text-muted-foreground` (#696968). One line, ellipsis, full text in `title`.
- **Toolbar** (40px below, 28px tall): "Kinds and states" on the left. In the centre, 6px apart: preview or code (stock ToggleGroup, outline, small, icons only), phone, tablet or desktop (same control, hidden below `lg`), then copy and open (ghost icon buttons 28px, 14px icons, 2px apart). Copy swaps to a check and its tooltip and label say "Copied" for 1.5s. Open goes to `/library/<slug>/preview` in a new tab. On the right, previous and next (chevrons, 2px apart) wrap around the sidebar order. Option (Alt) + Left or Right Arrow does the same, except while typing in a field, where those keys move the cursor by a word. Every icon control has an aria-label and a stock Tooltip.
- **Stage** (40px below): `rounded-xl border`, fills the rest of the height. The demo sits in a centred 652px column starting 40px from the top. Phone and tablet set the column to 390px or 768px with a dashed `border-x`. Code view swaps in the piece's `code` in mono 12px/20px with a copy button in the top right; the stage keeps its size.
- **When to use it.** The `use` lines joined as sentences, `text-xs text-muted-foreground`, 16px under the stage.
- Removed the old big header, the "Code" section and the "When to use it" list.
- **New route** `/library/[slug]/preview`: the demo alone, centred on the page background, 40px padding, no top bar, no sidebar, static for all 63 pieces.

## Icon picks (iconmcp, outline, 16 grid, 1.25 stroke)
| Piece | Icon | Piece | Icon |
|---|---|---|---|
| Overview | layout-dashboard | Label | type |
| Accordion | accordion-open | Marker | highlighter |
| Alert | top-banner | Menu | menu-square |
| Alert Dialog | alert-dialog | Menubar | panel-top |
| Aspect Ratio | crop-ratio | Message | messages |
| Attachment | paperclip | Message Scroller | feed-layout |
| Avatar | user-circle | Native Select | select-box |
| Badge | label-pill | Navigation Menu | layout-header |
| Breadcrumb | breadcrumb | Pagination | page-dots |
| Bubble | message | Popover | popover |
| Button | button | Progress | quota-bar |
| Button Group | button-group | Questionnaire | checkbox-group |
| Calendar | date-picker | Radio Group | radio-group |
| Card | layout-cards | Resizable | layout-split |
| Carousel | carousel | Scroll Area | mouse-scroll |
| Chart | bar-chart | Select | dropdown |
| Checkbox | checkbox-checked | Separator | horizontal-rule |
| Code Block | code-square | Sheet | side-sheet |
| Collapsible | toggle-list | Sidebar | sidebar-left |
| Combobox | combobox | Skeleton | skeleton-loader |
| Command | command-palette | Slider | slider-horizontal |
| Context Menu | context-menu | Spinner | loader-circle |
| Dialog | modal | Switch | toggle-on |
| Drawer | drawer | Table | table |
| Empty | inbox | Tabs | tabs |
| Field | required-field | Textarea | textarea |
| Hover Card | overlay-layout | Toast | bell |
| Input | text-input | Toggle | bold (already vendored) |
| Input Group | search-field | Toggle Group | segmented-control |
| Input OTP | otp | Tooltip | tooltip |
| Item | layout-list | Trace | vertical-timeline |
| Kbd | command | Nav item | link |

Toolbar icons added: code, smartphone, tablet, monitor, external-link (eye, copy, check and the chevrons were already there). 68 new icons in `src/components/icons.tsx`, in the file's existing alphabetical order. iconmcp has no good match for Toast (picked bell), Hover Card (picked a floating card over a page), Empty (picked an empty inbox) or Toggle (reused Bold, the usual toggle example).

## Calls I made where the brief left room
- **Library overview has no sidebar.** The brief lists it among the pages without the three columns, so it now has its own centred 1000px container. The sidebar's Overview link still goes there; it just never shows as active.
- **Foundations is 1000px wide** (was 1240) so its content lines up with the centred top bar.
- **Previous and next are links**, styled as ghost icon buttons, so they prefetch and can be opened in a new tab. Their tooltips name the piece ("Previous: Input").
- "Full" width in the breakpoint control is the 652px column, as point 3 says.
- Commit order: icons first, then the template, so each commit builds on its own.

## What I could not match or check
- **No screenshots.** Headless Chrome was not allowed in this session, so I could not compare the page with `pieces-frame.png` by eye. Checked instead: the build, eslint, 200s for every URL, and the rendered markup (no header border, the grid, one icon in the sidebar, the title row, toolbar labels, wrap-around from Nav item to Accordion and back, no top bar or sidebar on previews, no sidebar on the overview).
- Download and properties tools are left out, as the brief says.

## Checks
- `rm -rf .next/cache && npm run build`: green, 134 static pages.
- eslint on every touched file: clean.
- All 63 `/library/<slug>` and 63 `/library/<slug>/preview`, plus `/`, `/foundations` and `/library`: 129 URLs, all 200.
- Server on 3210: nothing was running on the port, so I started `npx next start -H localhost -p 3210` in the background.

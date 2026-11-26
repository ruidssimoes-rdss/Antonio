# BRIEF pieces-01: Rui's piece page template

Written by Claude (claude.ai) for Claude Code, 27 Nov 2026. You run unattended.

## Rules
- Branch: create `piece-pages` from the current `landing` branch (`git switch -c piece-pages` while on landing). Never commit on main or landing. Never merge, push, deploy or tag.
- Plain commit messages, no AI attribution of any kind. No new dependencies. No new shadcn pieces unless named here. Icons only from iconmcp, vendored in src/components/icons.tsx (CLAUDE.md has the rule). No em or en dashes. Read CLAUDE.md, CHANGELOG.md top lines, src/app/library/layout.tsx, src/app/library/sidebar.tsx, src/app/library/[slug]/page.tsx, src/app/library/pieces.tsx, src/components/site-header.tsx first.

## Source
Rui's frame: Figma file rzkWTaWcxJmWIywmV7HFb7, node 490:18111 ("Input Group · António"), 1920 wide. All values below come from it. Look at docs/landing/shots/pieces-frame.png (Claude saved Rui's frame there) for the picture.

## Layout (1920 reference)
- Three columns, centred as a group: left sidebar 240px, gap 48px, main column 1000px, gap 48px, an empty right column 240px (it only balances the page). Total 1576px. Below 1600px wide drop the empty right column (left sidebar plus main, centred). Below `md`, keep what the library does today for small screens (sidebar hidden) and let the main column go full width with 24px padding.
- Top bar (SiteHeader, on every page except the landing): 56px tall, NO bottom border, its content aligned to the main column: "António" at the main column's left edge, Foundations and Library after it (24px gap after the wordmark, 16px between links), theme toggle at the main column's right edge. On pages without the three column layout (Foundations, Library overview), centre the same 1000px container.
- One screen high: below the top bar, the page is exactly the viewport height (`h-[calc(100dvh-56px)]`). The sidebar scrolls on its own (`overflow-y-auto`, thin or hidden scrollbar), the main column does not scroll the page; the stage fills the remaining height and scrolls inside itself if its content is taller.

## Sidebar
- "Overview" sits alone in a 100px tall block (text at 40px from the top), then the piece list starts 40px lower.
- Each link 28px tall, 2px apart, text 10px from the left, `text-sm` (13px with tweak 11), foreground colour. Hover: `bg-muted` rounded-md. Active: `bg-muted` rounded-md, width 240, and a 16px icon at 10px from the left with the text moved to 36px. Only the active link shows its icon.
- Icons: give every piece its own icon from iconmcp (63 pieces, plus Overview if a good one exists). Use mcp__iconmcp search_icons and get_icon, pick the icon that best says what the piece is (for example Dialog a window, Slider a slider, Table a grid), vendor each into src/components/icons.tsx, and add an `icon` field to each piece in pieces.tsx. Same outline style as the icons already vendored. List the picks in the report.

## Main column
1. Header row, 100px tall, text at 40px: piece name in `text-sm font-medium text-foreground`, then " / " in `text-muted-foreground`, then the description in `text-muted-foreground` (#696968, not lighter). One line; truncate with an ellipsis if too long, full text in a `title` attribute.
2. Toolbar row (starts 40px below the header row), 28px tall, full main width:
   - Left: "Kinds and states" in `text-sm font-medium`.
   - Centre: a group, 6px gaps:
     - Preview or code: a two item segmented control (stock ToggleGroup, outline, small), icons only: eye (preview) and code. Default preview. Code swaps the stage content for the piece's code (the existing `code` string) in a mono block, 12px, line height 20px, with a copy button in its top right. Keep the stage size.
     - Breakpoint: a three item segmented control, icons only: phone, tablet, desktop. Sets the width of the stage's inner area to 390px, 768px or full. Default full. Hidden below lg.
     - Tools, 2px gaps, ghost icon buttons 28px with 14px icons: copy (copies the code, shows a short "Copied" tooltip or swaps to a check icon for 1.5s), open (opens /library/<slug>/preview in a new tab).
     - Rui's frame also has download and sliders (properties). Do not build them now: there are no properties yet. Leave them out.
     - Every icon button has an aria-label and a tooltip with its name (stock Tooltip).
   - Right: previous and next, ghost icon buttons 28px (chevron left, chevron right), 2px apart, going to the previous and next piece in the sidebar order, wrapping around. Also ArrowLeft and ArrowRight with Alt (Option) do the same.
3. Stage (40px below the toolbar): a box, `rounded-xl border border-border`, fills the rest of the height minus the "When to use it" line. The demo sits centred horizontally in a 652px wide column (or the breakpoint width when set, centred, with a faint `border-x border-dashed border-border` to show the edges), starting 40px from the top, scrolling inside the box when taller. The Demo rows keep their labels as now.
4. "When to use it" (Rui said yes): one small block under the stage, 16px gap, `text-xs text-muted-foreground`, the `use` lines joined as sentences on one or two lines, no heading, no bullets.
- Remove the old "Code" and "When to use it" sections and the old big header.

## New route
- /library/[slug]/preview: the Demo alone, centred on the page background, no top bar, no sidebar, padding 40px. Static like the others (generateStaticParams). Hide SiteHeader there too.

## Checks
- `rm -rf .next/cache && npm run build` green; eslint clean on touched files.
- Every one of the 63 piece pages renders (curl each /library/<slug> and its /preview for 200).
- Restart the server on 3210 (look up the PID with lsof, kill it, then `npx next start -H localhost -p 3210` as the one background command).
- CHANGELOG line. Commits (plain): "feat: piece page template from Rui's frame", "feat: piece icons from iconmcp", "chore: report for pieces-01" with docs/briefs/REPORT-pieces-01.md (what you built, icon picks per piece, anything you could not match).

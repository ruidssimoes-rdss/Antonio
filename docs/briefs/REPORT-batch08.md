# Report: Batch 08, App Shell and Blocks wave 1

Branch batch-08, one commit per part (Part 2 carries the section with Sign in as its first block, Part 3 the other four), a follow-up for the Table block's takeover, and this report. `npm run build`, `npx tsc --noEmit` and `npm run lint` all clean. Checked on `next start` at port 3280, Chromium. Ports 3220 to 3270 and the main folder were not touched, apart from the screenshots folder the brief names.

Sheets in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch08/: batch08-app-shell.png, batch08-blocks-1.png, batch08-blocks-2.png, batch08-install.png (none above 8000px). Scripts and raw results beside them: sweep.py and sweep.json (status, widths, themes, errors, overflow), interact.py and interact.json (keyboard and behaviour), install.py and install.json, sheets.py, install_sheet.py; single shots in shots/.

## App Shell (src/components/ui/app-shell.tsx, Library, Layout)

Built on the Sidebar, with Resizable for the right panel. One component with props, like Page Header's actions:

- **Sidebar** (`collapsible="icon"`): brand on top (`brand={{ name, detail, logo }}`, the logo on a 32px Primary square, so the brand layer colours it), the nav as Nav items (`nav` items with label, icon, href or onSelect, active, count; folded to icons each shows its name in a tooltip on the right), the account at the foot (Avatar, name and detail, opening a Menu above with the items passed in).
- **Main panel**: a 48px bar with the sidebar toggle and the page's name, then the optional Page Header slot (`header`) and the page, scrolling with António's ticks.
- **Right panel** (`panel={{ open, onOpenChange, title, description, children }}`): opens beside the page on Resizable, its own head with Close; its width is kept per shell `id` in localStorage. The page stays mounted while it comes and goes, so a table keeps its page and filters.
- **Takeover** (`takeover={{ open, onOpenChange, title, actions, children }}`): fills the shell with a bar (Close, title, actions) and a centred column; the rest of the shell is inert while it is open; it fades in (150, drum).
- **Below 1024** the sidebar is a Sheet; **below 768** the right panel is a Sheet too.
- **Keyboard**: Tab first reaches "Skip to main content" (an outline Button look, shown on focus), which moves focus to main. Cmd+B (Ctrl+B) folds the sidebar (the Sidebar's own shortcut). Esc closes the takeover first, else the right panel. Opening moves focus in (the panel's title, the takeover itself); closing gives it back to what opened it. Esc inside a menu or select never reaches the shell (it listens on its own element; popups live outside it).
- Library entry /library/app-shell with the Maré admin demo (Overview, Bookings, Schools, Instructors, Payouts; a booking opens the panel, New slot the takeover), a miniature (the panel fades in on wake) and the `app-shell` registry item. docs/brand.md now says name and logo are App Shell props.

Measured (interact.json): first Tab is the skip link and Enter lands on main; Enter on a table row opens the panel with focus on its title; Esc closes it and focus is back on the row; Cmd+B folds; the takeover opens from the keyboard with focus inside, Esc closes it and focus returns to New slot (with reduced motion on).

## Blocks section

- /blocks replaces the holding page: overview layout, title, the rule in one line, a tile per block (the shared Tile) whose well holds a live miniature: the block at 1280 by 800 in a small inert frame, following the site's Day or Night.
- /blocks/<slug>: title row, the stage across the content width (Day and Night, Phone, Tablet and Full width, and a state switch for blocks with states; Open in a new tab), the block's one file below in a Code Block with Copy and Copy prompt, Previous and Next (Option with the arrows too). The sidebar is the Library's section sidebar listing the blocks, with New marks.
- The stage shows the block in a frame of its own (/blocks/<slug>/preview), so the shell's breakpoints answer the stage's width: at Phone the sidebar and panel really are Sheets. The page sends the theme and state by message; a block's own links (Forgot password, Clear filters) move the toolbar too.
- src/app/blocks/blocks.tsx lists the blocks with added dates; each is a `registry:block` from scripts/registry.mjs (its pieces as registryDependencies, installed to components/blocks/), a /blocks/<slug>.md page and a line in /llms.txt; Cmd K has a Blocks group. The rule heads docs/blocks.md.

## Blocks and the pieces they use

1. **Sign in** (states Sign in, Sign up, Reset from the stage): Input Group with Label inside, Password Input (label inside; strength on sign up), Field and Field Error, Button, Link, Separator with label "or". Maré mark on Primary at the top. A wrong password shows its error under the field (the demo's right one is Ericeira2026).
2. **Settings** (in the App Shell): Nav item list for Profile, Notifications, Lessons, Billing, Danger zone; Input Group with Label inside, Field rows with Switch, Select, Description List, Hold to Confirm (danger) to delete the school; the save bar is Action Bar (count of unsaved changes, Discard, Save), sticking to the foot of the page.
3. **Table with filters** (in the App Shell): Page Header (title, "12 of 18 this fortnight", New booking), Search Input, Filter Bar (Status, Level, School), Data Table (Status Dot, Badge for level, instructor, date, price), its pager, Empty for no match; a row opens the booking in the right panel (Description List, Buttons); New booking opens the takeover (fields with label inside).
4. **Dashboard header** (in the App Shell): Page Header with a Segmented Control (Today, Week, Month), four Stat Cards (revenue on a Rolling Counter, which rolls when the range changes), a Card with a bar Chart for the range (no load animation).
5. **Empty states** (in the App Shell, states from the stage): first run (Empty with Open a lesson slot), no results (Filter Bar chips and Search Input above an Empty with Clear filters), error (Error State with Try again, a Spinner while retrying, then the list in a Table).

## Piece changes the blocks wanted (behaviour only, for Rui)

- **Sidebar**: `mobileBreakpoint` on SidebarProvider (default 768, unchanged); `useIsMobile` takes a breakpoint. App Shell uses 1024.
- **Password Input**: optional `label`, which sits inside the field like any labelled Input Group; with a label the eye moves to the label's row, so the field keeps the height of the other labelled fields. Without a label nothing changes.
- **Stat Card**: `value` takes a node (a Rolling Counter) as well as text.
- **Data Table**: `onRowClick`; rows then take keyboard focus (Focus E) and Enter opens; clicks on controls inside a row stay with them.
- Looks to consider (not done): a pointer cursor or hover cue on clickable Data Table rows; Action Bar's own aria-label ("Actions for the selected rows") is overridden by the block, and its X duplicates Discard in a save bar, so a save variant may want no X; Data Table's pager always says "0 of N rows selected" even without a selection column.

## Checks

- **Status**: /blocks, every /blocks/<slug> and its preview, /library/app-shell and its preview: 200. /blocks/<slug>.md and /library/app-shell.md: 200 text/markdown. /r/app-shell.json, /r/<block>.json, /r/registry.json: 200 application/json. /llms.txt lists all five blocks.
- **Widths and themes**: 12 pages (overview, App Shell page, five block pages, five previews) in Day and Night at 1920, 1440, 1024 and 390: 96 runs, all 200, no console errors, no sideways overflow.
- **Behaviour** (interact.json): Sign in's wrong password error and Forgot password; Settings' save bar shows on change and leaves on Save; the dashboard range rolls revenue to €24,180; Empty states' Try again ends on the list; the stage's state switch reaches the frame and the frame's link moves the toolbar; Night and Phone reach the frame (390 wide).
- **Install test**: a fresh create-next-app (Next 16.4.6, Tailwind 4), `shadcn init -b base`, the António registry at port 3280, the theme, then `add @antonio/app-shell @antonio/table-with-filters`: 34 files arrived, every one byte identical to António's. Built clean. App Shell demo and Table with filters shot on both, Day and Night: **0 pixels differ in all four pairs**. Repeated after the takeover was added to the table block, same result. The temp app was deleted.

## Calls I made

1. **Blocks render in a frame** on their page, the tiles and Open in a new tab. Without it, Phone and Tablet would only narrow the box and the shell would still think it is on a desktop.
2. **Tablet is 768**, the Workbench's value. At 768 the sidebar is already a Sheet and the panel is not, so the middle case shows. The 1024 check was done on the previews.
3. **App Shell is one component with props** rather than many parts, so a block reads in one place. It also renders a top bar in the main panel (toggle and page name), as the Sidebar's own example does, since below 1024 the toggle is the only way to the nav.
4. **The skip link** uses the outline Button look, shown on focus at the top left. No precedent on the site.
5. **The takeover** is part of the shell, not a Dialog: it fills the shell (in an app, the window) and inerts the rest. Its column is max-w-2xl. With reduced motion it still fades, as the rule allows.
6. **The panel's default width is 360**, min 280, max 60 percent; it keeps its pixel width when the window changes.
7. **Pagination is the Data Table's own pager** (Page 1 of 2, previous and next). The Pagination piece would sit beside a second pager; making Data Table hand its paging out is a bigger piece change.
8. **Part 2 commit includes Sign in**: the section cannot build with no block (static params need at least one), so the first block went with it.
9. **New booking opens the takeover** in Table with filters, so one block shows all of the shell's regions at full size (the App Shell sheet uses it).
10. **Block miniatures stay still**: no wake on hover, unlike Library tiles. Each is a small frame, loaded lazily.
11. **Four icons vendored from iconmcp**: waves (Maré's mark in the blocks), log out, credit card, layout header sidebar (App Shell's icon).
12. **Copy on Maré sign in**: "Sign in to Maré", "Lessons, schools and bookings in one place.", "Email me a sign in link", "Join with an invite code"; Settings and Empty states lines likewise. All without personal pronouns, all easy to change.
13. **Sign in's sign up and reset forms** do nothing on submit beyond the reset message; the block is a starting point.
14. Before a block's first message the frame stays hidden, so a Night page never flashes Day; between 768 and 1024 a server-rendered shell can show its desktop sidebar for one paint before it becomes a Sheet (only when the shell is the first thing on a page).

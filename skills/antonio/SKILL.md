---
name: antonio
description: Build UI the António way in an app that uses António, a component library for calm product UI. Use before building or restyling any screen, component, form, table, list, menu, panel, empty state or colour, and whenever someone asks for António's look. Signs an app uses it, a components.json with an "@antonio" registry, or antonio.css beside the app's main CSS file.
---

# António

António is a component library for calm product UI: pieces, a theme of tokens and motion, and ready screens called blocks, in Day and Night. Site: https://www.antonio-ui.com. The full reference for agents: https://www.antonio-ui.com/llms.txt (every page in one file: https://www.antonio-ui.com/llms-full.txt).

<!-- catalogue:start (written by scripts/catalogue.mjs) -->
## What António has

Core pieces, the ones every screen is built from: alert, alert-dialog, avatar, badge, breadcrumb, button, button-group, calendar, card, checkbox, combobox, command, date-picker, dialog, empty, field, form, input, input-group, label, link, menu, popover, progress, radio-group, segmented-control, select, separator, sheet, skeleton, slider, spinner, switch, table, tabs, text, textarea, toast, toggle, toggle-group, tooltip.

- Frame: app-shell, collapsible, nav-item, page-header, resizable, split-layout, stepper, toolbar, starter-list, starter-detail, starter-settings, starter-overview.
- Forms: action-bar, copy-button, file-upload, filter-bar, theme-toggle, inline-edit, inspector, password-input, period-picker, search-input, sign-in, unsaved-changes.
- Data: accordion, activity-calendar, chart, data-table, description-list, diff, item, kbd, rolling-counter, stat-card, status-dot, timeline, truncate, reconciliation.
- Content: code-block, corner-fold, document-viewer, screen-stage, lightbox, page-grid, page-strip, paged-reader, reader, long-read.
- Overlays: context-menu, hover-card, tour.
- Feedback: error-state, empty-states.
- Conversation: bubble, message, pulse, trace, agent-approval.
- Site: animated-icon, brand-mark, halftone-field, orb, portfolio-home, project-page.

Not sure which piece? Say what the screen has to do: https://www.antonio-ui.com/resolve?intent=pick%20a%20date%20range or `npx antonio-ui resolve "pick a date range"` gives the piece, why, and the runner-up.

Experimental pieces exist too: they install and work, but no real screen uses them yet. Prefer a stable piece when one fits. The full list, with jobs, packs and status: https://www.antonio-ui.com/catalogue (and as data: https://www.antonio-ui.com/catalogue.json).
<!-- catalogue:end -->

## Before you build a screen

Work through these six steps in order, every time:

1. Name the screen's job in one line, such as "chase what is unpaid today" (rule 1).
2. Start from the closest pattern (https://www.antonio-ui.com/patterns.md lists them) and the block it names: a starter (`starter-list`, `starter-detail`, `starter-settings`, `starter-overview`) or a filled screen. If none fits, start from App Shell with a Page Header top row. On a new app, `npx antonio-ui add app-starter` first.
3. Inside the panel, separate sections with thin rules (Card's `section` look), never a box inside a box (rule 4).
4. Lay every page out on one skeleton: the top row on every page, no title in the panel, only buttons in the top row, one gutter, sections 40px apart (rule 13).
5. Stick to the limits in the rules: 1 primary action and 2 others, 2 bands before the content, 4 metrics, 1 colour column, 7 columns, and 1 group open past 50 rows.
6. Build it twice: test with worst-case data, phone width, and Day and Night (rule 12). Then check every rule before you call it done.

The composition rules, each with a check that passes or fails, live in one place: https://www.antonio-ui.com/patterns/rules.md. Read them before step 3, and check every one in step 6. Each pattern (https://www.antonio-ui.com/patterns.md) has a prompt with its data, states and checks pasted in.

## 1. António first

Before you build any UI by hand:

1. **Look.** https://www.antonio-ui.com/r/registry.json lists every piece and block. /llms.txt lists them with one line each. Every page is also Markdown at its address plus .md, like https://www.antonio-ui.com/library/button.md, with its install line, imports, when to use it and an example.
2. **Add what fits.** `npx antonio-ui add <name>`, several names at once if needed. The installer type checks after each add. Then use the piece through its props, in the app's own files.
3. **Start a screen from a block** when one fits (settings, table-with-filters, dashboard-header, sign-in and the rest): `npx antonio-ui add <block>`, or read its .md and compose the same pieces.
4. **If nothing fits, do not build a one-off.** A missing piece is an António gap, fixed in António, not in the app. Stop and log it (see "Gaps" below), then carry on with the rest of the work, or ask the person how to proceed if the screen cannot wait.

Picking a text field with suggestions. Which one: Autocomplete keeps free text, Combobox picks from a closed or creatable set, Search Input queries a view or a global index.

Setting text. Which one: Text for the interface's own lines (a hint, a caption, a figure), Prose for long writing that arrives as Markdown (an article, a policy, help), Code Block for code or a raw record people copy.

Cutting long text to one line with TruncateLine. Where it cuts: keep the part that tells lines apart. The end for titles and messages (the default), the middle for file names (the last part and extension stay), the start for paths (the file at the end stays). Use `cut="middle"` or `cut="start"`; never write a hand-made ellipsis.

Is the app set up? Look for components.json with an "@antonio" registry, or antonio.css beside the app's main CSS file. If neither is there, run `npx antonio-ui init`. It works on a new app and an existing one, looks before it writes and keeps the app's own setup. It needs next 15 or newer with the App Router, react 19, tailwindcss 4, TypeScript with the `@/*` alias and Node 20.18 or newer; if any is missing it lists them and writes nothing. Other frameworks and bundlers are not supported: tell the person rather than working around it.

## 2. Never edit an António file

The pieces (components/ui), the icons (components/icons), the hooks and antonio.css belong to António. Wrap or compose them in a file of the app's own, so an update never loses work.

- To update: `npx antonio-ui update --check` to see what changed, then `npx antonio-ui update --yes`. It never touches a piece the app edited.
- The installer refuses to replace a file the app edited. Use `--replace` only when the person asks for it.
- To read the app against these rules: `npx antonio-ui check` (`--json` for the findings). Fix every break; a line kept on purpose gets `antonio-check-ignore <rule>: why` above it.

## 3. Theme first

- Colours, sizes, radii, shadows and motion come from the theme's tokens. No new values: no hex codes, no colour functions, no bracketed arbitrary values.
- The app's own accent lives in brand.css (`npx antonio-ui add brand`), the only file that sets anything over António: `--brand` and `--brand-foreground`, for Day and Night.
- Change the theme before a component. A look that the tokens and a piece's props cannot give is a gap.
- Spacing steps on the 4px scale only: 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64. Nothing between steps.
- Two weights: 400 and 500.
- Icons come from `@/components/icons` only (`npx antonio-ui add icons`). No other icon set. A missing icon is a gap.

## 4. Day and Night, always

- Every screen works in both. Night is the `dark` class on the html element; Day is the default.
- Look at both before you call the work done.
- Never pure black. No Night colour is lighter than #efefef, so text never glares. The tokens already keep both rules; hand set colours are how they break.

## 5. Motion

Pieces carry their own motion: do not add more. When something of the app's own has to move, use the theme's variables: `ease-drum` for things arriving, `ease-even` for resizing or leaving, `duration-overlay` (100), `duration-quick` (150), `duration-move` (300). Nothing moves on page load. With reduced motion, movement stops and content only fades.

## 6. Copy

- No em or en dashes, in copy, comments or docs. Use a comma, colon, full stop or hyphen.
- Sentence case, plain words.

## Gaps

When António has no piece, prop or icon for what a screen needs, add one line to ANTONIO-GAPS.md at the app's root (create it if needed) and name the gap in your reply or pull request:

```md
- 3 Dec 2026, Bookings screen: a calendar that shows a week as columns. Closest piece: Calendar (month only).
```

Say what was needed, where, and the closest piece. Do not build a custom version to fill it.

## Before you finish

- [ ] Every bit of UI is an António piece or block, or composes them.
- [ ] Every screen passes the 13 composition rules, checked with worst data.
- [ ] No new colours, sizes, radii or shadows outside brand.css.
- [ ] Checked in Day and in Night.
- [ ] No em or en dashes in anything written.
- [ ] Gaps logged in ANTONIO-GAPS.md and named in the reply.
- [ ] `npx antonio-ui check` shows no breaks (an edited António file is one), and each finding worth a look is fixed or kept on purpose.

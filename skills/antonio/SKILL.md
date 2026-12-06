---
name: antonio
description: Build UI the António way in an app that uses António, a component library for calm product UI. Use before building or restyling any screen, component, form, table, list, menu, panel, empty state or colour, and whenever someone asks for António's look. Signs an app uses it, a components.json with an "@antonio" registry, or antonio.css beside the app's main CSS file.
---

# António

António is a component library for calm product UI: pieces, a theme of tokens and motion, and ready screens called blocks, in Day and Night. Site: https://www.antonio-ui.com. The full reference for agents: https://www.antonio-ui.com/llms.txt (every page in one file: https://www.antonio-ui.com/llms-full.txt).

## Before you build a screen

Work through these five steps in order, every time:

1. Name the screen's job in one line, such as "chase what is unpaid today" (rule 1).
2. Start from the closest pattern (https://www.antonio-ui.com/patterns.md lists them) and the block it names: a starter (`starter-list`, `starter-detail`, `starter-settings`, `starter-overview`) or a filled screen. If none fits, start from App Shell with a Page Header top row. On a new app, `npx antonio-ui add app-starter` first.
3. Inside the panel, separate sections with thin rules (Card's `section` look), never a box inside a box (rule 4).
4. Stick to the limits in the rules below: 1 primary action and 2 others, 2 bands before the content, 4 metrics, 1 colour column, 7 columns, and 1 group open past 50 rows.
5. Build it twice: test with worst-case data, phone width, and Day and Night (rule 13). Then check every rule below before you call it done.

The composition rules, each with its check (in full: https://www.antonio-ui.com/patterns/rules; every pattern, each tied to these rules: https://www.antonio-ui.com/patterns.md):

1. **One job per screen.** The job fits in one line, and the first thing under the top row serves it.
2. **One primary action, at most two others.** 1 primary, 2 secondary at most, 0 destructive actions outside More. An action that applies to some rows goes on the warning it answers or in the bulk bar.
3. **At most two bands before the content.** 2 bands at most; at 1440px by 900px, the first row of data starts in the top half of the panel.
4. **Sections, not boxes.** 1 framed surface at most per column of the panel, usually the table.
5. **Metrics earn their place.** 4 metric cards at most on a list, 0 that repeat a total, 0 on a record with a totals row.
6. **One colour column per table.** 1 status colour column at most; amber and red only on what needs action now. Other states in plain text or Badge's `neutral` tone.
7. **One problem, one place.** Each problem appears in 1 place, plus 1 pointer at most.
8. **Columns fit the panel.** At 1440px, with the aside in its default state, every shown column fits: 7 at most, no sideways scroll. The rest under Columns (`defaultHidden`); money is never cut.
9. **What is hidden comes back whole.** With every column shown, the first column stays in view (`pinFirst`); with a document open, 2 columns remain (`focusColumns`).
10. **Long lists fold.** Over 50 rows: paginated, or 1 group open; titles and totals stay in view while rows scroll (`pinHead`).
11. **Edit in one place.** 0 edit controls repeated down a column.
12. **Records read top to bottom by use.** The job first, the facts second, history and notes last.
13. **Build it twice.** Tested with text 2.5 times longer, the most rows, empty and error states, at 1440px, 1024px and 390px, in Day and Night.

## 1. António first

Before you build any UI by hand:

1. **Look.** https://www.antonio-ui.com/r/registry.json lists every piece and block. /llms.txt lists them with one line each. Every page is also Markdown at its address plus .md, like https://www.antonio-ui.com/library/button.md, with its install line, imports, when to use it and an example.
2. **Add what fits.** `npx antonio-ui add <name>`, several names at once if needed. The installer type checks after each add. Then use the piece through its props, in the app's own files.
3. **Start a screen from a block** when one fits (settings, table-with-filters, dashboard-header, sign-in and the rest): `npx antonio-ui add <block>`, or read its .md and compose the same pieces.
4. **If nothing fits, do not build a one-off.** A missing piece is an António gap, fixed in António, not in the app. Stop and log it (see "Gaps" below), then carry on with the rest of the work, or ask the person how to proceed if the screen cannot wait.

Picking a text field with suggestions. Which one: Autocomplete keeps free text, Combobox picks from a closed or creatable set, Search Input queries a view or a global index.

Setting text. Which one: Text for the interface's own lines (a hint, a caption, a figure), Prose for long writing that arrives as Markdown (an article, a policy, help), Code Block for code or a raw record people copy.

Cutting long text to one line with TruncateLine. Where it cuts: keep the part that tells lines apart. The end for titles and messages (the default), the middle for file names (the last part and extension stay), the start for paths (the file at the end stays). Use `cut="middle"` or `cut="start"`; never write a hand-made ellipsis.

Is the app set up? Look for components.json with an "@antonio" registry, or antonio.css beside the app's main CSS file. If neither is there, run `npx antonio-ui init`. It works on a new app and an existing one, looks before it writes and keeps the app's own setup.

## 2. Never edit an António file

The pieces (components/ui), the icons (components/icons), the hooks and antonio.css belong to António. Wrap or compose them in a file of the app's own, so an update never loses work.

- To update: `npx antonio-ui update --check` to see what changed, then `npx antonio-ui update --yes`. It never touches a piece the app edited.
- The installer refuses to replace a file the app edited. Use `--replace` only when the person asks for it.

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
- Never pure black. No Night colour is lighter than #e2e2e1, so text never glares. The tokens already keep both rules; hand set colours are how they break.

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
- [ ] Every screen passes the 13 composition rules above, checked with worst data.
- [ ] No new colours, sizes, radii or shadows outside brand.css.
- [ ] Checked in Day and in Night.
- [ ] No em or en dashes in anything written.
- [ ] Gaps logged in ANTONIO-GAPS.md and named in the reply.
- [ ] `node scripts/antonio-check.mjs` shows no edited António file.

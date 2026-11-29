# Report: Batch 09, blocks stay pure

Branch batch-09, one commit per part (7cc9f27 Part 1, 9c1a02b Part 2, 48170af Part 3) and this report. Checked on `next start` at port 3290 from a production build, Chromium 159. `npm run build`, `npm run lint` (ESLint and the rules check), `npx tsc --noEmit` and `npm run check:blocks -- 3290` all clean. No push, merge or remote; the main folder and ports 3220 to 3280 were not touched.

## Part 1: what broke habit 2, and the fix

The new blocks rule (Part 2), run on the batch-08 blocks, finds 32 breaks in four of the five blocks (Dashboard header had none). Each is now a piece prop or a piece:

| Block | Was | Now |
|---|---|---|
| Sign in | hand-made logo square (`size-10 rounded-lg bg-primary ... [&_svg]:size-5`) | **Brand Mark** `size="lg"` (new piece) |
| Sign in | `h1 text-xl font-medium tracking-tight`, `p text-sm text-muted-foreground` | Page Header parts (Title, Description): the same classes |
| Sign in | three `p text-sm text-muted-foreground` lines, two Links with `text-sm` | **Text** (new piece); the Links sit in a Text |
| Sign in | `bg-background` on the outer box | removed: the page (or the stage frame) already paints it |
| Empty states | `rounded-xl ring-1 ring-border` box round the Table | Table `bordered` |
| Empty states | `hover:bg-transparent` on the header row | Table's header rows never take the row hover |
| Empty states | `font-medium` on the student cell | Table cell `emphasis="strong"` |
| Empty states | `border` on Empty and Error State | Empty `bordered` (Error State passes it on) |
| Settings | section head `h2 text-sm font-medium` and `p text-sm text-muted-foreground` | Page Header `size="section"` (an h2 title in the body size) |
| Table with filters | `font-medium` and `text-muted-foreground` spans in cells | Data Table column `meta.emphasis` (strong, muted), passed to the Table cell |

App Shell: its brand row now uses Brand Mark. The rest of app-shell.tsx is a piece, so its own classes are allowed; one thing worth a look is below.

New pieces, each with a Library entry (Display), demo, miniature, .md page and registry item: **Brand Mark** (`/library/brand-mark`) and **Text** (`/library/text`). Two icons vendored from iconmcp: brand, pilcrow.

### Before and after

Baselines were shot from the untouched batch-08 code first (22 shots: every block and state, Empty states' list, App Shell, at 1440 Day and Night), then compared after the fixes. **0 pixels differ in all 22 shots, at a zero threshold.** One step on the way: Sign in's sign up and reset titles first moved by a sub pixel (16 to 28 pixels of antialiasing), because the Page Header stretched the title box to the column; centring the header (`items-center`, a layout class) gave the old box back.

Measured too: header rows stay transparent on hover and body rows take the hover, Day and Night; the strong cells are weight 500 and the muted cells muted, in Table and Data Table.

## Part 2: the guards, and proof each one fails

**Habits 1 and 2, the rules check** (`scripts/check-rules.mjs`, in `npm run lint` and before every build). In src/components/blocks it reads the syntax tree: every class in any `className` attribute (plain strings, `cn(...)`, template strings) must be a layout class (display, flex, grid, gap, padding and margin on the scale, sizes, aspect, position, z, overflow, alignment, order, truncate, sr-only, tabular-nums, with any responsive or state prefix). Anything else fails, as do `[&...]:` and `*:` prefixes and imports from anywhere but @/components/ui, @/components/icons, react and recharts. Allowlist entries take `rule: "blocks"` and a reason.
Proof: the batch-08 blocks fail with 32 breaks; adding `rounded-xl bg-muted`, `md:hover:text-muted-foreground` and `*:p-4` inside a `cn()`, a `[&_[data-slot=card]]:shadow-none` and an import from @/lib/utils to Dashboard header fails with all six named, file and line. Put back, clean.

**Habit 3, the API snapshot** (`scripts/registry.mjs`, before every build). docs/api-snapshot.json: for each of the 113 ui files its exports and, for each component, its props, read with the TypeScript compiler in about 1.5 seconds (React's HTML attributes left out, so `Table: ["bordered"]`, `Button: ["className", "focusableWhenDisabled", "nativeButton", "render", "size", "style", "variant"]`).
Proof: renaming Table's `bordered` to `framed` stops the script ("Table (table.tsx) lost its prop "bordered"", with the way out); removing Brand Mark's `size` fails the same way, and passes once `size` is deleted from the snapshot by hand. All put back.

**Habit 4, the visual check** (`npm run check:blocks -- <port>`, scripts/check-blocks.mjs, Playwright). 22 shots against tests/blocks, more than 10 differing pixels fails; shots and red diff images go to tests/blocks/diff (ignored by git).
Proof: baselines made, then two runs in a row both passed. Button's default padding changed from px-2.5 to px-4 and the site rebuilt: the check failed, naming Table with filters (595 pixels), Empty states (all four views, 617 to 1273) and App Shell (430), with the diff images and the command `npm run check:blocks -- 3290 --update table-with-filters empty-states app-shell`. `--update app-shell` refreshed only App Shell's two shots and the next run named only the other two. Baselines and Button put back, rebuilt, 22 shots match.

## Part 3: docs

docs/blocks.md: the four habits, the check behind each and how to run it, how to add a block, where things live. CLAUDE.md: the four habits as the Blocks rules, with the why. /llms.txt: the habits in its Rules. Get started, For agents: "Blocks follow the same rules, plus four habits of their own, in /llms.txt: pieces only, through their props." (the page still fits one screen at 1920).

## Checks

- Build, lint, rules check, type-check, check:blocks: clean.
- /blocks, the five block pages, /library/app-shell, /library/brand-mark, /library/text, /library/table, /library/data-table, /library/empty, /library/page-header, /library: 200 in Day and Night, no console errors. /library/brand-mark.md, /library/text.md, /r/brand-mark.json, /r/text.json, /get-started, /llms.txt: 200.

## Calls I made

1. **Brand Mark's default is 32, not 28.** App Shell's square was size-8, 32px (its comment said 28, now corrected), and App Shell had to look exactly as before. lg is 40 as asked.
2. **Text is a new piece.** No existing piece had Sign in's metrics: Field Description has a taller line height and margin tweaks, which would have moved the whole Sign in column by a few pixels. Text is one look (body size, muted), no props.
3. **Page Header size "section"** for Settings' section heads, rather than a new heading piece. Sign in's title uses the page size, whose classes were already the block's.
4. **Table cells take `emphasis`**, and Data Table columns pass it through `meta`, so a block never styles a cell's contents.
5. **Table's frame sits on its own scroll box**, so a hovered last row is now clipped to the 12px corners (before, its hover poked past them). Only on hover; at rest nothing changes.
6. **Header rows never take the hover in every Table**, the Library's Table demo included, as the brief asked. Data Table already behaved this way.
7. **tabular-nums is allowed in blocks**: same width figures keep a column of numbers lined up and set no size, weight or colour.
8. **Empty states' list view is shot too** (added in the script as an extra state), since that is where its Table shows; the stage itself still offers three states.
9. **The visual check** shoots the viewport (1440 by 900) with reduced motion on, so nothing is caught mid move, and allows 10 stray pixels. Without a running site it says how to start one.
10. **The snapshot leaves out React's HTML attributes**, so it stays readable; props a piece takes from Base UI are in. Data Table's column `meta` fields are not component props, so the snapshot does not see them.
11. **No Updated marks** on Table, Data Table, Empty, Error State and Page Header: nothing visible changed at rest.
12. **Get started links to /llms.txt**, since docs/blocks.md is not served by the site.

For Rui, not changed:
- App Shell's account button at the foot is hand-made (rounded, sidebar hover fill), close to the Sidebar's own large menu button. It is inside a piece, so it is allowed, but moving it to the Sidebar button would risk a look change.
- Dashboard header passes `radius={4}` and a fill to the chart library's Bar, as the Chart demo does. They are chart props, not classes, so the rule does not see them.
- Data Table's own header rows still carry `hover:bg-transparent`, now redundant with Table's rule; left in place.
- The first build failed once on a timeout fetching Inter from Google Fonts; the retry built clean.

# Pages 03: Rui's Library, graded ticks, Night ceiling (branch `piece-pages`)

Before anything: read CLAUDE.md, CHANGELOG.md and src/app/globals.css in /Volumes/Rui-Storage/Projects/Antonio, and docs/briefs/REPORT-pages-02.md. Use the premium-ui skill. All colour, radius, type and spacing come from António's variables and components; the only literal colour values allowed are the Night token edits in section 1.1, written into globals.css. Icons come only from src/components/icons.tsx; the three new ones are given in 1.3. Never read the archived Soma folder. Commit messages stay plain: no Co-Authored-By, session or "Generated with" lines.

Design references (Figma file gllRfilaqkgvVeCmv8WoNx, Rui's own frames): Library list view node 41:2, grid view node 41:1243. If the Figma MCP is connected, look at both with get_screenshot first; if not, build from this brief alone. Rui drew Day only; Night comes from the tokens.

## Goal
The Library overview becomes Rui's design: a quiet title row with a List and Grid switch, a type filter, and either an A to Z name index or a grid of plates. Scroll ticks get a graded peak. Night gets a brightness ceiling: nothing brighter than antonio 300.

## 0. Recon (read-only, no writes)
- `git switch piece-pages`. The tree must be clean apart from this brief. Report the head commit (expect 976aeb0).
- Report: the /library page files and what they render today; whether the overview uses the Library shell with the sidebar; the pieces list shape in pieces.tsx; the tick code in src/components/ui/scroll-progress.tsx; how workbench.tsx reads `antonio:code-panel` before paint.
- List every Night token in globals.css (the `.dark` block) whose value is lighter than #e2e2e1 (antonio 50, 100, 150 or 200), with its name and use.
- Continue to step 1 unless recon contradicts this brief.

## 1. Implementation

### 1.1 Night ceiling (globals.css)
- Rule: in Night, nothing is brighter than antonio 300, #e2e2e1. Every Night token recon listed as lighter moves to #e2e2e1. That covers at least `--foreground`, `--card-foreground`, `--popover-foreground`, `--primary`, `--secondary-foreground`, `--accent-foreground`, `--tooltip-foreground`, `--ring`, and any sidebar or chart token that is lighter. Dark tokens (backgrounds, `--primary-foreground`) do not change.
- Add one line to the token comment block: "Night ceiling: no Night value is lighter than 300 #e2e2e1, so text and Primary never glare."
- Add the same rule to CLAUDE.md under the theme or foundations rules, in one sentence.
- The Foundations page reads its values from the theme, so it updates by itself. Check that it does.

### 1.2 Graded ticks (scroll-progress.tsx)
- The current tick stays 14px. The tick directly above and the tick directly below it are 10px. Every other tick is 7px. Colours stay as they are: current in the foreground token, the rest in the quiet token at 60 percent.
- At the first and last positions, only the one neighbour that exists gets 10px.

### 1.3 Icons (icons.tsx)
Add these three in the file's existing pattern (inside `<Icon>`, alphabetical, exported with the rest). They come from iconmcp, 16 grid:
- ListViewIcon (iconmcp "menu"): `<line x1="2.75" y1="3.75" x2="13.25" y2="3.75" /><line x1="2.75" y1="8" x2="13.25" y2="8" /><line x1="2.75" y1="12.25" x2="13.25" y2="12.25" />`
- GridViewIcon (iconmcp "grid"): `<rect x="2.25" y="2.25" width="4.25" height="4.25" rx="1" /><rect x="9.5" y="2.25" width="4.25" height="4.25" rx="1" /><rect x="2.25" y="9.5" width="4.25" height="4.25" rx="1" /><rect x="9.5" y="9.5" width="4.25" height="4.25" rx="1" />`
- FilterLinesIcon (iconmcp "menu-short-bottom"): `<line x1="2.75" y1="3.75" x2="13.25" y2="3.75" /><line x1="2.75" y1="7.75" x2="13.25" y2="7.75" /><line x1="2.75" y1="11.75" x2="8.25" y2="11.75" />`

### 1.4 Piece groups (pieces.tsx)
Add a `group` field to every piece, one of eight, in this order for the filter menu:
- Actions: Button, Button Group, Toggle, Toggle Group, Kbd
- Inputs: Input, Input Group, Input OTP, Textarea, Field, Label, Checkbox, Radio Group, Switch, Slider, Select, Native Select, Combobox, Calendar, Questionnaire
- Overlays: Dialog, Alert Dialog, Sheet, Drawer, Popover, Hover Card, Tooltip, Menu, Context Menu, Menubar, Command, Toast
- Navigation: Breadcrumb, Navigation Menu, Pagination, Tabs, Sidebar, Nav item
- Display: Accordion, Collapsible, Card, Item, Table, Chart, Avatar, Badge, Marker, Code Block, Carousel, Aspect Ratio, Separator, Empty, Attachment
- Feedback: Alert, Progress, Skeleton, Spinner, Trace
- Conversation: Bubble, Message, Message Scroller
- Layout: Resizable, Scroll Area, Scroll Progress
That is 64. If recon finds a piece not on this list, put it where it fits best and name it in the report.

### 1.5 Library overview (/library), per Rui's frames
- **Shell:** the overview has no sidebar. Header as on every page. Content is max 1280 wide, centred in the full window width, 40px top padding. Keep PageScrollProgress. The Overview link in the piece pages' sidebar still leads here.
- **Remove** today's "Library" heading, the "63 pieces, stock shadcn..." line and the three-column grid.
- **Title row** (one line): at left "Library", text-sm, weight 500. At right the view switch: built like the header dock (same border, radius and padding), two segments 24 by 22, rounded-md, icons ListViewIcon and GridViewIcon at 16px. The active segment uses `bg-selected`. Each segment has a Tooltip ("List", "Grid") and aria-pressed.
- **Filter row**, 12px under the title row: one button, 28 tall, rounded-lg, `bg-accent`, text-sm "All Types" with 10px left padding, then a 24 by 22 slot with FilterLinesIcon at 16px. It opens António's dropdown Menu with radio items: "All Types" first, then the eight groups in the order above. Each item shows its count at the right in the quiet token. The button label shows the chosen group's name. Hover uses the normal hover fill.
- **List view** (default), 24px under the filter row: six equal columns, 6px column gap. Rows are 30 tall with 10px between rows. Names text-sm regular, 10px left padding, rounded-md. Order A to Z running down each column (column-major), so all 64 make 11 rows. Hover and keyboard focus: `bg-muted` and ArrowUpRightIcon at 14px, 10px in from the right. The whole row links to /library/<slug>.
- **Grid view**, 24px under the filter row: five columns, 20px column gap, 32px row gap. Each item: a plate 150 tall, rounded-xl, `bg-accent`, with the piece's icon at 28px centred; under it, 10px down, the name in text-sm weight 500. Hover and keyboard focus: the plate gets a 1px inset edge in the foreground token at 15 percent opacity, and ArrowUpRightIcon at 14px sits at the right end of the name row. The whole item links to the piece. Same A to Z order, row by row.
- **Filter** applies to both views. The view choice is saved in localStorage key `antonio:library-view` (wrapped in try/catch, default "list") and read before paint, the same way `antonio:code-panel` is, so there is no flash.
- **Below 1024 wide:** list goes to three columns, grid to three. Below 640: list two columns, grid two.
- Day and Night from tokens. No pure black.

Scope guard: touch only globals.css (1.1), CLAUDE.md (one sentence), scroll-progress.tsx, icons.tsx (three additions), pieces.tsx (the group field), and the /library overview page files and any new components it needs. Do not touch piece pages, the workbench, the header, the landing or the ui components.

## 2. Do NOT
- No new packages.
- No changes to piece pages, the sidebar list or the workbench.
- No Motion work: switching views and opening the menu use the existing classes only.
- No push, deploy or remote. No merges: fast forwarding main to landing and merging piece-pages waits for Rui.
- No em or en dashes in copy, comments or docs. No personal pronouns in site copy.

## 3. Verification
- `npm run build` and `npx tsc --noEmit` are clean. `npm run lint` is clean apart from the two known stock errors; if lint still scans screenshots/, add `screenshots/` to the lint ignores (Rui agreed) and say so.
- Restart the server: stop whatever is on port 3210, `rm -rf .next/cache`, build, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log 2>&1 &` and wait 8s.
- With Python Playwright, save to screenshots/ with prefix `pages03-`, at 1920 x 1080 unless stated:
  - /library list view, Day and Night; with the pointer on "Input"; at 1440 x 900.
  - /library grid view, Day and Night; with the pointer on the Input plate.
  - The filter menu open; the list filtered to Inputs.
  - A reload after choosing Grid, showing Grid again with no flash.
  - Calendar page mid scroll, cropped to the stage ticks, showing the 14, 10, 10, 7 peak.
  - The Message page and /foundations in Night (Night ceiling).
- Check: list order runs down columns (first column Accordion, Alert, Alert Dialog...); 64 pieces with All Types; each group count matches 1.4; no Night computed text or Primary colour lighter than rgb(226, 226, 225); `grep -n "#f8f8f7\|#fcfcfb\|#f5f5f4\|#efefee" src/app/globals.css` shows none of those values left in the .dark block.
- Run `/usr/bin/python3 screenshots/audit27/audit.py` and `python3 screenshots/audit27/summarise.py`; paste the summary into the report.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| List reads A, B, C across the first row | CSS grid fills rows by default | Use `grid-auto-flow: column` with an explicit row count, or CSS columns |
| Grid view flashes List on reload | View read after first paint | Read `antonio:library-view` before paint, as the code panel does |
| Filter button label stays "All Types" | Label not tied to state | Show the chosen group's name |
| Hover edge shifts the plate | Border adds 1px | Use an inset ring, not a border |

## 5. Report back
Write docs/briefs/REPORT-pages-03.md. Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Pages 03: Library overview by Rui, graded scroll ticks, Night ceiling at 300." Commit "Pages 03: Library, graded ticks, Night ceiling", then commit the brief and the report on their own. Report the files changed, the Night tokens changed (old and new), the group counts, the screenshot paths, the audit summary and anything uncertain.

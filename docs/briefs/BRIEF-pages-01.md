# Queue: homepage E, then the new component page

Run these two briefs back to back, unattended. Commit after each. Stop only on a failed build or a recon contradiction. Then report both commit summaries at the end.

Before anything: read CLAUDE.md, CHANGELOG.md and src/app/globals.css in /Volumes/Rui-Storage/Projects/Antonio. Use the premium-ui skill. All colour, radius, type and spacing come from António's variables and components. No literal hex values in components. Icons come only from src/components/icons.tsx (vendored from iconmcp). IconMCP is not connected in this Claude Code, so add exactly the four icons in the Icons section below and no others. Never read the archived Soma folder. 

Design references (Figma file gllRfilaqkgvVeCmv8WoNx). If the Figma MCP is connected, look at these with get_screenshot before building. If it is not, build from this brief alone.
- Component page, Day: node 13:506
- Component page, Night: node 16:2
- Component page, code panel closed: node 15:2
Homepage E reference: the Design canvas https://claude.ai/artifact/RVkTuY2UXX2K6YXpwUSA8M, frame "E · Drum" (Drum.dc.html). Claude Code cannot open it. This brief describes it fully.

## Icons (read before both briefs)
- Site chrome icons (header, preview bar, code panel) render at 14px with `strokeWidth={16/14}`, so the stroke draws at exactly 1px, as Rui asked. Pass both as props to the existing icons; do not change the Icon helper default.
- Use these existing icons: LibraryIcon (Library segment), LayersIcon (Foundations segment), SearchIcon, MoonIcon, SunIcon, CopyIcon, ArrowUpRightIcon (open in new tab), XIcon (close code).
- Add these four to src/components/icons.tsx in the file's existing pattern (inside `<Icon>`, alphabetical, exported with the rest). They come from iconmcp, 16 grid:
  - SmartphoneIcon: `<rect x="4" y="1.75" width="8" height="12.5" rx="2" /><line x1="7" y1="11.75" x2="9" y2="11.75" />`
  - TabletIcon: `<rect x="2.5" y="1.75" width="11" height="12.5" rx="2" /><line x1="7" y1="11.75" x2="9" y2="11.75" />`
  - MonitorIcon: `<rect x="1.75" y="2.5" width="12.5" height="8.5" rx="2" /><line x1="8" y1="11" x2="8" y2="13.5" /><line x1="5.25" y1="13.5" x2="10.75" y2="13.5" />`
  - CodeIcon: `<path d="M5.25 4 L1.75 8 L5.25 12" /><path d="M10.75 4 L14.25 8 L10.75 12" /><line x1="9.25" y1="2.75" x2="6.75" y2="13.25" />`
- icons.tsx lives on each branch separately: add the four on `piece-pages` (Brief 2). Brief 1 needs no new icons.

---

## Brief 1: Homepage E (branch `landing`)

### Goal
The landing keeps run landing-06's Superlogical layout. It gains three changes: a lighter headline, a rolling word drum, and a release card that holds the two actions. The mountain panel's hover must keep working.

### 0. Recon (read-only, no writes)
- `git switch landing`. The tree must be clean. Report the head commit (expect df2fae8 or later).
- Report the files that make up the landing: page, hero, rolling words, mountain panel, and the actions row.
- Report the current hero font size logic, weight, and the rolling-words word list.
- Report how the rolling words animate today, and whether their timer re-renders the component that holds the mountain panel.
- Continue to step 1 unless recon contradicts this brief.

### 1. Implementation
Layout stays exactly as landing-06. That covers the panel inset, the panel width formula, the 14px corners, the content padding, the wordmark position and the hero vertical position. Change only the following.

1. **Headline weight.** The sentence "A system built for cohesion with" and the drum words use weight 400, not 500.
2. **Headline size.** The sentence plus the widest drum word must sit on one line beside the panel from 1280 wide up, with at least 32px clear before the panel. Keep landing-06's size logic and step it down only as far as that needs. The canvas reference is 34px at 1440 wide. Report the size you land on at 1440 and 1920.
3. **Rolling words become a drum.** Use the existing word list. In its own client component:
   - The active word sits on the sentence baseline, in the foreground token.
   - Three words show above it and three below. Each step away moves 1.1 line heights vertically and tilts by rotateX(-24deg × offset), with transform-origin at the left centre and a perspective of 600px on the container. Opacity by distance: 1, 0.45, 0.25, 0.1. Inactive words use António's faintest text token. Words further than three steps away have opacity 0.
   - Every 2200ms it advances one word. Transition: transform and opacity, 700ms, cubic-bezier(.2,.7,.2,1).
   - The drum pauses while hovered. With prefers-reduced-motion: no animation, the active word only. Screen readers get one plain sentence: aria-hidden on the drum, plus a visually hidden sentence with the current word.
   - It animates by updating its own word elements, through refs or CSS variables. Its timer must never re-render the page or the mountain panel. This is the bug behind the lost mountain hover on the canvas.
   - Width: the box is as wide as the widest word, so the sentence never jumps.
4. **Below 1024 wide** the drum drops under the sentence. Give it its own block, with one row of space between the sentence and the first faded word, so nothing sits tight against "with". This closes the open small fix from 26 Nov.
5. **Release card**, where the actions row sits today. It is one card:
   - Rounded-xl, the border token, the card background. Padding: 10px top, right and bottom, 12px left. Items centred, gap 16px.
   - At left, a 40 by 40 tile, rounded-lg, on the secondary fill, holding "1.0" in text-sm weight 500.
   - Then the text block, text-sm. Line 1: "Release 1.0 lands on 4 December." Line 2, in the quiet text token, a link: "Read the changelog". Link it to the site's changelog page if one exists; otherwise mark it `// WIRE: changelog route`.
   - At the right end: the Primary button "Browse components" (same target as today), then an Outline icon button, search icon, aria-label "Search", opening the same search as today.
   - Below 640 wide the buttons wrap under the text.
6. The footnote line under the card stays as it is.
7. Day and Night both come from tokens. No pure black.

Scope guard: touch only the landing files found in recon and the new drum component. Do not touch the mountain generator, piece pages, the library or globals.css.

### 2. Do NOT
- No new packages. No changes to the panel layout or the mountain art.
- No theme or globals.css edits.
- No push, deploy or remote. No merges.
- No em or en dashes in copy, comments or docs. No personal pronouns in site copy.

### 3. Verification
- `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean, apart from the two known lint errors in stock carousel.tsx and use-mobile.ts.
- Restart the server: stop whatever is on port 3210, `rm -rf .next/cache`, build, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log 2>&1 &` and wait 8s.
- With Python Playwright, in Day and Night, save screenshots to screenshots/ with prefix `pages01-home-`:
  - At 1920x1080, 1440x900, 1024x768 and 390x844.
  - Also at 1920 with the drum mid-transition (wait 1000ms after a tick).
- Check: one line at 1280 and up with 32px or more before the panel. Hovering the mountain still moves its light while the drum runs: compare two screenshots 3s apart with the pointer moved. The drum pauses on hover. With reduced motion there is no movement. At 1024 and below the drum has its own block.

### 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Mountain hover resets every 2.2s | Drum state lives in the page and re-renders the panel | Keep drum state inside the drum; update its words through refs or CSS variables |
| Active word sits above the baseline | Drum box has no text of its own, so its baseline is its bottom | Put an invisible copy of the widest word inside the box |
| Sentence wraps at 1440 | Weight or size too large for the column | Step the size down per item 2 |

### 5. Report back
Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Homepage E: regular headline, word drum, release card." Commit "Homepage E: drum and release card". Report the files changed, the screenshot paths, the hero size at 1440 and 1920, and anything uncertain.

---

## Brief 2: Component page, C with Rui's edits (branch `piece-pages`)

### Goal
Every piece page uses the new template from Figma node 13:506. Input Group is the reference page. The layout is a sidebar, a centred title row, and a workbench where the preview and the code sit side by side. The code panel can be closed, the preview has its own theme switch, and the header uses icon navigation like a dock.

### 0. Recon (read-only, no writes)
- `git switch piece-pages`. The tree must be clean. Report the head commit.
- Report the files for the site header, the Library sidebar, the piece page template, the piece demo and code source, any existing ⌘K search, and the theme toggle.
- Report which of these António components exist: Command, Tooltip, Toggle Group, Kbd, Button, Separator.
- Continue to step 1 unless recon contradicts this brief.

### 1. Implementation
1. **Site header**, 56 tall, with a full-width bottom border in the border token.
   - Left: the wordmark "António", text-sm weight 500, linking home.
   - Centre: a two-segment icon switch, like a dock, for Library and Foundations. Build it from Toggle Group or Tabs: icons only, from iconmcp at 1px stroke and 14px. Each segment gets a Tooltip with its name and an aria-label. The active segment uses the muted fill. Leave room for more segments later (Motion is coming).
   - Right: a search field, 240 wide, h-7, placeholder "Search pieces", with a ⌘K Kbd at its end. Clicking it or pressing ⌘K opens a Command dialog listing every piece in groups, with "This page" marked on the current piece. If a ⌘K search exists, reuse it.
   - Then a Ghost icon button for the page theme: moon in Day, sun in Night, with an aria-label.
2. **Sidebar**: keep the existing Library nav (Overview, then the pieces). It is 240 wide with a right border. The current piece uses the muted fill, weight 500 and its icon.
3. **Main column**: content max-width 1280, centred in the space right of the sidebar, with 40px top padding.
   - Title row, all text-sm on one line: the piece name in weight 500, a "/" in the faint token, then the piece description in the quiet token.
   - No caption at the right. It is removed.
4. **Workbench**, 28px under the title row: one box, rounded-xl, with the border token, the background token and overflow hidden. From 1024 wide up it is 640 tall and split in two:
   - **Preview (left, flexible).**
     - Header bar, 44 tall, with a bottom border and 12px side padding.
     - Left group: a preview-only theme toggle (moon or sun, tooltip "Preview in Night" or "Preview in Day"), a vertical divider, then three width toggles: phone, tablet and full, with full pressed by default and pressed = muted fill.
     - Right end: the code toggle `<>`, pressed while the code panel is open.
     - Body: the piece demo centred both ways.
     - The preview theme toggle sets the `dark` class on the preview container only, never on html. The width toggles set the demo frame's max width: 390 for phone, 768 for tablet, none for full.
   - **Code panel (right, about 42 percent of the box).**
     - A left border, on António's quietest surface token, a step off the background. If no such token exists, use the muted token and say so in the report.
     - Header bar, 44 tall, with a bottom border: "Code" in weight 500 at the left. At the right, Ghost icon buttons: open in new tab, copy (with copied feedback), a vertical divider, and close.
     - Body: the piece's demo code as plain monospace text-xs on 20px line height, 20px padding, no syntax colours, scrolling inside the panel.
   - **Closed state.** Close or `<>` hides the code panel and the preview takes the full width, demo centred (node 15:2). `<>` opens it again. Remember the choice in localStorage key `antonio:code-panel`, wrapped in try/catch, defaulting to open.
   - Below 1024 wide the code panel stacks under the preview, both full width. The preview is at least 480 tall and the code panel at most 360.
5. **Previous and next**, 28px under the workbench: "‹ Input" at the left and "Input OTP ›" at the right, using the real neighbours, in the quiet token.
6. **Apply the template to every piece page.** Each page uses its own demo and code. Input Group is the one to check closely against node 13:506.
7. **Night** comes from the tokens alone and should match node 16:2. No pure black.

Scope guard: touch only the header, the Library sidebar, the piece template and its new subcomponents (workbench, preview bar, code panel, command dialog). Do not edit the landing, globals.css or the ui components, except to add a stock shadcn component that is missing (themed through António's variables, and listed in the report).

### 2. Do NOT
- No new packages besides a missing stock shadcn component.
- No theme edits. No hex values. No icon packages.
- No push, deploy or remote. No merges: the merge order (main to landing, then piece-pages) waits for Rui.
- No em or en dashes in copy, comments or docs. No personal pronouns in site copy.

### 3. Verification
- `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean, apart from the two known lint errors.
- Restart the server on 3210 as in Brief 1, on this branch.
- With Python Playwright, save screenshots to screenshots/ with prefix `pages01-piece-`:
  - The Input Group page at 1920x1080, in Day and Night.
  - The same page at 1440x900 and 390x844.
  - Input Group at 1920 with the code panel closed, and again after a reload, to show the choice was remembered.
  - Input Group with the preview theme toggled to Night while the page stays Day.
  - The ⌘K dialog open.
  - Button and Select pages at 1920, to show the template applies everywhere.
- Check:
  - At 1920 the content is 1280 wide and centred, and the workbench is 640 tall.
  - Header icon tooltips show on hover.
  - Every chrome icon is from icons.tsx at 14px with a 1px stroke.
  - `grep -rn "#[0-9a-fA-F]\{6\}" src/components src/app --include=*.tsx` finds no new hex values in the files changed.

### 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Preview Night turns the whole page dark | `dark` set on html | Scope the class to the preview container |
| Code panel flashes open on load after closing | localStorage read after first paint | Read the choice before paint, or render closed until it is read |
| Workbench looks blocky at 1920 | Content not capped | Max-width 1280, centred, workbench 640 tall |

### 5. Report back
Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Piece pages: sidebar, workbench with closable code, preview theme, dock header." Commit "Piece pages: workbench template". Report the files changed, the screenshot paths, any stock shadcn component added (a candidate for António), the code panel surface token used, and anything uncertain.

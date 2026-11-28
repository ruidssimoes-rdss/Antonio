# Report: Fix 05 Part 1, direct fixes (79, 93, 96, sidebar scroll)

Branch fix-05. Production build and type-check clean. Checked on `next start` at port 3260 (3210 and 3212 left alone).
Sheets: screenshots/fix05/part1/part1-sheet-day-a.png, -day-b.png, -night-a.png, -night-b.png (5442 and 4416px tall). Scripts and raw results beside them: widths.py, checks.py, shoot.py, sheet.py, widths.json, checks.json.

## 79. Nav hover too faint in Day
Section sidebars only (src/app/library/sidebar.tsx, the hover mark): `--muted` to `--accent`. Every other list keeps its hover.

| | Token | Value | Contrast on sidebar background #fcfcfb | ΔL* |
|---|---|---|---|---|
| Day before | --muted | #f8f8f7 (antonio 100) | 1.035:1 | 1.4 |
| Day after | --accent | #f5f5f4 (antonio 150) | 1.063:1 | 2.4 |
| Night (unchanged) | --muted, now --accent | #2b2b2b both | 1.165:1 on #1f1f1e | 5.8 |

Night: --muted and --accent are the same value, so the switch changes nothing there; it already read clearly (ΔL* 5.8, more than twice the Day step) and #2b2b2b is far under the Night ceiling. The hover still sits under the selected row (#efefee Day, #353535 Night), which stays a step stronger.

## 93. Names wrap in the sidebar
Measured each row as the worst case: active (weight 500, with its icon) and carrying the widest tag, "Updated" (widths.json).

| Section | Widest row | Width needed |
|---|---|---|
| Library | Separator with label | 250.9px (Segmented Control 247.0) |
| Foundations | Day and Night | 214.6px |
| Motion | Springs (Slider and Switch) | 214.7px |

Row space was 215px (240 minus 24 padding, 1 border), so the Library wrapped. Sidebar now 276px (was 240): row space 251px. Under 280, so no truncation or tooltip was needed. Measured after, Chromium and Safari's engine: every widest row active is 28px tall, nothing overflows (scrollWidth equals clientWidth, 251).
1180 and 1024 (Fix 03 Part 2 rules): Data Table, Segmented Control, Foundations Colour, Motion Genie and the Library overview have no sideways page scroll at either width; the code panel still stacks under the stage below 1280.

## 96. Code panel closed by default
Same storage as before (`antonio:code-panel` in local storage, inside try/catch), read the other way round: the panel is open only when stored "open". The pre-paint scripts in the Library, Foundations and Motion layouts and the workbench now start closed, so there is no flash open. Checked (checks.json): first visit closed; opened, it stays open on the next page by sidebar, on reload and on a Motion page; closed, it stays closed on the next page. Below 1280 (1180 and 1024) it is closed by default too.

## Sidebar scrolls to the current page
- If the current row is out of view (below the sticky filter's stuck edge, or under the bottom), the sidebar scrolls so the row's centre sits in the middle of the area below the filter; at the ends of the list it stops at the end (Toast and Tree View sit lower than the middle because the list ends there). If the row is in view, nothing moves (checked: Toast to Toggle, scroll unchanged).
- Load and reload: a small script right after the sidebar's markup places it before the first paint (checked frame by frame: the first painted frame already has the final scroll, no jump). It is only in the server's markup and is dropped after hydration.
- From an overview or another section the sidebar mounts fresh and is placed at once, no animation (Toast, Tree View, Spinners: placed within 50ms of the URL change).
- Later page changes (sidebar, Cmd K, links, Back, Forward): 300 on the drum curve. Sampled Accordion to Tree View by Cmd K: 0, 1336, 1980, 2102 at 0, 60, 150, 300ms; Back glides up the same way. Reduced motion: in place on the first frame.
- Filter active: the row is found in the filtered list (filter "t", Truncate, also after a reload with the restored filter). The filter stays sticky.

## Checks
- `npx tsc --noEmit` and `npm run build` clean. ESLint on changed files: only the existing Fix 03 Part 1 error (react-hooks/set-state-in-effect on the filter restore), present before this part too.
- No console errors across all check runs, Day and Night.
- Keyboard: the filter, Arrow Down into rows and the Code toggle are unchanged and still work; the Code toggle's pressed state follows the stored choice.

## Calls I made
- One width, 276px, for all three sections, set by the Library's widest row, so the sidebar does not change width between sections.
- Hover step is --accent (one step on the scale). If Rui still finds it faint, the next step is #efefee, which is the selected fill itself, so hover and selected would look the same.
- "Before" hover and width shots are the current build with the old class and width put back in the browser, not an old build.
- The glide lands the row in the middle of the area under the filter, not of the whole sidebar.
- The glide uses the real --ease-drum curve via a browser animation's timing, rather than the browser's own smooth scroll, which cannot take a curve or duration.

## Skipped or uncertain
- Firefox not checked (does not start on this Mac, as in Fix 03 Part 6).
- If Part 2 swaps the tag word for an icon, the sidebar could go back closer to 240; the width is a one class change in shell.tsx.

## Icon swaps
None.

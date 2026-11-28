# Audit: Batch 06, foundations

Branch batch-06, 29 Nov 2026. Every file in src/components/ui, src/components and src/app checked against CLAUDE.md and globals.css, and the production build on port 3260 measured in Chromium: 136 pages (every Library, Foundations and Motion page, the overviews, /, /blocks, /get-started) in Day and Night at 1440, and the main eleven pages at 1920 and 390. All 136 pages answer 200 in both themes, with no console errors and no sideways scroll at any width.

Class **Rule**: the rules already decide the fix, and nothing visible changes or the change only restores the rule. Class **Look**: the fix would change how something looks or behaves, so Rui decides. "Stock" means the line is shadcn's own code, kept as installed.

Measurements and scripts sit beside the screenshots in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch06/: scan.py and probe.js (contrast, Night ceiling, black, unnamed controls, copy, motion on load and resize), scan-1440.json and scan-wide-narrow-before.json; contrast-tokens.mjs and contrast-tokens.json (every token pair); keys.py, esc.py and reduce.py (keyboard, Esc, focus return, reduced motion); arbitrary.mjs and arbitrary.txt (every arbitrary Tailwind value); knip.txt (unused files and exports).

## 1. Raw values
1. src/components/landing/mountain-panel.tsx:354, `dark:text-[#8e8e8d]`: hex outside globals.css. Fix: `dark:text-[var(--antonio-600)]`, the same colour. **Rule**
2. src/components/landing/mountain-panel.tsx:265, fallback `"#353535"` for the canvas ink: hex outside globals.css, and never used (the computed colour is always set). Fix: drop the fallback. **Rule**
3. src/components/landing/mountain-panel.tsx:344, comment naming four hex values: hex outside globals.css. Fix: name the tokens instead (secondary, card, foreground, antonio 600). **Rule**
4. src/app/motion/art.tsx:30, 31, 158, 159, `rounded-[6px]` and `rounded-[4px]`: arbitrary radius where a step exists. Fix: `rounded-md` (6) and `rounded-sm` (4). **Rule**
5. src/components/ui/switch.tsx:161, 168, `rounded-[6px]`, `rounded-[4px]`: same. Fix: `rounded-md`, `rounded-sm`. **Rule**
6. src/components/ui/dropdown-menu.tsx:70, 72, `rounded-[6px]`, `rounded-[4px]` (the menu's switch): same. Fix: `rounded-md`, `rounded-sm`. **Rule**
7. src/components/ui/checkbox.tsx:12 and src/components/ui/questionnaire.tsx:122, `rounded-[4px]`: same. Fix: `rounded-sm`. **Rule**
8. src/components/ui/chart.tsx:224, 315 and src/components/ui/context-meter.tsx:60, 113, `rounded-[2px]`: same. Fix: `rounded-xs` (2px, Tailwind's own step, untouched by the theme). **Rule**
9. src/components/ui/slider.tsx:452, slide-to-confirm.tsx:213, image-compare.tsx:126, library/miniatures.tsx:2830, 2895, `rounded-[5px]` on the thumb: no step at 5 (4 and 6 exist). Fix: 4 or 6, or a thumb radius token. **Look**
10. src/components/tile.tsx:35, 61, `rounded-[10px]` on tile wells: no step at 10. Fix: 6 or 12, or a token. **Look**
11. src/components/landing/mountain-panel.tsx:348, `rounded-[14px]`: no step at 14. Fix: 12 or 16. **Look**
12. src/components/ui/button.tsx:24, 25, 29, 31, toggle.tsx:18, toggle-group.tsx:66, 80, select.tsx:46, native-select.tsx:26, site-header-bar.tsx:98, input-group.tsx:26, 73, 76: `rounded-[min(var(--radius-md),10px)]` and `rounded-[calc(var(--radius)-5px)]`. Stock, read the radius tokens. No fix. **Rule (kept, allowed by the lint as token reads)**
13. src/components/ui/button.tsx:25, toggle.tsx:18, calendar.tsx:93, 102, `text-[0.8rem]` (12.8px): between the 12 and 13 steps. Fix: `text-xs` (12). Stock. **Look**
14. src/components/ui/questionnaire.tsx:138, `text-[0.625rem]` (10px): below the type scale. Fix: `text-xs`. **Look**
15. src/app/foundations/art.tsx:26 `text-[40px]`, specimens.tsx:156 `text-[32px]`, landing/word-drum.tsx:134 `text-[32px]`, page.tsx:26 and others `tracking-[-0.02em]` and `[-0.03em]`: display sizes with no step in the theme. Fix: add display steps to the theme, or keep. **Look**
16. src/components/ui/bubble.tsx:29, `oklch(from var(--primary) 0.93 ...)` and three more: colours computed outside globals.css, with lightness written in place. Fix: tokens for the tinted bubble in globals.css. **Look**
17. src/components/ui/button.tsx:14, bubble.tsx:25, 27, foundations/specimens.tsx:272, library/overview.tsx:137: the same `color-mix(... var(--foreground) 5%)` hover written five times. Fix: one token (no pixel changes, but it names a new token). **Look**
18. src/components/ui/native-select.tsx:41, 54, `bg-[Canvas] text-[CanvasText]`: system colours for the native option list. Stock, needed. **Rule (kept, allowlisted)**
19. src/components/ui/chart.tsx:67, `[stroke='#ccc']` and `[stroke='#fff']` selectors: they find the chart library's default colours to replace them with tokens. Stock, needed. **Rule (kept, allowlisted)**
20. src/app/library/pieces.tsx:1626, 1726, demos/input.tsx:62, 86, demos/item.tsx:43, `#1F6F8B`: example text, a token value typed into a field. No fix. **Rule (kept, allowlisted)**
21. src/components/ui/sidebar.tsx:516, `shadow-[0_0_0_1px_var(--sidebar-border)]`: stock outline variant, token colours. No fix. **Rule (kept, allowlisted)**
22. `outline-[1.5px]` (9 places, Focus E width), `ring-[3px]` (7, stock), `backdrop-blur-[6px]` (5), `blur-[1.2px]` (2), sizes in `h-[..]`, `w-[..]`, `max-w-[..]` and spacing (about 170 in all, listed in arbitrary.txt): sizes and spacing with no matching step, or Focus E's own 1.5px. No fix now; a size token pass would be its own batch. **Look**

## 2. Night ceiling and pure black
23. src/app/globals.css: every Night token is at or under antonio 300 #e2e2e1 (measured from the file). Nothing to fix.
24. /library/code-block in Night: code text #e1e4e8 from the code theme (github-dark in src/lib/highlighter.tsx:44), a hair over the ceiling in blue. Fix: a code theme built from António tokens. **Look**
25. /foundations/colour, /foundations/day-and-night in Night: Day swatches and a Day sample card shown on purpose (the `.light` scope). Not a break.
26. /library/sidebar and /motion/sidebar-give-back in Night: group labels measure #e3e3e1, the foreground at 70 percent over the sidebar rounding up by one. Not a break.
27. src/components/ui/dialog.tsx:36, alert-dialog.tsx:39, sheet.tsx:33, drawer.tsx:77, library/miniatures.tsx:2312: `bg-black/10` scrims, pure black at 10 percent. Fix: a scrim token from the antonio scale. **Look**
28. src/app/globals.css:236 (`--thumb-shadow`) and 287, 288 (Night `--paper-shadow`, `--thumb-shadow`): shadows in pure black at 10 to 55 percent. Fix: shadow colour from antonio 990. **Look**

## 3. Weights and fonts
29. No weight other than 400 and 500 in any class, style or CSS. Nothing to fix.
30. src/app/layout.tsx:2, 17 and globals.css:32: Geist Mono for code (code blocks, token names, the code panel). CLAUDE.md names Inter only. Fix: keep Geist Mono for code and write it into CLAUDE.md, or move code to another mono. **Look**

## 4. Motion
31. src/app/motion/motion.tsx:322, src/components/landing/word-drum.tsx:166, 170, `ease-[cubic-bezier(.2,.7,.2,1)]`: the drum curve written out. Fix: `ease-drum`, same values (motion.tsx:322 is the drum's code sample, so it changes to match the code). **Rule**
32. src/components/ui/sidebar.tsx:226, sheet.tsx:58, library/workbench.tsx:309, `ease-in-out`: Tailwind's ease-in-out is cubic-bezier(.4, 0, .2, 1), the even curve's exact values, but not on the variable. Fix: `ease-even`. motion.tsx:374 is workbench's code sample and follows. **Rule**
33. `duration-100` in alert-dialog.tsx:39, 61, dialog.tsx:36, 58, dropdown-menu.tsx:20, hover-card.tsx:42, item.tsx:38, slider.tsx:465: 100ms but not on the variable. Fix: `duration-overlay`, same 100ms. **Rule**
34. `duration-150` in navigation-menu.tsx:139, scroll-progress.tsx:139, sheet.tsx:33, slider.tsx:414: fix `duration-quick`. **Rule**
35. `duration-300` in navigation-menu.tsx:89, 106, scroll-progress.tsx:139, slider.tsx:414, drawer.tsx:158, library/miniatures.tsx:1873: fix `duration-move`. **Rule**
36. Dialog and Alert Dialog content (dialog.tsx:58, alert-dialog.tsx:61) enter and leave in 100 on both ways; the rule gives 150 to content entering. Fix: 150 in. **Look**
37. src/components/ui/sidebar.tsx:227, 244, 303, 398, 401, 425, trace.tsx:137, sheet.tsx:58, drawer.tsx:94, message-scroller.tsx:123: 200ms, and `ease-linear` in the stock sidebar. Fix: 150 or 300, even curve. **Look**
38. src/components/landing/word-drum.tsx:166, 170 (and its sample, motion.tsx:322): 700ms for the landing drum; on the Motion page as a named exception. Fix: write the exception into CLAUDE.md, or 400. **Look**
39. src/components/ui/navigation-menu.tsx:106, 134, 139: 350ms on `cubic-bezier(0.22,1,0.36,1)`, stock. Fix: 300 on the drum curve. **Look**
40. src/components/ui/drawer.tsx:77, 127, 137, 158: 450ms, its own three curves and a swipe-scaled close, stock. Fix: onto the motion variables. **Look**
41. src/components/ui/message-scroller.tsx:123: its own two curves, 200 in and 400 out. Fix: drum and even, 150 and 100. **Look**
42. src/components/ui/switch.tsx:161, `duration-[320ms,...]` and `scale-[1.035]`: the Switch squish, one of the allowed springy controls; 320 is off the variables. Fix: 300, or leave as part of the spring. **Look**
43. src/components/theme-toggle.tsx:49 and its sample motion.tsx:276: the reveal runs on CSS's keyword `ease-in-out` (.42, 0, .58, 1), not the even curve. Fix: `var(--ease-even)`. **Look**
44. src/components/ui/dialog.tsx:58, alert-dialog.tsx:61: with reduced motion on, the content still zooms from 95 percent (measured). The rule says content only fades. Fix: `motion-reduce` keeps the scale at 100. **Rule**
45. src/components/ui/sheet.tsx:58: with reduced motion on, the sheet still slides 40px (measured). Fix: transition only opacity under `motion-reduce`. **Rule**
46. src/components/ui/navigation-menu.tsx:89, 106, 139: with reduced motion on, the popup scales from 90 percent, the content slides between items, the chevron turns (measured). Fix: opacity only, chevron jumps. **Rule**
47. src/components/ui/drawer.tsx:127: with reduced motion on, the drawer still slides up its full height (measured). The rule decides the result, but the slide is the stock drawer's swipe machinery. Fix: fade only, needs work inside the swipe code. **Look**
48. src/app/motion/stages.tsx:464 (the Drum stage at /motion/drum, the landing's WordDrum): the drum starts rolling right after load (measured: transform, filter and opacity running 250ms after load), where the rule says nothing moves on page load. It is the drum's design, so either the rule names it as the exception or the stage waits for Replay. **Look**
49. Running on load and on resize elsewhere: only spinners, Skeleton's pulse, the Attachment shimmer and code blocks' scroll fades (all their nature, the scroll fade settling once). No page or layout moves on resize. Nothing to fix.
50. Springs: only in slider.tsx (Slider, Range Slider), slide-to-confirm.tsx (on the Slider's Spring), switch.tsx, use-genie.ts. Nothing to fix.

## 5. Contrast (measured, WCAG AA)
51. Day `--success` on background 3.96, `--info` 4.22, `--warning` 4.34, `--cobalt` 4.06 (need 4.5 for text); seen in Stat Card's "Up" (3.93) and the calendar's today (4.06). Fix: darker status tones in Day. **Look**
52. Destructive tinted buttons and badges (button.tsx destructive variant, badge, bubble, Hold to Confirm, Confirm Popover trigger, Page Header, Alert Dialog): red on the 10 percent red tint, Day 3.87, Night 4.24; on hover Day 3.24, Night 3.54. Fix: deeper red text on the tint, or a lighter tint. **Look**
53. Destructive text on muted (Day 4.48), Alert description (Day 4.42), Attachment's "Upload failed" (Day 4.04, Night 4.10, the red at 80 to 90 percent). Fix: full strength red, or a darker red. **Look**
54. Night `--muted-foreground` on `--secondary`, `--selected` and `--popover-accent` (#353535): 4.45 (Action Bar, File Upload, Filter Bar, Split View, Table rows when selected or hovered). Fix: Night muted text one step lighter (antonio 500 #adadac still under the ceiling). **Look**
55. Tabs' inactive triggers on the muted list (tabs.tsx, /library/tabs, /motion/moving-highlight): Day 3.57. Fix: full muted-foreground, no extra fade. **Look**
56. Trace (trace.tsx): pending step titles Day 2.44, Night 3.04; durations Day 2.93, Night 3.69. Fix: muted-foreground without the extra fade. **Look**
57. Code colours in Day (github-light): red keywords on the pale background 4.46, on the diff's red tint 3.72. Fix: with item 24, a token-built code theme. **Look**
58. Placeholders: Combobox chips input Day 2.79, Night 4.05; Command input Day 2.76, Night 3.82 (muted-foreground at reduced opacity). Plain Input placeholders pass. Fix: full muted-foreground. **Look**
59. Disabled controls (all pieces with a disabled example: Button, Field, Select, Toggle, Segmented Control, Calendar, File Upload, Questionnaire, Input OTP, Time Picker): 1.37 to 2.79 in Day, 1.54 to 4.20 in Night. WCAG exempts disabled controls; listed because the brief asks. Fix: none needed. **Look**
60. UI parts at 3:1: field edges `--input` 1.17 Day, 1.34 Night; `--control-edge` (checkbox, radio, switch off) 1.57 Day, 1.59 Night; `--track` 1.12 Day, 1.34 Night; popover and tooltip edges 1.26 Day, 1.36 Night. Fields still read by their fill and label, menus by their shadow; checkboxes and radios rely on the edge alone. Fix: a darker `--control-edge` (3:1 is about antonio 650 in Day). **Look**
61. Charts: Day `--chart-1` 1.57 and `--chart-2` 2.68, Night `--chart-5` 2.14 against the background. Fix: shift the chart ramp so every series reaches 3:1. **Look**
62. Passing, for the record: foreground 11.95 Day and 12.73 Night; muted-foreground on background 5.35 Day and 5.99 Night, on muted 5.17 and 5.14; Primary 11.95 and 12.73; Focus E ring 11.95 and 12.73; field focus edge 3.19 and 3.57.

## 6. Keyboard and focus
63. Tab walks on /, /library, /library/button, /library/select, /library/dialog, /foundations, /foundations/colour, /motion, /motion/genie, /blocks, /get-started (27 to 40 stops each): every stop shows Focus E; a mouse click shows none. Nothing to fix.
64. Every popup piece opened from the keyboard (Action Bar, Alert Dialog, Autocomplete, Breadcrumb, Button Group, Card, Combobox, Confirm Popover, Data Table, Date Picker, Dialog, Drawer, Filter Bar, Lightbox, Menu, Menubar, Navigation Menu, Pagination, Popover, Popup, Prompt Box, Select, Sheet, Tags Input, Time Picker, Toolbar): Esc closes it and focus returns to its trigger. No focus traps found. Nothing to fix.
65. src/components/ui/slider.tsx:356, 440: the Slider's `aria-label` lands on the group, not on the thumb's input, so the slider itself has no name (measured on /library/slider and /library/progress). Fix: pass it to the thumb. **Rule**
66. src/components/ui/combobox.tsx:45, 77, 264: Combobox's open button, Clear and a chip's remove button have no name (icon only). Fix: labels "Show options", "Clear", "Remove". **Rule**
67. src/app/library/overview.tsx:181, navigation-menu.tsx:54, sidebar.tsx:492, tree-view.tsx:163: the hover mark `<li>` carries both `role="none"` and `aria-hidden` (the 4 ESLint warnings). Fix: drop `aria-hidden`; `role="none"` already keeps it out. **Rule**

## 7. Icons
68. No lucide imports anywhere; package.json has no lucide-react. Inline SVGs are drawings (lightbox art, spinners, the tooltip arrow, the context meter ring, Motion art), not icons. Nothing to fix.
69. components.json:13, `"iconLibrary": "lucide"`: a future `shadcn add` writes lucide imports, which the CLAUDE.md step then replaces. The new lint now fails the build until it is done. No fix. **Rule (kept)**

## 8. Copy
70. No em or en dashes in src or on any page. No personal pronouns in site copy (the one hit is "We", Wednesday, in calendars). Nothing to fix.
71. src/app/motion/motion.tsx:433, 446: the Reduced motion code sample says "the Mac's setting". Outside brand in copy. Fix: "the system setting". **Look**
72. src/app/motion/timings.tsx:12, 14, 21: the timings table says "ease-in-out" for the code panel, the reveal and the sidebar give back. After item 32 the code panel and sidebar run on --ease-even (same values). Fix: say --ease-even. **Look**
73. All example content checked on every page sits in the Maré world. Nothing to fix.

## 9. Code health
74. ESLint on main: 3 errors, all `react-hooks/set-state-in-effect`: src/hooks/use-mobile.ts:14, src/components/ui/carousel.tsx:98, src/app/library/sidebar.tsx:177.
75. src/hooks/use-mobile.ts:14: reads the window width in an effect. Fix: `useSyncExternalStore` on the same media query, same result. **Rule**
76. src/components/ui/carousel.tsx:98 (stock): reads Embla's scroll state once the carousel is ready. Behaviour is right; a rewrite would change stock code for a lint rule. Fix: a commented lint exception. **Rule**
77. src/app/library/sidebar.tsx:177: restores the sidebar filter before first paint, on purpose (no flash). Fix: a commented lint exception. **Rule**
78. src/app/foundations/layout.tsx:17, library/layout.tsx:18, motion/layout.tsx:12: the same code panel script three times. Fix: one copy in src/lib/code-panel.ts. **Rule**
79. Unused (knip): src/lib/utils.ts (the path shadcn writes imports to; keep), src/components/ui/direction.tsx (one of the 63 stock pieces; keep), 31 unused exports and 19 unused types, nearly all stock sub-parts of pieces (DialogPortal, SelectLabel, Toast parts and so on). A library exports more than its own site uses. No fix. Own code with an unused export: `miniatures` in library/miniatures.tsx, `highlightCode` in lib/highlighter.tsx, `CloseIcon` and `ExternalLinkIcon` in icons.tsx. Fix: drop the export keyword, or the icons. **Look**
80. Dependencies: every runtime dependency is imported. `@tailwindcss/turbopack` shows as unused but next.config.ts loads it. Nothing to fix.
81. Duplicate helpers: three `neighbour` functions (one per section, over different lists), three `noop` subscribers, two `subscribe` stores; small and each local. src/app/library/workbench.tsx:251 and landing/mountain-panel.tsx:254 read the system setting only, not the Motion page's `data-reduced-motion` scope that `prefersReducedMotion` covers; neither sits inside a stage, so behaviour is right today. No fix. **Look**
82. TypeScript `any`: none. `npx tsc --noEmit` clean.

## 10. Consistency
83. Hover fills: `hover:bg-muted` (15 places), `hover:bg-muted/50` (stock button outline, badge, attachment, field, questionnaire, table), `hover:bg-accent` (tile.tsx:8), `hover:bg-selected` (overview.tsx:75, filter-bar.tsx:47), `hover:bg-popover-accent` (filter-bar.tsx:110). Day muted and accent differ by one step. Fix: one hover per surface, written into CLAUDE.md. **Look**
84. Overlay timing: Dialog and Alert Dialog 100 both ways, Sheet 150 and 200, Drawer 450, Navigation Menu 350, Genie pieces on their springs. Fix: with items 36 to 41. **Look**
85. Empty states: /blocks, /get-started and the Data Table and Split View demos use the Empty piece; Error State is its own piece. One way. Nothing to fix.
86. Two code fonts sources: code panels and code blocks use Geist Mono (item 30), token names on Foundations use it too. One way. Nothing to fix beyond item 30.

## Counts
Rule to fix in Part 3: 1 to 8, 31 to 35, 44 to 46, 65 to 67, 75 to 78 (26 findings). Rule kept as they are: 12, 18 to 21, 69 (6). Look: 9 to 11, 13 to 17, 22, 24, 27, 28, 30, 36 to 43, 47, 48, 51 to 61, 71, 72, 79, 81, 83, 84 (40). The rest are checks that passed.

# Report: Fix 03 Part 5, copy, one world (side note)

Branch fix-03. Production build, type-check and lint on the changed files are clean. Checked on `next start` at port 3275 (3210 and 3212 left alone).
Sheets: screenshots/fix03/part5/part5-sheet-day-a.png and part5-sheet-day-b.png (ten demos, Day, before and after side by side, 3800px tall each). Scripts beside them: shoot.py, sheet.py, pages.py.

Scope held: copy and example data only, plus the CLAUDE.md line. No layout or behaviour changes. The only non-text changes are four icon swaps to match new labels (listed under Icon swaps) and renamed data keys inside demos (for example `pieces` to `tickets`), with every reference kept consistent.

## 1. Outside libraries and brands removed
- layout.tsx site description: "Stock shadcn/ui in Rui's look." -> "A component library: every piece with its code, the foundations and the motion, in Day and Night."
- README.md: the create-next-app boilerplate (Next.js, Vercel, GitHub, pnpm, yarn, bun links) replaced by a short António description, the three sections, the Maré note and how to run it. Credits kept (see Calls).
- accordion demo: "All 63 stock shadcn pieces, each with its own page..." -> a Maré answer about boards and wetsuits.
- code-block demo and sample: `npx shadcn@latest add button` -> `mare release 2.4 --tag` (both the Plain and Terminal blocks).
- copy-button demo and sample: `npx shadcn@latest add button` -> `mare release 2.4 --tag`; `npm run build && npx tsc --noEmit && npm run lint` -> `mare tides sync && mare release 2.4 --check`.
- carousel demo comment: "as in stock shadcn" removed.
- context-menu demo and sample: "Tailwind class" -> "Student email".
- link demo and sample: "shadcn/ui docs" at ui.shadcn.com -> "Maré status page" at status.mare.pt; "IconMCP" at iconmcp.com -> "tides.mare.pt"; sample comment "With Next's Link" and `<NextLink href="/library" />` -> "With the app's router link" and `<RouterLink href="/bookings" />`.
- trace demo and sample: "Ran npx tsc --noEmit" -> "Ran the type check on mare-app".
- stepper demo and sample: "IconMCP did not answer. Try again." -> "The bank did not answer. Try again."
- pieces.tsx descriptions: chart "built on recharts" removed; nav-item and scroll-progress "Not a shadcn piece." removed.
- foundations.tsx: spacing sample comment "Tailwind steps of 4px" -> "Steps of 4px"; Type "Inter, two sizes, two weights" -> "One typeface, two sizes, two weights"; Icons "iconmcp only" -> "One icon set".
- specimens.tsx: type rows "Body, set in Inter" -> "Body: Ericeira, 08:30" (each row).
- motion.tsx samples: "Base UI's Tabs.Indicator" -> "the indicator"; "after Magic UI's Animated Theme Toggler" removed; "in React's ViewTransition" -> "in a ViewTransition".
- Kept because code needs them: import statements and paths (`from "react"`, `recharts`, `react-day-picker`, `date-fns`, `@base-ui/react`, `@tanstack/react-table`), globals.css imports, `cmdk-` selectors, config files.

## 2. Example content into the Maré world
All 100 demos checked; 93 changed (avatar, button, calendar, data-table, row, skeleton and spinner had nothing to change). Every changed demo's pieces.tsx sample and the use notes that quoted demo content match. Highlights:
- Every "Release 1.0" of António is now the Maré 2.4 release (in review, tag due Fri 4 Dec): card, alert-dialog, drawer, popover, sheet, page-header, progress, textarea, truncate, toast, timeline and others.
- Token and settings examples are now Maré ones: bookings, schools, lessons (Beginner, Improver, Private), instructors, payouts, refunds, weather holds, tide and swell. Colour token example: `sea/button-hover` #1F6F8B.
- People: António Ferreira (sidebar footer, Head of Product), Inês Carvalho, Tiago Mendes, Beatriz Lopes, Rafael Sousa (support tickets in Split View), Miguel Costa (instructor). Invented extras: Rita Santos.
- Places: Ericeira, Peniche (Baleal), Costa da Caparica, Carcavelos, Nazaré, Sagres. Repo tree is `mare-app` with app/bookings, app/schools, lib/tides.
- Money as €1,240.00; dates late Nov and Dec 2026; 24 hour times; Timeline's Today and Yesterday are 28 and 27 Nov.
- Foundations: type, corners and states specimens, and the Day and Night card. Motion: Tabs, Menu, Switch, Slider, Popover, Sidebar, Resizable, Tooltip stages; the Ticks ripple scrolls 24 Maré lessons instead of piece names.
- Cmd K (landing and header) lists real pages and pieces, not example rows: unchanged.

## 3. CLAUDE.md
Line added under the dash rule: "Example content lives in one world: Maré, a Lisbon company whose app books surf lessons; António Ferreira is Head of Product. Never name outside libraries or brands in copy or examples."

## Checks
- 127 pages (landing, three overviews, 100 demos, every Foundations and Motion page): 200, no console errors, Day with motion and Night under reduced motion.
- Sweep of src/app, landing, search and header for every brand name, "Release 1.0", em and en dashes and I, me, my, you, your in the new copy: none left (only real `NextLink` imports in Motion code, which are code).
- One fix after the first after shot: the second Copy Button snippet ran long and cut off with an ellipsis; shortened so it fits as before.
- Keyboard and reduced motion: nothing that takes input or moves changed behaviour; covered by the page pass above.

## Calls I made
- Tomás Amaro stays as a Maré customer or student (bookings, refunds, chat); team roles use the brief's names.
- An invented Maré command line tool `mare` stands in for install and build commands.
- Invented Maré sites status.mare.pt and tides.mare.pt for Link; booking refs in the MR-2048 format (follows Data Table); discount codes WINTER26, BALEAL10, FIRSTWAVE; invoice-1207.pdf; branch `weather-holds`.
- Inter and iconmcp count as outside brands in visible copy, so Foundations says "One typeface" and "One icon set". Easy to put back if the names should show.
- Site description rewritten without Rui's name.
- README Credits (Elastic Slider by Elia Kuratli, MIT; Magic UI; React Bits) kept: they are attribution, not site text, and the MIT credit should stay.
- Message demo keeps its "AI" avatar and "Assistant" header, read as a Maré in-app assistant.
- Day and Night theme items stay in Command, Menu and Menubar demos as app theme settings.
- Page transitions stage in Motion keeps real António pieces, since it copies how the site's own pages move.
- Number Field keeps 1250: 1240 is off its 50 step.
- Generic use notes about António stay; three that quoted demo content changed (Sheet, Split View, Toggle Group, plus "featured schools" and "like a booking").

## Icon swaps (all already in icons.tsx)
- Sidebar demo and Motion Sidebar stage: Bookings PaletteIcon -> CalendarIcon, Schools LibraryIcon -> SchoolIcon.
- Trace demo: the two error rows PaletteIcon -> FileWarningIcon.
- Command demo keeps its palette and layers icons beside Schools and Ericeira (words only); worth a look.

## Skipped or uncertain, for Rui
- Code comments in src/components/ui that never reach the page still name outside libraries: Base UI (rating, scroll-area, switch, tabs, tags-input, toolbar), shadcn (data-table, date-picker, nav-item, scroll-progress, textarea, icons.tsx), Tailwind (sidebar). Also theme-toggle.tsx credits Magic UI, page.tsx mentions superlogical.com, page-transition.tsx and shell.tsx mention React and Next. Left as code comments.
- The Genie code sample in Motion shows `<MenuPrimitive.Popup />`: real code from menu.tsx, names no brand, left.
- The landing footer "Built by Rui Simoes with the António library." uses Rui's real name. About António, so left.
- The landing Cmd K has no Motion entry while the header's does. Outside this part.

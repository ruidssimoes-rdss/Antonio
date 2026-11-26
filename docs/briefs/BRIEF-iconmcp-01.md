# Tweak 5: every icon in António from iconmcp

## Goal
Every icon on the António site and in every installed piece comes from iconmcp, vendored into one file, src/components/icons.tsx. lucide-react is removed, so no stock icon can slip back in. Icons keep the names the code already uses, so each file only changes its import line.

## 0. Recon (read-only, no writes)
Read and report before any edit:
- CLAUDE.md and CHANGELOG.md in the project root.
- src/components/icons.tsx: the shared Icon wrapper (16 grid, 1.25 stroke, currentColor) and the 11 icons already vendored (CheckIcon, ChevronDownIcon, ChevronUpIcon, ChevronRightIcon, CloseIcon, MoreHorizontalIcon, EyeIcon, MinusIcon, CircleIcon, SunIcon, MoonIcon).
- Every file that imports from "lucide-react" (`grep -rl 'from "lucide-react"' src`). There should be 48: 24 under src/app/library (demos and pieces.tsx), 24 under src/components/ui.
- The full list of icon names imported from lucide-react across src. Expected 61: AlignCenterIcon AlignLeftIcon AlignRightIcon ArrowDownIcon ArrowLeftIcon ArrowRightIcon ArrowUpIcon ArrowUpRightIcon BoldIcon BookOpenIcon BookmarkIcon BoxIcon CheckIcon ChevronDownIcon ChevronLeftIcon ChevronRightIcon ChevronUpIcon ChevronsUpDownIcon CircleAlertIcon CircleCheckIcon CircleDashedIcon CircleDotIcon CircleUserIcon ClockIcon CopyIcon FileArchiveIcon FileCodeIcon FileIcon FileSearchIcon FileTextIcon FileWarningIcon GitBranchIcon HomeIcon InfoIcon ItalicIcon LayersIcon LibraryIcon Loader2Icon MinusIcon MoonIcon MoreHorizontalIcon OctagonXIcon PaletteIcon PanelLeftIcon PencilIcon PlusIcon RefreshCcwIcon RefreshCwIcon RocketIcon SaveIcon SearchIcon SlashIcon SunIcon TagIcon TerminalIcon Trash2Icon TrashIcon TriangleAlertIcon UnderlineIcon UserIcon XIcon. Also any icon passed as a value (for example in pieces.tsx or a sidebar items array), not only in JSX.
- Any place that imports lucide types (LucideIcon, LucideProps) or uses lucide-only props (absoluteStrokeWidth, size=).
- Confirm iconmcp tools are available to you. If iconmcp is not connected, stop and report. Do not use any other icon source.
- Confirm the current branch is main and the working tree is clean.
Then continue to step 1, unless recon contradicts this brief (iconmcp missing, tree not clean, or far more than 61 icons): in that case stop and report.

## 1. Implementation
1. Create and switch to branch `tweak-icons`. Commit there only.
2. Find the iconmcp set the 11 existing icons in src/components/icons.tsx come from (16 grid, outline, 1.25 stroke). Use list_sets / get_set / search_icons. Use that same set for every new icon. If an icon has no match in that set, search the other iconmcp sets for the closest outline icon on the 16 grid and note it in the report. Only if nothing in iconmcp fits, use request_icon, pick the closest existing icon for now, and note it.
3. For each of the 61 names, pick the iconmcp icon that means the same thing (search_icons with the meaning, for example "spinner" for Loader2Icon, "panel left" for PanelLeftIcon, "chevrons up down" for ChevronsUpDownIcon), then get_icon for its SVG.
4. Rewrite src/components/icons.tsx as one complete file:
   - Keep the existing Icon wrapper unchanged (16 viewBox, stroke currentColor, strokeWidth 1.25, round caps and joins, aria-hidden, props spread last so className and size classes win).
   - One function per icon, named exactly as the code imports it (the lucide names above), with the iconmcp paths inside Icon. Keep the 11 existing icons as they are; where a lucide name and an existing icon mean the same thing (XIcon and CloseIcon), export both names pointing at the same drawing.
   - Loader2Icon is the spinner: keep it a plain icon; the Spinner component already adds the spin class.
   - Export a type `IconProps` and a type `IconComponent = (props: IconProps) => React.JSX.Element` for places that typed icons as LucideIcon.
   - Sorted alphabetically, one named export list at the bottom.
5. In all 48 files, change only the import source from "lucide-react" to "@/components/icons", keeping the same names. Replace LucideIcon with IconComponent and LucideProps with IconProps where used. Remove any lucide-only props (absoluteStrokeWidth, size=) and use a size class instead if a size was set. Do not change anything else in those files.
6. `npm uninstall lucide-react`.
7. In components.json, leave "iconLibrary" as it is (shadcn has no iconmcp option). Add one line to CLAUDE.md under the existing rules: "- Icons: iconmcp only, vendored in src/components/icons.tsx. After any shadcn add, change its lucide imports to @/components/icons and add any missing icon from iconmcp; lucide-react is not installed."
8. Update line 6 of CLAUDE.md: move "iconmcp icons" from the "Still to bring back" list to the done list as "5 iconmcp icons".
9. Add one dated line at the top of CHANGELOG.md: "26 Nov 2026. Tweak 5: every icon from iconmcp, vendored in src/components/icons.tsx; lucide-react removed."
10. Commit with a clear message.

Scope guard: touch only src/components/icons.tsx, the 48 files that import lucide-react (import lines and lucide types or props only), package.json, package-lock.json, CLAUDE.md and CHANGELOG.md. Do not restructure, rename, refactor or delete anything else.

## 2. Do NOT
- No icon packages of any kind (no lucide, tabler, heroicons, phosphor, radix icons). iconmcp only, vendored as code.
- Do not edit the Icon wrapper's stroke width, grid or caps. Do not change icon sizes, colours or layout classes in components or demos.
- Do not edit src/app/globals.css, src/app/layout.tsx or any component logic.
- Never push, deploy, merge into main, tag, or touch Vercel or Figma. Never delete files.
- No em or en dashes in code comments, CLAUDE.md or the report.

## 3. Verification checklist
- `grep -r "lucide" src package.json` returns nothing (components.json may still say lucide; that is fine).
- `rm -rf .next/cache && npm run build` passes with no errors. Then `npx tsc --noEmit` passes.
- Restart the server: `kill $(lsof -ti tcp:3210 -sTCP:LISTEN)`, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-3210.log 2>&1 &`, wait a few seconds, then `curl -s -o /dev/null -w "%{http_code}"` /library, /foundations and every /library/<slug> listed in src/app/library/pieces.tsx: all 200.
- Every icon in icons.tsx has a 16 viewBox and no hard coded colour (stroke and fill only currentColor or none).
- Leave the server running on 3210 at the end.

## 4. Common pitfalls
| Symptom | Cause | Fix |
| Type error where an icon is passed as a prop or array value | It was typed LucideIcon | Use IconComponent from @/components/icons |
| Icon renders 24px or misaligned | lucide `size` prop or a 24 viewBox path pasted in | Remove size prop, use a size class; take the 16 grid version from iconmcp |
| Icon looks filled or bold | An SVG with fill or a different stroke width was pasted | Keep only the path data inside the shared Icon wrapper |
| Spinner does not spin | Spin class was on a lucide internal | Keep the animate-spin class that Spinner already passes via className |
| Build shows the old CSS or old icons | Turbopack cache | `rm -rf .next/cache` before building |
| TS errors about PageProps routes | Route types generate at build time | Build first, then tsc |

## 5. Report back
Write docs/briefs/REPORT-iconmcp-01.md: the commit hash, the iconmcp set used, a table of lucide name to iconmcp icon name (and set if different), any icon that was a weak match or requested with request_icon, files changed count, anything skipped and why. Keep it short.

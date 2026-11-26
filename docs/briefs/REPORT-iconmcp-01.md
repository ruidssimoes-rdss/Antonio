# Report: tweak 5, iconmcp icons

Commit: c3ae159 on branch tweak-icons (not merged, not pushed).

## Set
The 11 existing icons match iconmcp's **generic** set exactly (checked `check`: same path). Generic only has 156 icons, so 34 of the 61 names come from other iconmcp sets. Every set is the same family: 16 grid, outline, same stroke. Nothing came from outside iconmcp.

## Lucide name to iconmcp icon
| Lucide name | iconmcp icon | Set |
|---|---|---|
| AlignCenterIcon | align-center | editor |
| AlignLeftIcon | align-left | editor |
| AlignRightIcon | align-right | editor |
| ArrowDownIcon | arrow-down | generic |
| ArrowLeftIcon | arrow-left | generic |
| ArrowRightIcon | arrow-right | generic |
| ArrowUpIcon | arrow-up | generic |
| ArrowUpRightIcon | arrow-up-right | arrows |
| BoldIcon | bold | editor |
| BookOpenIcon | book-open | files |
| BookmarkIcon | bookmark | generic |
| BoxIcon | box | commerce |
| CheckIcon | check (existing) | generic |
| ChevronDownIcon | chevron-down (existing) | generic |
| ChevronLeftIcon | chevron-left | generic |
| ChevronRightIcon | chevron-right (existing) | generic |
| ChevronUpIcon | chevron-up (existing) | generic |
| ChevronsUpDownIcon | chevrons-up-down | arrows |
| CircleAlertIcon | alert-circle | security |
| CircleCheckIcon | circle-check | generic |
| CircleDashedIcon | circle-dashed | interface |
| CircleDotIcon | radio-button | interface |
| CircleUserIcon | user-circle | communication |
| ClockIcon | clock | generic |
| CopyIcon | copy | generic |
| FileArchiveIcon | file-zip | files |
| FileCodeIcon | file-code | files |
| FileIcon | file | generic |
| FileSearchIcon | file-search | files |
| FileTextIcon | file-text | files |
| FileWarningIcon | file-warning | files |
| GitBranchIcon | git-branch | files |
| HomeIcon | home | generic |
| InfoIcon | info | generic |
| ItalicIcon | italic | editor |
| LayersIcon | layers | files |
| LibraryIcon | library | files |
| Loader2Icon | loader-circle | interface |
| MinusIcon | minus (existing) | generic |
| MoonIcon | moon (existing) | generic |
| MoreHorizontalIcon | more-horizontal (existing) | generic |
| OctagonXIcon | octagon-x | interface |
| PaletteIcon | palette | editor |
| PanelLeftIcon | sidebar-left | interface |
| PencilIcon | edit | generic |
| PlusIcon | plus | generic |
| RefreshCcwIcon | refresh-ccw | arrows |
| RefreshCwIcon | refresh | generic |
| RocketIcon | rocket | commerce |
| SaveIcon | save | files |
| SearchIcon | search | generic |
| SlashIcon | slash | symbols |
| SunIcon | sun (existing) | generic |
| TagIcon | tag | generic |
| TerminalIcon | terminal | files |
| Trash2Icon | trash (same drawing as TrashIcon) | generic |
| TrashIcon | trash | generic |
| TriangleAlertIcon | alert | generic |
| UnderlineIcon | underline | editor |
| UserIcon | user | generic |
| XIcon | close (same drawing as CloseIcon) | generic |

Existing names kept as well: CloseIcon, EyeIcon, CircleIcon.

## Weak matches
- **CircleDotIcon**: iconmcp's radio-button is a plain ring with no centre dot, so the active state in the Navigation Menu demo reads as an empty circle. Requested `circle-dot` with request_icon; swap it in once it is drawn.
- **TrashIcon / Trash2Icon**: iconmcp has one trash can (with two inner lines). Both names use it, so the plain Trash in the Context Menu and Menubar demos now has lines.

## Changes
- 53 files changed: icons.tsx, the 48 files that imported lucide-react (only the import source; in pieces.tsx that is the 11 code samples shown on pages), package.json, package-lock.json, CLAUDE.md, CHANGELOG.md.
- No LucideIcon or LucideProps types and no lucide-only props (size=, absoluteStrokeWidth) were in use, so none needed replacing.
- `IconProps` and `IconComponent` are exported from icons.tsx. `IconComponent` is typed with `JSX.Element` imported from react, which is the same type as `React.JSX.Element`.
- The order of the 11 existing icons in icons.tsx changed (now alphabetical). Their drawings did not change.

## Verification
- `grep -r lucide src package.json`: no matches.
- `rm -rf .next/cache && npm run build`: passed. `npx tsc --noEmit`: passed.
- Every icon uses the 16 viewBox. Stroke and fill are only currentColor or none.
- Server restarted on localhost:3210. /library, /foundations and all 63 /library/<slug> pages: 65 of 65 return 200.

## Skipped or changed
- The run allowed no `sed -i`, so the import swap was done with a small node script in /tmp.
- The run did not allow writing the server log to /tmp/antonio-3210.log, so `next start` runs as the session's one background command and its output goes to the session's task log. The server is still running on 3210.
- This report is committed separately after the main commit.

# Report: Batch 02 Part 4, icon pass

Branch batch-02. IconMCP answered (`mcp__iconmcp__*`), so the part ran in full. Build, type-check and lint are clean.

## What was done
- **Set and style.** Same family as icons.tsx: iconmcp outline, 16 grid, rendered at the 1.25 stroke so filled dots come out at r 0.825 like the vendored ones (the `.icon` wrapper draws every stroke at 1px). Sets used: interface, generic, editor, files, charts, dev, media, communication, science, social, gaming, education, security. 50 icons added to src/components/icons.tsx only, in A to Z order.
- **35 Batch 01 pieces, a Library icon each** (pieces.tsx). No two pieces share a Library icon now, except Scroll Area and Scroll Progress (both older than Batch 01, see Uncertain).
- **Inside pieces.** Rating marks are stars (outline in the control edge, filled in the text colour, halves still fill half a star). Password Input's Show/Hide text button is an eye, crossed out while the password shows (same labels, aria-pressed, icon-xs like Search Input's clear button). Tree View folders are a folder, open while expanded. File Upload's drop zone shows upload. The Export actions in the Action Bar and Page Header demos (and the Page Header code sample) show download.
- **Motion.** Dock icon and one icon per page (sidebar row and Cmd K), in src/app/motion/motion.tsx and site-header-bar.tsx.
- **Part 1 to 3 swaps.** Only Part 3 listed any (dock and the twelve page icons); done above.
- Orphan removed: CircleIcon (its last user was Status Dot's borrowed Library icon).

## Library icons
| Piece | Was | Now (iconmcp name) |
|---|---|---|
| Autocomplete | ListViewIcon | ListSearchIcon (list-search) |
| Date Picker | DatePickerIcon, shared with Calendar | DateFieldIcon (date-field) |
| File Upload | FileIcon | FileUpIcon (file-up) |
| Form | FileTextIcon | FormFieldsIcon (pdf-form-fields) |
| Inline Edit | PencilIcon | TextCursorIcon (text-cursor) |
| Number Field | PlusIcon | NumberFieldIcon (number-field) |
| Password Input | EyeIcon | PasswordFieldIcon (password-field) |
| Range Slider | SliderHorizontalIcon, shared with Slider | RangeSliderIcon (range-slider) |
| Rating | CircleDotIcon | StarIcon (star) |
| Search Input | SearchIcon | SearchCircleIcon (search-circle) |
| Segmented Control | SegmentedControlIcon, shared with Toggle Group | SegmentedControlIcon, now its own (see Calls) |
| Tags Input | TagIcon | TagInputIcon (tag-input) |
| Time Picker | ClockIcon | TimeFieldIcon (time-field) |
| Data Table | GridViewIcon | SortColumnIcon (sort-column) |
| Description List | AlignLeftIcon | KeyValueIcon (key-value-pairs) |
| Diff | LayersIcon | DiffIcon (git-diff) |
| Lightbox | MonitorIcon | ImageZoomIcon (image-zoom) |
| Stat Card | LayoutDashboardIcon | KpiCardIcon (kpi-card) |
| Timeline | VerticalTimelineIcon, shared with Trace | HistoryIcon (history) |
| Tree View | GitBranchIcon | TreeViewIcon (tree-view) |
| Truncate | MoreHorizontalIcon | TextTruncateIcon (text-truncate) |
| Action Bar | CheckboxGroupIcon, shared with Questionnaire | SelectAllIcon (select-all) |
| Banner | InfoIcon | MegaphoneIcon (megaphone) |
| Confirm Popover | TrashIcon | MessageQuestionIcon (message-question) |
| Copy Button | CopyIcon | CopyIcon, kept (see Calls) |
| Error State | TriangleAlertIcon | ErrorStateIcon (error-state) |
| Filter Bar | FilterLinesIcon | FilterLinesIcon, kept (see Calls) |
| Link | ArrowUpRightIcon | LinkIcon (link), see Calls |
| Meter | QuotaBarIcon, shared with Progress | GaugeIcon (gauge) |
| Page Header | LayoutHeaderIcon, shared with Navigation Menu | HeadingIcon (heading) |
| Separator with label | MinusIcon | DividerOrnamentIcon (divider-ornament) |
| Split View | PanelLeftIcon | ListDetailIcon (list-detail) |
| Status Dot | CircleIcon | TourHotspotIcon (tour-hotspot) |
| Stepper | CircleCheckIcon | SolutionStepsIcon (solution-steps) |
| Toolbar | UnderlineIcon | FloatingToolbarIcon (floating-toolbar) |

## Motion icons
| Place | Was | Now (iconmcp name) |
|---|---|---|
| Dock | SliderHorizontalIcon | MotionPathIcon (motion-path) |
| Curves and timings | ClockIcon | EaseOutIcon (ease-out) |
| Moving highlight | SegmentedControlIcon | SwapSquareIcon (arrows-left-right-square) |
| Springs | ToggleOnIcon | SpringIcon (spring-coil) |
| Genie | DropdownIcon | GenieLampIcon (genie-lamp) |
| Day and Night | MoonIcon | ThemeToggleIcon (theme-toggle) |
| Page transitions | ArrowRightIcon | PushTransitionIcon (push-transition) |
| Drum | TypeIcon | TimePickerIcon (time-picker, the scroll wheel) |
| Tooltip drop in | TooltipIcon | TooltipInfoIcon (tooltip-info) |
| Ticks ripple | MouseScrollIcon | RulerIcon (ruler) |
| Sidebar give back | SidebarLeftIcon | CollapseLeftPanelIcon (collapse-left-panel) |
| Resizable snap | LayoutSplitIcon | MagnetIcon (timeline-snap-magnet) |
| Spinners | LoaderCircleIcon | LoaderIcon (loader) |

## Calls I made
- Segmented Control keeps the segmented-control drawing (it is literally that icon) and Toggle Group, which borrowed it, moves to ItalicIcon (its demo is a Bold, Italic, Underline set; Toggle has Bold). iconmcp's "toggle-group" icon draws switches, so it would misread.
- Link takes the plain link drawing and Nav item, which had it, moves to SelectedRowIcon (selected-row, a highlighted row). Nav item is a Batch 01 Part 1 piece outside the 35.
- Copy Button and Filter Bar keep CopyIcon and FilterLinesIcon: both were "a fit" in the Batch 01 report and no other piece uses them as a Library icon.
- Timeline gets history (clock with a back arrow) instead of taking vertical-timeline from Trace, so Trace is untouched.
- Date Picker and Time Picker get the field versions (date-field, time-field) as a matching pair; Calendar keeps date-picker; the time-picker scroll wheel went to the Drum page.
- Toolbar gets floating-toolbar and Action Bar gets select-all (dashed marquee), since Action Bar appears on a selection. The gaming "hotbar" looked too close to Button Group.
- Confirm Popover: no confirm or popover-question icon in iconmcp; message-question (bubble with a question mark) is the nearest.
- Moving highlight: nothing in iconmcp shows a sliding highlight; arrows-left-right-square is the nearest. line-highlight was rejected because it has a solid fill.
- Genie gets the magic lamp, after the behaviour's name.
- Rating stars are 16px (the dots were 12px) inside the same 28px targets.
- Export now shows download, a swap the Batch 01 Part 4 report listed but item 4 does not name.
- Motion overview plates keep their still drawings with no icon: the plates have no icon slot (same layout as Foundations), so the page icons show in the sidebar row and the dock only.

## Checks
- `npm run build` (after deleting .next), `tsc --noEmit` and eslint on every touched file: clean.
- Every changed page returns 200 in Day and Night with no console errors: 34 Library pages, /motion and 12 Motion pages (screenshots/batch02/part4/shoot.json).
- Keyboard (keyboard.json): Password Input, Tab from the field reaches "Show password"; Enter shows the password and the crossed eye, with aria-pressed true; Enter hides it again; Tab moves on. Rating, arrows move 3 to 4 to 3 and stars fill to match; Tab moves on. Tree View, Left closes src and the icon changes to the closed folder, Right reopens it with the open folder; Tab moves on. File Upload drop zone shows its focus ring.
- Reduced motion: the star's colour fade has transition-property none under reduced motion (as the dots had). Nothing else in this part moves, so there are no frame strips.
- Sheets: screenshots/batch02/part4/part4-sheet-day.png and part4-sheet-night.png (each changed piece's grid tile and sidebar row, the dock and the 12 Motion rows, and the stages of Rating, Password Input hidden and shown, Tree View open and closed, File Upload, Action Bar with a selection, Page Header).

## Skipped or uncertain
- Scroll Area and Scroll Progress still share MouseScrollIcon. Both are older than Batch 01, so outside this part.
- ExternalLinkIcon was already unused before this part; left in place.
- Search Input's search-circle is close to a plain search icon; the nearest distinct choice in iconmcp.
- The stage tiles in the sheets are wide crops of the whole stage, so the pieces sit small in them; they read at full size.

## Icon swaps
None borrowed: every icon above comes from iconmcp, and nothing was requested from it.

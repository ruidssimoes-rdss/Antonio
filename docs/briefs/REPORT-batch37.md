IN PROGRESS

# Batch 37 report: Right panels, round two

## Recon (before any change)

What each need had on batch-36:

- Text: default, strong, small, figure, eyebrow, reading. No title (16 medium), no mono, no tone, no quiet. The block's local Name, Mono and Ink stood in.
- Card: default, plain, section. No paper; the block's local Paper copied Popover Content's surface classes.
- Alert: default and destructive only.
- Skeleton: one shape, corners 6.
- Item: default, outline, muted. No destructive.
- Chart: ChartContainer, tooltip, legend, heatmap. No bar part, so no highlighted bar and no corner token; the block stacked two Bars.
- Description List: vertical and columns (labels 160). No half.
- Message Avatar: always at the bottom of the message (self-end).
- Radio Group: the dot only. Field's FieldLabel has a choice card, but it fills with Primary at 5 percent, not the selected fill.
- Rating: Rating and RatingDisplay (read only, any value). Enough for M and the read only A.
- Hold to Confirm: tone danger is the destructive look. Enough for N.
- Kbd and KbdGroup: enough for the key hints.
- Breadcrumb: links and sections. Enough for M.
- Slider and Range Slider: no read only look (disabled fades to 50 percent). Neither is named in Parts 1 and 2.
- Toggle Group: multiple, outline. Enough for L.
- Timeline: groups by a label; enough for L's Changes and H's Versions.
- Field: labels, descriptions, errors, horizontal rows for Switches. Input and Select have the read only look from Batch 36.
- App Shell: the docked aside is a fixed --size-aside (360) column inside the panel, its head, body and foot written inline and not exported; no close, no width other than 360, the body not full height. The separate Rail panel sits in Resizable and keeps its width in localStorage per shell id.
- Resizable: drag learns a favourite width; arrow keys move 8 and never snap. Not named in Part 2, so the snapping lives in App Shell.
- Icons: ChevronUpIcon, ChevronDownIcon, UsersIcon, UserIcon, CalendarIcon, LockIcon, CircleCheckIcon, InfoIcon, CloseIcon, SideSheetIcon, CopyIcon, DownloadIcon all exist.

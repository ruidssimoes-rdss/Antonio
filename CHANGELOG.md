28 Nov 2026. Batch 02 Part 2, the motion pieces: Spinner has six looks (Ticks, Ring, Dots by default, Bars, Pixels, Arc) in the text colour, slowed to a 3s cycle by reduced motion; Resizable learns the widths it is let go at, holds the edge there while dragging, lets go after a 300ms pause, shows a dashed marker while dragging and moves 8px per arrow key; Dropdown Menu, Menubar, Popover and everything on it, Select, Combobox, Autocomplete and Tags Input pour out of their trigger on two springs (Genie), fading only under reduced motion; CLAUDE.md motion line updated.
28 Nov 2026. Batch 02 Part 1, fixes and copy: landing drum fades out through a mask so no faint line shows above or below it, Message Scroller keeps a 48px bottom gap so the last bubble never sits under the jump button, Form shows no errors before the first submit and rechecks each field as it changes after it, Timeline uses Status Dot and Description List uses Copy Button (their one off dot and copy markup removed), Confirm Popover moves to Overlays, new Sheet line, no I, me, my, you or your in demos, piece copy or Foundations.
28 Nov 2026. Batch 01 Part 4, app chrome and utility: 14 new pieces (Action Bar, Confirm Popover, Copy Button with Snippet, Filter Bar and Toolbar in Actions; Banner, Error State, Meter and Status Dot in Feedback; Link and Stepper in Navigation; Page Header, Separator with label and Split View in Layout). Separator takes an optional label, centred or at the start.
27 Nov 2026. Batch 01 Part 3, data and display: 8 new Display pieces (Data Table on TanStack Table v9 with sorting, filter, row selection, column menu, pages and an empty state; Description List; Diff; Lightbox; Stat Card; Timeline; Tree View; Truncate), Checkbox shows a minus when part of a set is picked.
27 Nov 2026. Batch 01 Part 2, forms: 13 new Inputs pieces (Autocomplete, Date Picker with Date Range and presets, File Upload, Form with Fieldset, Inline Edit, Number Field, Password Input, Range Slider, Rating, Search Input, Segmented Control, Tags Input, Time Picker with Date Time Picker), status tokens --success, --info and --warning in globals.css with Toast on them, Calendar arrow keys move focus again.
27 Nov 2026. Batch 01 Part 1, audit fixes: landing drum blur shows in full, ticks on Command, Cmd K, Message Scroller, Scroll Area (both ways) and auto grow Textarea, Tabs, Accordion and Trace demos hold their width, toast icons in status tones, Toggle Group highlight follows each cell's corners, Nav item piece (icons, counts, nested links) in A to Z order and in the Sidebar demo, 2px between Sidebar rows, Textarea fixed and auto grow modes, Table footer with totals and a selected row.
27 Nov 2026. Motion 02: Motion timing table and Sidebar code sample match Motion 01; Motion subtitle names the Switch.
27 Nov 2026. Motion 01: code panel slides away, screen size resizes with a sliding highlight, Day and Night reveal from the toggle, drum soft focus, tooltip drop in on glass, ticks ripple, one moving highlight per control, squish Switch, Sidebar gives its space back.
27 Nov 2026. Pages 04b: red key caps on destructive rows, Display type matches the landing, key caps in Menubar and Context Menu samples, tile gap.
27 Nov 2026. Pages 04: Menu B, Slider C with ticks while sliding, Foundations as an index and twelve pages.
27 Nov 2026. Merged landing (Homepage E) and piece-pages (piece pages, Library overview, Scroll Progress, audit fixes) into main. rolling-list.tsx removed.
27 Nov 2026. Pages 03: Library overview by Rui, graded scroll ticks, Night ceiling at 300.
27 Nov 2026. Pages 02: selected fill, bordered tooltip with hint form, Scroll Progress piece, fitted workbench, audit fixes.
27 Nov 2026. Library sidebar: Overview and the pieces one row apart, the old 100px block gone.
27 Nov 2026. Piece pages: sidebar, workbench with closable code, preview theme, dock header.
27 Nov 2026. Piece pages: the demo sits in the centre of the stage, both ways, when it is shorter than the stage.
27 Nov 2026. Report for pieces-01 in docs/briefs/REPORT-pieces-01.md.
27 Nov 2026. Piece pages after Rui's frame: three columns (sidebar 240, main 1000, empty 240 from 1600px), one screen high, name / description row, toolbar (preview or code, phone, tablet or desktop width, copy, open, previous and next with Option+arrows), stage, when to use it in one line. Bare demo at /library/<slug>/preview. Top bar has no border and lines up with the main column; Foundations and the Library overview are 1000px wide, the overview without the sidebar.
27 Nov 2026. Every piece has its own iconmcp icon (68 new icons vendored, including the piece page toolbar's).
27 Nov 2026. Homepage E: regular headline, word drum, release card.
27 Nov 2026. Report for landing-06 in docs/briefs/REPORT-landing-06.md.
27 Nov 2026. Landing laid out with superlogical.com's rules: fixed wordmark and fixed mountain panel (10px strip on phones, 80px from 640px, the --field width from 1024px), one content column left of it, hero margins that put the active line at mid height, actions after the hero, credit 40px below. The 1280px stacking is gone. The list's wheel takes over the column only while the page fits the window.
27 Nov 2026. Report for landing-05 in docs/briefs/REPORT-landing-05.md.
27 Nov 2026. Landing tiles removed: the 30 tile programs, the grid, docs/landing/reference and the shots all-30-04.png and redo-03.png (git history keeps them).
27 Nov 2026. Landing right column is one generated panel: a mountain range in vertical lines (seed 21779, ported from docs/landing/mountains-prototype.html), light swinging slowly, drifting mist, pointer steers the light. Night ink #8e8e8d with lines at 0.62 width. Below 1280px the panel is full width, 70vh, at least 420px.
26 Nov 2026. Report for landing-04 in docs/briefs/REPORT-landing-04.md.
26 Nov 2026. Nine new landing tiles replace 02, 03, 09, 11, 12, 17, 19, 27 and 29: interference rings, halftone field, Hilbert curve, harmonograph, circuit board, ripple dunes, radial burst, stacked arcs, Delaunay mesh. Contact sheet of all 30 in docs/landing/shots/all-30-04.png.
26 Nov 2026. Report for landing-03 in docs/briefs/REPORT-landing-03.md.
26 Nov 2026. Night landing tiles rest quieter (10%, neighbours 22%); Day unchanged. Below 1280px the landing stacks: wordmark, 32px sentence and list (the sentence wraps above the list when they do not fit), actions, full-width 5-column tiles, credit. The tile size clamp is gone.
26 Nov 2026. Landing tiles 02, 03, 09, 11, 12, 17, 19, 27 and 29 redone closer to Rui's artwork: heavy packed rings, denser pills, a regular crossing hatch with stars, dense rain, a meandering tangle, wild torn ink strands, a quadtree with more ink and fine specks, laid-out worms that slither in place, sharp wedges. Side by side sheet in docs/landing/shots/redo-03.png.
26 Nov 2026. Landing tile size never goes below zero when the left column takes the room (around 1024px wide).
26 Nov 2026. Tweak 11, type: text-sm 13px/16px and text-xs 12px/16px in the theme, as in Rui's old look. Every small text on the site follows.
26 Nov 2026. Landing wheel rolls on its own every 2.4s (pauses on the left column, on focus and with the palette open) and scrolls one word per 60px over the whole left column. Sentence and list 32px from 1024 up; actions at the column's left edge, 32px below the list.
26 Nov 2026. Landing tiles are generated: 30 small canvas programs after Rui's artwork, still at rest, alive on hover (neighbours at a third of the speed), ink from the theme. Tiles are square, 5 by 6, top right. Reference PNGs moved to docs/landing/reference.
26 Nov 2026. Landing at /: rolling list, 30 tiles from Rui's artwork with hover lift, Search and Cmd+K palette. Top bar hidden on the landing only.
26 Nov 2026. Tweaks 9 and 10: label inside fields (InputGroup with a Label in a block-start addon, 10px padding, 12px label; CSS in globals.css), Card title pill (28px grey title, action on its end, description and body lined up with the title text, 6px between footer buttons).
26 Nov 2026. Tweaks 6 to 8: focus E (keyboard outline on buttons, marks and tabs; fields darken with a soft halo), mark C (checkbox and radio edge #cccccb, Night #40403f), Switch B (6px track, 4px thumb, visible off track; Night off thumb #9b9c9b).
26 Nov 2026. Tweak 5: every icon from iconmcp, vendored in src/components/icons.tsx; lucide-react removed.
26 Nov 2026. Tweaks 2 to 4: controls 28px (every control one step down), Rui's corners (controls 6px, cards 12px), Inter.
26 Nov 2026. Tweak 1: greys from Rui's warm antonio scale (surfaces, text, borders, sidebar, charts), two darker steps added for Night. Ring, red and corners stay stock.
26 Nov 2026. Library pages for every installed shadcn piece, one demo file per piece.
26 Nov 2026. Back to pure stock shadcn: all 63 pieces, stock theme, Geist, lucide. Old look saved at tag antonio-look-26nov. Foundations and Library rewritten for stock.
26 Nov 2026. Library: sidebar, overview, one page per piece with kinds and states, code and when to use it (shadcn docs layout).
26 Nov 2026. Theme remembers the choice and follows the Mac until one is made (next-themes). Day samples stay Day on a dark page.
26 Nov 2026. Site top bar (António, Foundations, Library, theme). Core pieces page moved to /library; / opens the Library until a landing exists.
26 Nov 2026. Foundations page at /foundations: colour roles, type, sizes, button states in Day and Night, built from existing pieces.
26 Nov 2026. Fix 02: dark hover one step past the pill (#262626).
26 Nov 2026. Fix 01: Select opens below its field, visible control edges, off Switch thumb, lighter dark title pill.
26 Nov 2026. Fresh start: stock shadcn, Rui's theme, core pieces page.

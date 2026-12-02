PASSED

# Batch 34: the Foundations rebuild, from Rui's frames

All 12 Foundations pages rebuilt from the frames of 1 and 2 Dec, on shared page parts (page-parts.tsx, page-marks.tsx), with real pieces and every number read from the code at build time.

## Checks
- `npm run check:merge -- 3410` on a cleared .next: lint and rules clean (346 files, 30 allowlisted), build clean, type check clean, "check:blocks: 88 shots match their baselines", "all clean". No baseline moved.
- One build warning found and fixed: Tailwind read a class quoted with "..." in NOTES.md and made a broken CSS rule from it. The note is reworded; the final build has no warning.
- Routes (Batch 33's check 3, screenshots/batch34/routes.txt): 556 loads (278 addresses, Day and Night), every one 200, no console errors. /nope, /library/nope, /blocks/nope, /foundations/nope, /motion/nope: 404.
- Guardrail, `git diff --stat batch-33 -- src/components/ui`: prints nothing. globals.css, site-shell.tsx, site-nav.tsx, top-search.tsx, src/app/library, src/app/blocks, src/app/motion: no change. Outside src/app/foundations only two files changed: scripts/check-rules.mjs, two allowlist lines (Type's Don't weights, Day and Night's Don't black and white), and src/lib/marks.ts, the Updated mark on the 11 rebuilt pages (Layout keeps its New from Batch 32), replacing the Batch 32 Updated entries.

## For Rui to check
Shots are in screenshots/batch34/shots, each page at 1920 and 1440, Day and Night: `<slug>-1920-day.png`, `<slug>-1920-night.png`, `<slug>-1440-day.png`, `<slug>-1440-night.png`, plus the extras named below.

1. Colour, http://localhost:3410/foundations/colour. Hover a list row (the booking card's parts light), hover a scale step (the line under the strip names its roles), click a step to copy. Extra: colour-1440-day-hover, colour-1440-night-hover.
2. Type, http://localhost:3410/foundations/type. Hover Body (9 parts light), the Styles class column (click copies), the Don't card. Extra: type-1440-day-hover, type-1440-night-hover.
3. Size, http://localhost:3410/foundations/size. Hover the input: every 28 lights together; the hit target boxes. Extra: size-1440-day-hover, size-1440-night-hover.
4. Corners, http://localhost:3410/foundations/corners. The corner tags (read from the computed corner), hover a piece to light every corner of its size; the Nesting boxes. Extra: corners-1440-day-hover, corners-1440-night-hover.
5. Spacing, http://localhost:3410/foundations/spacing. Hover the 8 step: compare with spacing-hover-8-day.png. The legend's 6 in Vertical rhythm. Extra: spacing-1440-day-hover, spacing-1440-night-hover.
6. Layout, http://localhost:3410/foundations/layout. The shell map at your window size (fold the sidebar, it follows); the window shots show it as a visitor sees it. Extra: layout-1440-day-hover, layout-1440-night-hover, layout-<width>-<mode>-window.
7. States, http://localhost:3410/foundations/states. Hover a column head: that state lights down all three grids. The Focus and Read-only cells.
8. Focus, http://localhost:3410/foundations/focus. Tab through the dialog: six stops, each lights its row.
9. Marks, http://localhost:3410/foundations/marks. Tick the children: the parent goes mixed, then checked; the Every state grid.
10. Icons, http://localhost:3410/foundations/icons. Search, click a tile to copy; reference numbers on hover. The held open Tooltip.
11. Elevation, http://localhost:3410/foundations/elevation. Drag the Slider (its Tooltip value follows); the four rows light their surface.
12. Day and Night, http://localhost:3410/foundations/day-and-night. The split card; click the demo toggle (the real circle reveal); the 300 ceiling strip.

## Differs from the frame
Shared, every page: Do and don't stages are not the frames' heights; most are h-auto with the brief's 40 padding, some fixed (Type 256, Corners 168, Elevation 200). Tags are mono 12, not the frames' smaller size (open question). Foot neighbours follow the code's order (Layout's left reads Spacing, States' reads Layout; the frames say Corners and Spacing). The Code popover and preview widths are gone from Foundations pages (the frames draw no toolbar).

- Colour: list rows show the current mode's hex (TEXT gives Day). The New tag is Badge secondary with local cobalt classes. Booking rows' selected and hover fills are local (Item has neither). The Don't's "white on cobalt" text is primary-foreground, dark in Night. The scale readout appears on hover only. Table columns start about 35 further left.
- Type: Class column shows the full classes that make each style (font-medium added on Heading, Figure, Display, Display large). Stat labels are CardTitle at 13/500, darker than drawn. Table cells keep the piece's 8 side padding; the table head is local text-xs. The truncation Tooltip shows on hover, not drawn open.
- Size: the open menu is drawn with the piece's exported classes (a real one floats in a portal). The first stage is left aligned, padding 64 by 52.
- Corners: the menu's checkbox rows have a leading Checkbox and a Kbd, as drawn; the shipped Dropdown Menu checkbox item puts a mark on the right. The Nesting padding tag measures the left padding. Table rows 45, the px column 64 to fit "infinite".
- Spacing: names are Tomás Amaro and tomas@mare.pt, not Rui's. Each step's readout uses its TEXT job (only the 8 step's was drawn, with a longer job). Unlit redlines stay grey instead of fading. The scale is 11 a row from 1280 windows up, fewer below. Field to field in the card is 12 because the Settings block sets gap-3 on FieldGroup.
- Layout: the map is "to scale", not "at half size" (half of 1440 is wider than the stage). The map's look differs (border only, bars centred, the page column dashed). The Regions classes show only sizing and spacing classes. The Do and don't paragraph is Text at 13/16, and at 1440 the two figures look alike.
- States: Focus cells and the focused field carry the focus look as local classes (focus cannot be held on a still page); no caret. The Read-only look is the frame's proposal, local. Link and Nav Item selected, hover and disabled looks are local. The Switch hover is the code's scale, not a darker track. The invalid message is Field Error, brighter than the drawn destructive-ink. The Pressed class is shown as written in button.tsx.
- Focus: names are Tomás Amaro. The Email focus is local classes. The dialog title is DialogTitle's own size; the dialog has its ring, no shadow. Buttons sit in a plain row, not DialogFooter. The row demo's fill is the real --muted. Outlines show 1px in the 1x shots (1.5 on a 2x screen). Overlay bars are plain bars, not Skeleton.
- Marks: the Focus column shows the real outline. The invalid off Switch has a red edge (the code does). Disabled Checkbox and Radio do not fade (see Facts). Child Checkboxes are 30 apart, not 28.
- Icons: reference numbers show on hover and focus only. The empty state shows only when nothing matches. The open Tooltip is real: it has a beak, and closes near the header. The lock icon beside Paid is left out (not in TEXT); the line of text uses ClockIcon as TEXT says (the frame draws an info circle). The Don't icon is lighter than drawn.
- Elevation: the Slider's value Tooltip has a beak and starts at the thumb. Glass box 1 has a ghost Button under its Tooltip (a Tooltip needs a trigger). Image Compare uses grey gradients. The paper and overlay Levels boxes are divs with the level's classes. Do shows the menu alone.
- Day and Night: the photos are grey scale gradients, not the frame's green photo. The demo toggle has a local background fill. The Switch has an aria-label, "Remind the host" (not in TEXT, check it). The Badge sits at the top of the header.

## Facts the code corrected
- Use counts differ from the frames on every page (the frames counted the Foundations pages too). The code's counts are shown.
- Contrast ratios round down, so several read 0.01 lower than drawn (5.49 not 5.50, 12.26 not 12.27).
- Type: font-mono has 8 uses, not in Kbd. Inter loads Latin only. 600 to 800 are loaded (variable font), not "not loaded". truncate is on titles and field values too. Display large has 0 uses.
- Size: hit areas are 38 by 30 and 54 by 32 (frame 40 by 32, 56 by 34). h-9 and h-10 are used by table heads and two controls, not "avatars and tiles only". Five size tokens have no uses.
- Corners: rounded-full is infinite, not 9999. 2xl is used only in the Library miniatures. The 10 min() clamps are on Button, Toggle, Toggle Group, Select, Native Select and the header tabs, not Button only.
- Spacing: Legend to fields is 6 (FieldLegend's mb-1.5), not 16. The Don't's 36 has 4 other uses, not none.
- Layout: no xl: uses. The container queries are @sm, @md, @lg, @2xl. There is one nav width; --size-library-nav is unused.
- States: Primary fades to 80% instead of mixing. Disabled fields also take a fill. The invalid message is --destructive. aria-busy is on Inline Edit and Search Input, not Toast.
- Focus: trapTab is on App Shell's takeover, not the phone nav. The field rule also reaches Native Select. Fields show their edge on a click too.
- Marks: disabled Checkbox fades only inside a disabled Field, Radio never. In Night an invalid checked Checkbox or Radio keeps the red edge. The Switch grows in 150ms (320 is the fill fade). Switch sm has no uses.
- Icons: 85 of 89 icon buttons have a name, not 81. Size uses and jobs corrected. The non-scaling stroke comes from the Icon base's icon class via globals.css.
- Elevation: the Day paper shadow is antonio 900, not 990. Tooltip's shadow-2xs is black in Day.
- Day and Night: 36 piece files add dark: classes (103 in all). --destructive-ink is the third lightest Night value, not --warning-ink. Night roles start at 975, not 990.

## Calls
Each: the option taken, then the other.
- Open questions, left to Rui: 13 on 20 as a named reading step; 32 and 48 on the spacing scale; tags at 10px (built at 12).
- Do and don't stage height: per page as above / the brief's 288 everywhere.
- Code popover on Foundations: dropped / a Code button beside Copy prompt.
- Colour: cobalt New tag as local classes / a cobalt Badge tone (piece change). Ratios round down / round to nearest.
- Type: Don't weights allowlisted in check-rules / drop "four weights". Full classes / the frame's shorter ones. Display large kept / retired.
- Size: Navigation Menu's trigger and Inline Edit's title stay at 36 / bring to 28 or 32. Unused size tokens kept / marked unused. Tags and controls as hover targets / a side list of heights.
- Corners: leading Checkbox in the menu rows / the shipped mark on the right. Unused 3xl and 4xl kept / retired. --radius-lg and --radius-md left as two names / folded.
- Spacing: FieldLegend stays at 6 / 16 so the rhythm steps down. A scale click copies gap-n / --spacing(n). Placeholder names / the frame's.
- Layout: Do and don't side by side / stacked full width. Intro says md is the one shell breakpoint (lg widens the sidebar too): kept / reworded. Sizing classes only / full class strings.
- States: Read-only look local / adopted into Input and Select. Link and Nav Item states local / added to the pieces. Field Error in --destructive / destructive-ink. Switch hover as a scale / a darker track.
- Focus: intro "never after a click" kept / "The outline is keyboard only". Plain button row / DialogFooter. Alert Dialog focus on Cancel by DOM order / initialFocus.
- Marks: disabled Checkbox and Radio left / data-disabled:opacity-50 (piece change). Night invalid checked edge kept red / a dark: Primary rule. The Settings block's Switches with a Save button left / changed. Rule 4's label side kept / reworded. Long Every state caption kept / exceptions moved under the grid.
- Icons: reference numbers on hover / always or dropped. Tooltip held open near its button / a drawn imitation (ruled out). Unnamed icon Buttons left / given aria-labels.
- Elevation: Day paper shadow 900 / 990. Tooltip's black shadow-2xs left / coloured or dropped. Tooltip over a trigger / alone as drawn.
- Day and Night: intro kept / "no piece reads the theme in script". Grey stand-ins / a real photo. Live toggle / a drawing.

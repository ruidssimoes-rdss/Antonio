# Report: Pages 04b, Delete key caps, Display type, samples, tile gap

Branch `pages-04`, head at start 357a400 (as expected; tree clean apart from the brief). Nothing pushed, deployed or merged.

## Recon
- Destructive rows: one shared `menuRow` class in dropdown-menu.tsx gives `data-[variant=destructive]:text-destructive`, red icons, and `bg-destructive/10` (Night `/20`) while highlighted. context-menu.tsx imports `menuRow`; menubar.tsx's MenubarItem renders DropdownMenuItem. So all three rows come from the one string.
- Kbd: `bg-muted text-muted-foreground` in kbd.tsx; inside a menu the shortcut holder overrides the fill with `*:[kbd]:bg-popover-selected`.
- Landing headline (src/components/landing/word-drum.tsx): `text-2xl leading-7` below 640, `sm:text-[32px] sm:leading-9`, `tracking-[-0.02em]`, no weight class, so 32px / 36px, weight 400, tracking -0.02em. No token; literal classes.
- Code strings: Menubar showed `<MenubarShortcut>⌘N</MenubarShortcut>`; Context Menu had plain rows with no icons or shortcuts. Both demos already render one Kbd per key.
- Tiles: name row `mt-2.5 flex ...`, then `<p className="text-sm text-muted-foreground">` with no gap.

## Commits
1. "Pages 04b: Delete key caps, Display type, samples, tile gap" (code and CHANGELOG.md).
2. "chore: brief and report for pages-04b".

## Files changed
- src/components/ui/dropdown-menu.tsx: three classes on `menuRow`. Inside a destructive row, every `[data-slot=kbd]` gets `text-destructive`; while the row has `data-highlighted`, `bg-destructive/15` (Night `/25`). context-menu.tsx and menubar.tsx needed no edit since they share the class; kbd.tsx untouched.
- src/app/foundations/specimens.tsx: Display row is `text-[32px] leading-9 tracking-[-0.02em]`, spec "32/36 400".
- src/app/library/pieces.tsx: Menubar and Context Menu code strings now import Kbd and write shortcuts as one Kbd per key, with icons, matching the first row of each demo. Demos unchanged (they already used key caps).
- src/app/foundations/page.tsx: `mt-1` on the description (4px).
- CHANGELOG.md: one line.

## Checks (screenshots/pages04b.json, script screenshots/pages04b.py)
- `npx tsc --noEmit` clean. `npm run build` clean. `npm run lint`: only the two known stock errors, carousel.tsx and use-mobile.ts.
- Menu, pointer on Delete and keyboard highlight on Delete, Day and Night: both caps' colour equals the row's text colour (the destructive token). Fill is the destructive token at 0.15 alpha Day, 0.25 Night, not the grey. At rest the caps stay red text on the usual `popover-selected` fill. Rename's caps unchanged (muted text, popover-selected fill).
- Context menu: Delete highlights red; its demo Delete row has no shortcut, so there were no caps to check there.
- Display sample vs landing headline at 1920: 32px, 36px, 400, -0.64px on both, Day and Night.
- Foundations tiles: 4px between name row and description on all twelve, Day and Night.
- No em or en dashes added.

## Screenshots (screenshots/, 1920 x 1080, gitignored)
- pages04b-menu-delete-hover-day.png, -night.png
- pages04b-menu-delete-keyboard-day.png, -night.png
- pages04b-context-menu-delete-day.png, -night.png
- pages04b-foundations-type-day.png, -night.png
- pages04b-foundations-day.png, -night.png

## Uncertain
- The Display sample also takes the landing's -0.02em tracking, since the brief says to follow the headline exactly. The spec text shows only size, line height and weight, like the other rows.
- The landing headline is 24/28 below 640px; the Type page shows the 640px-and-up size only.
- The server ran as a background task, not with `nohup ... > /tmp/antonio-3210.log`, same as pages-04.

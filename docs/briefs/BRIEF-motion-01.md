# Motion 01: Rui's motion picks (branch `motion-01`)

Before anything: read CLAUDE.md, CHANGELOG.md and src/app/globals.css in /Volumes/Rui-Storage/Projects/Antonio, and docs/briefs/REPORT-pages-04b.md. Use the premium-ui skill. Colour, radius, type and spacing come from António's variables and components. Literal values are allowed only for the motion variables section 1.1 adds to globals.css. Icons come only from src/components/icons.tsx. Never read the archived Soma folder. Commit messages stay plain: no Co-Authored-By, session or "Generated with" lines. You are running unattended: never ask questions; where this brief leaves a choice, take the most reasonable reading and note it in the report. Never push, never merge, never touch remotes.

Reference: Rui picked every item below on 27 Nov from live demos in the artifact "António motion round" (https://claude.ai/artifact/HeXLTVvRw258xNt692nXd1). The timings in this brief are the ones in those demos.

## Goal
Every switch on the site and in the kit moves the way Rui picked: the code panel slides away, the screen size resizes with a sliding highlight, Day and Night grows out of the toggle, the landing drum gets soft focus, tooltips drop in on a glass surface, ticks ripple, every control has one moving highlight with a squish Switch, and the Sidebar gives its space back. One motion family, written into the theme and CLAUDE.md.

## 0. Recon (read-only, no writes)
- From main (expect head 8b6c881, tree clean, branch tracking origin/main), run `git switch -c motion-01`. Report the head commit.
- Report how these work today, with file and line: the code panel open/close in src/app/library/workbench.tsx (html data-code-panel, localStorage, the Close code button); the preview width ToggleGroup and maxWidths; src/components/theme-toggle.tsx and the ThemeProvider in src/app/layout.tsx (disableTransitionOnChange); place() and the transition classes in src/components/landing/word-drum.tsx; the content classes in src/components/ui/tooltip.tsx and the --tooltip variables; how ticks show and hide in src/components/ui/scroll-progress.tsx and how the ruler shows and hides in src/components/ui/slider.tsx; src/components/ui/tabs.tsx, toggle-group.tsx, switch.tsx (all Base UI); how highlighted rows are styled in dropdown-menu.tsx, context-menu.tsx and menubar.tsx; collapsible="offcanvas" in src/components/ui/sidebar.tsx and the Sidebar demo; the Motion entry in src/app/foundations/foundations.tsx (motionCode).
- Report whether Base UI's Tabs.Indicator is available in the installed @base-ui/react version, and whether `motion` or `framer-motion` is installed (expected: neither; do not add either).
- Continue to step 1 unless recon contradicts this brief. In that case stop and report.

## 1. Implementation

### 1.1 Motion variables (globals.css) and the rule
Add to `:root` (mode independent), and wire into `@theme inline` so Tailwind utilities like `ease-drum`, `ease-even`, `duration-move` work:

| Variable | Value | Use |
|---|---|---|
| --ease-drum | cubic-bezier(.2,.7,.2,1) | Things arriving: fast start, long settle |
| --ease-even | cubic-bezier(.4,0,.2,1) | Things resizing or leaving |
| --duration-overlay | 100ms | Overlays leaving, tooltip out |
| --duration-quick | 150ms | Colour changes, content entering, tooltip in, ticks in |
| --duration-move | 300ms | Anything that travels or resizes, ticks out |
| --duration-theme | 400ms | The Day and Night reveal only |

Also add a grain image for glass surfaces as `--grain`: an SVG data URI of fractal noise (feTurbulence baseFrequency .9, 2 octaves, grey at 14 percent alpha, 120 by 120, tiled).

Replace the CLAUDE.md motion line with: "Motion: fades, short transitions and one moving highlight per control, on the motion variables in globals.css (drum curve arriving, even curve resizing or leaving; 100, 150, 300, and 400 for the theme reveal only). Physical controls: the Slider (thumb spring, swaying value tag, rubber stretch) and the Switch (squish) are the only springy pieces. Day and Night is a circle reveal from the toggle. Nothing moves on page load or resize, only on a change the user makes. Reduced motion turns all of it off: highlights jump, content only fades, the theme swaps at once."

Update motionCode in src/app/foundations/foundations.tsx to list the variables and the rule, so the Motion foundation page matches.

### 1.2 Code panel: slide away (workbench.tsx)
From lg (side by side):
- The code panel no longer takes part in the flex row. It sits absolutely at the right of the workbench at its current width (42 percent), and never moves.
- The Preview section sits above it (higher z, opaque bg-background, a 1px edge on its right using the border colour) and animates its width: 100 percent when closed, 58 percent when open, 300ms ease-in-out (the sidenav lab's curve; use `ease-in-out`, not the drum).
- Once closed, after the 300ms, the panel is visibility hidden and inert, so it leaves the tab order and screen readers. Opening shows it at once.
- Remove the Close code button and its separator from the panel header. The Code toggle in the preview bar is the only open and close, and it travels with the preview's right edge. Keep Open in a new tab and Copy.
- The html data-code-panel attribute and localStorage stay exactly as they are, so a closed panel never flashes open on load. No animation on first paint.
Below lg (stacked): keep today's behaviour, no motion.

### 1.3 Screen size: resize and slide (workbench.tsx, toggle-group.tsx)
- The preview frame's width animates between phone 390, tablet 768 and full, 300ms on --ease-even, from its centre; the demo stays centred. Work out "full" so it can animate (for example measure it, or animate max-width to 100 percent); no jump at either end.
- The chosen device gets the moving highlight from 1.8 (it is a ToggleGroup).

### 1.4 Day and Night: reveal from the toggle (theme-toggle.tsx)
Rebuild ThemeToggle on the pattern of Magic UI's Animated Theme Toggler (circle variant), keeping next-themes in charge:
- On click, if `document.startViewTransition` exists and reduced motion is off: start a view transition; inside its callback, use flushSync to call setTheme and also set the class on html directly so the new snapshot is the new theme. When the transition is ready, animate `::view-transition-new(root)` clip-path from `circle(0px at x y)` to `circle(R at x y)`, where x y is the centre of the button and R the distance to the farthest viewport corner, 400ms (--duration-theme), ease-in-out.
- Add the view-transition CSS to globals.css: no default cross fade on root (animation none, mix-blend-mode normal on old and new).
- Fallback (no API or reduced motion): swap at once, as today.
- Keep the button, its label and the Moon and Sun icons as they are. Keep disableTransitionOnChange on the ThemeProvider.
- Credit in a comment at the top of the file and one line in README.md: "Day and Night reveal after Magic UI's Animated Theme Toggler (magicui.design)", the same way the Slider credits Arc.
- The workbench's own preview theme button (Preview in Night / Day) does not get the reveal; it only changes the preview.

### 1.5 Landing drum: soft focus (word-drum.tsx)
In place(), add `filter: blur()` by distance from the active word: 0, 1.2px, 2.4px, 3.6px for distances 0 to 3. Add filter to the existing transition (same 700ms and curve). Reduced motion: no blur at all (only the active word shows, as today).

### 1.6 Tooltip: drop in, on glass (tooltip.tsx, globals.css)
- Entering: 150ms (--duration-quick), opacity 0 to 1 and a 4px move toward its trigger to rest (side bottom: starts 4px up; top: 4px down; left and right likewise), on --ease-drum. Leaving: 100ms (--duration-overlay) fade only. Replace the current in and out classes; no zoom.
- Glass surface: the body becomes the tooltip colour at 55 percent (color-mix with transparent), a 6px backdrop blur, the --grain image on top, and the --tooltip-border at 80 percent. The beak (arrow) gets the same fill and edge so it reads as one piece. Day and Night both; Night keeps the ceiling.
- Reduced motion: fade only.

### 1.7 Ticks: ripple (scroll-progress.tsx, slider.tsx)
Keep today's timings (in 150, out 300, hidden 800ms after the last change) and the graded lengths. Change only the order:
- Showing: each tick waits 20ms per step of distance from the current tick (Scroll Progress) or from the thumb's nearest mark (Slider ruler), so they arrive from where the user is, outward.
- Hiding: the far ends go first and the ones next to the user last (delay = (largest distance minus own distance) times 20ms).
- Set the delays as inline transition-delay right before the show or hide. Reduced motion: no delays, no transition.

### 1.8 One moving highlight per control (tabs.tsx, toggle-group.tsx, dropdown-menu.tsx, context-menu.tsx, menubar.tsx)
- Tabs: one indicator (Base UI Tabs.Indicator if available, else one absolutely placed element) moves to the active tab: transform and width, 300ms --ease-drum. Remove the per-trigger active background. Active text colour changes over 150ms. TabsContent enters with 150ms opacity plus a 4px rise on --ease-drum. The line variant keeps its line, moved by the same indicator.
- ToggleGroup: same idea, one highlight that slides to the pressed item, 300ms --ease-drum, for single-select groups. Multi-select groups keep per-item fills.
- Menus (Dropdown, Context, Menubar content and sub content): one hover highlight per open menu that glides between rows, 150ms --ease-drum. The first row the pointer enters gets it instantly, with no glide from nowhere; leaving the menu fades it out over 100ms. Keyboard highlight follows the same element. Rows keep the Menu B look (paper, --popover-accent fill, 30px rows); the chosen row keeps --popover-selected on its own. Put the shared logic in one small hook file, src/components/ui/use-glide-highlight.ts.
- Never animate on mount or on resize: place the highlight instantly then, and only glide on a user change.

### 1.9 Switch: squish (switch.tsx)
Keep António's Switch B look (rounded rectangle, sizes, colours). Add:
- On toggle the thumb stretches while it travels (up to about 1.4 times its width at the middle of the move) and squashes into the end (about 0.9 times, then settles), 300ms, --ease-drum. Use the Web Animations API on the thumb; no library.
- The track colour changes over 320ms. Hover scales the whole switch to 1.035 over 150ms.
- Drag to scrub: the thumb follows the pointer along the track, stretching by speed, and on release it flips if past the middle. Keyboard, labels and controlled and uncontrolled use must keep working exactly as Base UI provides. If scrubbing cannot be added without breaking any of those, skip scrubbing and say so in the report.
- Credit in a comment: "Squish after React Bits SquishSwitch".
- Reduced motion: no stretch, no scale, no colour transition.

### 1.10 Sidebar: give the space back (sidebar.tsx)
For collapsible="offcanvas" only:
- The sidebar panel never moves. The gap element animates its width to 0, 300ms ease-in-out, and the inset (page) slides over the panel, sitting above it with an opaque background. After the slide the panel is visibility hidden and inert; opening shows it at once.
- The page title area pads itself past the trigger on the same curve when the trigger sits over the page (see the lab: itsbatu.com/lab/sidenav). If the demo has no such header, skip this part and say so.
- Collapsible groups (SidebarGroup with a Collapsible) fold with the grid-rows trick (0fr to 1fr) and opacity, 200ms, and the chevron turns with them. If no demo uses a collapsible group, add one to the Sidebar demo (Projects, Library, Recents).
- The icon collapsible mode and the mobile Sheet stay as they are.

## 2. Do NOT
- No new dependencies (no motion, framer-motion, gsap or view-transition libraries).
- No changes to colours, radii, type or spacing tokens, apart from the variables in 1.1.
- No edits outside the files named here, the Sidebar demo, README.md, CLAUDE.md, CHANGELOG.md and the report.
- Do not animate anything on page load, route change or window resize.
- Do not touch the landing pixel morph, the mountain panel or the Slider's spring.
- Never push, merge, add or change remotes, or deploy.

## 3. Verification checklist
- `npm run build` clean, `npx tsc --noEmit` clean, lint clean. The dev server at localhost:3210 serves the branch and every route returns 200.
- Record each motion with Python Playwright video (record_video_dir, 1280 by 800, Day and Night each) into screenshots/motion01/, one short clip per item, named motion01-<item>-<day|night>.webm: code-panel (close then open), screen-size (phone, tablet, full), day-night (toggle twice), drum (two rolls), tooltip (hover in and out on the preview bar), ticks (scroll the code panel, drag the Slider demo), tabs, toggle-group, menu-hover (open a Dropdown and move across four rows), switch (click twice, then drag), sidebar (close, open, fold a group). Also save one still at mid motion per item as PNG.
- With reduced motion emulated (Playwright reduced_motion="reduce"), record day-night and tabs once more: the theme swaps at once and the tab highlight jumps.
- Keyboard: Tab through the workbench with the code panel closed: focus never lands inside the hidden panel. Same for the closed sidebar.
- Run `/usr/bin/python3 screenshots/audit27/audit.py` and `python3 screenshots/audit27/summarise.py`; paste the summary into the report.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| The theme reveal shows the old theme growing, or flashes | setTheme applies the class after the snapshot | Inside flushSync, also set the class on html directly before the callback returns |
| Default cross fade on top of the circle | Browser's root view transition animation still on | ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal } |
| Code panel flashes open, or slides on first paint | Transition applied before the attribute is read | Keep data-code-panel set before paint; only add the transition class after mount |
| Highlights glide in from the corner on load or resize | Animated placement on mount | Place without transition on mount and on ResizeObserver; glide only on user change |
| Tabs focus ring moves with the indicator | Ring on the indicator | Keep focus-visible on the trigger itself |
| Switch flips twice after a drag | Click fires after pointerup | Swallow the click that follows a drag |
| Ticks all fade together | Delays set after the class change | Set transition-delay first, then toggle the visible state |

## 5. Report back
Write docs/briefs/REPORT-motion-01.md. Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Motion 01: code panel slides away, screen size resizes with a sliding highlight, Day and Night reveal from the toggle, drum soft focus, tooltip drop in on glass, ticks ripple, one moving highlight per control, squish Switch, Sidebar gives its space back." Commit "Motion 01: Rui's motion picks", then commit the brief and the report on their own. Report the files changed, the variables added, anything skipped (and why), how the Switch scrub turned out, the clip and still paths, the audit summary, and anything uncertain.

# Report: Batch 06, foundations audit and lint

Branch batch-06, four commits plus this report: the audit (Part 1), the Rule fixes and a follow-up for Dialog (Part 3), then the lint (Part 2). Part 3 went before Part 2 so every commit builds: the new check fails the build until the Rule fixes are in. Checked on `next start` at port 3260, Chromium. Port 3220, port 3240 and the main folder were not touched; the only files written outside the worktree are in screenshots/batch06.

`npm run build`, `npm run lint` and `npx tsc --noEmit` all clean. ESLint went from 3 errors and 4 warnings to none.

## Counts
The audit (docs/briefs/AUDIT-batch06.md) has 86 numbered lines:
- **Rule, fixed:** 26 findings.
- **Rule, kept as they are:** 6 (stock lines that read tokens or need system colours, demo text that is a hex value, the shadcn icon setting).
- **Look, for you:** 40.
- The other 14 lines are checks that passed (Night tokens, weights, Tab order, Esc, icons, dashes, pronouns, Maré content and so on).

## What Part 3 fixed (nothing visible changed)
- Radii written as 2, 4 and 6px now use the xs, sm and md steps (Switch, the menu's switch, Checkbox, Questionnaire, Chart, Context Meter, Motion art).
- Durations of 100, 150 and 300 now use duration-overlay, -quick and -move (Dialog, Alert Dialog, Menu, Hover Card, Item, Slider, Scroll Progress, Sheet, Drawer, Navigation Menu, one miniature).
- The drum curve written out longhand, and Tailwind's ease-in-out (the same numbers as the even curve), now use ease-drum and ease-even (landing drum, Sidebar, Sheet, the code panel, and the two Motion code samples that show them).
- The landing panel's Night ink reads antonio 600 instead of its hex.
- **Reduced motion:** Dialog and Alert Dialog no longer zoom, Sheet no longer slides, and Navigation Menu no longer scales, slides or turns its chevron. They only fade. Normal motion is unchanged (measured both ways).
- **Names for screen readers:** the Slider's name now reaches its thumb, and Combobox's icon buttons are named Show options, Clear and Remove.
- **Lint and code tidy-ups:**
  - The four hover-mark `<li>`s drop an `aria-hidden` that clashed with `role="none"`.
  - useIsMobile reads the window through a store.
  - The code panel's pre-paint script lives once in src/lib/code-panel.ts.
  - Carousel and the Library sidebar filter set state in an effect on purpose, before paint. Each now has a commented lint exception.

**Screenshots, before and after.** 13 pages in Day and Night at 1440, compared pixel by pixel: /, /library, /library/checkbox, /library/switch, /library/menu, /library/chart, /library/context-meter, /library/questionnaire, /library/slider, /library/scroll-progress, /library/dialog, /motion, /motion/curves-and-timings.
- 24 of the 26 shots are identical: 0 pixels changed.
- The landing differs only inside the mountain canvas (679 pixels in Day, 2329 in Night). The canvas's light swings with the clock (mountain-panel.tsx:199), so every load draws it a little differently.
- My only landing changes cannot reach Day: a Night-only colour class with the same value, and a curve with the same numbers. The Day shot differs all the same, which shows the difference is the clock and not a fix.
- No fix had to be reverted.
- Sheet: /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch06/batch06-diff.png.

## What the lint now enforces, and how
`scripts/check-rules.mjs` reads every file in src in about a third of a second. It fails on:
- **Colour literals outside globals.css:** hex, rgb, hsl, oklch, oklab, lab, lch, hwb, and Tailwind's own palette (bg-black, text-white, red-500 and the like).
- **Arbitrary Tailwind values** for colour, radius, font, duration, curve or shadow, unless the value only reads tokens: `bg-[var(--muted)]`, `rounded-[inherit]` and `duration-[var(--duration-move)]` pass; `rounded-[7px]`, `bg-[#fff]` and `ease-[cubic-bezier(...)]` fail. Arbitrary sizes such as `text-[13px]` and `outline-[1.5px]` are not checked (see item 22 in the audit).
- **Number durations** such as `duration-200` instead of duration-overlay, -quick, -move and -theme (`duration-0` is allowed).
- **lucide-react imports.**
- **Font weights other than 400 and 500**, in classes, style objects and CSS.
- **Em and en dashes** in any src text or comment, written as characters, entities or escapes.

The allowlist sits at the top of the script: 34 lines, each with the file, the text it allows and a reason. Look entries are your open questions; Stock entries are shadcn's own code. When an entry is no longer needed, the script warns.

How it runs:
- `npm run lint` is now `eslint && node scripts/check-rules.mjs`.
- `npm run build`: next.config.ts runs the check at the start of every production build (Next's build phase) and the build stops with the list of breaks. `next dev` does not run it.
- Proved by planting a file with a hex colour, `font-bold` and an em dash. The build stopped after naming all three, and the file was removed. A second planted file broke all 13 checks, and every one was caught; the allowed forms on its next line passed.

## Look list, for you
Each one: what it is, why it is listed, and what would change.

**Radius and size**
1. **Slider thumb at 5px.** The Slider, Slide to Confirm and Image Compare thumbs use 5px, between the 4 and 6 steps. Picking one, or adding a thumb radius token, moves the corner by 1px.
2. **Tile wells at 10px.** The Library tile wells use 10px. 6 or 12 would visibly change the tiles.
3. **Landing panel at 14px.** The landing panel uses 14px. 12 or 16 would change its corner.
4. **Small text at 12.8px.** Stock small Button, Toggle and Calendar text is 12.8px, between your 12 and 13. Moving to 12 shrinks it slightly.
5. **Questionnaire's 10px mark.** It sits below the type scale. Moving it to 12 makes it larger.
6. **Display sizes.** 32 and 40px have no step in the theme. Adding steps changes nothing you see; it only names them.
7. **Sizes and spacing in brackets.** About 170 of them (in arbitrary.txt). A size token pass would be its own batch.

**Colour**
8. **Tinted bubble.** It mixes its own colours from Primary with lightness written in the component. Moving them into globals.css as tokens keeps the look if done exactly.
9. **One hover tint, written five times.** The same 5 percent foreground hover. One named token, no pixel change, but it is a new token, so it is your call.
10. **Code colours.** Code blocks use the GitHub light and dark themes. In Night the text is a hair over your ceiling in blue; in Day the red keywords are 4.46, under 4.5. A theme built from António tokens changes how code looks.
11. **Scrims.** Dialog, Alert Dialog, Sheet and Drawer scrims are pure black at 10 percent. A scrim from the antonio scale would be slightly warmer.
12. **Shadows.** The thumb shadow and the Night paper and thumb shadows are pure black at 10 to 55 percent. Antonio 990 would be slightly warmer.

**Type**
13. **Geist Mono for code.** CLAUDE.md names Inter only. Either write Geist Mono into CLAUDE.md as the code font, or change the code font.

**Motion**
14. **Dialog timing.** Dialog and Alert Dialog open in 100. Your rule gives entering content 150, so they would open a touch slower.
15. **200ms with a linear curve.** Sidebar folds, Trace, Sheet, the Drawer handle and Message Scroller's button run at 200 (the stock sidebar on a linear curve). Moving to 150 or 300 on your curves changes their feel.
16. **Landing drum at 700ms.** It is on the Motion page as an exception but not in CLAUDE.md. Either write it in, or bring it to 400.
17. **Navigation Menu.** 350ms on its own curve. 300 on the drum curve would feel very close.
18. **Drawer.** 450ms, three curves of its own, and a close scaled by swipe speed. Moving it onto your variables changes how it slides.
19. **Message Scroller's button.** Its own two curves, 200 in and 400 out.
20. **Switch squish.** It uses 320ms; 300 would be a hair quicker. It is one of your allowed springy controls, so leaving it is fine.
21. **Day and Night reveal curve.** It runs on the browser's ease-in-out (.42, 0, .58, 1), not your even curve. The circle would grow a little faster at the start.
22. **Drawer with reduced motion.** It still slides up its full height. Making it only fade means working inside the drawer's swipe code.
23. **Drum rolls on load.** The drum starts rolling as soon as /motion/drum (and the landing) loads, where the rule says nothing moves on load. It is the drum's design, so either the rule names it as the exception or the stage waits for Replay.

**Contrast (measured)**
24. **Status colours in Day.** Success 3.96, info 4.22, warning 4.34 and cobalt 4.06 on the background, under 4.5 for text (Stat Card's "Up" and the calendar's today show it). Day status tones would get darker.
25. **Destructive text on its tint.** Day 3.87, Night 4.24, and on hover 3.24 and 3.54. Seen on the destructive Button, Badge, Bubble, Hold to Confirm, Confirm Popover and Page Header. Deeper red text, or a paler tint.
26. **Red text at reduced strength.** The Alert's red description is 4.42, Attachment's "Upload failed" 4.04 Day and 4.10 Night, and red on muted 4.48. Full strength red, or a darker red.
27. **Night muted text on #353535.** 4.45 on Secondary, Selected and the popover hover, which shows in Action Bar, File Upload, Filter Bar, Split View and selected Table rows. One step lighter for Night muted text (antonio 500, still under the ceiling) passes.
28. **Inactive tabs.** 3.57 in Day. Drop the extra fade.
29. **Trace.** Pending titles are 2.44 Day and 3.04 Night; durations 2.93 and 3.69. Drop the extra fade.
30. **Placeholders.** Combobox chips 2.79 Day, Command 2.76 Day. Plain Input placeholders pass.
31. **Disabled controls.** 1.37 to 4.20. WCAG exempts them. Listed only because the brief asks.
32. **Control edges.** Field edges, checkbox and radio edges, tracks and menu edges are 1.1 to 1.6, under the 3:1 for UI parts. Checkboxes and radios rely on their edge alone. A darker control edge (around antonio 650 in Day) makes them stronger.
33. **Chart ramp.** Day chart 1 (1.57) and chart 2 (2.68), and Night chart 5 (2.14), are under 3:1 on the background.

**Copy**
34. **"the Mac's setting".** The Reduced motion code sample says it, which names an outside brand. "The system setting" would not.
35. **Timings table.** It says "ease-in-out" for the code panel and the sidebar give back; they now read --ease-even (same numbers).

**Code and consistency**
36. **Unused exports in our own code.** `miniatures`, `highlightCode`, and the `CloseIcon` and `ExternalLinkIcon` icons are exported but unused. Unused stock exports stay, since they are the library's API.
37. **Reduced-motion check in two places.** Workbench and the landing check reduced motion through the system setting only, not the Motion page's scope. Right today, since neither sits in a stage.
38. **Hover fills.** Five hover fills in use (muted, muted at 50 percent, accent, selected, popover accent). Pick one per surface and write it into CLAUDE.md.
39. **Overlay timings.** Each overlay has its own timing. This goes away with items 14 to 18.
40. **The 1.5px Focus E width.** It is written as `outline-[1.5px]` in nine places. A named outline width would read better; no pixel change.

## Checks
- **Build, lint and type-check:** clean.
- **Every page:** all 136 pages answer 200 in Day and Night at 1440 with no console errors and no sideways scroll. The final pass at 1920 and 390 (/, /library, /library/button, /library/dialog, /library/slider, /foundations, /motion, /blocks, /get-started; 36 runs) is all 200, no console errors, no overflow.
- **Keyboard:** every popup piece opens from the keyboard, Esc closes it and focus returns to its trigger (13 checked one by one after the fixes). Tab walks on 11 pages show Focus E at every stop; a mouse click shows none.
- **Reduced motion:** measured on the final build. Dialog and Alert Dialog open at full size; Sheet and Navigation Menu only fade. With motion on, they zoom, slide and scale as before.
- **Names:** no unnamed controls left on the Slider, Progress, Combobox and Tags Input pages.
- Scripts and raw results are in screenshots/batch06: scan.py, probe.js, keys.py, esc.py, reduce.py, shots.py, diff.py, contrast-tokens.mjs, arbitrary.mjs, and their .json and .txt outputs.

## Calls I made
- **Commit order.** Part 3 is committed before Part 2, so the commit that adds the build check also builds.
- **How the build runs the check.** It runs from next.config.ts (production build phase only), not a prebuild script, because the brief keeps package.json edits to the lint line. `next dev` skips it, so a break never stops your local preview; the build and `npm run lint` catch it.
- **Token reads pass the lint.** Arbitrary values that only read tokens (`rounded-[min(var(--radius-md),10px)]`, `color-mix(... var(--foreground) ...)`) are allowed, so stock shadcn lines and token mixes pass. Literal colours, radii, durations, curves and shadows fail.
- **Number durations.** I added this check (`duration-200` and the like) beyond the brief's list, since the motion rule decides it as clearly as arbitrary ones.
- **Reduced-motion gaps counted as Rule.** CLAUDE.md already says reduced motion leaves only fades, and nothing changes with motion on. The Drawer's slide is Look only because the fix sits inside its swipe code.
- **Accessibility labels.** The Combobox labels (Show options, Clear, Remove) are screen-reader copy I chose; easy to change.
- **Lint exceptions.** Carousel and the Library sidebar keep their before-paint state reads behind a commented exception rather than a rewrite. Both are deliberate, and a rewrite risks the no-flash behaviour.
- **Contrast is measured from rendered colours,** with opacity and stacked backgrounds composed. A few one-step differences (#e3e3e1 group labels in Night) are rounding from text at 70 percent, not real breaks; I left them out of the findings.
- **Landing canvas differences** are put down to its clock-driven light, shown by Day differing too, where my only landing changes cannot reach.

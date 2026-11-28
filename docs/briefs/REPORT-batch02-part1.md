# Report: Batch 02, Part 1 (fixes and copy)

Branch `batch-02`, already made off main at aa3eda8 with the brief and board committed (98e8293). One commit at the end. Nothing merged, pushed or deployed; no remotes touched. Ports 3210 and 3212 left alone; checks ran on a production build served on 3214, stopped afterwards.

## What was fixed
1. **Landing drum edge.** Measured at 2x on the production build, Day and Night. The edge was real: the third word out on each side (opacity 0.1, turned 72 degrees, 4px tall on screen) drew a faint blurred line about 50px above the top visible word and below the bottom one, 1 to 2 grey levels off the background. Barely there on a calm screen, plain under a contrast stretch. There was no mask before. Fix (word-drum.tsx only): the words now sit in one layer that reaches three lines above and below the box and 16px to each side, with a vertical mask that is solid from 0.9 lines in from each end and clear by 0.4 lines. The third word sits inside the clear part, so the drum ends in the page background. Words two out and nearer are untouched: measured positions of all eight words, and the grey levels of the second words, are identical before and after. Pixel check after: every row above the second word up and below the second word down equals the background exactly, Day and Night. Hover still pauses the drum (the layer passes pointer events to the words only, as before). Reduced motion: only the active word, as before.
2. **Message Scroller.** MessageScrollerContent always has a 48px bottom padding: the button's 16px offset, its 24px height (icon-sm) and the 8px step. It is constant, so nothing moves when the button comes or goes. Measured: at the end, the last bubble's text ends at 707px and the button's top, once it shows, is at 715px, so 8px clear. The primitive counts the content's bottom padding in its own maths, so scroll to end and the 8px threshold work unchanged. The demo's `p-4` became `px-4 pt-4`, since `p-4` would replace the gap.
3. **Form.** No errors while typing before the first submit. After a submit with errors, the form rechecks on every change: name filled clears its error at once, a half email shows the format error, a valid email clears it, emptying the name brings its error back. A successful submit or Cancel resets to the "not submitted" state. Code sample and the "use" line match.
4. **Timeline** marks status changes with `StatusDot` inside `TimelineMark`; `TimelineDot` and its tone list are gone from timeline.tsx. **Description List** copies with `CopyButton` (size icon-xs, label "Copy token"); `DescriptionCopy` is gone from description-list.tsx, which no longer needs "use client". Code samples match.
5. **Confirm Popover** is in Overlays. The Library filter set to Overlays lists it.
6. **Sheet.** The line reads "Changes apply to Day and Night after saving." in the demo and the code sample. Layout unchanged.
7. **Pronoun sweep.** Searched every demo, pieces.tsx (descriptions, code samples, use lines) and src/app/foundations for I, me, my, mine, you, your, yours and their contractions. Changes:
   - bubble.tsx: "I checked every piece in Night mode." to "Every piece is checked in Night mode."
   - bubble.tsx: "Want me to fix it before Fri 4 Dec?" to "Fix it before Fri 4 Dec?"
   - bubble.tsx: "Show me the Card page." to "Go to the Card page."
   - navigation-menu.tsx: "Rows of records you can scan and compare." to "Rows of records to scan and compare."
   - textarea.tsx: "Add a note before you save neutral/control-hover." to "Add a note before saving neutral/control-hover."
   - pieces.tsx, Progress: "When you know how much of a task is done, like an upload or a checklist." to "When the amount done is known, like an upload or a checklist."
   - pieces.tsx, Resizable: "with a divider you drag to resize them." to "with a divider that drags to resize them."
   - pieces.tsx, Skeleton: "When you know the layout of what is loading, ..." to "When the layout of what is loading is known, ..."
   - pieces.tsx, Spinner: "For progress you can measure, use Progress." to "For measurable progress, use Progress."
   - pieces.tsx, Toast: "Offer Undo when you can." to "Offer Undo where possible."
   - foundations specimens.tsx, Ticks ripple: "from where you are" to "from the current one".
   - The Sheet line (item 6) also lost its "you".
   After the sweep a whole word search finds none left in src/app/library or src/app/foundations.

## Calls I made (overrule any)
- **Message Scroller gap is 48px, not 32px.** "Button height plus the small step" read literally is 24 + 8 = 32px, but the button sits 16px up from the bottom, so 32px would leave the text 8px under it. 48px counts the offset too and leaves exactly the 8px step between text and button. The button's place and size are unchanged.
- **"Never under the button" holds at the end, not while scrolling.** Once scrolled up past the 8px threshold, the button shows and messages, including the last one, pass beneath it as they scroll, as under any floating button. The sheet shows both states.
- The "small spacing step" is 8px (`2` on the Foundations spacing scale).
- The gap is always there rather than only while overflowing. Switching it on with overflow could make a nearly full list start overflowing and flicker. With `min-h-full` it adds no scroll to a short list.
- Drum: the mask removes the third word out entirely at rest (it was at 0.1 opacity and 4px tall). Words rolling in or out now fade through the mask edge instead of appearing as that line.
- Description List's copy button keeps the old 20px size (`icon-xs`), so the value row's height does not change. Copy Button's own default is 28px.
- The Status Dot in a Timeline mark has no aria-label: the whole mark column is aria-hidden and the line of text already says the status.
- "Want me to fix it" became a plain question "Fix it before Fri 4 Dec?", which keeps the reply "Yes, fix it." reading naturally.

## Checks
- `npx tsc --noEmit` clean. `npm run build` clean from a deleted .next. eslint clean on every changed file.
- 200 and no console errors in Day and Night: landing, Message Scroller, Form, Timeline, Description List, Confirm Popover, Sheet, Bubble, Navigation Menu, Textarea, Progress, Resizable, Skeleton, Spinner, Toast, the Library list filtered to Overlays, /foundations/motion.
- Keyboard: Form (Tab through the fields to Request access, Enter submits, focus lands on Full name, typing clears its error). Description List copy (Tab to it, Enter copies "--control-edge" to the clipboard, tick shows, focus ring visible, Tab moves on). Message Scroller unchanged apart from padding.
- Reduced motion: the drum shows only "Command menu", no other words or edges. Nothing else in this part moves.
- Screenshots (gitignored), screenshots/batch02/part1/, with shoot.py, drum.py, extra.py, sheet.py and checks.json. **Review images: `part1-sheet-day.png` and `part1-sheet-night.png`.** Stage tiles are cropped to the demo. Then the drum crops at 2x (top and bottom, before and after, the after shot with contrast stretched 12 times, reduced motion). Then a frame strip of one roll at 0, 300 and 1000ms.

## Skipped or uncertain
- The Confirm Popover sits in Overlays but keeps its trash icon. Icons are Part 4.
- Before this part, the live site's drum showed the hard 4px sliver that Batch 01 fixed. What remained on main was the faint blurred line fixed here.

## Icon swaps
None.

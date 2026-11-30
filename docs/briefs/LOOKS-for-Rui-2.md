# Looks for Rui 2: the decision sheet

Every open item from the third audit (docs/briefs/AUDIT-batch20.md), in plain words. Each has what it is, where to see it, what changes if it is fixed, and Claude's pick with one line of why. "Item n" is item n of that audit.

Every link opens on the site this branch serves at http://localhost:3310 (left running for this sheet). Where two links are given, the second is the one to compare against.

There are two parts. **Safe yes** comes first: picks that need no taste, because nothing you would notice changes, or the change only makes one of your rules true. **Your eye** comes second: picks that change how something looks or moves. Each part is grouped as Contrast, Colour, Radius and size, Motion, Type, Copy, Code.

To answer, a line per item is enough, for example "S3 yes, E2 leave, E6 B".

---

# Part 1. Safe yes

## Contrast

**S1. Status colours on grey fills** (item 13). Green, blue and red text would measure 4.12 to 4.48 if they ever sat on a grey fill (a Secondary button, a muted panel, the menu hover). No page shows that today: menus already use the deeper red. Where: no page. Pick: **leave as is**. Nothing fails on screen; it is noted so a future screen checks it.

## Colour

**S2. Some shadows are still pure black** (item 2). E9 moved the menu and thumb shadows to antonio 990, but the stock shadows under the Tabs pill, Popover, Hover Card, Navigation Menu, Sheet, Toast and the chart tooltip are still black at 10 percent. Where: http://localhost:3310/library/tabs (the selected tab's pill), http://localhost:3310/library/popover (open it), http://localhost:3310/library/sheet. Fixed: those shadows drawn in antonio 990, a hair warmer. Pick: **fix as described**. You already said yes to this in E9; these are the ones it missed.

**S3. Navigation Menu's open trigger at half strength** (item 4a). While its panel is open, the trigger sits on muted at half strength, which your hover rule rules out. Where: http://localhost:3310/library/navigation-menu (hover a trigger). Fixed: full muted, a touch darker. Pick: **fix as described**.

**S4. Outline button's Night hover** (item 4b). In Night it hovers on the field colour at 50 percent (#2a2a2a) instead of muted (#2b2b2b). Where: http://localhost:3310/library/button in Night, Outline. Fixed: muted; one step you cannot see. Pick: **fix as described**. It makes the page hover one token, as the rule says.

**S5. Primary's hover lightens in Day** (item 4c). Primary hovers at 80 percent of itself, so in Day the dark button gets lighter. Your rule says a filled control darkens its own fill with the tint, but the tint mixes toward the text colour, and in Day that is Primary's own colour, so it would not change at all. Where: http://localhost:3310/library/button (Primary). Pick: **leave as is, and write Primary into CLAUDE.md as the one fill that fades toward the page**. It is the only way Primary can show a hover in both modes.

**S6. A Secondary badge used as a link hovers lighter** (item 4d). The Secondary button darkens on hover; the same fill on a linked badge gets lighter. Where: http://localhost:3310/library/badge. Fixed: the badge darkens like the button. Pick: **fix as described**. Same fill, same hover.

**S7. The States page shows an old hover** (item 5). /foundations/states draws Ghost's Night hover at half strength, from a hand-written list; the real Ghost button has hovered on full muted since E10. Where: http://localhost:3310/foundations/states in Night, against http://localhost:3310/library/button. Fixed: the sample shows the real hover. Pick: **fix as described**. A Foundations page should never show a look the pieces do not have.

**S8. An old colour note** (item 8). A comment in globals.css still gives cobalt's old Day value. Where: no page. Fixed: the comment. Pick: **fix as described**.

## Radius and size

**S9. The 2px corner has no name** (item 18). Link's focus corner and the small legend swatches use 2px, a step the theme does not list. Where: http://localhost:3310/foundations/corners. Fixed: 2 named in the theme; nothing changes. Pick: **fix as described**.

## Motion

**S10. Dialogs open on the browser's curve** (item 23). Dialog, Alert Dialog, Command and Lightbox open in 150 and close in 100 as your rule says, but on the browser's own curve instead of yours. Where: http://localhost:3310/library/dialog. Fixed: they arrive on the drum curve and leave on the even curve. Pick: **fix as described**. Same timings, your curves.

**S11. The header slides while the window is resized** (item 25). On the overview pages the wordmark and the search slide for 300 whenever the window changes width. Your rule: nothing moves on resize. Where: http://localhost:3310/library, then drag the window narrower or wider. Fixed: they slide only when the page changes, never on resize. Pick: **fix as described**.

**S12. The landing moves on load, and the rule still names the drum** (item 26). The new landing's field moves on its own from the moment it opens (about 58,000 pixels change each second with the pointer still); with reduced motion it stands still. CLAUDE.md's one exception still names "the landing drum", which left the landing and now rolls only on its Motion page. Where: http://localhost:3310/ and http://localhost:3310/motion/drum. Pick: **leave as is, and rename the exception in CLAUDE.md: the landing field and the drum on its Motion page**. The field is the landing's point, built from the prototype you approved.

**S13. Pricing's yearly preview rolls on load** (item 27). Opened straight on Yearly, the prices roll from the monthly figures as the page loads, because the block starts on Monthly. Inside the block's page, switching states rolls them, which is right. Where: http://localhost:3310/blocks/pricing/preview?state=yearly. Fixed: it opens on the prices it was asked for, still. Pick: **fix as described**.

**S14. Skeleton keeps pulsing with reduced motion** (item 28). With the system's reduced motion on, spinners slow to a 3 second cycle and shimmers stop, but Skeleton pulses at full speed. Where: http://localhost:3310/library/skeleton with reduced motion on. Fixed: it slows to a 3 second cycle, as the spinners do; with the setting off nothing changes. Pick: **fix as described**. It is a loading look like a spinner, so it follows the spinner's rule.

**S15. Two fades on the wrong curve** (item 29). A block's stage fades in over 300 on the even curve, and the Blocks miniatures fade on the even curve. Content arriving is 150 on the drum curve. Where: http://localhost:3310/blocks/sign-in, http://localhost:3310/blocks. Fixed: both fade in 150 on the drum curve; the stage's width change stays 300. Pick: **fix as described**. Left over from the second audit.

**S16. "Copied" lasts 1.5 or 2 seconds** (item 31). Copy Button and the code panel go back after 1.5 seconds, Code Block and the block page's Copy after 2. Where: http://localhost:3310/library/code-block against http://localhost:3310/library/copy-button. Fixed: 1.5 everywhere, from one helper. Pick: **fix as described**. Batch 14 set 1.5.

## Type

**S17. The Type page shows half the scale** (item 16). /foundations/type lists 13, 12 and a 32 "for the landing headline only". The headline is gone, Pricing uses 32 at weight 500, and 16 (dialog and card titles), 20 (page titles) and 24 (figures) are in use but not shown. Where: http://localhost:3310/foundations/type. Fixed: every step in use, each with its job. Pick: **fix as described**. The page should be the scale, not part of it.

## Copy

**S18. "your" on Get started and in /llms.txt** (item 32). "In your app's folder" is a personal pronoun. Where: http://localhost:3310/get-started (step 1), http://localhost:3310/llms.txt. Fixed: "In the app's folder". Pick: **fix as described**.

**S19. A command reads as prose in /llms.txt** (item 34). The Blocks line says "Add one with npx shadcn@latest add ..." as running text, so the outside name reads as a sentence. Where: http://localhost:3310/llms.txt (Blocks). Fixed: the command set as code, like every other command; after the installer is published it becomes the António one anyway. Pick: **fix as described**.

**S20. A comment forgets Blocks** (item 35). The .md pages' code says they cover Library, Foundations and Motion; Blocks are in too. Where: no page. Fixed: the comment. Pick: **fix as described**.

## Code

**S21. Tabular figures typed inside blocks** (item 38). Table with filters, Settings and Empty states set tabular figures on dates and prices themselves, a type look your habit 2 keeps out of blocks; the blocks check does not catch it. Where: http://localhost:3310/blocks/table-with-filters. Fixed: Data Table, Table cells and Description List take a numeric option, the blocks use it, the check fails on the class; no pixel changes. Pick: **fix as described**. Habit 2.

**S22. Pricing nudges its badge by hand** (item 39). The Popular badge is pulled up 2px inside the block so the three prices line up. Where: http://localhost:3310/blocks/pricing. Fixed: Card's title row holds a badge without growing, the block drops the nudge; prices still at the same height (measured 296 on all three). Pick: **fix as described**. Habit 2.

**S23. A leftover helper in Sign in** (item 40). Sign in still wraps its fields in a small helper that no longer does anything since the field took its own label. Where: http://localhost:3310/blocks/sign-in (the code below the stage). Fixed: the helper goes; nothing changes. Pick: **fix as described**. Habit 1, and the block's code reads cleaner.

**S24. Danger zone's heading is a label for nothing** (item 41). Where: http://localhost:3310/blocks/settings, Danger zone. Fixed: the field's title part instead, kept only if the block's screenshot does not move. Pick: **fix as described**. Left over from the second audit.

**S25. Clickable rows show the browser's faint outline** (item 43). Tab onto a booking row and the row gets the browser's own 1px outline at half strength, not your Focus E. Where: http://localhost:3310/blocks/table-with-filters, press Tab until a row is focused. Fixed: Focus E on the row. Pick: **fix as described**. Left over from the second audit.

**S26. Tab escapes the New booking takeover** (item 44). The takeover covers the screen, but Tab from its last field goes to the page behind and the skip link. Where: http://localhost:3310/blocks/table-with-filters, New booking, then Tab through the form. Fixed: Tab goes round inside the takeover until it closes. Pick: **fix as described**. Left over from the second audit.

**S27. Data Table clears the header hover twice** (item 45). Its header rows cancel a hover that Table already cancels. Where: no page. Fixed: the three extra lines go. Pick: **fix as described**.

**S28. The label inside a field sets its own type** (item 46). It types 12px, 16px and 500 again instead of reading the small step. Where: no page. Fixed: it reads the token; nothing changes. Pick: **fix as described**. One place to tune the small step.

**S29. Exports nothing uses** (item 47). The blocks habit list and ten site-only types are exported but only used inside their own files. Where: no page. Fixed: the export goes; the pieces' own exports stay (they are what apps use), and the four unused icons stay, as in the first sheet. Pick: **fix as described**.

**S30. Previous and Next worked out four times** (item 48). Each section's page carries its own copy of the same few lines. Where: no page. Fixed: one helper. Pick: **fix as described**.

---

# Part 2. Your eye

## Contrast

**E1. Code colours on a removed line** (item 9). In Day, on Code Block's removed lines (the light red tint), keywords measure 4.12 and numbers 4.21 against the 4.5 text needs. Where: http://localhost:3310/library/code-block in Day (the lines with the minus sign). Option A: the removed line's tint goes from 10 to 5 percent (4.51 and 4.61); colours stay. Option B: code on removed lines in the text colour; tint stays. Pick: **A**. The minus sign already says "removed", so a lighter tint loses nothing.

**E2. Toggle shows "on" by a faint fill only** (item 11). A pressed Toggle differs from an unpressed one only by the selected fill, 1.12 in Day and 1.34 in Night, where a state cue needs 3. Tabs and Segmented Control also change their label from the quiet grey to the text colour. Where: http://localhost:3310/library/toggle, http://localhost:3310/library/toggle-group, against http://localhost:3310/library/segmented-control. Fixed: Toggle's label in the quiet grey when off and the text colour when on, plus the fill. Pick: **fix as described**. It borrows Segmented Control's cue, so the site keeps one way of saying "on".

## Colour

**E3. Popover and Hover Card are not on paper** (item 3). Menus, Select, Combobox and Popup sit on your paper: 12px corners, the paper edge and the warm shadow. Popover, Hover Card and Navigation Menu (and the pickers and Filter Bar, which open a Popover) keep the stock look: 6px corners, a thin ring and the black shadow. Where: http://localhost:3310/library/popover and http://localhost:3310/library/hover-card, against http://localhost:3310/library/menu. Fixed: all three on paper. Pick: **fix as described**. Everything that floats would look like one material.

**E4. Date and Time Picker fields hover; other fields do not** (item 4e). Their trigger darkens on hover like a button; Select, Input and the rest stay still. Where: http://localhost:3310/library/date-picker, against http://localhost:3310/library/select. Fixed: no hover, as Select. Pick: **fix as described**. They read as fields, so they should behave as fields.

## Radius and size

**E5. Two stock corners off the steps** (item 19). Small buttons inside an Input Group have 3px corners (concentric with the field would be 2), and a Kbd inside an Input Group has 1px corners where every other Kbd has 4. Where: http://localhost:3310/library/input-group. Fixed: 2 and 4. Pick: **fix as described**. One pixel each, onto your steps.

**E6. Toasts at 16px** (item 20). Toasts are the only floating surface with 16px corners; paper is 12. Where: http://localhost:3310/library/toast (show one). Fixed: 12. Pick: **fix as described**. With E3, every floating surface is 12.

## Motion

**E7. Accordion opens in 200 on a stock curve** (item 24). It opens and closes in 200 on the browser's ease-out; your rule gives resizing 300 on the even curve, which Trace's fold already uses. Where: http://localhost:3310/library/accordion, against http://localhost:3310/library/trace. Fixed: 300 on the even curve, a touch slower and softer. Pick: **fix as described**. Two folding pieces should fold the same way.

## Type

**E8. Geist Mono outside code** (item 15). The code face also sets the landing clock, the licence texts on /credits and the booking reference in the Description List demo; your rule gives it to code only. Where: http://localhost:3310/ (top left), http://localhost:3310/credits. Option A: keep them and name the clock and licence texts in CLAUDE.md's type line. Option B: set them in Inter. Pick: **A**. A clock and a licence read as machine text, and the clock came with the approved landing.

**E9. Two demos step off the type scale** (item 17). Lightbox's caption is 18 and the Rolling Counter demo's big number is 30. Where: http://localhost:3310/library/lightbox, http://localhost:3310/library/rolling-counter. Fixed: 20 and 32. Pick: **fix as described**. Demos are where people copy sizes from.

## Copy

**E10. "and Inter" on Get started** (item 33). Step 1 says the theme brings "the motion variables and Inter": a typeface named on the surface, the one Batch 19 left as a question. Where: http://localhost:3310/get-started (step 1). Fixed: "and the typefaces". Pick: **fix as described**. The names live on /credits.

---

## Count
Safe yes: 30 (S1 to S30). Your eye: 10 (E1 to E10). S2 to S30 and E1 to E10 cover the third audit's 39 open items (S5 and S12 are rule text only, the rest are fixes); S1 is the one latent item, a leave.

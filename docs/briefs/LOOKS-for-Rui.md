# Looks for Rui: the decision sheet

Every open Look item from both audits (docs/briefs/AUDIT-batch06.md and AUDIT-batch10.md), in plain words. Each has what it is, where to see it, what changes if it is fixed, and Claude's pick with one line of why. "Old n" is item n of the first audit; "new n" is item n of the second.

Links are pages on the site: open them at the address the site runs on (for example http://localhost:3270/library/slider).

There are two parts. **Safe yes** comes first: picks that need no taste, because nothing you would notice changes, or the change only makes a rule true. **Your eye** comes second: picks that change how something looks or moves. Each part is grouped as Contrast, Colour, Radius and size, Motion, Type, Copy, Code. The layout question is at the end.

To answer, a line per item is enough, for example "S3 yes, E7 leave, E12 B".

---

# Part 1. Safe yes

## Contrast

**S1. Inactive tabs are too faint** (old 55). Unselected tab names have an extra fade on top of the quiet grey, so in Day they measure 3.57 against the 4.5 text needs. Where: /library/tabs, /motion/moving-highlight. Fixed: inactive names become the normal quiet grey, a touch darker. Pick: **fix as described**. The quiet grey is already the quiet look; the extra fade only makes it fail.

**S2. Trace's waiting steps are too faint** (old 56). Pending step titles and durations sit at 2.44 to 3.69. Where: /library/trace. Fixed: they use the normal quiet grey. Pick: **fix as described**. Same reason as S1.

**S3. Two placeholders are too faint** (old 58). The search placeholders in Combobox's chip field and in Command are faded twice (2.76 to 4.05). The ordinary Input's placeholder already passes. Where: /library/combobox, /library/command. Fixed: they match the ordinary Input. Pick: **fix as described**. It brings two odd ones in line with the rest.

**S4. Disabled controls are faint** (old 59). Disabled buttons and fields are 1.37 to 4.20. Accessibility rules exempt disabled controls on purpose. Where: /library/button, /library/field. Pick: **leave as is**. Faint is how "you cannot use this" reads.

## Colour

**S5. The tinted bubble mixes its own colours** (old 16). The Primary-tinted chat bubble works out its fill inside the component instead of reading a token. Where: /library/bubble. Fixed: two tokens in globals.css with the same values; nothing you see changes. Pick: **fix as described**. Colours belong in one file.

**S6. One hover tint written five times** (old 17). The 5 percent darker hover on Secondary buttons, bubbles, a Foundations sample and the Library's filter is typed out five times. Where: /library/button (Secondary), /library. Fixed: one named token; no pixel changes. Pick: **fix as described**. One place to tune it later.

## Radius and size

**S7. Slider thumb corner at 5px** (old 9). The Slider, Slide to Confirm and Image Compare thumbs use 5px, between the 4 and 6 steps. Where: /library/slider, /library/slide-to-confirm, /library/image-compare. Pick: **named alternative: keep 5px as a named thumb radius token**. The thumb sits inside a 6px track and 5 looks right there; a name keeps it on purpose instead of stray.

**S8. Display sizes have no names** (old 15). The 32px landing headline and the 40px "Aa" on Foundations are typed in, with their letter spacing. Where: /, /foundations/type. Fixed: two named display steps in the theme; nothing you see changes. Pick: **fix as described**. Free tidy-up.

**S9. About 175 sizes in brackets** (old 22, new 4). Heights, widths and gaps typed as exact pixels where no step matches, plus the 1.5px focus outline width in nine places. Fixed: a size token pass. Pick: **leave as is for now**, and give it its own batch later. Done halfway it would be worse than not at all; naming the 1.5px focus width can ride along with that batch.

## Motion

**S10. The Drawer still slides with reduced motion on** (old 47). With the system's reduced motion setting on, the Drawer still slides up its full height; every other overlay only fades. Where: /library/drawer. Fixed: with the setting on it only fades; with it off nothing changes. Pick: **fix as described**. It is the rule, only harder to reach inside the drawer's swipe code.

**S11. The landing drum runs at 700ms** (old 38). The rolling words on the landing take 700ms, outside the 100, 150, 300, 400 steps. The Motion page already shows it as an exception. Where: /, /motion/drum. Pick: **leave as is, and write it into CLAUDE.md as the one named exception**. It is a showpiece and 400 would rush it.

**S12. The drum starts rolling on page load** (old 48). Your rule says nothing moves on page load; the drum rolls as soon as the landing or /motion/drum opens. Where: /, /motion/drum. Pick: **leave as is, and name the drum in the rule as the exception**. It is the landing's whole point.

## Type

**S13. Geist Mono for code** (old 30). Code blocks and token names use Geist Mono; CLAUDE.md only names Inter. Where: /library/code-block, /foundations/colour. Pick: **leave as is, and write Geist Mono into CLAUDE.md as the code font**. It already looks right; the rule just has to say so.

## Copy

**S14. "the Mac's setting"** (old 71). The Reduced motion code sample says it, naming an outside brand. Where: /motion/reduced-motion. Fixed: "the system setting". Pick: **fix as described**.

**S15. The timings table names the wrong curve twice** (old 72). It says "ease-in-out" for the Code panel and the Sidebar give back, which run on your even curve. The Day and Night row is right as it stands. Where: /motion/curves-and-timings. Fixed: those two rows say --ease-even. Pick: **fix as described**.

**S16. Outside names in the install docs** (new 31). /llms.txt and Get started name Next.js, Tailwind CSS, shadcn, Base UI and iconmcp; CLAUDE.md says never name outside libraries. Where: /get-started, /llms.txt. Pick: **leave as is, and write the exception into CLAUDE.md: install instructions only**. Nobody can install it without knowing what it sits on.

**S17. Three wordings of the blocks rule** (new 32). A block's Copy prompt says "no new colours, sizes or radii"; the Blocks page adds shadows and motion; /llms.txt gives your four habits. Where: /blocks, Copy prompt on /blocks/sign-in. Fixed: one wording, and the prompt names the four habits. Pick: **fix as described**. An agent should read the same rule everywhere.

**S18. Commands point at port 3270** (new 33). Every install command on the site uses http://localhost:3270. It is right while the site runs there and wrong anywhere else. Where: /get-started. Pick: **leave as is** until the site has a real address; then it is one line to change.

**S19. The reset form sits one gap lower** (new 34). On Sign in's reset form, an empty line that is waiting for "the link is on its way" takes up space, so "Back to sign in" sits 24px lower than the matching link on the other two forms. Where: /blocks/sign-in, Reset. Fixed: the empty line takes no space until it has text. Pick: **fix as described**. It is a slip, not a choice.

## Code

**S20. Unused bits of our own code** (old 79). Two functions and two icons are exported but never used. Where: no page. Pick: **fix as described** (drop the export, keep the icons). Free tidy-up.

**S21. Reduced motion is checked two ways** (old 81). The Library workbench and the landing read the system setting directly instead of the shared helper. They behave right today. Where: no page. Pick: **fix as described**. One helper means the Motion page's switch will cover them too if they ever sit on a stage.

**S22. The save bar's X is called "Clear selection"** (new 26). In Settings the save bar's X does what Discard does, but a screen reader calls it "Clear selection" when nothing is selected. Where: /blocks/settings (change a field). Fixed: Action Bar takes a name for its X, here "Discard changes"; nothing you see changes. Pick: **fix as described**. Whether the X stays at all is a looks question; the name is just wrong.

**S23. Clickable table rows give no cue** (new 28). Rows that open the side panel look like every other row, with no pointer hand. Where: /blocks/table-with-filters. Fixed: the pointer hand over clickable rows. Pick: **fix as described**. That is what the hand is for.

**S24. Label inside a field is built by hand three times** (new 47). The "label inside the field" look (your tweak 9) is put together by hand in Sign in, Settings and the New booking takeover. Password Input already has a `label` option. Fixed: the input group takes `label` the same way, and the blocks use it; no pixel changes. Pick: **fix as described**. That is your habit 1: a better field then reaches every block by itself.

**S25. Two looks live in blocks instead of pieces** (new 48). The price column in Table with filters right-aligns itself, because Data Table only aligns the header. The bordered table in Empty states pads its first column by hand. Where: /blocks/table-with-filters, /blocks/empty-states (List). Fixed: Data Table aligns the whole column; a bordered Table pads its own edges; no pixel changes. Pick: **fix as described**. Habit 2.

**S26. The blocks check reads class names only** (new 40). A block could still slip a look in through an inline style, a chart's own options or a bare heading (which would come out bold, weight 700, unnoticed). None does today. Fixed: the check also fails on those. Pick: **fix as described**. It closes the gap before something uses it.

**S27. The visual check is easy to forget** (new 41). The block screenshots only run when someone runs them, and only at desktop width, so the phone layouts of App Shell have no saved picture. Fixed: a phone shot per block, and a one-command check before merging. Pick: **fix as described**. Habit 4 should not depend on memory.

**S28. Each app block repeats its menu and account** (new 42). The four app blocks each carry the same nav list and account menu. Pick: **leave as is**. Each block installs as one file on purpose, so the copies are the price of that.

---

# Part 2. Your eye

## Contrast

**E1. Status colours are light in Day** (old 51, new 19). Green, blue, amber and the cobalt blue measure 3.96 to 4.34 against the 4.5 text needs. Where: /blocks/dashboard-header ("Up 0.1" on Average group), /library/stat-card, /library/calendar (today). Fixed: Day status tones a step darker; Night unchanged. Pick: **fix as described**. They are words people read, so they should pass.

**E2. Red text on its pink tint** (old 52, new 20). Destructive buttons, badges and Hold to Confirm put red text on a 10 percent red tint: 3.87 Day, 4.24 Night, lower on hover. Where: /blocks/settings (Danger zone), /library/button (Destructive), /library/hold-to-confirm. Fixed: the text on the tint goes a deeper red. Pick: **fix as described**. Deeper text keeps the soft tint you chose.

**E3. Red at reduced strength** (old 53). The Alert's red description and Attachment's "Upload failed" fade the red to 80 or 90 percent: 4.04 to 4.48. Where: /library/alert, /library/attachment. Fixed: full-strength red. Pick: **fix as described**. An error should not be the quietest thing on screen.

**E4. Night quiet text on raised grey** (old 54, new 18). In Night, quiet grey text on the #353535 fills (selected rows, chips, the active nav item) is 4.45. It now shows in every app block: the "104" beside Bookings and "Status:" in the filter chips. Where: /blocks/table-with-filters in Night, /library/filter-bar, /library/action-bar. Fixed: Night quiet text one step lighter (antonio 500, #adadac, still under your ceiling). Pick: **fix as described**. One step, and it passes everywhere at once.

**E5. Control edges are faint** (old 60). Field edges, checkbox and radio edges, tracks and menu edges are 1.1 to 1.6, where parts of a control need 3:1. Fields read by their fill and label, but checkboxes and radios have only their edge. Where: /library/checkbox, /library/radio-group, /library/input. Fixed: darker edges, so controls stand out more against the page. Pick: **named alternative: darken only the checkbox, radio and switch edge** (about antonio 650 in Day) and keep field and card edges as they are. That fixes the marks that rely on their edge without making the whole site heavier.

**E6. Chart colours fade into the page** (old 61). The lightest Day chart colours (1.57, 2.68) and the darkest Night one (2.14) are under 3:1 against the page. Where: /library/chart. Fixed: the chart ramp shifts so every series reaches 3:1. Pick: **fix as described**. A bar you can barely see is a bar nobody reads.

## Colour

**E7. Code colours** (old 24, 57). Code blocks use a stock light and dark code theme: in Night the text is a hair brighter than your ceiling, in Day the red keywords are 4.46. Where: /library/code-block. Fixed: a code theme built from António's own greys and status colours. Pick: **fix as described**. Code is a large share of the site and should look like the rest of it.

**E8. Scrims are pure black** (old 27, new 7). The dimming behind Dialog, Alert Dialog, Sheet and Drawer is black at 10 percent; App Shell's phone sheets now show it too. Where: /library/dialog, /library/sheet. Fixed: dimming from the antonio scale (990), a hair warmer. Pick: **fix as described**. Your rule says no pure black, and the change is barely visible.

**E9. Shadows are pure black** (old 28). The slider thumb's shadow and the Night menu and thumb shadows are black at 10 to 55 percent. Where: /library/slider, /library/menu in Night. Fixed: shadow colour from antonio 990. Pick: **fix as described**. Same reason as E8.

**E10. Six hover fills** (old 83, new 43). Rows and buttons darken on hover in six different ways: muted, muted at half strength, accent, selected, the menu hover and the sidebar hover. Where: /library, /library/table, /blocks/table-with-filters (the account button at the foot). Fixed: one hover per surface. Pick: **named alternative: muted on the page, the menu hover inside menus, the sidebar hover inside sidebars**; drop muted at half strength and accent. Three surfaces, three hovers, each written into CLAUDE.md.

## Radius and size

**E11. Library tile wells at 10px** (old 10). The rounded boxes holding each miniature on the Library and Blocks grids use 10px, between 6 and 12. Where: /library, /blocks. Fixed: 12, your card corner. Pick: **fix as described**. A tile is a card.

**E12. Landing panel at 14px** (old 11). The big panel on the landing uses 14px. Where: /. Fixed: 16, the next step up. Pick: **fix as described**. On a panel that size, 2px reads the same and lands on a step.

**E13. Small text at 12.8px** (old 13). Small Buttons, small Toggles and the calendar's weekday names are 12.8px, between your 12 and 13. Where: /library/button (small), /library/calendar. Fixed: 12. Pick: **fix as described**. It joins your scale and nobody will miss 0.8px.

**E14. Questionnaire's 10px key mark** (old 14). The little keyboard-number box on Questionnaire choices uses 10px text, below your scale. Where: /library/questionnaire. Fixed: 12. Pick: **fix as described**. One character still fits the box at 12.

**E15. App Shell's account button is hand-made** (new 44). The account row at the foot of App Shell is built by hand, close to but not the Sidebar's own large button. Where: /library/app-shell. Fixed: it uses the Sidebar's button, so a future Sidebar change reaches it. Pick: **fix as described, and keep it only if the block screenshots show no change**; if they move, leave it.

## Motion

**E16. Dialog opens in 100** (old 36). Dialog and Alert Dialog open as fast as they close; your rule gives arriving content 150. Where: /library/dialog. Fixed: they open a touch slower (150). Pick: **fix as described**.

**E17. 200ms on a straight curve** (old 37, new 11). Sidebar folds (now also App Shell's), Trace, the Sheet, the Drawer handle and Message Scroller's button run 200ms, the stock sidebar on a linear curve. Where: /library/sidebar, /blocks/settings (Cmd+B), /library/trace, /library/sheet. Fixed: folds and slides 300 on your even curve, fades 150. Pick: **fix as described**. Linear motion is the one thing on the site that feels mechanical.

**E18. Navigation Menu at 350** (old 39). Its own curve and 350ms. Where: /library/navigation-menu. Fixed: 300 on the drum curve. Pick: **fix as described**. It will feel almost the same, on your variables.

**E19. Drawer's own timing** (old 40). 450ms, three curves of its own and a close that speeds up with the swipe. Where: /library/drawer. Pick: **leave as is**. Its curves are tuned to a finger's swipe; it is a physical control like the Slider.

**E20. Message Scroller's jump button** (old 41). Its own two curves, 200 in and 400 out. Where: /library/message-scroller. Fixed: 150 in on the drum curve, 100 out on the even curve. Pick: **fix as described**.

**E21. Switch squish at 320** (old 42). Where: /library/switch, /blocks/settings (Notifications). Pick: **leave as is**. It is one of your allowed springy controls and 320 is part of its feel.

**E22. Day and Night reveal curve** (old 43). The circle grows on the browser's ease-in-out, not your even curve. Where: the moon button in the header, /motion/day-and-night. Fixed: the even curve; the circle starts growing a little sooner. Pick: **fix as described**.

**E23. Overlays each keep their own timing** (old 84). This is the sum of E16 to E20 plus E25. Pick: **fix as described**, through those items.

**E24. The skip link slides in** (new 12). In App Shell, the first Tab shows "Skip to main content", which slides down 48px from above. Where: /blocks/table-with-filters, press Tab once. Fixed: it fades in where it stands (150). Pick: **fix as described**. A focus cue should appear, not travel.

**E25. Takeover and side panel close at once** (new 13). The New booking takeover fades in but vanishes on close; the side panel has no fade either way. Where: /blocks/table-with-filters (New booking, and click a row). Fixed: the takeover fades out in 100. Pick: **named alternative: fade the takeover out in 100, leave the side panel as it is**. The takeover covers the whole screen, so its exit is felt; the panel only opens beside the list.

---

# Layout question: page column against the header at 1920

**What it is.** On a 1920 screen, the header's "António" starts 320px from the left. On every piece, Foundations, Motion and block page, the page title and content start at 451px: 131px further right, and the right edge is off by the same 131px. The overview pages (Library, Foundations, Motion, Blocks, Get started) line up. The reason: the header centres in the whole window, while the page centres in the space right of the 262px section sidebar. Where: /library/button next to /library, at 1920 wide. Screenshots: screenshots/batch10/layout-1920-library-button.png and layout-1920-library.png.

**Option A. The page follows the header.** The page column sits in the same centred box as the header, so title and content start under "António" and end under the search, and the sidebar stays at the window's left edge. This works whenever there is room for the sidebar to the left of the box (from about 1860 wide). On narrower screens the column starts right after the sidebar, as now. The header never changes.

**Option B. The header follows the shell.** On pages with a sidebar, the header spans the full width: "António" sits at the left edge above the sidebar and the search at the right edge, like an app. The overview pages would either change to match or keep a different header, so the header would jump when going from an overview to a piece.

**Pick: A.** The header is the one thing pinned during page changes, so it should never move. A fixes both edges at 1920 and changes nothing on laptop screens. B makes the site feel like an app and either moves the header between pages or changes every overview.

---

## Count
Safe yes: 28 (S1 to S28). Your eye: 25 (E1 to E25). Layout: 1. Together they cover the first audit's 40 Look items and the second audit's new ones.

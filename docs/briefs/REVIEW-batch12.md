# Review sheet: what went live this morning (Batch 12)

**21 items, 113 to 133** (13 from list H, 5 Blocks, 3 G), all shot on the live site (main 2b6e1b5) today: every page 200, no console errors.
**13 carry a flag** (marked **Flag**); 11 of the 21 are also touched by Batch 11, named per item. Seven of the 13 H numbers (H2, H5, H6, H7, H8, H9, H23) are not written in any brief or report, see the note under H.
**Fix first:** 128 (the side panel squeezes the filters and hides three columns), 126 and 130 (the stage's state switch overlaps itself at phone width), 115 (the thumb sits on the label while dragging).

Pictures: /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch12/. Start with `00-all.png` (a thumbnail of every item), then one sheet per item, `113-...png` to `133-...png`. Each sheet has Day and Night at 1440 side by side, phone width (390) for Blocks and App Shell, and a 4 frame strip for anything that moves. Answer by number.

---

## H: list H, built

**About the H numbers.** The briefs and reports name six: H11 Toolbar dock magnify, H12 Search expands, H13 Toast stack, H18 Reduced motion page, H20 Live tiles, H22 Copy prompt. The other seven (H2, H5, H6, H7, H8, H9, H23) appear nowhere in docs, the CHANGELOG or the commit messages. Batch 04 ("Rui's list H") built exactly seven new pieces with no H number attached, so those seven fill the seven slots below in the order Batch 04 listed them. **That pairing is placement, not a match: please say which H each one really is.**

### 113. H2 (number not found): Rolling Counter
A number whose digits roll like an odometer when it changes; only the digits that change move.
- Link: https://antonio-ui.vercel.app/library/rolling-counter
- Try: press Add 27, then Private, and watch only the changed digits roll.
- Sheet: 113-h2-rolling-counter.png
- Claude's eye: looks right. Rolls on the drum curve, figures keep their width.

### 114. H5 (number not found): Image Compare
Before and after images with a handle to drag between them.
- Link: https://antonio-ui.vercel.app/library/image-compare
- Try: drag the handle, or Tab to it and press the arrow keys, Home and End.
- Sheet: 114-h5-image-compare.png
- Claude's eye: looks right. Batch 11 Part 1 (S7) names its 5px thumb corner as a token; nothing visible changes.

### 115. H6 (number not found): Slide to Confirm
Drag a thumb to the end of a track to confirm a risky action; let go early and it springs back.
- Link: https://antonio-ui.vercel.app/library/slide-to-confirm
- Try: drag "Slide to send the payouts" half way and let go, then all the way.
- Sheet: 115-h6-slide-to-confirm.png
- Claude's eye: **Flag.** While dragging, the label stays put and the thumb slides over the words ("Slide to [thumb] the payouts"), with the passed part fading under the fill. In Night the Disabled thumb is a lighter filled square than the enabled ones, so it reads as more active, not less.

### 116. H7 (number not found): Hold to Confirm
A button that confirms only after it is held; a fill sweeps across while held and drains if let go early.
- Link: https://antonio-ui.vercel.app/library/hold-to-confirm
- Try: hold "Hold to delete booking", let go half way, then hold to the end.
- Sheet: 116-h7-hold-to-confirm.png
- Claude's eye: **Flag.** On done the button gets narrower ("Booking deleted" is shorter than the label), so its right edge jumps. Batch 11 Part 1 (E2) darkens the red text on the pink tint.

### 117. H8 (number not found): Context Meter
How full an AI context window is, split into System, Files, History and Free, with a small ring for toolbars.
- Link: https://antonio-ui.vercel.app/library/context-meter
- Try: hover each of the three rings in the toolbar to see the breakdown.
- Sheet: 117-h8-context-meter.png
- Claude's eye: looks right. Calm, warning and danger read clearly in Day and Night.

### 118. H9 (number not found): Popup
A short list that opens where it is clicked, with the current choice right under the pointer.
- Link: https://antonio-ui.vercel.app/library/popup
- Try: click "Improver" in the booking row, then use the arrow keys.
- Sheet: 118-h9-popup.png
- Claude's eye: looks right. The list lands with Improver under the pointer.

### 119. H11 Toolbar dock magnify
A toolbar where the button under the pointer grows, and its neighbours a little.
- Link: https://antonio-ui.vercel.app/library/toolbar
- Try: run the pointer along the dock row (Bookings to Settings), then Tab into it.
- Sheet: 119-h11-toolbar-dock-magnify.png
- Claude's eye: **Flag.** The grown button rises past the dock's top edge, outside its outline (frames 2 to 4). Could be on purpose (a dock), but nothing else on the site leaves its box.

### 120. H12 Search expands
A 28 square search icon that opens into the full field on click or Tab, and closes on Esc when empty.
- Link: https://antonio-ui.vercel.app/library/search-input
- Try: click the lone search icon under "Expands", type nothing, press Esc.
- Sheet: 120-h12-search-expands.png
- Claude's eye: **Flag.** The closed square sits at the right end of the column while every other field starts at the left, and the field grows leftward from there. Fine for a toolbar on the right; on this page it looks misplaced.

### 121. H13 Toast stack peels
Several toasts stack as a deck; hovering or focusing the stack fans them into a list.
- Link: https://antonio-ui.vercel.app/library/toast
- Try: press Send three, then hover the stack in the bottom right corner, then move away.
- Sheet: 121-h13-toast-stack.png
- Claude's eye: looks right. Batch 11 Part 6 labs a new toast entrance (Genie from the corner, with this peel in the same family) on its Motion page only; nothing here changes yet.

### 122. H18 Reduced motion page
A Motion page that states the reduced motion rule and shows four live examples beside a Reduced motion switch.
- Link: https://antonio-ui.vercel.app/motion/reduced-motion
- Try: press Replay, turn on Reduced motion, press Replay again.
- Sheet: 122-h18-reduced-motion-page.png
- Claude's eye: **Flag.** At 1440 the stage cuts the "With Reduced motion on" list after about six of its thirteen rows; the rest only shows by scrolling inside the stage. Batch 11 Part 1 (S14) changes "the Mac's setting" in its code sample to "the system setting".

### 123. H20 Live tiles
Each Library tile shows a small, still copy of the real piece that plays its one motion on hover or Tab.
- Link: https://antonio-ui.vercel.app/library
- Try: hover the Switch, Slider and Menu tiles; Tab through a row.
- Sheet: 123-h20-live-tiles.png
- Claude's eye: looks right. Batch 11 changes these tiles: Part 4 (4 per row, wells about 190 tall, miniatures scaled up) and Part 1 (E11, tile corners 6 outside and 4 inside).

### 124. H22 Copy prompt
A button in each code panel that copies a ready prompt for an agent: install line, imports, when to use, the code and one rule.
- Link: https://antonio-ui.vercel.app/library/button
- Try: open the Code panel (the brackets icon), press the middle icon, paste somewhere.
- Sheet: 124-h22-copy-prompt.png (the copied text for Button is pasted at the foot)
- Claude's eye: **Flag.** The closing rule says "no new colours, sizes or radii", while /blocks and /llms.txt word it differently. Batch 11 Part 1 (S17) makes it one wording.

### 125. H23 (number not found): Prompt Box
A composer for an AI chat with a tray above it that says what the model is doing, step by step.
- Link: https://antonio-ui.vercel.app/library/prompt-box
- Try: type a question and press Enter; open the steps with the chevron on the tray.
- Sheet: 125-h23-prompt-box.png
- Claude's eye: looks right. The tray floats above the field, nothing below it moves.

---

## Blocks: wave 1

### 126. Sign in
Sign in, sign up and reset password, switchable from the stage, with the Maré mark on top.
- Link: https://antonio-ui.vercel.app/blocks/sign-in
- Try: switch Sign in, Sign up, Reset above the block; type a wrong password and press Sign in (the right one is Ericeira2026).
- Sheet: 126-sign-in.png (all three states, Day and Night, plus 390)
- Claude's eye: **Flag.** At 390 the stage's state switch runs its three labels together ("Sign inSign upReset"). Batch 11 Part 1 changes this block: S19 (Reset's link sits 24 lower than on the other two forms) and S24 (label inside the field built once, no visible change).

### 127. Settings
School settings inside the App Shell: section nav, fields, switches, a save bar on change, hold to delete.
- Link: https://antonio-ui.vercel.app/blocks/settings
- Try: edit the school name (the save bar appears), open Danger zone and hold the delete button.
- Sheet: 127-settings.png
- Claude's eye: **Flag.** In Night the sidebar is darker than the page beside it, unlike the site's own sidebar. Batch 11 fixes it (Part 2), and renames the save bar's X to "Discard changes" (Part 1, S22).

### 128. Table with filters
A bookings list inside the App Shell: header, search, filters, paged table; a row opens the side panel, New booking opens the takeover.
- Link: https://antonio-ui.vercel.app/blocks/table-with-filters
- Try: click Marta Silva (side panel), press Esc, then New booking (takeover) and Esc.
- Sheet: 128-table-with-filters.png (page, side panel, takeover, 390, and the takeover in frames)
- Claude's eye: **Flag.** With the side panel open at 1440, the filter bar folds into a narrow column (Status, Add filter, Clear all stacked) and the table loses Level, Date and Price. The takeover vanishes at once on Esc and rows give no pointer cue; Batch 11 Part 1 fixes both (E25, S23).

### 129. Dashboard header
The top of an overview inside the App Shell: range switch, four stat cards (revenue rolls), a bar chart.
- Link: https://antonio-ui.vercel.app/blocks/dashboard-header
- Try: switch Week to Month to Today and watch revenue roll.
- Sheet: 129-dashboard-header.png
- Claude's eye: **Flag.** At 1440 the chart card runs into the stage's bottom edge, so the bars look cut. Batch 11 Part 1 (E1) darkens the green and red "since last week" figures in Day.

### 130. Empty states
A bookings page inside the App Shell in three states: first run, no results, error.
- Link: https://antonio-ui.vercel.app/blocks/empty-states
- Try: switch First run, No results, Error above the block; in Error press Try again.
- Sheet: 130-empty-states.png (all three states, plus 390)
- Claude's eye: **Flag.** At 390 the stage's state switch overlaps its own labels ("First run", "No results", "Error" collide), the same fault as 126.

---

## G

### 131. G1 Install registry
One command install: the Get started page, /llms.txt for agents, and a file per piece under /r/.
- Links: https://antonio-ui.vercel.app/get-started, https://antonio-ui.vercel.app/llms.txt, https://antonio-ui.vercel.app/r/button.json
- Try: press a Copy button on Get started; open /llms.txt and read the Rules.
- Sheet: 131-g1-install-registry.png (the two served files are plain text, so they have no Day or Night)
- Claude's eye: looks right. The commands now point at the live address, so the old port 3270 note (S18) is settled.

### 132. G2 Brand layer
An app sets its own accent over António with one small file, brand.css; nothing else is themeable.
- Links: https://antonio-ui.vercel.app/get-started (section 3, Set the brand), https://antonio-ui.vercel.app/r/antonio-brand.json
- Try: read section 3 on Get started.
- Sheet: 132-g2-brand-layer.png
- Claude's eye: **Flag.** Nowhere on the site shows what a brand does: the Maré teal exists only as code in section 3, never as a coloured preview. A product call: a Day and Night sample of Button, Badge and a focus ring in teal would make it visible.

### 133. G3 App Shell and Brand Mark
The frame of an app (sidebar with brand, nav and account, main panel, right panel, takeover) and the logo square it uses.
- Links: https://antonio-ui.vercel.app/library/app-shell, https://antonio-ui.vercel.app/library/brand-mark
- Try: click a booking (right panel), press Cmd B (sidebar folds), press New slot (takeover), Esc.
- Sheet: 133-g3-app-shell-brand-mark.png
- Claude's eye: **Flag.** At 390 the demo's page header is squeezed: "Lessons booked for this week." wraps to three lines beside New slot and the booking names cut off ("Marta ..."). In Night the sidebar is darker than the main panel; Batch 11 Part 2 fixes that, and Part 1 (E15, E17) rebuilds the account button and slows the sidebar fold to 300 on the even curve.

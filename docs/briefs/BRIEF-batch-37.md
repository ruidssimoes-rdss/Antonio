# Batch 37: Right panels, round two

## Goal
Rui loved Batch 35's right panels ("they look so much better than before"). This round does four things:
1. closes the Gaps Batch 35 listed by adding the missing looks to the pieces themselves, so the block has no local looks left;
2. centres Empty and Error, and gives the docked aside collapse and expand;
3. adds three new kinds (L, M, N) and two new states (Saved, Read only);
4. brings in ideas from Rui's own Figma side panels: a record stepper in the head, key hints, widths of 280, 360, 480 and 560, sea conditions on the booking, and a wide file preview.
His Figma frames were drawn by hand and break the kit's rules. Take their content and layout ideas only, never their numbers or classes. Every visible part stays a real piece.

## How this runs
One headless session in the worktree /Volumes/Rui-Storage/Projects/Antonio-w37, branch batch-37, cut from batch-36 (it holds 32 to 36). Never commit to main or another batch branch. Port 3440. Never touch 3410, 3420 or 3430, other worktrees, the main folder or other ports. Build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it at the end and leave it running (`nohup npx next start -p 3440 > /tmp/w37-server.log 2>&1 < /dev/null &!`). Commit per part, plain messages, no AI attribution lines (no Co-Authored-By, no session links, no "Generated with"). Never merge, push or touch remotes. No em or en dashes anywhere. No new dependencies. Public copy has no personal pronouns.

## Guardrail
- Piece changes only where Part 1 or Part 2 names the piece. Each is an addition (a variant, a prop, an export) that leaves every existing use looking exactly as it did. Existing block baselines must not move, except the right-panels ones. If another baseline moves, find out why and undo it.
- No token added, removed or changed, unless Part 1 says so.
- When the batch ends, right-panels.tsx has no local looks: no allowlist lines for it in scripts/check-rules.mjs. Remove the five Batch 35 added. Layout classes on the spacing scale are fine.
- No arbitrary values in brackets, no inline colours, never a Night colour. Icons from src/components/icons.tsx only (nearest one if missing, listed under Gaps).
- The site shell and the Foundations, Library and Motion pages do not change, except a piece's own library demo, which shows its new variant.

## 0. Recon (read only)
Read:
- CLAUDE.md, CHANGELOG.md, and docs/briefs/REPORT-batch35.md, its Gaps and Calls especially.
- src/components/blocks/right-panels.tsx and src/app/blocks/right-panels/all.
- These pieces: app-shell.tsx (the Strip aside, and the separate resizable panel with its kept width), resizable.tsx, text.tsx, card.tsx, alert.tsx, skeleton.tsx, item.tsx, chart.tsx, description-list.tsx, message.tsx, radio-group.tsx, rating.tsx, hold-to-confirm.tsx, kbd.tsx, breadcrumb.tsx, slider.tsx, range-slider.tsx, toggle-group.tsx, timeline.tsx, field.tsx.
Write in the report what exists for each need below before changing anything.

## 1. Pieces: the gaps from Batch 35
Add each look, give it a library demo line, and use it in the block in place of the local look:
- **Text:** variant "title" (16, medium; the name in A, B, G, M); prop or variant "mono" (codes, times, counts, log lines); prop "tone" with success, warning, destructive and cobalt, using the existing ink roles; variant "quiet". Batch 36 added "reading": keep it.
- **Card:** a "paper" look, using the surface classes Popover Content already uses. It is for the file preview page.
- **Alert:** variant "warning" (the warning roles).
- **Skeleton:** shape "circle" (for avatars).
- **Item:** variant "destructive" (its icon and words in the destructive ink).
- **Chart:** a way to highlight one bar (the highlighted bar in Primary, the others in the quiet grey), plus a bar corner read from a radius token, not a number.
- **Description List:** a "half" layout (two equal columns) for narrow panels.
- **Message Avatar:** align "top".
- **Radio Group:** a "card" look: each item a bordered row with a title and a description, the checked one on the selected fill. Used by L and N.

## 2. App Shell: the docked aside
- **Full height body:** Empty and Error State centre vertically in the aside's body. This is Rui's ask; check it in every kind.
- **Export the aside parts.** AppShellAsidePanel (head, body, foot), used by App Shell itself and by the review page. The review page's copied classes go.
- **Collapse:** an optional close button in the aside head (ghost icon Button, Close, aria-label "Close panel"). Closing hides the aside and gives the content its width back. A toggle on the top row brings it back: an icon Button with a panel icon from icons.tsx, aria-label "Show panel" or "Hide panel", aria-expanded. Esc closes it when focus is inside. Focus goes back to what opened it. Below 1024 the aside stays a Sheet, as today.
- **Expand:** the aside's start edge can be dragged, snapping to 280, 360, 480 and 560 (360 is the default; use Resizable as the other panel does). The width is kept per shell id, the way the panel keeps its width. Double click on the edge goes back to the kind's default width. Keyboard: the handle takes focus, and the arrow keys step between the four widths.
- **Default width per kind:** J Analytics 480, H File preview 560, all others 360.
- **Head stepper:** an optional "3 of 14" in mono quiet, with two ghost icon Buttons (ChevronUp, ChevronDown; aria-labels "Previous booking" and "Next booking"), before the close button.

## 3. The block, round two
- The Select now lists fourteen kinds, A to N. The Segmented Control lists seven states: Default, Loading, Empty, Error, Scrolled, Saved, Read only. If seven do not fit as a Segmented Control at the block's width, use a Select for the states too and list it under Calls.
- **Keys in the block:** ↑ and ↓ move the selected row in the Bookings table and update the stepper's count. Esc closes the aside.
- **The foot key hints:** record kinds (A, B, G, H, M) show a line under the foot buttons, with the Kbd piece: "↑↓ Next booking" and "Esc Close". In small quiet text.

## 4. Changes to the existing kinds
- **A Record details, sea conditions.** Add these after the Date row:
  - The tide strip: a read-only Range Slider from 06:00 to 12:00, the lesson's 09:00 to 11:00 as the range. Labels "06:00" and "12:00" at the ends and "Low tide 09:14" under the track. If no read-only slider look works, list it under Gaps and leave the strip out.
  - Section "Sea at 09:00", three items in one row, each a label, a value and a quiet line: Swell, 1.2 m, 9 s period; Wind, 8 km/h E, Offshore; Water, 16 °C, 4/3 wetsuit. Use a Description List or Stat Cards, whichever reads at 360. Say which under Calls.
- **H File preview becomes wide (560 by default), from Rui's frame.** The page on Card paper now shows real text instead of Skeleton lines (Skeleton stays for Loading):
  - "Maré Surf Schools, liability waiver", with "Page 1 of 2" on the right.
  - "I, Marta Silva, take part in surf lessons with Maré at any of its six schools. I know surfing is a sport in the sea, with waves, currents, rocks and other surfers, and that it can hurt me."
  - "I can swim 50 metres without help. I will follow the instructor, stay inside the area they set, and leave the water when they say. Maré may stop or move a lesson for the weather."
  - "I have told Maré about anything that affects my health in the water: none."
  - Two signature blocks over a rule: "Marta Silva" with "Signed, Sat 28 Nov 2026, 14:02"; "Ribeira d'Ilhas" with "School".
  - Under the page, two columns. Left: "File", the Attachment waiver-marta-silva.pdf, PDF, 2 pages, 184 KB; then Valid to, 31 Dec 2026; Signed from, Phone, Lisbon. Right: "Versions" as a Timeline: 2026 signed, 28 Nov (success mark); 2026 sent, 27 Nov; 2025 ended, 31 Dec.
  - Foot: key hints "←→ Page" and "↑↓ Document" on the left; Button secondary "Ask to sign again" and Button "Download" (Download icon) on the right.
- **Stepper on A, B, G, H, M.**
  - A: "3 of 14".
  - B: "12 of 86".
  - G: "4 of 9".
  - H: "1 of 3".
  - M: none, because its breadcrumb does that job.

## 5. Three new kinds (copy exact, from Rui's frames)

### L Access and roles, head "Access", stepper "6 of 8", close
- Avatar LB, "Luísa Brito" (Text title), "luisa@maresurf.pt, since March" quiet.
- Radio Group, card look:
  - Instructor / Their own lessons and students.
  - Head coach / Everything at the schools below (checked).
  - Admin / Every school, payouts and settings.
- Section "Schools", "1 of 6" on the right: Toggle Group (multiple, outline) with Ericeira, Peniche, Costa da Caparica, Carcavelos, Nazaré, Sagres. Sagres is on.
- Separator, then section "Can", Switch rows:
  - Edit and move lessons (on).
  - Cancel lessons and refund (off).
  - See payouts (off).
  - Message students (on).
- Foot: Button "Save access", full width. Under it, quiet: "Luísa sees the change the next time she opens Maré."
- Long (Scrolled) adds a section "Changes" as a Timeline:
  - 12 Nov, Head coach, set by Ana Vieira.
  - 3 Mar, Instructor, set by Tomás Amaro.
  - 3 Mar, Invited by Tomás Amaro.
- Empty: Users icon, "No one selected", "Pick a person in the team list to set what they can see and do."
- Error: "Could not load Luísa's access", "Nothing was changed. Access loads again once the connection is back.", "Request 5b20c7e9".

### M Nested record, head "Miguel Costa", close
- Breadcrumb inside the body: Ericeira › Instructors › Miguel Costa. The first two are links; in the block they go back to A. Say under Calls how the drill-in works.
- "Head coach, Ericeira" quiet.
- "9" at the figure step, then "lessons this week, 41 students".
- The week as rows, each a day label and its lessons as outline Badges:
  - Mon: 09:00 Beginner, 6.
  - Tue: 08:30 Improver, 4 and 15:00 Private.
  - Wed: 09:00 Improver, 5.
  - Thu: Day off (quiet text, no badge).
  - Fri: 10:30 Beginner, 8.
  - Sat: 09:00 Beginner, 8 and 12:30 Beginner, 6.
  - Sun: 12:30 Beginner, 4.
- Separator, then "Reviews" with a read-only Rating of 5 on the right. The quote: "Miguel read the sea for us before we went in. By the third wave I was standing." Under it, quiet: "Marta Silva, Mon 30 Nov".
- "Certified": Badges ISA Level 2; Lifeguard, to Mar 2027; First aid.
- Foot: Button secondary "Open schedule", Button "Message Miguel".
- Long adds two reviews:
  - "Patient with the nervous ones. Always checks the rip first." Leonor Santos, Sat 28 Nov.
  - "Booked again for the whole family." Duarte Nunes, Sun 22 Nov.
- Empty: User icon, "No instructor selected", "Pick an instructor to see their week, reviews and certificates."
- Error: "Could not load Miguel Costa", "The schedule service did not answer. The rest of Maré works.", "Request a41f9d02".

### N Cancel with hold, head "Cancel booking", close
- "Wed 2 Dec, Private lesson, Nazaré" quiet.
- "14:00" at the figure step, then "Francisco Almeida".
- "Vasco Reis keeps the slot free for someone else."
- Section "Money back", Radio Group card look:
  - Refund €120 to the card / Back in 3 to 5 days (checked).
  - Keep €120 as credit / For any lesson until June.
  - No refund / Inside 24 hours of the lesson.
- A Textarea field labelled "Reason, for Francisco", holding "The swell at Nazaré is over 4 m on Wednesday. Too big for a first private lesson."
- A Switch row, "Email Francisco" (on).
- Foot: Button ghost "Keep booking" and the Hold to Confirm piece in its destructive look, "Hold to cancel". Under them, quiet: "This cannot be undone. Francisco can book again."
- Long adds a section "Booking", a Description List: Instructor, Vasco Reis; Booked, Fri 27 Nov, by phone; Paid, €120, card ending 0417; Reference, MR-2077 (mono).
- Empty: Calendar icon, "No booking to cancel", "Pick a booking in the table first."
- Error is a cancel that failed, not the Error State. A destructive Alert at the top: "Not cancelled. The refund failed because the card has expired. Keep it as credit, or try again." The form stays, with the refund card marked invalid. The foot stays.

## 6. Two new states (copy exact)

### How they look
- **Saved:** the kind's Default view with a line at the top of the body: a success CheckCircle icon, "Saved" in medium, then the sentence below in quiet. Where a value changed, show the new value with the old one after it as "was" plus the old value struck through, in quiet. The foot becomes "Saved by you at 06:21" in quiet on the left, then Button ghost "Undo" and Button secondary "Edit" on the right. Where a kind's entry says it cannot be undone, there is no Undo.
- **Read only:** an info Alert at the top of the body with the sentence below. A lock icon and "Done" in quiet sits in the head, in place of the control. Inputs use the read-only look from Batch 36. The foot holds the one action given below, or no foot if none is given.

### Saved, per kind
- A: "Marta has the new time by email." Date shows Mon 30 Nov, 09:30, was 09:00.
- B: "The new phone number is on Marta's profile." Phone shows +351 912 448 099, was +351 912 448 031.
- E: "Marta has the new time by email." Time shows 09:30, was 09:00.
- G: "Capacity is now 10." The meter shows 6 of 10, was 8.
- I: "3 bookings moved to Sun 6 Dec. Each student has an email."
- L: "Luísa is Head coach at Sagres." Role shows Head coach, was Instructor.
- N: "Cancelled. €120 goes back to Francisco's card in 3 to 5 days." It cannot be undone: the foot is "Cancelled by you at 06:21" and Button secondary "Close".

### Read only, per kind
- A: "Past lessons are read only." Use the 30 Nov lesson marked Done. Add "How it went" with a read-only Rating of 5 and the quote "Miguel read the sea for us before we went in. By the third wave I was standing." Under it, quiet: "Marta Silva, Mon 30 Nov, 14:02". Foot: Button secondary "Book Marta again", full width.
- B: "Marta left Maré in October. Her history stays, read only." Foot: Button secondary "Restore Marta".
- E: "This lesson has started. Bookings lock at the start time." No foot.
- G: "Slots in the past are read only." Foot: Button secondary "Duplicate" with the Copy icon.
- L: "Admins are set by the owner. Ask Tomás Amaro to change this." No foot.
- M: "Miguel's week is set by the head office. Changes go through Ana Vieira." Foot: Button secondary "Message Ana".

### Kinds without these states
C, D, F, H, J and K have no Saved or Read only state, and M has no Saved state. In the block those options show a quiet line in the aside body: "Not used for this kind." In the review page they are an empty frame with the same line.

## 7. The review page
/blocks/right-panels/all shows:
- 14 rows, A to N, with 7 states each (A1 Default to A7 Read only).
- Each frame at its kind's default width and 760 tall, using the exported AppShellAsidePanel.
- One more row at the end, "Widths": A1 at 280, 360, 480 and 560.

It keeps Night by default and stays out of the nav and search, as before. Nothing may clip or scroll sideways at 280.

## Do NOT
- Do not copy numbers, classes, colours or corners from Rui's Figma frames. Only content and layout ideas come from them.
- Do not invent copy beyond this brief and Batch 35's. Do not add kinds or states beyond these.
- Do not change a piece that Parts 1 and 2 do not name.

## Checks
1. `npm run check:merge -- 3440` must be clean. Only right-panels baselines may move.
2. `grep -n right-panels scripts/check-rules.mjs` prints nothing.
3. Both pages load with no console errors, Day and Night. A Playwright script goes through all 14 kinds by 7 states, Day and Night, and checks:
   - each renders with the right head;
   - Empty and Error are centred vertically in the body (to within 4 px);
   - close, then show, works, and focus returns to the toggle;
   - the edge snaps to all four widths by drag and by arrow keys;
   - the width survives a reload;
   - ↑ and ↓ move the table row and the stepper count;
   - Esc closes the aside.
   Print the counts in the report.
4. The guardrail diff goes in the report: `git diff --stat batch-36 -- src/components/ui`, which must list only the pieces named in Parts 1 and 2, and `git diff --stat batch-36 -- src/app/globals.css`.
5. Shots into screenshots/batch37/shots, taken with the Batch 33 tools:
   - the block at 1920 by 1080, Day and Night, A1;
   - the block with the aside collapsed, and at 560;
   - the review page full height, Day and Night;
   - one row per kind in Night (a-row-night.png to n-row-night.png), plus widths-row-night.png;
   - each new piece look from its library demo, in one shot, Day.

## Report back
- Write docs/briefs/REPORT-batch37.md. Its first line is PASSED or FAILED.
- Then "For Rui to check": http://localhost:3440/blocks/right-panels and http://localhost:3440/blocks/right-panels/all, then one line per kind, and per new state and behaviour, on what to look at, with the shot names.
- Then "Pieces changed": one line each.
- Then "Gaps" (anything still not covered by a piece) and "Calls" (each with the option taken and the other).
- Keep it short and plain.
- Add one dated line at the top of CHANGELOG.md.
- Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch37/.
- Leave 3440 running.

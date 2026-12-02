# Batch 35: Right panels, built from real António pieces

## Goal
Rui looked at the right side panels the kit has today and found them stock and generic, not António. Claude then drew 55 panels in Figma, and they were not António either: they were drawn imitations, not the real pieces. This batch builds them for real, in code, from the pieces in src/components/ui, so every panel is António by construction. Eleven kinds of content, each in five states, in the docked aside of App Shell (Strip), plus one review page that shows all 55 side by side.

## The guardrail (it outranks every other line)
- No file under src/components/ui changes. `git diff --stat batch-34 -- src/components/ui` must print nothing, or the report's first line is FAILED.
- No token is added, removed or changed in globals.css.
- Only real pieces. Every visible part of a panel is a piece from src/components/ui used as it is (variants, sizes and props it already has). Layout between pieces may use plain flex, grid, gap and padding classes on the spacing scale, and text classes the theme has. Do not draw a piece by hand with divs and classes when a piece exists for it. Where no piece fits, build the smallest plain layout, and list it in the report under "Gaps": what was needed, what was used instead, which piece could take it.
- No arbitrary values in brackets (no `p-[13px]`, no `text-[11px]`, no colours in brackets). No inline colours. Night comes from the roles: never write a Night colour.
- Icons from src/components/icons.tsx only. If one is missing, use the nearest one there and list it under Gaps; do not add icons.
- The site shell (site-shell.tsx, site-nav.tsx, top-search.tsx) and the Foundations, Library and Motion pages do not change.

## How this runs
One headless session in the worktree /Volumes/Rui-Storage/Projects/Antonio-w35, branch batch-35, cut from batch-34. Never commit to main or any other batch branch. Port 3420 (Rui is reviewing Batch 34 on 3410: never touch 3410, the w31 worktree, the main folder or other ports). Build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it at the end and leave it running (`nohup npx next start -p 3420 > /tmp/w35-server.log 2>&1 < /dev/null &!`). Commit per part, plain messages, no AI attribution lines. Never merge, push or touch remotes. No em or en dashes anywhere. No new dependencies. Public copy has no personal pronouns.

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, globals.css, src/components/ui/app-shell.tsx (the Strip aside: head, body, foot, data-scrolled, below 1024 a Sheet), how Blocks are registered and staged (src/app/blocks/blocks.tsx, stage.tsx, [slug], src/components/blocks/*), and the library demos of every piece named in Part 2. Write in the report: the aside's exact classes, which pieces exist for each need in Part 2 (and their variants), and how a block's page and stage work.

## 1. The block
Add a block "Right panels" (slug `right-panels`) in src/components/blocks/right-panels.tsx, registered like the others.
- Its stage shows the real AppShell, Strip layout, at full stage size: the sidebar (Maré, nav rows: Overview, Bookings 104 active, Calendar, Students, Instructors, Payouts, Reports; Settings at the foot), a Bookings table in the content (the Data Table or Table piece, 12 rows, columns Student, Status, Instructor, Level, Date, Price; Marta Silva's row selected), and the `aside` prop filled with the chosen panel.
- Two controls above the stage pick what the aside shows: a Select of the eleven kinds (A Record details to K Logs) and a Segmented Control of the five states (Default, Loading, Empty, Error, Scrolled). Defaults: A, Default.
- The panels are data plus pieces: one module per kind is fine (src/components/blocks/right-panels/*.tsx), each exporting the five states as `{ title, control, children, foot }` for AppShell's aside.

## 2. The eleven kinds
For every kind: Default, Loading (Skeleton pieces shaped like that kind's content, the foot shown at half opacity or disabled), Empty (the Empty piece, unless the kind says otherwise), Error (the Error State piece, unless the kind says otherwise), Scrolled (the long content, scrolled down so the aside head shows its scrolled rule; in the block, the real scroll; in the review page, the same body scrolled by a set offset). Copy below is exact. Pieces named are the ones to use; read their demos first.

### A Record details, head "Booking", control: icon Button (ghost) with MoreHorizontal and aria-label "More"
Default: name "Marta Silva" (16 medium) with a Badge "Confirmed" (success tone if Badge has one, else its nearest), "BK-20931" in mono muted under it. A Description List: Lesson, Group, Beginner; Date, Mon 30 Nov, 09:00; Duration, 2 hours; Instructor, Avatar (sm) MC + Miguel Costa; Beach, Ribeira d'Ilhas; Board, 8'0 foam, number 14. Section "Payment" with a Badge "Paid": Description List: Price €45.00; Method, CreditCard icon + Visa ending 4242; Receipt, RC-4421 (mono) as a Link with ArrowUpRight. Section "Note from Marta": First lesson. Can swim, gets nervous in big waves, would like the inside group.
Long (Scrolled) adds: section "History" (3 events): 30 Nov, Checked in by Inês Carvalho; 28 Nov, Paid by card, €45.00; 27 Nov, Booked online. Section "Waiver": Signed, 28 Nov, 14:02; File, Attachment waiver-marta-silva.pdf, 184 KB.
Foot: Button secondary "Message", Button "Check in", equal widths.
Empty: Inbox icon, "No booking selected", "Pick a row in the table to see the booking here." Error: "Could not load BK-20931", "The booking service did not answer in time. Nothing was changed.", code "Request 7f3a92c1", Button "Try again" with RefreshCw.

### B Person, head "Student", control: Segmented Control (sm) Overview, Lessons, Notes
Default: Avatar (lg) MS, "Marta Silva" (16 medium), marta.silva@mail.pt muted. Three figures in one row: Lessons 12, Level Improver, Since Mar 2025 (Stat Card if it reads right at this width, else a Description List laid out in three columns; say which). Section "Contact": Phone +351 912 448 031 (mono); Lives in, MapPin + Ericeira; Group, Saturday mornings; Emergency, João Silva, +351 913 220 114. Section "Upcoming" (2 lessons), as Item rows: Sat 5 Dec, 10:30 / Group, Improver, with Ana Vieira / Badge Confirmed; Sat 12 Dec, 10:30 / same / Badge Pending.
Long adds section "Past" (10 lessons): Sat 28 Nov, Attended; Sat 21 Nov, Attended; Sat 14 Nov, No show (destructive tone); Sat 7 Nov, Attended (all Group, Beginner, with Miguel Costa except 14 Nov with Vasco Reis).
Foot: Button secondary "Message" with Message icon, Button "New booking".
Empty: User icon, "No student selected", "Pick a student to see their lessons and how to reach them." Error: "Could not load Marta Silva", "The student list is offline for a moment. The table still works.", "Request 2c81e0f4", Try again.

### C Activity timeline, head "Activity", control: Segmented Control All, Changes, Payments
Use the Timeline piece (TimelineGroup per day, TimelineItem, TimelineMark, TimelineTitle, TimelineTime). Status Dot for the mark colour where the piece takes one.
Today: Ana Vieira changed the instructor, 10:12, with the change shown as "Miguel Costa" then ChevronRight then "Ana Vieira" on a muted inset; Marta Silva paid €45.00 by card, 09:58 (success); Inês Carvalho checked Marta in at the beach, 09:41. Yesterday: Reminder sent by email to Marta, 18:23; Marta Silva booked Group, Beginner, 18:22, small line "From the website, on a phone".
Long adds: Tomás Amaro added a note for the instructor, 18:30, quoted "Nervous in big waves, keep her on the inside."; Waiver signed by Marta Silva, 14:02, with an Attachment; Fri 27 Nov: Marta Silva created an account, 21:10; Marta Silva asked about a beginner lesson, 20:54, "By WhatsApp".
No foot. Empty: History icon, "No activity yet", "Changes, payments and check ins on this booking show here as they happen." Error: "Could not load activity", "The rest of the booking is fine. Activity loads on its own.", "Request 91b07d3e".

### D Comments, head "Comments", control: Segmented Control Open, Resolved
Use Message pieces (MessageGroup, Message, MessageAvatar, MessageHeader, MessageContent) and Attachment. Foot: the Prompt Box piece, placeholder "Write a note for the team", with attach and send.
Default: Inês Carvalho, 09:12: "Marta asked for the inside group. @Miguel can she stay near the channel for the first hour?" (the mention in cobalt if the theme has a cobalt text role; else plain, and list it). Miguel Costa, 09:20: "Yes. She starts in the white water with the beginners, then we see." Tomás Amaro, 10:02: "Waiver is signed, attached for the file." with Attachment waiver-marta-silva.pdf, 184 KB.
Long adds above them: Ana Vieira, Fri 18:40: "Second booking from this family this month. Worth offering the five lesson pack."; Tomás Amaro, Fri 19:02: "Sent her the pack price by email."; then a Separator with label "Resolved by Ana Vieira, Fri 19:10".
Empty keeps the Prompt Box foot (placeholder "Write the first note"): Message icon, "No comments yet", "Notes for the team stay here. Students never see them." Error: "Could not load comments", "Nothing was lost. Comments load again once the connection is back.", "Request 44de1a70".

### E Edit form, head "Edit booking", control: icon Button ghost Close, aria-label "Close"
Field pieces with labels: Student (Input) Marta Silva; Lesson (Select) Group, Beginner; Date (the date piece the kit has) Mon 30 Nov 2026; Time (Select) 09:00 and Length (Select) 2 hours side by side; Instructor (Select) Ana Vieira; Board (Select) 8'0 foam; Note for the instructor (Textarea) "First lesson. Can swim, gets nervous in big waves." with description "Shown to the instructor on the day."; a Switch field "Send a confirmation", description "By email, once saved", on. Groups 24 apart, fields 12, label to control as Field does it.
Long adds Price (Input) €45.00 and Paid by (Select) Card.
Foot right aligned: Button ghost "Cancel", Button "Save".
Empty: Pencil icon, "Nothing to edit", "Pick a booking in the table, then press Edit." Error is a save that failed, not the Error State: an Alert (destructive) at the top: "Not saved. Ana Vieira already teaches at 09:00 on Mon 30 Nov. Pick another time or instructor." then the form with Time and Instructor invalid (aria-invalid) and their Field errors "Taken at 09:00" and "Teaches Group, Improver at 09:00."; the foot stays.

### F Filters, head "Filters", control: Button ghost "Reset"
Section Status: Checkboxes with counts (mono, muted): Confirmed 82 on, Pending 14 on, Cancelled 8 off. Section Level: Toggle Group (multiple) Beginner (on), Improver, Private, Kids. Section Instructor, "2 of 6" on the right: Search Input "Search instructors", then Checkboxes: Miguel Costa 31 on, Ana Vieira 27 on, Vasco Reis 18, João Freitas 12, Pedro Matos 9. Section Date: two date fields 1 Dec to 31 Dec. Section Price, "€30 to €90": the Range Slider piece, 0 to 150.
Long adds Luísa Brito 7 to the instructors and a section Payment with a Switch "Only unpaid bookings".
Foot: Button "Show 96 bookings", full width.
Empty is a search with no match: the panel as default, the instructor search holding "Rita", the checkbox list replaced by "No instructor called Rita. Check the spelling, or clear the search to see all six." and a Button ghost "Clear search". Error is counts that did not load: an Alert (warning tone if it has one) "Counts did not load. Filters still work; the number shows once you apply them.", the panel without counts, foot "Show bookings".

### G Inspector, head "Slot", control: icon Button ghost MoreHorizontal
"Sat 5 Dec, 10:30" (16 medium), "Group lesson, Improver, 2 hours" muted. Section Capacity, "6 of 8" in mono: the Meter piece (or Progress; say which), then "2 places left, 1 on the wait list" small muted. Section Properties, Description List: ID slot_7f3a92 (mono) with a Copy Button; Created 28 Nov 2026, 14:02 (mono); Updated 2 Dec 2026, 06:10 (mono); Source, RefreshCw + Calendar sync; Beach, Ribeira d'Ilhas; Instructor, Avatar AV + Ana Vieira. Section Tags: Badges Improver, Morning, Board included, and New (the kit's New mark if there is one).
Long adds section "Raw record": a Code Block of { "id": "slot_7f3a92", "starts": "2026-12-05T10:30", "length": 120, "level": "improver", "capacity": 8, "taken": 6, "waitlist": 1, "instructor": "ana.vieira", "beach": "ribeira-dilhas" }.
Foot: Button secondary "Duplicate" with Copy icon, Button "Edit slot".
Empty: Eye icon, "Nothing selected", "Select a slot in the calendar to see everything about it here." Error: "Could not load slot_7f3a92", "The slot may have been deleted a moment ago. Refresh the calendar to check.", "Request 0d5c3b19".

### H File preview, head "Waiver", control: icon Button ghost ExternalLink, aria-label "Open in a new tab"
A page preview on the popover surface with its border and corner (the paper look the kit uses for paper; reuse the class pattern of a piece that has it): "Maré Surf School" small muted, "Liability waiver and photo consent" medium, nine Skeleton lines as the text, and at the bottom "Marta Silva" over a rule and "Signed digitally, 28 Nov 2026" in mono. Under it: "Page 1 of 2" and a next page icon Button (or the Pagination piece if it fits). Description List: File waiver-marta-silva.pdf (mono); Size 184 KB, 2 pages; Signed 28 Nov 2026, 14:02 (mono); By, Avatar MS + Marta Silva.
Long adds section "Versions" as Item rows: Version 2, signed / 28 Nov, 14:02, by Marta Silva / Badge Current; Version 1, sent / 27 Nov, 21:15, by email.
Foot: Button secondary "Copy link" with Link icon, Button "Download".
Empty: FileText icon, "No waiver yet", "Marta has not signed the waiver. Lessons need one before the first session.", Button "Send the waiver" with Mail. Error: the file is fine, the preview is not: "Could not show the preview", "The file is fine. Download it to open it in another app.", code "waiver-marta-silva.pdf, 184 KB", Button "Download".

### I Multi-select, head "3 selected", control: Button ghost "Clear"
Item rows, each with a checked Checkbox, name and meta, Badge: Marta Silva / Sat 5 Dec, 10:30, Group / Confirmed; Leonor Santos / Sat 5 Dec, 10:30, Group / Pending; Duarte Nunes / Sat 5 Dec, 12:30, Private / Confirmed. Section "Together", Description List: Total €135.00; Paid 2 of 3; Instructors Ana Vieira, Miguel Costa; Day Sat 5 Dec. Section "Actions", Item rows as buttons, icon, label, ChevronRight: Change instructor (User), Move to another day (Calendar), Send a reminder (Mail), Export as CSV (Download); then apart, after a Separator, "Cancel 3 bookings" (Trash) in destructive.
Long adds actions Add a tag (Tag) and Leave the same comment on all (Message).
Foot: Button "Check in 3", full width.
Empty: Check icon, "No rows selected", "Tick rows in the table to act on several at once." Error is a bulk action that half failed: Alert (destructive) "2 of 3 reminders sent. Leonor Santos has no email on file.", the three rows with Badges Sent, Failed (destructive), Sent and meta "Reminder sent, 06:31" / "No email on file", section "Next": "Add an email to Leonor's profile, or send the reminder by text instead."; foot Button secondary "Send by text", Button "Done".

### J Analytics, head "Revenue", control: Segmented Control Month, Week
"November" small muted, "€12,480" at the Figure size with "+8% on October" in the success ink, then a bar Chart of the 30 days of November (the Chart piece), one day highlighted, its label above: "Sat 28 Nov, €890"; axis 1 Nov, 15 Nov, 30 Nov. Section "By lesson": three Meter rows: Group €6,840 55%; Private €3,960 32%; Rental €1,680 13%. Four Stat Cards (two by two, or the kit's compact variant): Lessons 214 +12; Fill rate 82% +4; Average group 5.4; Cancelled 3% -1.
Long adds section "By instructor", November: Ana Vieira €3,120; Miguel Costa €2,960; Vasco Reis €2,180; João Freitas €1,540, each with an Avatar.
Foot: Button secondary "Open the report" with ArrowUpRight, full width.
Empty: BarChart icon, "No paid bookings in November", "Pick another month, or check that card payments are connected.", Button "Pick a month" with Calendar. Error: "Could not load revenue", "Payments are still syncing. Figures come back in a minute.", "Request 6e2fa011".

### K Logs, head "Logs", control: Segmented Control Live, Paused
Toolbar: Search Input "Filter logs" and a Select "All levels". Lines, all mono: time, level, source, message. INFO in muted, WARN in the warning ink, ERROR in the destructive ink (a Status Dot beside the level is fine). Lines: 06:21:04 INFO api POST /bookings 201 in 182 ms; 06:21:02 INFO sync Calendar sync, 14 slots, no changes; 06:20:57 WARN mail Reminder for BK-20934 not sent: no email on file; 06:20:41 ERROR pay Card declined for BK-20934, opened in place with a Code Block { "code": "card_declined", "booking": "BK-20934", "amount": 4500, "attempt": 2 }; 06:20:40 INFO pay POST /payments 402 in 611 ms; 06:19:58 INFO api GET /slots?day=2026-12-05 200 in 41 ms; 06:19:12 INFO auth Inês Carvalho signed in.
Long adds: 06:18:40 INFO sync Tide table updated for Ericeira; 06:18:02 WARN api Slow query on /bookings, 1.2 s; 06:17:30 INFO api GET /instructors 200 in 22 ms; 06:16:55 INFO mail Daily summary sent to 3 staff.
Foot: "Streaming, 1,284 lines today" small quiet on the left, Button ghost "Download" with Download icon on the right.
Empty: Terminal icon, "Nothing logged in this range", "Nothing between 06:00 and 06:21 matches. Widen the range or clear the filter.", Button "Clear filter" with Close. Error: "Log stream disconnected", "Reconnecting in 10 seconds. Lines logged meanwhile are kept and arrive in order.", "Closed 1006, after 41 min", Button "Reconnect now" with RefreshCw.

## 3. The review page
A page at /blocks/right-panels/all, for review only, full window width (not capped at the page width), Night by default with the theme toggle working. One row per kind, A to K, a heading per row ("A   Record details"), and the five states side by side, each labelled in mono ("A1 Default" to "A5 Scrolled"), each 360 wide and 760 tall, rendered with the same head, body and foot classes as App Shell's aside (App Shell does not export its aside parts: make one local frame that copies its classes exactly, and list this under Gaps as a candidate export). The page scrolls sideways below 2000 wide; that is fine for review. Keep it out of the nav and the search index.

## Do NOT
- Do not change a piece, a token, the shell or another page to make a panel look right. Note it under Gaps.
- Do not use the Figma look Claude drew on 2 Dec. It was wrong. Take only the copy and the kinds from this brief.
- Do not invent copy. Do not add kinds or states.
- Do not let a panel scroll sideways or clip text at 360.

## Checks
1. `npm run check:merge -- 3420` clean. No block baseline other than a new one for right-panels may move; if one does, find out why and undo it.
2. /blocks/right-panels and /blocks/right-panels/all load with no console errors, Day and Night. Every Select and Segmented choice in the block renders.
3. The guardrail diff, printed in the report.
4. Shots into screenshots/batch35/shots with the Batch 33 tools: the block at 1920 by 1080, Day and Night, A1; the review page full height at 2000 wide, Day and Night; each kind's row cropped, Night (11 shots, a-row-night.png to k-row-night.png).
5. A count, printed in the report: for each panel, the pieces it uses (by import) and any local markup that is not a piece.

## Report back
docs/briefs/REPORT-batch35.md. First line PASSED or FAILED. Then "For Rui to check": http://localhost:3420/blocks/right-panels and http://localhost:3420/blocks/right-panels/all, then one line per kind on what to look at, with the shot names. Then "Gaps" (needs no piece covers, what was used instead, the piece that could take it). Then "Calls" (each with the option taken and the other). Short and plain. One dated line at the top of CHANGELOG.md. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch35/. Leave 3420 running.

# Ideas: Batch 24, missing blocks and component ideas

Report only. Pick by letter. Blocks are A to S, components T to AC. Effort: S is a day or less, M two or three days, L a week or more (including the Library entry, demo, miniature, Day and Night, phone, keyboard path and baselines).

Weighted to operations tools (bookings, property, healthcare, offices), still told in the Maré world.

Note on Part 3: claude/STATUS.md does not exist in this worktree or the main folder, and I found no list that defines G4 to G7, H1, H3, H4, H14 to H17, H19 or H21 (searched every doc and brief). Link Preview is left out. If any idea below matches one of those ids, strike it.

---

## Part 2. Missing blocks

What António has today: Sign in, Settings, Table with filters, Dashboard header, Empty states (app); Site nav, Footer, Section header, FAQ, Feature grid, Steps, Pricing (site). So an app can show a list, but not the thing a row opens, not a day's schedule, and not a slot to book.

| | Block | What it is | Pieces it uses | Missing pieces | Effort |
|---|---|---|---|---|---|
| **A** | Booking slots | Pick a day, see the times with places left, hold one. A Maré lesson; a clinic appointment; a meeting room. | Calendar, Segmented Control (morning, afternoon), Badge, Meter, Button, Card, Toast | Slot picker (T) | M |
| **B** | Day schedule | One day across people or rooms: instructors down the side, hours across, lessons as blocks, a line for now. A rota, a room board, a clinic's chairs. | Page Header, Date Picker, Segmented Control (day, week), Popover, Avatar, Status Dot | Schedule grid (U) | L |
| **C** | Record detail | What a row opens as a full page: a booking (or a unit, a patient, a desk). Breadcrumb, title, status, key facts, activity, notes, actions. | Page Header with Breadcrumb, Description List, Timeline, Tabs, Badge, Status Dot, Button, Hold to Confirm, Textarea | Status flow (AC), nice to have | M |
| **D** | Invoice or order detail | A payout or an invoice: who, when, line items, subtotal, VAT, total, paid or due, download. | Page Header, Description List, Table, Badge, Button, Copy Button | Totals rows (Y) | M |
| **E** | Request queue | An inbox of things to decide: a list on the left (refund requests, maintenance tickets, leave), the open one on the right with Approve and Decline. | Split View, Item, Badge, Status Dot, Description List, Message, Button, Filter Bar, Empty | none | M |
| **F** | Intake form | A form in steps with a summary at the end: a student's details and level, a tenant's application, a patient's history. Saves as it goes. | Stepper, Field, Input Group, Radio Group, Checkbox, Questionnaire, Date Picker, Action Bar, Description List | Signature field (AB), phone field (Z) | M |
| **G** | Activity feed | Everything that happened to a school, grouped by day, with a filter. | Timeline, Avatar, Status Dot, Segmented Control, Empty, Button | none | S |
| **H** | Notifications list | The bell's full page: unread first, Mark all read, each item opens its record. | Item, Avatar, Status Dot, Tabs, Button, Empty, Page Header | none | S |
| **I** | Onboarding checklist | A new school's first steps (add instructors, open slots, connect payouts), progress on top, each step one action. | Card, Progress, Item, Button, Badge | Checklist item (W) | S |
| **J** | Profile header | The top of a person's or a place's page: avatar, name, role or address, status, two actions, tabs under. | Avatar, Page Header, Badge, Status Dot, Tabs, Button, Description List | none | S |
| **K** | File upload area | Documents on a record: drop, progress, the list with type and size, remove. Certificates, leases, referrals. | File Upload, Attachment, Progress, Empty, Button | none | S |
| **L** | Board column | Kanban: columns by status, cards with who and when, drag between columns. Maintenance jobs, leads, cleaning. | Card, Badge, Avatar Group, Scroll Area, Button | Board (X) | L |
| **M** | Error pages | Not found, something broke, no access, offline: one screen each, the brand, one line, the way back. | Error State, Empty, Brand Mark, Button, Link | none | S |
| **N** | Contact form | Name, email, topic, message, send; the sent state. | Field, Input Group, Select, Textarea, Button, Toast | none | S |
| **O** | Call to action band | The last push on a site's page: one line, one or two actions, on its own band. | Page Header (centre), Button | Section band (AA) | S |
| **P** | Testimonial | One or three quotes with name, role and a picture. | Card, Avatar, Text, Rating | a quote look in Text, small | S |
| **Q** | Team grid | Instructors or staff: picture, name, role, languages. | Card, Avatar, Text, Badge | none | S |
| **R** | Changelog list | Releases by date with New and Fixed tags. | Timeline, Badge, Text, Separator | none | S |
| **S** | Search results page | The full page after the command palette: results grouped by kind (bookings, students, schools) with counts, keyboard hints. | Search Input, Tabs, Item, Kbd, Badge, Empty | none | S |

Not listed: a logo row. A logo row means outside brands, which the copy rules keep off the surface; Maré's own schools as Brand Marks would be a weak block.

### Top 6 blocks
1. **C Record detail** (Claude's pick). Every operations tool is a list and the record a row opens; António has the list (Table with filters) and no record. It uses ten existing pieces, needs nothing new, and is the best test of the Patterns rules.
2. **A Booking slots.** The core moment of Maré and of every bookings product Rui thinks in; it also brings the one missing piece every bookings app needs (T).
3. **E Request queue.** Approvals are half of operations work; Split View already exists and has no block showing it.
4. **B Day schedule.** The screen operations people keep open all day (rota, rooms, chairs). Large, but nothing else answers "who is where at 10:00".
5. **F Intake form.** Healthcare and property both start with a long form; steps, save as you go and a summary are where most forms go wrong.
6. **M Error pages.** Small, needed by every app and site on day one, and right now a broken page in an António app has no designed answer.

---

## Part 3. Component ideas

Gaps in the 110 pieces, given the blocks above and typical operations apps. Checked against what exists: Avatar already has groups, Calendar and Date Picker do ranges, Time Picker and Date Time Picker exist, Timeline is the activity feed, Item, Attachment, File Upload, Split View, Meter and Questionnaire exist.

| | Piece | What it is | Why António needs it | First used by | Effort |
|---|---|---|---|---|---|
| **T** | Slot picker | A grid of times for a day, each a button with places left; full and waitlist states; keyboard by arrow. | Every booking product chooses a time; Time Picker picks any time, not an offered one. | A Booking slots | M |
| **U** | Schedule grid | People or rooms down the side, hours across, events placed by time, a now line, scroll to now. | A rota, a room board, a clinic's day. Nothing in António lays things out on time. | B Day schedule | L |
| **V** | Provider button | A full-width outline Button with a provider's mark: company sign on, and the big two. | Sign in asks for it. Needs Rui's word on naming outside brands on this one surface. | Sign in | S |
| **W** | Checklist item | A task row: done mark, title, owner, due, one action; done rows fold away. | Onboarding, handover and opening and closing checklists in every operations team. | I Onboarding checklist | S |
| **X** | Board | Columns by status, cards dragged between them by pointer and by keyboard, counts per column. | Maintenance jobs, leads, cleaning rounds. Drag with a keyboard path is the hard part. | L Board column | L |
| **Y** | Totals rows | The end of a list of money: subtotal, VAT, discount, total, the total at the figure step, figures on one edge. | Invoices, payouts, orders; Table and Description List each get it nearly right. | D Invoice detail | S |
| **Z** | Phone and address fields | A phone field with a country code, an address in its proper parts, both in the label inside look. | Every intake and contact form. | F Intake form | M |
| **AA** | Section band | A full-width band for a site section, quiet fill or rule, one padding token. | The block rules forbid one-off fills, so a CTA band needs a piece. It would also carry Patterns 6, one section rhythm. | O Call to action band | S |
| **AB** | Signature field | Sign with a finger or pointer, clear, typed name as a fallback. | Consent forms, check in, deliveries, lease sign off. | F Intake form | M |
| **AC** | Status flow | A status shown as its lifecycle (Requested, Confirmed, Done) with only the allowed next steps offered, each change logged. | A record's status is the centre of every operations screen; today it is a Badge with no idea of what comes next. | C Record detail, E Request queue | M |

### Top 6 components
1. **T Slot picker** (Claude's pick). The one piece every bookings app needs and António cannot fake with what it has; it unlocks block A, Maré's own core moment.
2. **AC Status flow.** Turns record pages and queues (C, E) from data into work.
3. **Y Totals rows.** Small, and invoices, payouts and orders all need it.
4. **W Checklist item.** Small, operations teams live in checklists.
5. **U Schedule grid.** The largest, and the one that would set António apart from other kits for operations tools.
6. **AA Section band.** Small; it lets site blocks have bands without breaking the block rules and sets the one section rhythm the audit asks for.

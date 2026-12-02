PASSED

# Batch 36: Foundations fixes from Rui's review, and the ten calls

Branch batch-36, on batch-35. Site running on http://localhost:3430 (built on a cleared .next).

## For Rui to check
Shots are in screenshots/batch36/shots (full height at 1920 unless the name says 390).

1. http://localhost:3430/foundations/type: Page title is now 13 medium on 16, Figure 16 on 20, and Reading (13 on 20) is its own row with its own rule (rule 2). Rows are now in size order. The bookings card in "In a real piece" shows the new title and figures. Shots: type-1920-day, type-1920-night.
2. http://localhost:3430/foundations/corners: Nesting now leads with a real Menubar, tags read from the page: 6 outer, 4 inner, 3 padding; the caption says it is 1 off the sum. The menu (12 = 6 + 6) is second, the pinch and the card follow, two a row. Shots: corners-1920-day, corners-1920-night.
3. http://localhost:3430/blocks/pricing (and FAQ, Feature grid, Section header, Steps, Sign in): their section titles are Page Header's title, so they are 13 now. Layouts hold at 1440 and 390; see "Needs Rui". Shot: form-sign-in-390-day.
4. http://localhost:3430/foundations/spacing: 32 and 48 in the scale (13 steps, one row at 1920); the Vertical rhythm caption no longer says the legend breaks it (Legend to its fields reads 16). Shot: spacing-1920-day.
5. Any page with redlines (Corners, Size, Spacing, Layout, Focus): tags are 10. Shots: corners-1920-day, spacing-1920-day.
6. http://localhost:3430/foundations/states: the Read-only column is Input's and Select's own look now (muted fill, no edge); the "How each state is made" row says so. Shot: states-1920-night.
7. http://localhost:3430/foundations/marks: disabled Checkbox and Radio fade; the caption now reads "Disabled is 50%." Shot: marks-1920-night.
8. http://localhost:3430/library/radio-group, "With a legend": 16 from the legend block to the radios. No form block uses FieldLegend, so none moved. Shots: form-radio-group-390-day, form-settings-390-day, form-sign-in-390-day.
9. http://localhost:3430/foundations/day-and-night: the surf photo in the card (Day and Night halves) and in the "Photos keep their colour" avatar. The card's avatar is now plain initials, TA. Shot: day-and-night-1920-day.

## Checks
1. `npm run check:merge -- 3430` on a cleared .next: "check-rules: 349 files clean (35 allowlisted)", build clean, type check clean, "check:blocks: 92 shots match their baselines", "all clean". The first run failed on 6 blocks, all from Part 1 (section title 20 to 13, everything under it moves up): sign-in, section-header, faq, feature-grid, steps, pricing, 48 shots. Only those were updated. Right panels did not move. Dashboard header did not move (its tabs do not use the changed figure class).
2. Routes (screenshots/batch36/shots/routes.txt): 560 loads (280 addresses, Day and Night), every one 200, no console errors, so all twelve Foundations pages included. Unknown addresses 404. shots.txt: the shot pages, 0 errors, no sideways scroll.
3. Guardrail:
   - `git diff --stat batch-35 -- src/components/ui`: checkbox.tsx 2, field.tsx 4, input.tsx 3, page-header.tsx 2, radio-group.tsx 2, select.tsx 3, stat-card.tsx 2, text.tsx 13. page-header.tsx and stat-card.tsx are outside the brief's list: they are where the page title and the figure live (Part 1 says change them where they are defined so every page title follows). One class each, now reading the tokens.
   - `git diff --stat batch-35 -- src/app/globals.css`: 16 insertions, four new steps in the type @theme block (page title, figure, reading, tag). No value changed.
   - site-shell.tsx, site-nav.tsx, top-search.tsx, right-panels.tsx: no change.
4. Shots: screenshots/batch36/shots, taken with screenshots/batch36/tools/shots.mjs (the Batch 33 and 34 approach: window grown to the panel's scroll).

## What each change touches (recon)
- Part 1: page title was `text-xl` in page-header.tsx (20), figure `text-2xl` in text.tsx and stat-card.tsx (24). New tokens --text-page-title (13/16) and --text-figure (16/20); the three classes now read them. type-values.ts reads them for the Type page.
- Call 1: --text-reading (13/20), Text variant reading; page-parts.tsx PageHead intro and Lead, and Corners' Nesting captions use it.
- Part 2: corners-page.tsx, corners-menu.tsx (a real Menubar), corners-values.ts (reads menubar.tsx).
- Call 2: spacing-values.ts (two steps), spacing-demo.tsx (13 columns), CLAUDE.md.
- Call 3: --text-tag (10/14) and the Tag in page-marks.tsx.
- Calls 5 to 7: field.tsx, checkbox.tsx, radio-group.tsx, input.tsx, select.tsx; states-page.tsx and states-values.ts.
- Call 9: focus-page, states-page, type-page, corners-page, day-and-night-page.
- Call 10: day-and-night-page.tsx, public/foundations/surf-silas-baisch.jpg.
- Marks: Updated for Page Header, Stat Card, Text, Field, Checkbox, Radio Group, Input, Select, the six moved blocks and Dashboard header, and Type, Corners, Spacing, States, Marks, Day and Night, Size, Focus (Layout keeps its New); the earlier Updated entries for those cleared.

## Part 1: where the new sizes land
Every Page Header page title in the kit is 13 now: the Library's Page Header demos, App Shell's section demo, and the six marketing blocks above. Every Text figure and Stat Card value is 16. No layout broke at 1920 or 390, Day or Night, so no class fixes were needed: rows that held a 24 figure (Stat Card, the Type page's stat cards) only got shorter. Not changed, but the same steps would apply: Inline Edit's title look (text-xl), Error State's page size title (text-xl), the landing's "António UI" (text-xl).

## Call 1: where else Reading would apply
Not swept in this batch: Field Description and Card Description when they wrap, FAQ answers, Feature grid and Steps descriptions, Empty and Error State lines, Page Header Description on two lines; on Foundations, the Do and don't captions, Rules and In the code items and side list rows (all already 13 on 20 by local classes).

## Calls
Each: the option taken, then the other.
- Part 1, where the steps live: new named tokens, Page Header and Stat Card pointed at them / overriding Tailwind's text-xl and text-2xl (would also shrink the landing title, Inline Edit and the demos).
- Part 1, page title tracking: dropped (body has none) / kept tight at 13.
- Part 2: no piece is exactly 6, 2 and 4. Closest is Menubar: outer 6 (rounded-lg), padding 3 (p-0.75, inside its 1px border), inner 4 (rounded-sm). Segmented Control is 6, 2, 6 and Tabs 6, 3, 6, the pinch case. Making Menubar 6, 2, 4 needs p-0.75 to p-0.5 on the bar and, to keep the bar 28 tall with the trigger filling it, py-0.5 to py-0.75 on the trigger: two classes, not one. Not changed. The menu (12 = 6 + 6) stays second so the facts row "outer = inner + pad" stays true for an example shown / Menubar alone, where the rule is 1 off.
- Call 1: Reading as a token and Text variant, on PageHead intro, Lead and Corners' Nesting captions / every Foundations paragraph.
- Call 2: jobs for the new steps from the code's uses: 32 "Form part to part" (Form, Sign in, Dashboard header, App Shell's padding), 48 "Column to column" (Sign in's two columns, Message Scroller, App Shell) / other wording. CLAUDE.md had no spacing rule, so one is added naming the full scale.
- Call 3: every Tag is 10, including the Focus step notes, Layout's region labels and Day and Night's caption tag, since they are one piece / only the corner, size and gap tags (two tag sizes).
- Call 5: a Field Description right under a legend keeps sitting under it (its pull up grew with the margin) / it moves 16 away too.
- Call 7: the read-only look only on a standalone Input, not one inside an Input Group (a read-only Password Input would get a fill inside its box) / every Input. Focus brings the edge back with the ring / ring only.
- Call 9: Type's bookings table keeps its three guests; the Truncation demo keeps "Margarida Sousa Albuquerque de Vasconcelos" because it needs a long name to cut / Tomás Amaro there too (nothing would truncate).
- Call 10: no sea or surf photo in the repo (only the two stylised mountain pictures in public/landing), so one from Unsplash: https://unsplash.com/photos/L78RstAZuTY, by Silas Baisch, Unsplash License (free, not Unsplash+). Cropped to a 1200 by 405 band around the surfer and the wave, saved as public/foundations/surf-silas-baisch.jpg. The page imports it rather than using its path, because the site's proxy answers every /foundations/<name> that is not a page with not found / loosening the proxy. The card's avatar is plain initials now, the In Night avatar shows the photo / the photo in both avatars.
- Type page row order: by size / the old order by job.

## Needs Rui
- The six marketing blocks' section titles (FAQ, Feature grid, Pricing, Section header, Steps) and Sign in's headline are Page Header's title, so they went to 13 with every other page title. If they should stay larger, they could take Page Header's size "heading" (18): a block change, your call.
- The photo credit is only in this report and a code comment. CREDITS.md and /credits do not list it (the Unsplash License does not ask for it); say if it should go there.

# Batch 36: Foundations fixes from Rui's review, and the ten calls

## Goal
Rui reviewed the twelve Foundations pages of Batch 34 live and marked ten Good and two "Small fixes" (Type and Corners). He then agreed to all ten open calls, each as Claude picked it. This batch makes those changes and nothing else.

## How this runs
One headless session in the worktree /Volumes/Rui-Storage/Projects/Antonio-w36, branch batch-36, cut from batch-35 (it holds 32 to 35). Never commit to main or another batch branch. Port 3430. Never touch 3410 or 3420, the w31 or w35 worktrees, the main folder, or other ports. Build on a cleared `.next` with `NODE_OPTIONS=--dns-result-order=ipv4first`, start it at the end and leave it running (`nohup npx next start -p 3430 > /tmp/w36-server.log 2>&1 < /dev/null &!`). Commit per part, plain messages, no AI attribution lines (no Co-Authored-By, no session links, no "Generated with"). Never merge, push or touch remotes. No em or en dashes anywhere. No new dependencies. Public copy has no personal pronouns.

## Guardrail
- Piece changes are allowed only where a part below names the piece. Every other file under src/components/ui stays as it is.
- Token changes are allowed only where Part 1 names them.
- The site shell (site-shell.tsx, site-nav.tsx, top-search.tsx) does not change.
- No arbitrary values in brackets, no inline colours. Icons from src/components/icons.tsx only.
- The Right panels block (src/components/blocks/right-panels.tsx) is not touched in this batch; Batch 37 reworks it. If a change here moves its baselines, that is expected: say so in the report, and update those baselines only.

## 0. Recon (read only)
Read CLAUDE.md, CHANGELOG.md, docs/briefs/REPORT-batch34.md, globals.css (the type steps), src/app/foundations/* (type-page, type-values, corners-page, corners-menu, corners-values, spacing-page, spacing-values, states-page, marks-page, day-and-night-page, page-parts, page-marks), field.tsx, checkbox.tsx, radio-group.tsx, input.tsx, select.tsx, text.tsx. Write in the report what each change touches before making it.

## 1. Type (Rui's note: "Page title to match body at 13, but in medium weight. Figure size to drop to 16 as a jump from 13 to 24 is too large.")
- The page title step becomes 13 px, medium weight, the body's line height. Change it at the token or Text variant that defines page titles, so every page title in the kit follows, not only the Type page.
- The figure step (the step for big numbers, today 24) becomes 16 px. Same: at its token or variant. Line height to suit 16 (20 or the scale's nearest step).
- Display and display large are not part of this; leave them.
- Then look at every page and block that used either step at 1920 and 390, Day and Night. Where the new sizes break a layout (a row that relied on a 24 high figure, a title that now sits under its own subtitle's weight), fix the layout with classes, not by bringing the old size back. List each place in the report.
- The Type page's scale, specimens and rules read the new values from the code (the page already reads facts at build time; keep it that way).

## 2. Corners (Rui's note: "while your math is correct, in a real piece it is more likely to have the outer ring at 6 and the inner ring at 4 with a gap of 2, not 12 = 6 + 6.")
- The Nesting figure must show a real piece whose real values are outer 6, gap 2, inner 4. Find it in src/components/ui: the Segmented Control, Toggle Group, Tabs list or a Button Group are the likely ones. Read their actual radius and padding classes.
- If one has exactly 6, 2 and 4: rebuild the Nesting figure on that piece, its corner tags reading the real values as they do now. The menu example moves to second place or goes, whichever reads cleaner.
- If none has exactly 6, 2 and 4: show the closest real one, and write under Calls which piece and what its numbers are, with the one class change that would make it 6, 2 and 4. Do not change the piece in this batch.
- The rules row "Nesting: outer = inner + pad" stays true for the example shown.

## 3. The ten calls (Rui agreed to every pick)
1. 13 on 20 is a named reading step for text of two lines or more: add it as a type token (same naming pattern as the other steps) and a Text variant "reading". Show it on the Type page as its own step with its rule ("for text of two lines or more"). Use it on the Foundations pages' intro and caption paragraphs that run to two lines or more. Do not sweep the rest of the site in this batch; list where else it would apply.
2. 32 and 48 join the spacing scale: the Spacing page shows them as steps like the others, with where the code already uses them (read from the code). Update the spacing rule in CLAUDE.md to name them.
3. Redline tags on Foundations pages go to 10 px (the corner, size and gap tags; tags only, nothing else). If 10 px needs a token, add one named for it (tag) and use it only on tags.
4. The Code button on Foundations pages stays dropped. Nothing to do.
5. FieldLegend: its gap to the fields goes from 6 to 16 (field.tsx). Check every form block at 1920 and 390.
6. Disabled Checkbox and Radio fade to 50% (checkbox.tsx, radio-group.tsx), as the other disabled controls do. The Marks page shows it.
7. Read-only look for Input and Select: muted fill, no edge (input.tsx, select.tsx; the trigger only). Focus still shows its ring. The States page uses the piece's own look and drops its local copy.
8. Cobalt Badge tone: no. The New tag stays as it is.
9. Demo names: Tomás Amaro. Every placeholder person name on the Foundations pages becomes Tomás Amaro where one name is needed. Pages that need several people keep their other names.
10. Day and Night uses a real photo instead of the grey stand-ins. First look for a photo already in the repo (public/, public/landing, public/r) and use it if one fits (a sea, beach or surf photo is best). If none fits, take one free surf photo from Unsplash (unsplash.com, its standard free licence), save it under public/foundations/, and write in the report its page URL, photographer and licence. Use next/image, sized for the frame. No other external images.

## Do NOT
- Do not change anything on the ten pages Rui marked Good, except what the calls above require.
- Do not add pieces. Do not change a piece that is not named above.
- Do not touch Right panels.

## Checks
1. `npm run check:merge -- 3430` clean. Baselines that move because of Part 1 or calls 5 to 7 are expected: list each one with why, and update only those.
2. All twelve Foundations pages load with no console errors, Day and Night.
3. Guardrail diff printed in the report: `git diff --stat batch-35 -- src/components/ui` (only field.tsx, checkbox.tsx, radio-group.tsx, input.tsx, select.tsx, and text.tsx if call 1 or Part 1 needs it) and `git diff --stat batch-35 -- src/app/globals.css`.
4. Shots into screenshots/batch36/shots with the Batch 33 tools: Type and Corners pages, full height at 1920, Day and Night; the States and Marks pages at 1920 Night; one form block at 390 Day (for FieldLegend); Day and Night page at 1920 Day.

## Report back
docs/briefs/REPORT-batch36.md. First line PASSED or FAILED. Then "For Rui to check": http://localhost:3430/foundations/type and /foundations/corners first, then the pages the calls touched, one line each on what to look at, with shot names. Then "Calls" (each with the option taken and the other) and anything that needs Rui. Short and plain. One dated line at the top of CHANGELOG.md. Copy the report and shots to /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch36/. Leave 3430 running.

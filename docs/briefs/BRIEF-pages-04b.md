# Pages 04b: Delete key caps, Display type, code samples, tile gap (branch `pages-04`)

Before anything: read CLAUDE.md and src/app/globals.css in /Volumes/Rui-Storage/Projects/Antonio, and docs/briefs/REPORT-pages-04.md. Use the premium-ui skill. Colour, radius, type and spacing come from António's variables and components; no literal colours. Never read the archived Soma folder. Commit messages stay plain: no Co-Authored-By, session or "Generated with" lines.

## Goal
Four small fixes Rui asked for after reviewing pages-04: the key caps on a destructive menu row turn red with the row, the Type page's Display row matches the real landing headline, the Menubar and Context Menu code samples use key caps, and the Foundations tiles get a gap between name and description.

## 0. Recon (read-only, no writes)
- Stay on `pages-04` (expect head 357a400, tree clean apart from this brief). Report the head.
- Report: how a destructive row is styled in dropdown-menu.tsx, context-menu.tsx and menubar.tsx, and how Kbd (src/components/ui/kbd.tsx) gets its fill and text colour today; the landing headline's real size, line height and weight (src/app/page.tsx and src/components/landing); the Menubar and Context Menu `code` strings in src/app/library/pieces.tsx; the tile markup in src/app/foundations/page.tsx.
- Continue to step 1 unless recon contradicts this brief.

## 1. Implementation
1. **Red key caps on destructive rows** (dropdown-menu.tsx, context-menu.tsx, menubar.tsx; kbd.tsx only if the menus cannot reach it from the row): inside a destructive row, every Kbd's text is the destructive token at all times. While the row is highlighted (hover or keyboard), each Kbd's fill becomes the destructive token at 15 percent in Day and 25 percent in Night, so the caps read as part of the red row. Non-destructive rows do not change.
2. **Display type** (src/app/foundations/specimens.tsx): the Display row follows the landing headline exactly as recon found it (expected 32 / 36, weight 400): its sample's classes and its spec text both. If the landing reads a token or class for it, use the same one.
3. **Code samples** (src/app/library/pieces.tsx): the Menubar and Context Menu `code` strings show their shortcuts as key caps, written the way the Menu sample now writes them (one Kbd per key inside the shortcut holder). Match each to what its demo renders; if a demo still renders text shortcuts, change the demo markup the same way.
4. **Tile gap** (src/app/foundations/page.tsx): 4px between the name row and the description on every tile.

Scope guard: touch only the files named in each item. Nothing else changes.

## 2. Do NOT
- No new packages, no theme changes, no literal colours.
- No push, deploy, remote or merge.
- No em or en dashes in copy, comments or docs.

## 3. Verification
- `npm run build`, `npx tsc --noEmit` and `npm run lint` clean (known stock errors named).
- Restart the server on 3210 as in BRIEF-pages-04 and wait 8s.
- With Python Playwright, prefix `pages04b-`, Day and Night: /library/menu with the Token options menu open and the pointer on Delete; the same with the keyboard highlight on Delete; /library/context-menu with a destructive row highlighted, if it has one; /foundations/type; /foundations at 1920 x 1080.
- Check: on the highlighted Delete row each Kbd's computed colour equals the row's text colour and its background is not the muted grey; the Display sample's computed font size, line height and weight equal the landing headline's.

## 4. Common pitfalls
| Symptom | Cause | Fix |
|---|---|---|
| Caps go red but stay grey-filled | Kbd sets its own bg with high specificity | Override from the row with a data-variant and data-highlighted selector on the Kbd slot |
| Caps red in every row | Selector not scoped to destructive | Scope to data-[variant=destructive] |

## 5. Report back
Write docs/briefs/REPORT-pages-04b.md. Add one dated line to the top of CHANGELOG.md: "27 Nov 2026. Pages 04b: red key caps on destructive rows, Display type matches the landing, key caps in Menubar and Context Menu samples, tile gap." Commit "Pages 04b: Delete key caps, Display type, samples, tile gap", then the brief and report on their own. Report files changed, the landing values found, the screenshot paths, anything uncertain.

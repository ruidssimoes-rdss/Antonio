# Library pages for every installed shadcn piece

## Goal
Every shadcn component installed in src/components/ui has its own page at /library/<slug> on the António site, in the same shape as the 12 pages that exist now: title, one-line description, Kinds and states, Code, When to use it. António is pure stock shadcn right now, so every demo uses stock components with stock styling and no António tweaks.

## 0. Recon (read-only, no writes)
Read and report before any edit:
- CLAUDE.md and CHANGELOG.md in the project root.
- src/app/library/: layout.tsx, sidebar.tsx, page.tsx, [slug]/page.tsx, pieces.tsx, demos.tsx. Note how a piece is registered (slug, name, description, Demo, code, use) and how demos are written.
- The list of files in src/components/ui and which of them have no entry in pieces.tsx.
- Confirm the current branch is main and the working tree is clean.
Then continue to step 1, unless recon contradicts this brief (for example the 12 existing pages are missing, or the tree is not clean): in that case stop and report.

## 1. Implementation
1. Create and switch to branch `library-pages`. Commit there only.
2. Restructure demos, one file per piece: create src/app/library/demos/<slug>.tsx for every piece, each exporting one component named <PascalName>Demo. Move the 12 existing demos out of src/app/library/demos.tsx into their own files unchanged, then remove demos.tsx with `git rm`. Shared helpers (the Row label component) go in src/app/library/demos/row.tsx.
3. Add a registry entry in src/app/library/pieces.tsx and a demo file for each piece below. Slug is the ui file name without .tsx. Name is the plain English name ("Alert Dialog", "Input OTP", "Toggle Group").
   accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, breadcrumb, bubble, button-group, calendar, carousel, chart, code-block, collapsible, combobox, command, context-menu, drawer, empty, hover-card, input, input-group, input-otp, item, kbd, label, marker, menubar, message, message-scroller, native-select, navigation-menu, pagination, popover, progress, questionnaire, radio-group, resizable, scroll-area, separator, sheet, sidebar, skeleton, slider, spinner, textarea, toast, toggle, toggle-group, tooltip, trace.
   direction.tsx is a provider, not a visible piece: give it no page, and list it in the report.
4. Each demo is based on shadcn's own documentation examples for that component in the base (Base UI) flavour. Get them with `npx shadcn@latest view <name>-demo` or other example items the registry offers; if an example is not available, write the demo from the component's own exported parts. Show the main kinds, sizes and states the component supports (default, variants, disabled, invalid where they exist), grouped with the Row helper and a short label per row.
   - Sample content is about the António kit itself (tokens, pieces, releases), like the existing demos. Placeholder person name: "Tomás Amaro". No lorem ipsum.
   - Sidebar demo: render it inside a fixed-height bordered box (for example 480 tall) using SidebarProvider so it does not take over the page layout.
   - Toast demo: use buttons that fire toasts. If toast needs a provider or Toaster mounted, mount it inside the demo, not in the root layout.
   - Chart demo: one bar chart and one line chart using the chart-1 to chart-5 colours from the theme.
5. code: a short, real usage snippet per piece (imports plus the minimal markup), matching the demo.
6. use: two to four plain sentences each on when to use the piece and when to use a different one instead. No dashes.
7. Sort the pieces array alphabetically by name, with "Nav item" last (it is not a shadcn piece). The sidebar and overview read from this array, so they follow.
8. Update the overview intro count automatically (it already uses pieces.length; leave it so).
9. Add one dated line at the top of CHANGELOG.md: "26 Nov 2026. Library pages for every installed shadcn piece, one demo file per piece."
10. Commit with a clear message.

Scope guard: touch only files under src/app/library/ and CHANGELOG.md. Do not restructure, rename, refactor or delete anything else.

## 2. Do NOT
- Do not edit anything in src/components/ui, src/app/globals.css, src/app/layout.tsx, src/app/foundations, src/components/site-header.tsx or CLAUDE.md.
- No António tweaks: no custom colours, radii, heights or fonts. Stock styling only, Tailwind classes only for demo layout (gaps, widths).
- No new dependencies beyond what the installed ui components already pulled in. Icons: lucide-react, which is installed (stock phase; iconmcp comes back later with Rui's tweaks).
- Never push, deploy, merge, tag, or touch Vercel or Figma. Never delete files except demos.tsx via git rm as in step 1.2.
- No em or en dashes in copy, comments or docs.

## 3. Verification checklist
- `npx tsc --noEmit` passes after a build has generated route types.
- `npm run build` passes with no errors, and lists /library/<slug> for every piece.
- Restart the server: `kill $(lsof -ti tcp:3210)`, then `nohup npx next start -H localhost -p 3210 > /tmp/antonio-start.log 2>&1 &`, wait a few seconds, then `curl -s -o /dev/null -w "%{http_code}"` each /library/<slug>: all 200, and each page's HTML contains the piece name.
- Leave the server running on 3210 at the end.

## 4. Common pitfalls
| Symptom | Cause | Fix |
| TS errors about PageProps or LayoutProps routes | Route types are generated at build time | Run `npm run build` first, then tsc |
| Build error about dynamicParams | Not allowed with cacheComponents | Do not add route segment config |
| A demo crashes the page at build | Client only API (window, document) during prerender | Mark the demo file "use client" and keep browser code inside effects or event handlers |
| Calendar or chart render empty | Missing fixed size on the container | Give the demo container an explicit width or height |
| Example registry item not found | Name differs | Try `npx shadcn@latest search` or build the demo from the component's exports |

## 5. Report back
At the end, write docs/briefs/REPORT-library-pages-01.md with: the commit hash, every piece with a page, any piece whose demo is thin or uncertain, direction.tsx noted, anything skipped and why. Keep it short.

# Batch 19: no outside names on the surface (Rui's decision, 29 Nov 11:37)

## Goal
The site, the docs, /llms.txt and the install commands only ever say António. An António installer is built and ready for Rui to publish. A credits file keeps the licence notices of the libraries António is built on, as their MIT licences require.

## How this runs
One headless session on branch `batch-19`, made off `batch-15` (it runs beside Batch 17; Claude merges 16, 17 and 19 after), in the worktree /Volumes/Rui-Storage/Projects/Antonio-w19. Use port 3300 and a production build (clear `.next` before each build). Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. **Never publish anything to npm** (no `npm publish`, no `npm login`); Rui publishes by hand. Do not touch the main folder, other worktrees, or ports 3210 to 3290 except your own 3300 (Batch 17 runs at the same time on 3280). If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. `npm run check:merge -- 3300` must pass at the end.

## 0. Recon
Read CLAUDE.md (S16's install exception), src/app/get-started, src/app/llms.txt, src/app/md, scripts/registry.mjs, src/app/library/prompt.ts, src/app/blocks/prompt.ts. List every place the site or its served text names an outside library or tool (shadcn, Base UI, Tailwind, Next.js, Radix, iconmcp and the like). Check which npm package names are free with `npm view <name>` (read only): antonio-ui first, then antonio-kit, then @ruidssimoes/antonio. Continue unless something contradicts this brief.

## Part 1. The installer, in packages/cli (not published)
A tiny Node command line tool, named with the first free name, with two commands:
- `init`: sets up an app for António (does what today's `shadcn init -b base` plus the registry add and the theme add do), by calling the shadcn installer underneath with the António registry address.
- `add <piece...>`: adds pieces (and `add all`), by calling the shadcn installer underneath.
Plain output in António's voice, no outside names in what it prints. A README for npm in António's voice. Test it end to end in a throwaway Next.js app under /tmp (not in the repo): init, add button, add all, and the result builds. Write the exact publish steps for Rui as a short numbered list in the report (where to click, what to type), including making an npm account if he has none.

## Part 2. The surface says António
- Get started: steps use the installer's commands. No outside names in its copy.
- /llms.txt, the .md pages, piece and block Copy prompts: no outside names. Where an agent truly needs to know what the code imports, the code itself shows it; the prose does not name it.
- Rewrite CLAUDE.md's S16 line: outside names nowhere on the surface, including install docs; the credits file is the one place they appear.
- Until the package is published, the commands would not work for a visitor: keep the old commands in a constant in install.ts and add a single switch, `installerPublished` (false for now), so Get started shows the new commands only once Rui flips it. Say this in the report.

## Part 3. Credits
A CREDITS.md in the repo and a /credits page linked quietly from the site's footer area (or the foot of Get started if there is no footer), listing the libraries António is built on with their MIT licence text and copyright lines, and the icon set's licence. The registry's theme item carries a short notice pointing at it.

## Do NOT
- No publish, login or token handling. No push, merge or remote. No look changes beyond the copy. Do not touch other worktrees or ports 3210 to 3290 except your own 3300 (Batch 17 runs at the same time on 3280).

## Checks
check:merge clean. A text search of every served route and /llms.txt finds no outside names outside /credits. The installer test passes in the throwaway app.

## Report
docs/briefs/REPORT-batch19.md: the free name chosen, what the installer does, the throwaway test, Rui's publish steps, every place copy changed. CHANGELOG lines dated the day of the run. When done, leave a production server of this branch running on port 3300.

Server note: macOS has no setsid. Start the server with `nohup npx next start -p 3300 > /tmp/w19-server.log 2>&1 < /dev/null &!`, wait until http://localhost:3300/ answers (give up after 5 minutes and say so in the report), then stop.

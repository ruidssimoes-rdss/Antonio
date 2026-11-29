# Batch 07: install (registry), brand layer, llms.txt, Get started

## How this runs
One headless session on branch `batch-07`, made off `batch-05`, in the worktree /Volumes/Rui-Storage/Projects/Antonio-w07. Batch 06 (audit and lint) runs at the same time in another worktree off batch-05 and edits many files in src/ for rule fixes, eslint config and the lint script. Stay out of its way: touch only new files (registry.json at the root, scripts/, public/r/ or build output, src/app/get-started/, src/app/llms.txt/, src/app/library/[slug]/md or a route for the .md pages, docs/), src/app/get-started/page.tsx, one new package.json script line for the registry build, CHANGELOG.md and the report. Use port 3270 and a production build. Commit per part with plain messages (no AI attribution lines). Never merge, push or touch remotes. If the build fails and you cannot fix it, commit what builds, write the report with FAILED as its first line, and stop. No em or en dashes. Maré world for examples. No personal pronouns in site copy.

## Read first
CLAUDE.md, src/app/globals.css, top 15 lines of CHANGELOG.md, components.json, package.json, src/app/library/pieces.tsx (the Piece type, a few entries), src/app/library/prompt.ts, src/components/icons.tsx (how icons are vendored), docs/briefs/REPORT-batch05.md if present. Read the current shadcn registry docs (registry.json schema, registry items, `shadcn build`, registry:style, registry:theme, cssVars, dependencies and registryDependencies, namespaced registries) before writing anything; the installed shadcn package is in node_modules.

## Part 1. Registry (one command install)
- A registry.json at the root listing every António piece as a registry item (registry:ui), plus: `antonio-theme` (registry:theme or style: every token from globals.css, Day and Night, the motion variables, the Night ceiling, fonts, the custom variants and the unlayered focus rules), `antonio-icons` (src/components/icons.tsx), and the shared hooks and helpers pieces import (use-fluid-hover, use-genie, use-reduced-motion, stage-theme, utils, the cn helper).
- Each item lists its files, npm dependencies and registryDependencies (other António items it imports), so adding one piece pulls exactly what it needs. Generate the item list from the imports with a script (scripts/registry.mjs) instead of by hand, so new pieces join automatically; the script fails if a piece imports something not in the registry.
- Build with `shadcn build` (or the script) into public/r/, served by the site at /r/<name>.json. Add `"registry:build"` to package.json scripts and run it from prebuild so the served files never go stale.
- Prove it: in a temp folder outside the repo (/tmp/antonio-install-test), create a fresh Next.js app with Tailwind 4, init shadcn, point it at the local build (http://localhost:3270/r/), add antonio-theme, then button, select, data-table and prompt-box, build it, and screenshot a page using them in Day and Night next to the same pieces on the António site. They must match. Delete the temp app after.
- Note for Rui in the report (a Call, not a change): the site is public, so the registry files are public too; every piece's code is already shown on its page, so nothing new is exposed. If Rui wants it private later, a namespaced registry with a token header is the route; describe it in two lines.

## Part 2. Brand layer
- One documented way for an app to set its own brand over António without forking tokens: a brand file (for example src/app/brand.css in the app, imported after the António theme) that may set only a short list of tokens: the accent (Day and Night, replacing cobalt where cobalt is used as the brand colour), its foreground, and the app's name and logo for the App Shell slot. Nothing else is themeable by an app; list why in the doc (keeps every app recognisably António).
- Ship it as a registry item `antonio-brand` that writes a starter brand.css with the allowed tokens commented.
- Check the Night ceiling and contrast rules still hold for any accent: the doc gives the checks an app must pass (AA on its foreground, Night accent not lighter than antonio 300 where it carries text).
- Prove it in the temp app from Part 1: set a Maré teal brand, screenshot Button primary, Badge, Calendar today, Context Meter and a focus ring, Day and Night.

## Part 3. llms.txt and .md pages (Rui's H23)
- /llms.txt: what António is (two lines), how to install (the commands), the rules an agent must follow (from CLAUDE.md: tokens only, iconmcp icons, weights 400 and 500, motion variables, Night ceiling, Maré examples, no dashes), and a list of every piece with its one line description and a link to its .md.
- /library/<slug>.md for every piece: name, description, install command, import, use lines, the code sample, the registry item name. Built from the piece entries (no edits to entries). Same for Foundations and Motion pages from their own fields.
- Copy prompt (Batch 03) gains the install command line at the top.

## Part 4. Get started page, for real
Replace the holding copy on /get-started with the real page, overview layout, plain and short, no pronouns: 1 Add António (the init and theme commands, with Copy), 2 Add pieces (one command example, then "or every piece" command), 3 Set the brand (the brand item and the allowed tokens), 4 For agents (links to /llms.txt and the .md pages, and what Copy prompt does). Code blocks use the existing Code Block piece. Keep it to one screen at 1920 if possible.

## Do NOT
- No new runtime dependencies in the António app. No changes to pieces, tokens or looks.
- No edits outside the files listed in How this runs. No push, merge or remote. Do not touch /Volumes/Rui-Storage/Projects/Antonio (the main folder) or ports 3220, 3240 and 3260.

## Checks
Build and type-check clean. /r/index (or registry.json) and five /r/<item>.json return 200. /llms.txt and five .md pages return 200 with the right content type. /get-started 200 in Day and Night, Copy works. The install test passes. Sheets in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch07/: batch07-install.png (temp app vs António site, Day and Night), batch07-brand.png (Maré teal, Day and Night), batch07-get-started.png (1920 and 390, Day and Night). CHANGELOG lines dated the day of the run. Report docs/briefs/REPORT-batch07.md: how the registry is built, the exact commands an app runs, the brand doc, the install test result, Calls I made.

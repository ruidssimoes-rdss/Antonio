# Report: Batch 07, registry, brand layer, llms.txt, Get started

**H numbers** (Rui's list H, added 29 Nov 2026 in Batch 13): H23 is Part 3, /llms.txt and the .md page per piece.

Branch batch-07, one commit per part plus this report. `npm run build` clean (it runs the registry build first, then Next's type check). Checked on `next start` at port 3270, Chromium. Ports 3220, 3240 and 3260 and the main folder were not touched, apart from the screenshots folder the brief names.
Sheets in /Volumes/Rui-Storage/Projects/Antonio/screenshots/batch07/: batch07-install.png, batch07-brand.png, batch07-get-started.png (none above 8000px). Scripts and raw results beside them: install.py and install.json, brand.py with brand-before.json, brand-starter.json and brand-after.json, get_started.py and get-started.json, sheet.py; single shots in shots/.

## How the registry is built

- `npm run registry:build` runs scripts/registry.mjs. `prebuild` runs it too, so `npm run build` always serves fresh files.
- The script reads the source with the TypeScript compiler (already a dev dependency) and writes registry.json at the root, then public/r/registry.json and one public/r/<name>.json per item, in the same shape `shadcn build` writes (checked: identical output, item by item). It writes them itself because `shadcn build` took about 7 minutes on this drive; the script takes seconds.
- Items, 117 in all:
  - Every file in src/components/ui is an item named after its file (`button`, `data-table`, `use-genie`, `stage-theme`...), installed into the app's ui folder, where the pieces import them from. Title and description come from the piece's entry in pieces.tsx (read from the source; entries are not changed).
  - `antonio-theme` (registry:theme): every variable in globals.css as cssVars (theme, Day, Night), and the rest as css: the `dark` variant with the `.light` exception, `motion-reduce` and `motion-safe`, the four duration utilities, the base layer, the icon stroke rule, Focus E, the label inside fields, and `.light`. Left out as site only: the hidden scrollbar, page transitions and the theme toggle's reveal. Depends on `antonio-font` (Inter on --font-sans) and `utils`.
  - `antonio-icons` (src/components/icons.tsx), `utils` (the cn helper), `use-mobile`, `antonio-brand` (Part 2), `antonio-all` (the theme and every piece).
- Dependencies come from each file's imports: `@/components/ui/x` becomes `@antonio/x`, `@/components/icons` becomes `@antonio/antonio-icons`; npm packages are pinned to António's own ranges (`@base-ui/react@^1.9.0`); react and next are left to the app. The script stops with a list of problems if a file imports a relative path, an @/ path that is not an item, or a package missing from package.json, or if a piece has no item.
- A piece's item is the file named after it, or the first ui file its code imports: Menu is `dropdown-menu`, Separator with label is `separator`. The same rule runs in the script and in src/app/get-started/install.ts.

## The commands an app runs

```sh
npx shadcn@latest init -b base
npx shadcn@latest registry add @antonio=http://localhost:3270/r/{name}.json
npx shadcn@latest add @antonio/antonio-theme
npx shadcn@latest add @antonio/button          # one piece, with what it imports
npx shadcn@latest add @antonio/antonio-all     # or every piece
npx shadcn@latest add @antonio/antonio-brand   # the brand starter
```

The address is one line, `siteUrl` in src/app/get-started/install.ts. Get started, /llms.txt, the .md pages, Copy prompt and registry.json's homepage all read it.

## Install test

/tmp/antonio-install-test: `create-next-app` (Next 16.4.6, Tailwind 4, src folder), then the commands above, then `add @antonio/button @antonio/select @antonio/data-table @antonio/prompt-box` (18 files arrived from those four, every one byte identical to António's), and Badge, Empty, Field and Popup, which the demos use. The app built clean. António's own demo files for the four pieces, in the same frame as /library/<slug>/preview, were screenshotted on both: **0 pixels differ in all eight pairs** (four pieces, Day and Night; install.json). The theme's `dark` variant wins over the stock one shadcn init writes (checked in the built CSS). The temp app was deleted after.

## Brand doc

docs/brand.md. An app sets two tokens, Day and Night: `--brand` and `--brand-foreground`. brand.css carries them to `--primary`, `--primary-foreground`, `--ring`, `--range`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-ring` and `--cobalt`, each falling back to António's value from globals.css, so the untouched starter changes nothing (measured: 0 pixels differ with it imported and unset). Why nothing else: the greys, status colours, sizes, type and motion are what keep every app recognisably António, and the greys carry the Night ceiling and the contrast pairs. Checks: foreground on brand 4.5:1, brand on the background 4.5:1 (it colours text), Night brand no lighter than #e2e2e1, both themes set.

Maré teal: #0f766e Day (5.3:1 both ways), #5fb8ac Night (7.0:1, luminance 0.40 against the ceiling's 0.76). In the temp app, Button primary, Badge, today in Calendar, the selected day, Context Meter's segments and the focus outline all turn teal, Day and Night (brand-after.json, batch07-brand.png).

## Part 3 and 4 checks

- 200 on /r/registry.json and /r/antonio-theme.json, button, data-table, prompt-box, antonio-brand, antonio-all (application/json).
- /llms.txt 200, text/plain; 130 page links (106 pieces, Foundations, Motion); no dashes.
- /library/button.md, /library/menu.md, /library/data-table.md, /foundations/colour.md, /motion/curves-and-timings.md 200, text/markdown; an unknown slug 404s. All made at build time.
- Copy prompt now starts with `Install: npx shadcn@latest add @antonio/alert @antonio/button` (what the sample imports), or the theme command on Foundations and Motion pages.
- /get-started 200 Day and Night at 1920 and 390, no console errors; one screen at 1920 (1080 tall); all five Copy buttons put the right text on the clipboard and say Copied.

## Calls I made

1. **Files outside the brief's list**, each small: `next.config.ts` (one rewrite, so /library/button.md reaches src/app/md; without it the existing piece route catches the address) and `src/app/library/prompt.ts` (the install line the brief asks for, and `splitImports` exported for the .md pages). Batch 06 may touch either; a merge conflict there would be a few lines.
2. **The site address is http://localhost:3270** in the commands until the site has a domain. Changing `siteUrl` in install.ts updates everything; the registry needs one rebuild.
3. **The registry files are public.** The site is public, so /r/*.json is too; every piece's code is already shown on its page, so nothing new is exposed. If you want it private later: put the registry behind a token check and have apps use a namespaced entry with a header, `"@antonio": { "url": ".../r/{name}.json", "headers": { "Authorization": "Bearer ${ANTONIO_TOKEN}" } }`, with the token in .env.local.
4. **Brand name and logo are not in the brand layer.** António has no App Shell piece, so there is no slot for them; docs/brand.md says so. When App Shell lands, name and logo become its props, not tokens.
5. **The brand reaches the focus outline and Primary**, not only where cobalt is used, since the brief's test lists Button primary and the focus ring. Status colours and greys stay António's.
6. **Install docs name outside tools** (Next.js, Tailwind CSS, shadcn, Base UI) on Get started and in /llms.txt: the commands cannot be explained without them. Example content stays in Maré.
7. **brand.css lands at src/app/brand.css.** shadcn cannot point a file at "next to globals.css", so an app without a src folder moves it; the doc says so.
8. `antonio-theme` adds colour utilities for the grey scale in the app (shadcn's merge maps every colour variable), harmless and unused by the pieces.

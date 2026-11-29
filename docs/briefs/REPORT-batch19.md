# Batch 19 report: no outside names on the surface

Done, on branch `batch-19`, four commits (Parts 1 to 3, then this report and the changelog). `npm run check:merge -- 3300` is all clean (lint and rules, type check, build, 44 block shots match). A production server of this branch is running on port 3300. Nothing was published, pushed or merged.

## 0. Recon

Where the surface named outside libraries before this batch (found by fetching all 407 served routes plus /llms.txt and stripping markup):

- Get started, step 1: "In a Next.js app with Tailwind CSS 4: set up shadcn on Base UI, ..."
- /llms.txt: "built on shadcn/ui and Base UI", "In a Next.js app with Tailwind CSS 4", "António's iconmcp set", and the blocks line's command.
- Every .md page and every piece and block Copy prompt: the install command (`npx shadcn@latest add @antonio/...`), written by hand in three places (markdown.ts twice, blocks/prompt.ts) besides install.ts.
- Nothing else in the pages' text. Code samples show imports (one sample, Chart, imports from its chart library), which the brief allows.

npm names: `antonio-ui` is free (so are antonio-kit and @ruidssimoes/antonio). Chosen: **antonio-ui**.

## 1. The installer, packages/cli (not published)

`antonio-ui`, one file (`bin/antonio-ui.mjs`), no dependencies.

- `npx antonio-ui init`: checks it is in an app's folder, then sets the app up on the base, connects the António registry and adds the theme. It runs the registry installer underneath (pinned to the version the site uses, 4.23.1) with every answer given, so it never stops to ask.
- `npx antonio-ui add <piece...>`: adds pieces, blocks or the brand by name. `add all` adds every piece; `add brand` and `add theme` are short names for the antonio- items.
- What it prints is António's only: one line per step and "Done." The underlying output goes to a log file in the system's temp folder; if a step fails it stops and gives that log's path.
- A product call I made, worth your look: **adding a piece that is already in the app replaces it with António's copy.** The reason: init leaves a stock button behind, and without replacing, `add button` would ask a question nobody sees and then quietly do nothing (I tested this). The help text and README say it plainly.
- README.md for npm, in António's voice, no outside names.
- `package.json` has no licence field: that is your call (npm will show "none" until you pick one).

### The throwaway test (/tmp/w19-app, a fresh app, pointed at this branch's registry on 3300)

| Step | Result |
| --- | --- |
| `init` | 3 steps, done in 6s; components.json carries the António registry; globals.css has the António tokens |
| `add button` | the button is byte for byte António's (it replaced the stock one) |
| `add all` | 113 of 114 ui files (the missing one, direction.tsx, is not part of `antonio-all` today; unchanged) plus icons and the hook |
| `add brand` | src/app/brand.css written |
| `init` a second time | finishes, and leaves the pieces alone |
| `add no-such-piece` | stops with the log's path, exit 1 |
| `add` outside an app | "Run this in your app's folder", exit 1 |
| App build with Card, Button and Menu on its page | builds; the page serves "Book lesson" |

The test app lives in /tmp only.

## 2. The surface says António

- `src/app/get-started/install.ts`: every command now comes from here. The old commands are kept in `registryInstall`, the new ones in `installerInstall`, and **one switch, `installerPublished`, is `false`**. While it is false the whole site (Get started, /llms.txt, .md pages, Copy prompts) keeps showing the registry commands, because the installer's commands would fail for a visitor until it is on npm. Flip it to `true` after publishing and every command becomes `npx antonio-ui init` / `npx antonio-ui add ...`, with nothing else to edit.
- Get started step 1: "In your app's folder: set the app up, add the António registry, then the theme." (switch off), or "In your app's folder, one command sets the app up and adds the theme." (switch on), then "The theme brings every token, Day and Night, the motion variables and Inter."
- /llms.txt: "A component library for calm product UI." (no "built on"); "In your app's folder:"; "Icons come from @/components/icons (António's own set)"; the blocks line reads its command from install.ts.
- .md pages and block Copy prompts: install lines read from install.ts instead of being written by hand.
- CLAUDE.md: the install exception is replaced: outside names appear nowhere on the surface, install docs included; code shows its imports; CREDITS.md and /credits are the one place they appear.

### What the check found after the change

A text search of all 407 served routes and /llms.txt, outside /credits:

- **The commands themselves.** While the switch is off, the registry commands are the only way to install, and they contain the installer's package name. They are code, not prose, but they are on the surface until you publish and flip the switch. After the flip, none remain.
- **The site's address**, `antonio-ui.vercel.app`, is in every page link in /llms.txt and the .md pages. It is the site's own domain, so I left it. If you want the hosting name off the surface too, that needs a custom domain.
- Code: the Chart sample's import line, and class names inside the rendered chart. Allowed by the brief.
- "Inter" stays as the name of the text face (Foundations names it too). It is a typeface, not a library; say if you want it gone.
- No other hits.

## 3. Credits

- `CREDITS.md` at the root: grouped (the pieces and the installer, behaviour, styling, libraries inside pieces, the site, type, icons), each with what it does in António, its licence and the full licence text with its copyright lines, copied from the installed packages. Embla Carousel ships no licence file, so its text came from its public repository; the Inter and Geist Mono font licences too.
- One library is not MIT: class-variance-authority is Apache 2.0, given in full. The fonts are under the SIL Open Font License, given in full.
- **The icon set's licence is missing.** I found no published licence for IconMCP. The entry says "the full text is still to be added here". Please send me the terms or the text and I will fill it in before this goes live.
- `/credits`: the same file, read at build time, in the overview layout, plain text. Linked quietly at the foot of Get started (there is no site footer): "António is built on open source work. Credits".
- The theme's registry item description ends: "António is built on open source work: the credits and licences are at https://antonio-ui.vercel.app/credits."

## Your publish steps

Do these after this batch is merged and deployed (the installer reads the registry from the live site).

1. Make an npm account (skip if you have one): go to https://www.npmjs.com/signup, fill in a username, your email and a password, then click the link in the email npm sends.
2. Turn on two-factor sign-in, which npm needs before you can publish: on npmjs.com click your avatar (top right), then **Account**, then **Two-Factor Authentication**, then **Enable 2FA**, and follow the steps with your authenticator app.
3. Open Terminal: press Cmd + Space, type `Terminal`, press Return.
4. Type `npm login` and press Return. It asks you to press Return again to open the browser; sign in there. Back in Terminal you should see `Logged in on https://registry.npmjs.org/`.
5. Go to the installer's folder: `cd /Volumes/Rui-Storage/Projects/Antonio/packages/cli` and press Return.
6. Rehearse: `npm publish --dry-run`. You should see three files (README.md, bin/antonio-ui.mjs, package.json) and the name `antonio-ui@0.1.0`. Nothing is published yet.
7. Publish: `npm publish`. It will ask for a code from your authenticator app or open the browser to confirm. At the end you should see `+ antonio-ui@0.1.0`.
8. Check https://www.npmjs.com/package/antonio-ui shows the README.
9. Tell me it is published: I flip `installerPublished` to true, check the site and you deploy.

## Notes

- Building: `npm run check:merge` runs the type check before its own build, so with `.next` cleared it fails on missing route types. I ran a clean build first, then check:merge.
- check:merge's own server on 3300 outlived it (its child process was not stopped); I stopped it and started the server as the brief says. Server log: /tmp/w19-server.log.

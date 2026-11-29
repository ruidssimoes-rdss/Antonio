# Blocks

**The rule.** A block is built only from António pieces and tokens. It adds no styling of its own: no new colours, sizes, radii, shadows or durations, and no restyled pieces. Layout classes are fine: grid, flex, gap and padding on the spacing scale, max widths. If a block needs a look no piece has, it is built without it and the look goes to Rui as a piece change.

## Where things live

- Each block is one file in `src/components/blocks/<slug>.tsx`, importing only from `@/components/ui/*` and `@/components/icons`.
- The list is `src/app/blocks/blocks.tsx`: name, description, added date (for the New mark), the file, the states the stage switches between, and the use lines.
- `/blocks` is the overview, `/blocks/<slug>` the block page (stage, code, Copy prompt), `/blocks/<slug>/preview` the block alone, which the stage shows in a frame so its breakpoints answer the frame's width.
- Every block is a `registry:block` item built by `scripts/registry.mjs`, with the pieces it imports as registryDependencies: `npx shadcn@latest add @antonio/<slug>` puts the file in `components/blocks/`.
- `/blocks/<slug>.md` and `/llms.txt` list them for agents.

## States

A block with states (Sign in, Empty states) takes `state` and `onStateChange`. The stage's toolbar sets the state; the block's own links and buttons move it on and say so, and the toolbar follows.

## Checks for a new block

Day and Night; 1920, 1440, 1024 and 390; a full keyboard path; reduced motion; Maré content; no personal pronouns in copy; `npm run lint` clean.

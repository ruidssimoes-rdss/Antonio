# Blocks

Blocks use pieces only through their props and the tokens, so an improved Button or Table flows into every block and shell on its own. Five habits keep it that way, each with a check that fails when it breaks.

## The five habits

1. **Blocks import pieces and never paste their code in.**
2. **No one-off styling inside blocks.** If a block needs something new, it becomes a piece change: a prop, a size, a new piece.
3. **Piece APIs stay stable.** Add props, never rename or remove one. A removal needs the maintainer's sign-off.
4. **Every block has a quick visual check**, so a piece change that shifts a block shows up at once.
5. **The page's mood sets the look, and each job has one owner.** A block is for what it does. Its sizes, gaps and width come from the mood it names; a plain arrangement of cards, text or a table needs no block.

## How each is guarded

**Habits 1 and 2: the rules check** (`scripts/check-rules.mjs`, in `npm run lint` and before every production build). In `src/components/blocks` it reads every class in a className attribute (plain strings, `cn(...)` and template strings alike) and every import:

- Allowed classes are layout only: display, flex and grid, gap, padding and margin on the spacing scale, width, height, max and min sizes, aspect, position and inset, z, overflow, alignment (items, justify, self, text-left, center, right), order, truncate and sr-only, with any responsive or state prefix (`md:`, `hover:`, `data-[...]:`). Tabular figures come from the piece: `numeric` on Table cells, Data Table columns (meta) and Description List details.
- Anything else fails: colour, background, border, ring, radius, shadow, font size, weight, tracking, opacity, transition, animation, and selectors into a piece's children (`[&_...]:`, `*:`).
- Imports come only from `@/components/ui/*`, `@/components/icons`, `@/components/school`, `@/components/faces`, `react` and `recharts`.
- No `style` attributes, and no bare text elements (`h1` to `h6`, `p`, `strong`, `b`, `em`, `i`, `small`, `label`): text sits in Text, Page Header or a Field part.
- On chart parts imported from recharts, look props (`fill`, `stroke`, `radius`, `fontSize`, `opacity` and the like) must read a token (`"var(--color-bookings)"`).
- A break on purpose goes in the script's allowlist with its reason, `rule: "blocks"`, like every other rule.

Run it: `npm run lint`.

**Habit 3: the API snapshot** (`scripts/registry.mjs`, which runs before every build). It reads each file in `src/components/ui` with the TypeScript compiler and writes `docs/api-snapshot.json`: each file's exported names and, for each exported component, its prop names (the HTML attributes every element takes are left out). If a name or prop in the snapshot is gone, renamed included, the build stops and says which. Additions just update the snapshot. To remove one on purpose, delete it from the snapshot by hand in the same commit: that edit is the visible sign Rui agreed.

Run it: `npm run registry:build` (or any `npm run build`).

**Habit 4: the visual check** (`scripts/check-blocks.mjs`). Against a running site, it shoots every block and App Shell at 1440 and on a phone (390) in Day and Night (Sign in's three states, Empty states' three and its list) and compares them with the baselines in `tests/blocks` (the phone shots end in `-390`). More than 10 differing pixels fails, and the shots and diff images (changes in red) land in `tests/blocks/diff`.

```sh
npm run build && npx next start -p 3290      # the site, in one terminal
npm run check:blocks -- 3290                 # the check
npm run check:blocks -- 3290 --update        # refresh every baseline
npm run check:blocks -- 3290 --update sign-in  # refresh one block
```

Before a merge, one command runs everything: `npm run check:merge` (or `npm run check:merge -- 3290` for another port). It runs the lint and rules check, the type check and the build (with the API snapshot), starts the built site, runs the visual check and stops the site, and says which step failed.

When it fails it lists the blocks that changed and prints the refresh command to copy. A change on purpose (a better Button) is one refresh; the new PNGs go in the same commit as the piece change, so the history shows what moved and why.

**Habit 5: the moods check** (`scripts/check-moods.mjs`, in CI and `npm run check:merge`) and two rules that need no running site:

- The rules check (rule `mood`) stops a fixed book size in a piece, a page width set by hand in a block, and a block with no frame that names its mood.
- The catalogue stops a block with no intents, and an intent two items claim (`src/catalogue/intents.ts`).
- Against a running site, `npm run check:moods -- 3290` puts every piece in every mood and on every surface, and opens every state of every block at 1440, 1024 and 390, in Day and Night. Nothing runs off the side, no box sits in a box, text is on its mood's steps and changes with it, and words read at 4.5:1. An exception goes in the script with its reason. It takes about a minute; name a piece or block to check that one alone.
- `npm run check:use -- 3290` uses the screens the way a person does and looks at what happens: undo a change and the old words are back, a hold that is let go refunds nothing. A screen with something to click gets its journeys in the script, one per thing a person comes to do. Name a screen to run its journeys alone.

## The app shell

App blocks sit in App Shell's Strip look, the default: the sidebar on the page colour with no border or fill, and one panel on `--sheet`, 12 from the window and 24 from the sidebar, the only surface. Each page starts with Page Header's top row (Breadcrumb, a centred Search Input, the action), pinned to the panel's top: the content scrolls under it, and a thin rule shows under it once it has scrolled. The Breadcrumb is "Section / switcher": Breadcrumb Section holds the section's name and its "/", 12 apart, and Breadcrumb Switcher, which opens the section's views in a Dropdown Menu, sits 12 after the "/" (it follows the name; the section no longer holds a fixed width). The content sits in the space under the top row, centred both ways while it is shorter, 40 under the row once taller; on a phone 24 under it, never centred top to bottom. A table or a list sets `contentAlign="top"` on App Shell (List starter, Overview starter): it starts right under the top row at every height; forms and messages keep the centred default. A page with a docked panel (a lesson and its coach notes) passes `aside`: one thin rule between it and the content, no second surface. Empty and Error State take look box there. Inside the panel there are no stacked surfaces: sections sit on thin rules (Card's section surface), tables keep their frame, a selected metric tile is a state, not a card.

## Adding a block

1. One file, `src/components/blocks/<slug>.tsx`, built from pieces and layout classes only. When a look is missing, change or add the piece first (with its Library entry, demo and miniature), then use it.
2. An entry in `src/app/blocks/blocks.tsx`: name, description, the file, its states if it has any, the use lines. The registry item, the block page, its .md page and its line in /llms.txt follow from it. Its New mark is a `new` line in `src/lib/marks.ts`.
3. Checks: `npm run lint` clean; Day and Night; 1920, 1440, 1024 and 390; a full keyboard path; reduced motion; Maré content; no personal pronouns in copy.
4. Baselines: with the site running, `npm run check:blocks -- <port> --update <slug>`, and commit the PNGs with the block. Views reached only through the block's own buttons can be added to `extraStates` in the script.

## Where things live

- `/blocks` is the overview, `/blocks/<slug>` the block page (stage, code, Copy prompt), `/blocks/<slug>/preview` the block alone, which the stage shows in a frame so its breakpoints answer the frame's width. The preview takes `?theme=dark` and `?state=<state>`.
- Every block is a `registry:block` item built by `scripts/registry.mjs`, with the pieces it imports as registryDependencies: `npx shadcn@latest add @antonio/<slug>` puts the file in `components/blocks/`.
- `/blocks/<slug>.md` and `/llms.txt` list them for agents; /llms.txt carries the habits in its rules.

## States

A block with states (Sign in, Empty states) takes `state` and `onStateChange`. The stage's toolbar sets the state; the block's own links and buttons move it on and say so, and the toolbar follows.

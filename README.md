# António

A component library for calm product UI. Every piece comes with its code, the theme's tokens and its motion, in Day and Night. By Rui Simões.

**[antonio-ui.com](https://www.antonio-ui.com)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/catalogue-night.jpg">
  <img alt="The António Catalogue: four bars over a wall of tiles, each with a live piece at its real size." src="docs/readme/catalogue-day.jpg">
</picture>

## What is in it

- **Catalogue**: 141 pieces, each live in every state with its code, props and a prompt to build with it, and 41 ready screens made only of pieces, from a sign in form to a bookings table with a docked panel.
- **Foundations**: colour, type, size, corners, spacing, layout, states, focus, icons, elevation and Day and Night, every number read from the code.
- **Patterns**: screens, states and flows with a prompt each, and the rules they follow.
- **Motion**: the curves and timings, and how each moving piece behaves, with reduced motion handled everywhere.

Example content across the site lives in one fictional company, Maré, a Lisbon company whose app books surf lessons.

## Add it to an app

In the app's folder, new or existing:

```sh
npx antonio-ui init
npx antonio-ui add button card dialog
```

`init` adds the theme as its own file, antonio.css, and lists anything of the app's own that clashes. `add` brings each piece with everything it imports, never replaces a file the app edited, and type checks the app after. Night is the `dark` class on the html element. The full guide is on [Get started](https://www.antonio-ui.com/get-started), and agents can read [/llms.txt](https://www.antonio-ui.com/llms.txt).

## Run the site

```sh
npm install
npm run dev
```

Then open http://localhost:3000. Before a merge, `npm run check:merge` runs the lint, the project's own rules check, the build, the type check and the visual check of every block against its baseline.

## Credits and licence

António is built on open source work, each piece under its own licence: see [CREDITS.md](CREDITS.md) or [/credits](https://www.antonio-ui.com/credits). António itself is under the [MIT licence](LICENSE).

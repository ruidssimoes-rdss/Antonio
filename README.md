# António

A component library for calm product UI. Every piece comes with its code, the theme's tokens and its motion, in Day and Night. By Rui Simões.

**[antonio-ui.vercel.app](https://antonio-ui.vercel.app)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/library-night.jpg">
  <img alt="The António Library in Day: a sidebar with its five sections and a grid of pieces, each shown live." src="docs/readme/library-day.jpg">
</picture>

## What is in it

- **Library**: 111 pieces, each with a live demo in every state, its code and a prompt to build with it.
- **Blocks**: 13 screens made only of pieces, from a sign in form to a bookings table with a docked panel.
- **Foundations**: colour, type, size, corners, spacing, layout, states, focus, icons, elevation and Day and Night, every number read from the code.
- **Motion**: the curves and timings, and how each moving piece behaves, with reduced motion handled everywhere.

Example content across the site lives in one fictional company, Maré, a Lisbon company whose app books surf lessons.

## Add it to an app

In the app's folder, new or existing:

```sh
npx antonio-ui init
npx antonio-ui add button card dialog
```

`init` adds the theme as its own file, antonio.css, and lists anything of the app's own that clashes. `add` brings each piece with everything it imports, never replaces a file the app edited, and type checks the app after. Night is the `dark` class on the html element. The full guide is on [Get started](https://antonio-ui.vercel.app/get-started), and agents can read [/llms.txt](https://antonio-ui.vercel.app/llms.txt).

## Run the site

```sh
npm install
npm run dev
```

Then open http://localhost:3000. Before a merge, `npm run check:merge` runs the lint, the project's own rules check, the build, the type check and the visual check of every block against its baseline.

## Credits and licence

António is built on open source work, each piece under its own licence: see [CREDITS.md](CREDITS.md) or [/credits](https://antonio-ui.vercel.app/credits). António itself is under the [MIT licence](LICENSE).

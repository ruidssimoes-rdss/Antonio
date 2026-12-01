# António

A component library for calm product UI. Every piece comes with its code, the theme's tokens and its motion, in Day and Night.

This is António's installer. Run it in your app's folder.

## Set up

```sh
npx antonio-ui init
```

Prepares the app and adds the theme: every token, Day and Night, the motion variables and Inter.

## Add pieces

```sh
npx antonio-ui add button
npx antonio-ui add button card dialog
npx antonio-ui add all
```

Pieces are named as on the site: button, dropdown-menu, date-picker. A piece brings what it imports: other pieces, the icons and the hooks. Blocks are added the same way, by name.

Adding a piece that is already in the app replaces it with António's copy. So an app never edits an António file: it wraps or composes the piece in a file of its own.

## Update safely

```sh
npx antonio-ui add check
node scripts/antonio-check.mjs --record
```

Adds the check and records what is installed. Record again after every add. Before an update, run `node scripts/antonio-check.mjs`: it lists each António file as unchanged, changed upstream only or edited locally, and stops with an error when one was edited, since adding again would lose that work.

## Set the brand

```sh
npx antonio-ui add brand
```

Adds a starter brand.css: the app's accent and the text on it, Day and Night. Import it after globals.css.

## When a step stops

Each step says what it is doing. If one does not finish, the installer stops and gives the path of a log with the full detail.

## More

Every piece, its code and the rules: https://antonio-ui.vercel.app

Credits for the work António is built on: https://antonio-ui.vercel.app/credits

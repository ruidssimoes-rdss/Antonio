# António

A component library for calm product UI. Every piece comes with its code, the theme's tokens and its motion, in Day and Night.

This is António's installer. Run it in your app's folder, new or existing: it looks before it writes.

## Set up

```sh
npx antonio-ui init
```

Adds the theme as its own file, antonio.css, imported once at the top of the app's main CSS file. It keeps the app's own setup and takes out only the stock theme António replaces. Then it lists what of the app's own still clashes with António: a name both set (the app's wins, since it comes after), a variant the app redefines, a line that would clear António's colours, and the app's old accent, which belongs in brand.css. It also adds Inter to the root layout, once, and the update check. Safe to run again.

Night: put the dark class on the html element. Day is the default.

## Add pieces

```sh
npx antonio-ui add button
npx antonio-ui add button card dialog
npx antonio-ui add all
```

Pieces are named as on the site: button, menu, date-picker. A piece brings what it imports: other pieces, the icons and the hooks. Blocks are added the same way, by name. To update a piece, add it again.

An app never edits an António file: it wraps or composes the piece in a file of its own. The installer records what it writes in antonio-installed.json, so it never replaces a file the app edited, or a file that is not António's (the app's own, or a stock copy), and it lists which of the app's imports a replacement would break. Nothing is written until the app says so:

```sh
npx antonio-ui add button --replace
```

After every add it type checks the app and shows only the errors the add brought. Pieces take asChild as well as render, so code written the asChild way works as it is.

`node scripts/antonio-check.mjs` lists every António file as unchanged, changed upstream only or edited locally, without writing anything.

## Set the brand

```sh
npx antonio-ui add brand
```

Adds a starter brand.css, the app's accent and the text on it, Day and Night, and imports it after antonio.css. It is the app's file: adding it again never overwrites it.

## Teach the app's agents

```sh
npx antonio-ui add skill
```

Writes António's agent skill to .claude/skills/antonio/SKILL.md: look in António before building UI by hand, add what fits, log what is missing in ANTONIO-GAPS.md instead of building a one-off, tokens only, Day and Night. It is António's file: adding it again brings the current version. The same skill is at https://www.antonio-ui.com/skill.md.

## When a step stops

Each step says what it is doing. If one does not finish, the installer stops and gives the path of a log with the full detail.

## More

Every piece, its code and the rules: https://www.antonio-ui.com

Credits for the work António is built on: https://www.antonio-ui.com/credits

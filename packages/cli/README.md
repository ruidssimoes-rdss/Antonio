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

Pieces are named as on the site: button, menu, date-picker. A piece brings what it imports: other pieces, the icons and the hooks. Blocks are added the same way, by name, with the pictures they show, written to the app's public folder (a picture the app already has is left alone). The packages a piece needs are added with the app's own package manager (npm, pnpm, bun or yarn, from its lockfile or the packageManager field).

An app never edits an António file: it wraps or composes the piece in a file of its own. The installer records what it writes in antonio-installed.json, so it never replaces a file the app edited, or a file that is not António's (the app's own, or a stock copy), and it lists which of the app's imports a replacement would break. Nothing is written until the app says so:

```sh
npx antonio-ui add button --replace
```

A pack adds every piece and block for one kind of app at once: Reading, Business, Assistant, Marketing or Ambient.

```sh
npx antonio-ui add pack reading
```

An archived piece is never a dead end: asked for by its old name, the installer says what replaced it and adds that instead (Autocomplete adds Combobox). A renamed piece works by its old name too.

After every add it type checks the app and shows only the errors the add brought. Pieces take asChild as well as render, so code written the asChild way works as it is.

## Update

```sh
npx antonio-ui update
npx antonio-ui update data-table
npx antonio-ui update --check
```

Lists the pieces António has changed since the app added them, says what changed in each, and asks before it updates the ones the app did not edit. A piece the app edited stays as it is and is named, with any piece that waits on it. To take António's file anyway, name it with `--replace`: the app's copy is kept in .antonio-backup first. `--check` only looks; `--yes` skips the question, for scripts and agents.

Pieces added before the installer kept its record show as having no record: an edit cannot be told from an update. If the app never edited them, `npx antonio-ui update --replace` brings them current and starts the record.

## Check the app against António's rules

```sh
npx antonio-ui check
npx antonio-ui check src/app/invoices
npx antonio-ui check --json
```

Reads the app's own files and says where they break António's rules, each with the file and line, the rule and how to fix it. It writes nothing.

Breaks are the theme's rules, read exactly: a colour, size, radius, shadow, weight or curve that does not come from a token, spacing between the 4px steps, an icon from outside António, an em or en dash in copy, a token the app's CSS sets over António's, and an António file edited in the app. When there is one, the check exits with 1, so it can run before a merge.

Worth a look are the composition rules that code can only hint at: a box inside a box, more than one primary and two other actions in the top row, more than four metrics, more than seven columns shown, an edit control in every row, a dash in an empty cell, a page without its Page Header top row, a title in the panel, a reading piece (Word List, Forms Table, Question and the like) on a page that is not a reading page, and colours the app names as its own tokens. They never fail the check. The rest of the composition rules need eyes; the check names them.

António's own files and brand.css are left out of the theme rules, and so are tests. To keep a line on purpose, name its rule and say why, on the line or the one above:

```tsx
{/* antonio-check-ignore colour: the partner school's logo colour, given by them */}
```

`--json` gives every finding with its rule, fix and place, for agents and scripts. `--all` lists every finding instead of the first eight of each rule. The composition rules read the code with the app's own TypeScript; without it in node_modules they are skipped, and the check says so.

## Find the piece for a job

```sh
npx antonio-ui resolve "pick a date range"
npx antonio-ui resolve "let people choose a country" --json
```

Say what the screen has to do. It gives the piece that answers, why, the runner-up and how to add it, the same answer as https://www.antonio-ui.com/resolve and the same every time. When a nearby ask belongs to another piece, the reason says so: a long or searchable list gets Combobox over Select.

Don't know the name? Say what it looks like: `resolve "bar across the top with links and tools"`. Things that look alike come back together, each with when to use it, and an answer can be a combination of pieces with one command that adds them all.

## See what António has for this app

```sh
npx antonio-ui suggest
npx antonio-ui suggest --json
```

Reads which of António's pieces the app has and which each screen uses, then says three things: archived pieces it still has and what replaced them, pieces and blocks António added since the app last took any (the ones near what it uses first), and pieces that go with the ones it uses (named as a pair, or built together in António's own blocks). Nothing is written.

## Give agents António

```sh
npx antonio-ui mcp
```

Runs António as an MCP server for agents and app builders, with four tools: `resolve` (an ask to a piece, with the reason and the runner-up), `example` (a piece's page as Markdown: when to use it, its code, its props), `suggest` (the same as the command above) and `install` (adds pieces to the app, with the same care as `add`). In an agent's MCP settings, the command is `npx` with the arguments `antonio-ui mcp`.

## See what António has

```sh
npx antonio-ui list
npx antonio-ui list forms
npx antonio-ui list reading --json
```

Prints the catalogue by job (Frame, Forms, Data, Content, Overlays, Feedback, Conversation, Site), marking the core pieces and the experimental ones, which may still change. Name a job, a pack or a kind to narrow it. `--json` gives each with its line and add command, for agents.

## Look at the finished page

```bash
npx antonio-ui look localhost:3000/bookings
```

Check reads code, so it can say the right pieces were used. Whether they make a good screen together only shows in the drawn page. Look draws a running page at 320, 390, 820, 1440 and 1920 pixels, in Day and Night, and puts the pictures on one sheet, with a blurred row that shows what leads. It measures what can be measured: what runs off the screen, words that are cut or hard to read, parts on top of each other, buttons too small for a finger, a next step that is out of view, and how much of a large screen is empty. Then it asks the eleven questions that need eyes.

It opens the Chrome, Edge or Brave on the computer (`CHROME_PATH` names another) and needs Node 22. The pictures go to `.antonio/look/`, which git leaves alone. It exits with 1 when something measured is broken. `--quick` draws Day at two sizes, `--json` is for agents.

## Tell António what the app uses

```sh
npx antonio-ui check --usage
```

Follows each page's imports, and its layouts', down to António's files, and writes the pieces and blocks each screen uses to antonio-usage.json. Copied into António, it tells the catalogue which pieces real screens use: a piece is only called stable once one does.

## Set the brand

```sh
npx antonio-ui add brand
```

Adds a starter brand.css, the app's accent and the text on it, Day and Night, and imports it after antonio.css. It is the app's file: adding it again never overwrites it.

Or let António work it out from one colour:

```
npx antonio-ui add brand --accent "#0f766e"
npx antonio-ui add brand --accent "#0f766e" --base warm --contrast high
npx antonio-ui add brand --accent "#0f766e" --page "#f7f1e6"
```

It writes brand.css whole, Day and Night: the nearest values to the accent that read at 4.5:1, light or dark words for buttons, and the accent carried to Primary, the focus ring, the range, selected text, the current row and chart marks. `--base` is neutral, warm or cool and tints the greys. `--contrast` is soft, standard or high. `--page` takes one colour: a light one is the Day page and Night takes its hue, a dark one is the Night page and Day takes its hue. Cards, menus, the app frame, greys and status colours are worked out from it, so every word still reads. A file made this way is replaced when the line is run again; a hand written one is kept unless `--yes` is given. `antonio-ui check` reads brand.css either way and fails a pair that is hard to read.

## Teach the app's agents

```sh
npx antonio-ui add skill
```

Writes António's agent skill to .claude/skills/antonio/SKILL.md: look in António before building UI by hand, add what fits, log what is missing in ANTONIO-GAPS.md instead of building a one-off, tokens only, Day and Night. It is António's file: adding it again brings the current version. The same skill is at https://www.antonio-ui.com/skill.md.

## When a step stops

Each step says what it is doing. If one does not finish, the installer stops and gives the path of a log with the full detail.

## More

Every piece, its code and the rules: https://www.antonio-ui.com

Credits for the work António is built on: https://www.antonio-ui.com/get-started#licences

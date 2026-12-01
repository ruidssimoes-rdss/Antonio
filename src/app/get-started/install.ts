// Where the site, and so the registry, is served, and the commands an app
// runs to add António. Get started, /llms.txt, the .md pages and Copy
// prompt all read them from here. scripts/registry.mjs reads siteUrl too.
const siteUrl = "https://antonio-ui.vercel.app"

// The one switch: true once Rui has published the António installer
// (packages/cli, antonio-ui) to npm. Until then every command on the site is
// the registry command, since the installer's would not work for a visitor.
const installerPublished = false

// The commands before the installer: the registry installer underneath,
// pointed at the António registry.
const registryAdd = (items: string[]) => `npx shadcn@latest add ${items.map((item) => `@antonio/${item}`).join(" ")}`
const registryInstall = {
  setup: ["npx shadcn@latest init -b base", `npx shadcn@latest registry add @antonio=${siteUrl}/r/{name}.json`, registryAdd(["antonio-theme"])],
  add: registryAdd,
}

// The António installer's commands. It knows the theme, brand and every
// piece by their short names (antonio-all is all).
const installerInstall = {
  setup: ["npx antonio-ui init"],
  add: (items: string[]) => `npx antonio-ui add ${items.map((item) => item.replace(/^antonio-/, "")).join(" ")}`,
}

const { setup, add } = installerPublished ? installerInstall : registryInstall

// The installer always replaces a file it adds; the registry installer
// needs --overwrite to.
const overwrite = (items: string[]) => (installerPublished ? add(items) : `${add(items)} --overwrite`)

// The safe update: an app never edits an António file, it wraps or composes
// in its own. The check (antonio-check) says which António files were
// edited in the app before an add with overwrite would replace them.
const checkRun = "node scripts/antonio-check.mjs"

const install = {
  setup,
  theme: add(["antonio-theme"]),
  example: add(["button"]),
  all: add(["antonio-all"]),
  brand: add(["antonio-brand"]),
  check: add(["antonio-check"]),
  record: `${checkRun} --record`,
  update: [checkRun, overwrite(["button"]), `${checkRun} --record`],
}

// The registry items a code sample imports, in order.
function itemsIn(code: string) {
  return [...new Set([...code.matchAll(/from "@\/components\/ui\/([a-z0-9-]+)"/g)].map((match) => match[1]))]
}

// A piece's own item: the file named after it, or else the first its code
// imports (Menu is dropdown-menu). The same rule as scripts/registry.mjs.
function pieceItem({ slug, code }: { slug: string; code: string }) {
  const items = itemsIn(code)
  return items.includes(slug) ? slug : items[0]
}

// The command that installs what a sample uses, or the theme when it uses no piece.
function addCommand(code: string) {
  const items = itemsIn(code)
  return items.length > 0 ? add(items) : install.theme
}

export { siteUrl, installerPublished, install, add, itemsIn, pieceItem, addCommand }

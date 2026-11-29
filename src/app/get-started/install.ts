// Where the site, and so the registry, is served, and the commands an app
// runs to add António. Get started, /llms.txt, the .md pages and Copy
// prompt all read them from here. scripts/registry.mjs reads siteUrl too.
const siteUrl = "https://antonio-ui.vercel.app"

const add = (items: string[]) => `npx shadcn@latest add ${items.map((item) => `@antonio/${item}`).join(" ")}`

const install = {
  init: "npx shadcn@latest init -b base",
  registry: `npx shadcn@latest registry add @antonio=${siteUrl}/r/{name}.json`,
  theme: add(["antonio-theme"]),
  example: add(["button"]),
  all: add(["antonio-all"]),
  brand: add(["antonio-brand"]),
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

export { siteUrl, install, itemsIn, pieceItem, addCommand }

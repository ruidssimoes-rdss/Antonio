// Where the site, and so the registry, is served, and the commands an app
// runs to add António. Get started, /llms.txt, the .md pages and Copy
// prompt all read them from here. scripts/registry.mjs reads siteUrl too.
const siteUrl = "https://www.antonio-ui.com"

// Every command is the António installer (packages/cli/bin/antonio-ui.mjs).
// It looks before it writes: a new app and an existing one take the same
// commands. The one switch is where a visitor runs it from: "npm" once Rui
// has published antonio-ui there, "site" until then (the build copies the
// installer to /antonio-ui.mjs, and node runs it from there).
const installerFrom = "npm" as "npm" | "site"

const runner = installerFrom === "npm" ? "npx antonio-ui" : `curl -fsSL ${siteUrl}/antonio-ui.mjs | node --input-type=module -`

// The installer knows the theme, brand and every piece by their short names
// (antonio-all is all).
const add = (items: string[]) => `${runner} add ${items.map((item) => item.replace(/^antonio-/, "")).join(" ")}`

const checkRun = "node scripts/antonio-check.mjs"

// The same commands for each package manager's own runner, so a visitor
// copies the one their app uses. npm is the default and what /llms.txt and
// the .md pages show.
const managers = ["npm", "pnpm", "bun", "yarn"] as const
type Manager = (typeof managers)[number]
const runners: Record<Manager, string> = {
  npm: "npx antonio-ui",
  pnpm: "pnpm dlx antonio-ui",
  bun: "bunx antonio-ui",
  yarn: "yarn dlx antonio-ui",
}
const forManager = (line: string, manager: Manager) =>
  installerFrom === "npm" && line.startsWith(runners.npm) ? runners[manager] + line.slice(runners.npm.length) : line

const install = {
  runner,
  setup: [`${runner} init`],
  theme: add(["antonio-theme"]),
  example: add(["button"]),
  all: add(["antonio-all"]),
  starter: add(["app-starter", "starter-list"]),
  brand: add(["antonio-brand"]),
  replace: `${add(["button"])} --replace`,
  update: `${runner} update`,
  updateCheck: `${runner} update --check`,
  check: checkRun,
}

// The registry items a code sample imports, in order.
function itemsIn(code: string) {
  return [...new Set([...code.matchAll(/from "@\/components\/ui\/([a-z0-9-]+)"/g)].map((match) => match[1]))]
}

// A piece's own item: the file named after it, or else the file whose name
// ends in it or starts it (Menu is dropdown-menu), or else the first its code imports. The same rule as
// scripts/registry.mjs.
function pieceItem({ slug, code }: { slug: string; code: string }) {
  const items = itemsIn(code)
  if (items.includes(slug)) return slug
  return items.find((item) => item.endsWith(`-${slug}`) || slug.startsWith(`${item}-`)) ?? items[0]
}

// The command that installs what a sample uses: its pieces, and the icons
// when it imports them (init does not bring them). A sample with neither
// uses the theme, which init brings (add theme only updates it, and stops
// in an app that is not set up yet).
function addCommand(code: string) {
  const items = [...itemsIn(code), ...(/from "@\/components\/icons"/.test(code) ? ["antonio-icons"] : [])]
  return items.length > 0 ? add(items) : install.setup[0]
}

export { siteUrl, installerFrom, install, add, itemsIn, pieceItem, addCommand, managers, forManager }
export type { Manager }

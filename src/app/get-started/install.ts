import { itemOf } from "@/catalogue/item-files"

// Where the site, and so the registry, is served, and the commands an app
// runs to add António. Get started, /llms.txt, the .md pages and Copy
// prompt all read them from here. scripts/registry.mjs reads siteUrl too.
const siteUrl = "https://www.antonio-ui.com"

// Where the source and the installer live, and the licence, for the links
// on the home page, the sidebar foot, Get started and the .md pages.
const repoUrl = "https://github.com/ruidssimoes-rdss/antonio"
const npmUrl = "https://www.npmjs.com/package/antonio-ui"
const licence = { name: "MIT", url: `${repoUrl}/blob/main/LICENSE` }

// Every command is the António installer (packages/cli/bin/antonio-ui.mjs).
// It looks before it writes: a new app and an existing one take the same
// commands. The one switch is where a visitor runs it from: "npm" once
// antonio-ui is published there, "site" until then (the build copies the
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
  rules: `${runner} check`,
  check: checkRun,
}

// What an app needs before init, in the order init checks them. Get
// started, /llms.txt and the skill read them from here;
// the installer checks the same list (requirementProblems in
// packages/cli/bin/antonio-ui.mjs) and writes nothing while one is missing.
const requirements = [
  { name: "next", need: "15 or newer, with the App Router" },
  { name: "react", need: "19" },
  { name: "tailwindcss", need: "4, imported in the app's main CSS file" },
  { name: "TypeScript", need: "a tsconfig.json: the pieces are .tsx files" },
  { name: "@/*", need: "the import alias, in tsconfig.json's paths" },
  { name: "Node", need: "20.18 or newer" },
] as const

const requirementsLine =
  "Needs next 15 or newer with the App Router, react 19, tailwindcss 4, TypeScript with the @/* alias, and Node 20.18 or newer. Other frameworks and bundlers are not supported."

// A new app with every requirement, ready for init.
const newApp = 'npx create-next-app@latest my-app --ts --tailwind --app --src-dir --import-alias "@/*" --yes'

// The registry items a code sample imports, in order.
function itemsIn(code: string) {
  return [...new Set([...code.matchAll(/from "@\/components\/ui\/([a-z0-9-]+)"/g)].map((match) => itemOf(match[1])))]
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

export { siteUrl, repoUrl, npmUrl, licence, installerFrom, install, add, itemsIn, pieceItem, addCommand, managers, forManager, requirements, requirementsLine, newApp }
export type { Manager }

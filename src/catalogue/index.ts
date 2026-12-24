import data from "./catalogue.json"

// The catalogue as the site reads it: src/catalogue/catalogue.json, written
// by scripts/catalogue.mjs from the cards. Every list on the site that names
// pieces and blocks (the sidebar, Search, the Catalogue, the pack pages,
// /llms.txt) reads it here.

type Ref = { kind: string; slug: string }

type CatalogueItem = {
  kind: "piece" | "block" | "pattern" | "rule" | "foundation" | "motion"
  slug: string
  name: string
  line: string
  short?: string
  path: string
  status: "experimental" | "stable" | "archived" | "internal"
  job?: string
  tags?: string[]
  pack?: string
  layer?: "core" | "composed"
  number?: number
  aliases: string[]
  supersededBy?: string
  redirectTo?: string
  alternativeTo: string[]
  pairsWith: string[]
  composedOf: Ref[]
  usedIn: Ref[]
  usedBy: string[]
  requiresTokens: string[]
  synonyms: string[]
  // The asks it answers, and the asks it sends elsewhere (src/catalogue/intents.ts).
  intents?: string[]
  notFor?: { when: string; signals: string[]; use: string }[]
  // Where the installer writes it.
  files?: string[]
  size?: number
  a11y?: string
  since?: string
}

type PackInfo = { slug: string; name: string; line: string }

const items = data.items as CatalogueItem[]
const jobs = data.jobs as string[]
const packs = data.packs as PackInfo[]

const isLive = (item: CatalogueItem) => item.status === "stable" || item.status === "experimental"
const isBuilt = (item: CatalogueItem) => item.kind === "piece" || item.kind === "block"

// Pieces and blocks a person can add today, in the jobs' order, A to Z.
const built = items
  .filter((item) => isBuilt(item) && isLive(item))
  .sort((a, b) => jobs.indexOf(a.job!) - jobs.indexOf(b.job!) || a.name.localeCompare(b.name))

const core = built.filter((item) => item.layer === "core")

const packOf = (slug: string) => packs.find((pack) => pack.slug === slug)

// The fields Search and the Catalogue need on the client, and nothing more.
type CatalogueRow = Pick<CatalogueItem, "kind" | "slug" | "name" | "line" | "short" | "path" | "status" | "job" | "pack" | "layer" | "usedBy" | "synonyms" | "intents" | "notFor">

const row = ({ kind, slug, name, line, short, path, status, job, pack, layer, usedBy, synonyms, intents, notFor }: CatalogueItem): CatalogueRow => ({
  kind,
  slug,
  name,
  line,
  ...(short && { short }),
  path,
  status,
  job,
  pack,
  layer,
  usedBy,
  synonyms,
  ...(intents && { intents, notFor }),
})

export { items, jobs, packs, built, core, isLive, isBuilt, packOf, row }
export type { CatalogueItem, CatalogueRow, PackInfo }

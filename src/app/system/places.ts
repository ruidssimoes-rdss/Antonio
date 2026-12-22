import { items, isLive, jobs, packs } from "@/catalogue"

// Where everything in António lives. Each section is an index in two steps:
// a group, then what is in it. The index, Search and the bars read this one
// list. Every live item has exactly one place: a new one with no place stops
// the build, by name.

type Thing = { href: string; name: string; kind: string; slug: string; synonyms: string[] }
type Place = { name: string; section: "catalogue" | "foundations" | "patterns" | "docs"; things: Thing[] }

// The ready screens, after the pieces.
const screens: [string, string][] = [
  ["App", "starter-overview starter-list starter-detail starter-settings dashboard-header table-with-filters right-panels command-palette reconciliation agent-approval"],
  ["Account", "sign-in onboarding-checklist questionnaire settings team-permissions billing-usage unsaved-changes empty-states"],
  ["Course", "today course-home chapter lesson practice exam results flashcards words word verb-forms long-read"],
  ["Marketing", "editorial-page site-hero site-nav section-header feature-grid steps pricing faq footer portfolio-home project-page"],
]

const live = new Map(items.filter(isLive).map((item) => [`${item.kind}:${item.slug}`, item]))
const placed = new Set<string>()

function pick(kind: string, slugs: string): Thing[] {
  return slugs.split(" ").map((slug) => {
    const item = live.get(`${kind}:${slug}`)
    if (!item) throw new Error(`places: no live ${kind} called ${slug}`)
    if (placed.has(item.path)) throw new Error(`places: ${slug} has two places`)
    placed.add(item.path)
    return { href: item.path, name: item.name, kind, slug, synonyms: item.synonyms }
  })
}

const page = (href: string, name: string, ...synonyms: string[]): Thing => ({ href, name, kind: "page", slug: href, synonyms })
// A part of a foundation, at an address under it.
const part = (href: string, name: string, ...synonyms: string[]) => page(`/foundations/${href}`, name, ...synonyms)

const piecesOf = (job: string) =>
  [...live.values()]
    .filter((item) => item.kind === "piece" && item.job === job)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug }) => slug)
    .join(" ")

const all = (kind: string) => [...live.values()].filter((item) => item.kind === kind).map(({ slug }) => slug).join(" ")

const places: Place[] = [
  ...jobs.map((job): Place => ({ name: job, section: "catalogue", things: pick("piece", piecesOf(job)) })),
  ...screens.map(([name, slugs]): Place => ({ name, section: "catalogue", things: pick("block", slugs) })),
  {
    name: "Colour",
    section: "foundations",
    things: [
      { ...pick("foundation", "colour")[0], name: "Surfaces" },
      part("colour/text", "Text"),
      part("colour/lines", "Lines", "border", "edge"),
      part("colour/actions", "Actions", "primary", "secondary"),
      part("colour/status", "Status", "success", "warning", "destructive", "info"),
      part("colour/charts", "Charts"),
      part("colour/selection", "Selection", "cobalt", "selected"),
      ...pick("foundation", "day-and-night"),
    ],
  },
  { name: "Type", section: "foundations", things: pick("foundation", "faces text headings figures code") },
  { name: "Space", section: "foundations", things: [...pick("foundation", "size spacing corners layout"), { ...pick("foundation", "surfaces")[0], name: "Depth" }] },
  { name: "States", section: "foundations", things: pick("foundation", "states selection focus") },
  { name: "Icons", section: "foundations", things: [{ ...pick("foundation", "icons")[0], name: "Icon set" }, part("icons/sizes", "Icon sizes")] },
  { name: "Motion", section: "foundations", things: pick("motion", all("motion")) },
  { name: "Patterns", section: "patterns", things: [...pick("pattern", all("pattern")), page("/patterns/rules", "Rules", "guidelines", "composition")] },
  {
    name: "Docs",
    section: "docs",
    things: [
      page("/get-started", "Get started", "install", "setup"),
      page("/get-started/install", "Install guide", "setup", "requirements", "commands"),
      page("/credits", "Credits", "licence", "license", "open source"),
      page("/canvas", "Canvas", "board", "layout"),
    ],
  },
  {
    name: "Packs",
    section: "docs",
    things: packs.filter(({ slug }) => slug !== "base").map(({ slug, name }) => ({ href: `/packs/${slug}`, name, kind: "pack", slug, synonyms: ["pack", "set"] })),
  },
]

const lost = [...live.values()].filter((item) => item.kind !== "rule" && !placed.has(item.path))
if (lost.length) throw new Error(`places: ${lost.map(({ slug }) => slug).join(", ")} has no place (src/app/system/places.ts)`)

// The pages before and after one, in the order its section lists them.
function neighbours(href: string) {
  const section = places.find(({ things }) => things.some((thing) => thing.href === href))?.section
  const order = places.filter((place) => place.section === section).flatMap(({ things }) => things).filter((thing) => thing.href !== "/canvas")
  const at = order.findIndex((thing) => thing.href === href)
  const near = (thing: Thing | undefined) => thing && { href: thing.href, name: thing.name }
  return at < 0 ? {} : { previous: near(order[at - 1]), next: near(order[at + 1]) }
}

export { neighbours, places }
export type { Place, Thing }

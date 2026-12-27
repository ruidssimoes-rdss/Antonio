import { items, isLive, jobs, packs } from "@/catalogue"
import { combinations } from "@/catalogue/combinations"

// Where everything in António lives. Each section is an index in two steps:
// a group, then what is in it. The index, Search and the bars read this one
// list. Every live item has exactly one place: a new one with no place stops
// the build, by name. Every group, and Foundations over its groups, has a page
// of its own at its address: a card for everything in it.

type Thing = { href: string; name: string; kind: string; slug: string; synonyms: string[] }
type Place = { href: string; name: string; section: "catalogue" | "foundations" | "patterns" | "packs"; things: Thing[] }

// The ready screens, after the pieces.
const screens: [string, string][] = [
  ["App", "starter-overview starter-list starter-detail starter-settings right-panels command-palette messages week reconciliation agent-approval"],
  ["Account", "sign-in onboarding-checklist questionnaire team-permissions invoices invoice-page billing-usage unsaved-changes empty-states"],
  ["Course", "today chapter practice chapter-test exam results flashcards words word verb-forms long-read read-along-lesson"],
  ["Marketing", "editorial-page site-nav pricing"],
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

// The first page of a foundation whose own address is its group's page.
const first = (slug: string, address: string, name: string, ...synonyms: string[]): Thing => ({ ...pick("foundation", slug)[0], href: `/foundations/${address}`, name, synonyms })

const piecesOf = (job: string) =>
  [...live.values()]
    .filter((item) => item.kind === "piece" && item.job === job)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug }) => slug)
    .join(" ")

const all = (kind: string) => [...live.values()].filter((item) => item.kind === kind).map(({ slug }) => slug).join(" ")

const places: Place[] = [
  ...jobs.map((job): Place => ({ href: `/catalogue/${job.toLowerCase()}`, name: job, section: "catalogue", things: pick("piece", piecesOf(job)) })),
  // Pieces that are wanted together, between the pieces and the screens.
  { href: "/catalogue/combinations", name: "Combinations", section: "catalogue", things: combinations.map(({ slug, name }) => ({ href: `/combinations/${slug}`, name, kind: "combination", slug, synonyms: [] })) },
  ...screens.map(([name, slugs]): Place => ({ href: `/catalogue/${name.toLowerCase()}`, name, section: "catalogue", things: pick("block", slugs) })),
  {
    href: "/foundations/colour",
    name: "Colour",
    section: "foundations",
    things: [
      first("colour", "colour/surfaces", "Surfaces", "background"),
      part("colour/text", "Text"),
      part("colour/lines", "Lines", "border", "edge"),
      part("colour/actions", "Actions", "primary", "secondary"),
      part("colour/status", "Status", "success", "warning", "destructive", "info"),
      part("colour/charts", "Charts"),
      part("colour/selection", "Selection", "cobalt", "selected"),
      ...pick("foundation", "day-and-night"),
    ],
  },
  { href: "/foundations/type", name: "Type", section: "foundations", things: pick("foundation", "faces text headings figures code") },
  { href: "/foundations/space", name: "Space", section: "foundations", things: [...pick("foundation", "size spacing corners layout"), { ...pick("foundation", "surfaces")[0], name: "Depth" }] },
  { href: "/foundations/states", name: "States", section: "foundations", things: [first("states", "states/controls", "Controls", "hover", "pressed", "disabled"), ...pick("foundation", "selection focus")] },
  { href: "/foundations/icons", name: "Icons", section: "foundations", things: [first("icons", "icons/set", "Icon set"), part("icons/sizes", "Icon sizes")] },
  { href: "/motion", name: "Motion", section: "foundations", things: pick("motion", all("motion")) },
  { href: "/patterns", name: "Patterns", section: "patterns", things: [...pick("pattern", all("pattern")), page("/patterns/rules", "Rules", "guidelines", "composition")] },
  {
    href: "/packs",
    name: "Packs",
    section: "packs",
    things: packs.filter(({ slug }) => slug !== "base").map(({ slug, name }) => ({ href: `/packs/${slug}`, name, kind: "pack", slug, synonyms: ["pack", "set"] })),
  },
]

const lost = [...live.values()].filter((item) => item.kind !== "rule" && !placed.has(item.path))
if (lost.length) throw new Error(`places: ${lost.map(({ slug }) => slug).join(", ")} has no place (src/app/system/places.ts)`)

// The pages in no group, at the head of the list.
const heads: Thing[] = [
  page("/catalogue", "Catalogue", "components", "home"),
  page("/get-started", "Get started", "install", "setup", "requirements", "commands", "credits", "licence", "license", "open source"),
  page("/tinker", "Tinker", "try", "play", "lab", "sandbox", "playground", "combine"),
]

// The groups' own pages. Each finds the words of the item it is named after.
const overviews: Thing[] = [
  page("/foundations", "Foundations", "tokens", "theme"),
  ...places.map(({ href, name }) => page(href, name, ...(items.find((item) => isLive(item) && item.path === href)?.synonyms ?? []))),
]

// The pages before and after one, in the order the list has them: a group's
// own page, then what is in it.
function neighbours(href: string) {
  const section = href === "/foundations" ? "foundations" : places.find((place) => place.href === href || place.things.some((thing) => thing.href === href))?.section
  const order = [
    ...(section === "foundations" ? [overviews[0]] : []),
    ...places.filter((place) => place.section === section).flatMap((place) => [{ href: place.href, name: place.name }, ...place.things]),
  ]
  const at = order.findIndex((thing) => thing.href === href)
  const near = (thing: { href: string; name: string } | undefined) => thing && { href: thing.href, name: thing.name }
  return at < 0 ? {} : { previous: near(order[at - 1]), next: near(order[at + 1]) }
}

export { heads, neighbours, overviews, places }
export type { Place, Thing }

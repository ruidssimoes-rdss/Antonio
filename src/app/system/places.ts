import { items, isLive, packs } from "@/catalogue"

// Where everything in António lives. Four groups of places, each place a
// short list a person can take in at a glance (17 at most), in the order it
// is used, not A to Z. The Finder, the bar's arrows and a page's address in
// the bar all read this one list. Every live item has exactly one place: a
// new one with no place stops the build, by name.

type Thing = { href: string; name: string; kind: string; slug: string; synonyms: string[] }
type Place = { slug: string; name: string; group: string; things: Thing[] }

const pieces: [string, string][] = [
  ["Actions", "button button-group toggle toggle-group copy-button link action-bar toolbar theme-toggle"],
  ["Choosing", "switch checkbox radio-group segmented-control select combobox slider rating swatch-picker"],
  ["Writing", "input input-group textarea search-input password-input input-otp number-field tags-input inline-edit"],
  ["Forms", "field form label filter-bar file-upload inspector"],
  ["Time", "calendar date-picker period-picker time-picker timer timeline activity-calendar"],
  ["Moving around", "app-shell sidebar nav-item navigation-menu page-header breadcrumb tabs stepper pagination tree-view command"],
  ["Layout", "card item collapsible accordion separator resizable split-layout scroll-area aspect-ratio"],
  ["Layers", "dialog alert-dialog confirm-popover sheet drawer popover hover-card peek-card menu context-menu tooltip shortcut-sheet tour"],
  ["Data", "table data-table description-list stat-card stat-row chart density-strip meter diff"],
  ["Marks", "avatar badge status-dot kbd rolling-counter truncate brand-mark animated-icon"],
  ["Feedback", "alert banner toast note empty error-state progress spinner skeleton notification-inbox"],
  ["Conversation", "prompt-box message bubble message-scroller marker trace pulse context-meter attachment"],
  ["Reading", "text prose code-block reader paged-reader section-reader document-viewer page-grid page-strip corner-fold"],
  ["Learning", "course-frame course-outline intro-card scene question exam-part answer-field word-tiles flashcard word-card word-list forms-table listen-player"],
  ["Pictures", "media-slot carousel lightbox image-compare screen-stage orb brand-sphere glass-mark halftone-field"],
]

const screens: [string, string][] = [
  ["App", "starter-overview starter-list starter-detail starter-settings dashboard-header table-with-filters right-panels command-palette reconciliation agent-approval"],
  ["Account", "sign-in onboarding-checklist questionnaire settings team-permissions billing-usage unsaved-changes empty-states"],
  ["Course", "today course-home chapter lesson practice exam results flashcards words word verb-forms long-read"],
  ["Site", "editorial-page site-hero site-nav section-header feature-grid steps pricing faq footer portfolio-home project-page"],
]

const pagesIn = {
  Patterns: [{ href: "/patterns/rules", name: "Rules", kind: "page", slug: "rules", synonyms: ["guidelines", "composition"] }],
  Packs: packs.filter(({ slug }) => slug !== "base").map(({ slug, name }) => ({ href: `/packs/${slug}`, name, kind: "pack", slug, synonyms: ["pack", "set"] })),
  Start: [
    { href: "/get-started", name: "Get started", kind: "page", slug: "get-started", synonyms: ["install", "setup"] },
    { href: "/get-started/install", name: "Install guide", kind: "page", slug: "install", synonyms: ["setup", "requirements", "commands"] },
    { href: "/canvas", name: "Canvas", kind: "page", slug: "canvas", synonyms: ["board", "layout"] },
    { href: "/credits", name: "Credits", kind: "page", slug: "credits", synonyms: ["licence", "license", "open source"] },
  ],
}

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

const all = (kind: string) => [...live.values()].filter((item) => item.kind === kind).map(({ slug }) => slug).join(" ")
const place = (group: string, name: string, things: Thing[]): Place => ({ slug: name.toLowerCase().replace(/ /g, "-"), name, group, things })

const places: Place[] = [
  place("", "Start", pagesIn.Start),
  ...pieces.map(([name, slugs]) => place("Pieces", name, pick("piece", slugs))),
  ...screens.map(([name, slugs]) => place("Screens", name, pick("block", slugs))),
  place("System", "Foundations", pick("foundation", all("foundation"))),
  place("System", "Motion", pick("motion", all("motion"))),
  place("System", "Patterns", [...pagesIn.Patterns, ...pick("pattern", all("pattern"))]),
  place("System", "Packs", pagesIn.Packs),
]

const lost = [...live.values()].filter((item) => item.kind !== "rule" && !placed.has(item.path))
if (lost.length) throw new Error(`places: ${lost.map(({ slug }) => slug).join(", ")} has no place (src/app/system/places.ts)`)

export { places }
export type { Place, Thing }

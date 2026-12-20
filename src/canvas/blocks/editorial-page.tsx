"use client"

import type { ReactNode } from "react"

import {
  EditorialFooter,
  EditorialHeader,
  EditorialHero,
  EditorialLead,
  EditorialPricing,
  EditorialTools,
  EditorialWays,
  EditorialWideScreen,
  editorialProduct,
  editorialSections,
  type EditorialProduct,
} from "@/components/blocks/editorial-page"
import { SiteColumn } from "@/components/ui/site-column"
import type { BlockManifestEntry, EditableField, PackManifest, Spacing } from "@/canvas/manifest"

// The Editorial page's entries in the Block Manifest: its sections, the
// looks each one has, and the words and pictures a board can change. The
// sections with one look and no marked fields come straight from the
// block's own list, so a section added there shows here with nothing more.

const file = "src/components/blocks/editorial-page.tsx"
const base = { category: "site" as const, pack: "editorial", kind: "section" as const, file, spacingSteps: ["section", "joined"] as Spacing[] }

type Data = { data?: never; look?: never }
const product = (props: object) => props as { data?: EditorialProduct }
const look = <T extends string>(props: object) => (props as { look?: T }).look

const heading = (at: string): EditableField[] => [
  { path: `${at}.heading.claim`, kind: "text", label: "Heading" },
  { path: `${at}.heading.rest`, kind: "text", label: "Heading, the quiet part" },
]
const items = (at: string, count: number, fields: [string, string][]): EditableField[] =>
  Array.from({ length: count }, (_, i) => fields.map(([key, label]): EditableField => ({ path: `${at}.items.${i}.${key}`, kind: "text", label: `${label} ${i + 1}` }))).flat()

const count = (at: "tools" | "ways" | "pricing") => editorialProduct[at]?.items.length ?? 0

// The sections with looks or fields of their own.
const own: BlockManifestEntry[] = [
  {
    ...base,
    id: "hero",
    name: "Hero",
    group: "Open",
    shape: "lead",
    export: "EditorialHero",
    looks: [
      { key: "picture", label: "With a picture", width: 440 },
      { key: "mark", label: "With the brand's mark", width: 440 },
    ],
    editableFields: [
      { path: "hero.claim", kind: "text", label: "Headline" },
      { path: "hero.line", kind: "text", label: "Line", multiline: true },
    ],
    defaults: editorialProduct,
    lookProp: (key) => (key === "mark" ? " mark" : ""),
    component: (props: Data) => <EditorialHero data={product(props).data} mark={look(props) === "mark"} />,
  },
  {
    ...base,
    id: "wide",
    name: "Wide screen",
    group: "Show",
    shape: "picture",
    export: "EditorialWideScreen",
    spacingSteps: ["joined", "section"] as Spacing[],
    looks: [
      { key: "window", label: "Window, cut flat at its foot", width: 680 },
      { key: "stage", label: "On a stage", width: 680 },
    ],
    editableFields: [{ path: "wide.src", kind: "image", label: "Screen", nightPath: "wide.srcDark" }],
    defaults: editorialProduct,
    component: (props: Data) => <EditorialWideScreen data={product(props).data} look={look(props)} />,
  },
  {
    ...base,
    id: "tools",
    name: "Feature grid",
    group: "Show",
    shape: "tiles",
    export: "EditorialTools",
    looks: [
      { key: "tiles", label: "Two up, marks on a tile", width: 440 },
      { key: "plain", label: "Two up, plain marks", width: 440 },
      { key: "three", label: "Three up, out to 680", width: 680 },
    ],
    editableFields: [...heading("tools"), ...items("tools", count("tools"), [["name", "Name"], ["line", "Line"]])],
    defaults: editorialProduct,
    component: (props: Data) => <EditorialTools data={product(props).data} look={look(props)} />,
  },
  {
    ...base,
    id: "ways",
    name: "Ways in",
    group: "Act",
    shape: "list",
    export: "EditorialWays",
    looks: [
      { key: "rows", label: "Rows in one frame", width: 440 },
      { key: "split", label: "One frame split in three, out to 680", width: 680 },
    ],
    editableFields: [...heading("ways"), ...items("ways", count("ways"), [["name", "Name"], ["line", "Line"]])],
    defaults: editorialProduct,
    component: (props: Data) => <EditorialWays data={product(props).data} look={look(props)} />,
  },
  {
    ...base,
    id: "pricing",
    name: "Pricing",
    group: "Act",
    shape: "card",
    export: "EditorialPricing",
    looks: [
      { key: "open", label: "Open, between hairlines", width: 680 },
      { key: "frame", label: "In one frame", width: 680 },
    ],
    editableFields: [...heading("pricing"), ...items("pricing", count("pricing"), [["name", "Plan"], ["price", "Price"], ["line", "Line"]])],
    defaults: editorialProduct,
    component: (props: Data) => <EditorialPricing data={product(props).data} look={look(props)} />,
  },
]

// Every other section of the block, as the block lists it: one look, in
// the column, its own placeholder words.
const listed: BlockManifestEntry[] = editorialSections
  .filter(({ id }) => !own.some((entry) => entry.id === id))
  .map(({ id, name, group, shape, export: name_, Section }) => ({
    ...base,
    id,
    name,
    group,
    shape,
    export: name_,
    looks: [{ key: "standard", label: "Standard", width: 440 }],
    editableFields: [],
    defaults: {},
    component: () => <Section />,
  }))

const editorialEntries: BlockManifestEntry[] = [...own, ...listed]

function Page({ children }: { children: ReactNode }) {
  return (
    <SiteColumn>
      <EditorialHeader data={editorialProduct} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">{children}</main>
      <div className="pb-10">
        <EditorialFooter data={editorialProduct} />
      </div>
    </SiteColumn>
  )
}

function Column({ children }: { children: ReactNode }) {
  return (
    <SiteColumn>
      <main className="flex flex-col py-16">{children}</main>
    </SiteColumn>
  )
}

function Joined({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-16">{children}</div>
}

const editorialPack: PackManifest = {
  id: "editorial",
  name: "Editorial",
  category: "site",
  Page,
  Column,
  Joined,
  Lead: EditorialLead,
  code: {
    from: "@/components/blocks/editorial-page",
    data: "editorialProduct",
    dataType: "EditorialProduct",
    imports: ['import { SiteColumn } from "@/components/ui/site-column"'],
    before: ["<SiteColumn>", "  <EditorialHeader data={content} />", '  <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">'],
    after: ["  </main>", '  <div className="pb-10">', "    <EditorialFooter data={content} />", "  </div>", "</SiteColumn>"],
    lead: ["<EditorialLead>", "</EditorialLead>"],
    joined: ['<div className="flex flex-col gap-16">', "</div>"],
  },
  pictures: [
    { src: "/blocks/editorial/screen-day.webp", srcDark: "/blocks/editorial/screen-night.webp", label: "Overview screen" },
    { src: "/blocks/editorial/clouds-day.webp", srcDark: "/blocks/editorial/clouds-night.webp", label: "Clouds" },
  ],
  starters: [
    {
      id: "product-fuller",
      name: "Product, fuller",
      sections: [{ blockId: "hero", look: "mark" }, { blockId: "wide", spaceAbove: "joined" }, { blockId: "tools" }, { blockId: "ways" }, { blockId: "pricing" }, { blockId: "questions" }],
    },
    { id: "product", name: "Product", sections: ["hero", "screen", "features", "plans", "invitation", "questions"].map((blockId) => ({ blockId })) },
    { id: "one-page", name: "One page", sections: ["hero", "photo", "story", "gallery", "how", "invitation", "questions"].map((blockId) => ({ blockId })) },
    { id: "services", name: "Services", sections: ["hero", "services", "proof", "examples", "plans", "enquiry", "questions"].map((blockId) => ({ blockId })) },
    { id: "place", name: "Place", sections: ["hero", "statement", "prices", "people", "journal", "visit", "signup"].map((blockId) => ({ blockId })) },
  ],
}

export { editorialEntries, editorialPack }

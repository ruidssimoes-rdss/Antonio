import type { ComponentType, ReactNode } from "react"

import type { AppShellAside } from "@/components/ui/app-shell"

// The Block Manifest: what Canvas knows about a block, kept beside the
// block and never written a second time in Canvas itself. A block's entry
// names its looks, the width each look is drawn at, the spacing it may
// take, the words and pictures that can be changed in place, and the
// component that ships. A new look or block shows in Canvas as soon as its
// entry says so. Entries live in src/canvas/blocks, one file per block
// file, under the same name (a block's own file ships to apps, so the
// entry cannot sit inside it); scripts/canvas.mjs checks the two agree.

type Width = 440 | 680

type Look = {
  key: string
  label: string
  // The width this look is drawn at, in the column's own pixels.
  width: Width
}

// Space above a section. A site has one beat between sections; "joined"
// sets a section close under the one it belongs to (a screen under a hero).
type Spacing = "section" | "joined"

type EditableField =
  | { path: string; kind: "text"; label: string; multiline?: boolean }
  | { path: string; kind: "image"; label: string; nightPath?: string }

type BlockManifestEntry = {
  // Stable for ever: a rename goes in aliases.
  id: string
  aliases?: string[]
  name: string
  category: "site" | "app"
  pack: string
  kind: "section" | "shell" | "panel"
  group?: string
  // What the section is made of; two of one shape back to back read badly.
  shape?: string
  // The first look is the default.
  looks: Look[]
  // The first step is the default.
  spacingSteps: Spacing[]
  editableFields: EditableField[]
  // The name it is imported under, for the page's code.
  export: string
  // How a look is written on the part in code (' look="stage"'), where it
  // is not the plain look prop; nothing for a look that needs no prop.
  lookProp?: (look: string) => string
  file: string
  // Its placeholder words and pictures: what the fields read when a board
  // changes nothing.
  defaults: object
  component: ComponentType<{ data?: never; look?: never }>
}

// A pack's page: the frame its sections stand in (the column, the header,
// the footer) and the pages a board can start from.
type PackManifest = {
  id: string
  name: string
  category: "site" | "app"
  Page: ComponentType<{ children: ReactNode }>
  // The column alone, for a section shown on its own.
  Column: ComponentType<{ children: ReactNode }>
  // Wraps the sections that are joined to one another.
  Joined: ComponentType<{ children: ReactNode }>
  // Wraps the page's first section, where a pack sets its lead apart.
  Lead?: ComponentType<{ children: ReactNode }>
  // How a page of this pack is written in code: where its parts come
  // from, the placeholder words they share, and the lines round the
  // sections. Left out, the pack's pages cannot be copied as code.
  code?: { from: string; data: string; dataType: string; imports: string[]; before: string[]; after: string[]; lead: [string, string]; joined: [string, string] }
  // Pictures a board can swap in, from the pack's own set.
  pictures: { src: string; srcDark?: string; label: string }[]
  starters: { id: string; name: string; sections: { blockId: string; look?: string; spaceAbove?: Spacing }[] }[]
}

// The widths a block can stand at: every width one of its looks is drawn at.
function allowedWidths(entry: BlockManifestEntry): Width[] {
  return [...new Set(entry.looks.map(({ width }) => width))].sort((a, b) => a - b)
}

// A look by its key, or the block's default look.
function lookOf(entry: BlockManifestEntry, key?: string): Look {
  return entry.looks.find((look) => look.key === key) ?? entry.looks[0]
}

// A value in a block's data by its dot path ("tools.items.0.name").
function readPath(data: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((at, key) => (at !== null && typeof at === "object" ? (at as Record<string, unknown>)[key] : undefined), data)
}

// The data with one value changed, copying only the objects on the path, so
// what the data holds beside plain values (icons, a wordmark) is kept as is.
function writePath<T>(data: T, path: string, value: unknown): T {
  const [key, ...rest] = path.split(".")
  // A path never reaches into what every object is built on.
  if (key === "__proto__" || key === "constructor" || key === "prototype") return data
  const base: Record<string, unknown> | unknown[] = Array.isArray(data) ? [...data] : { ...(data as Record<string, unknown>) }
  const next = rest.length ? writePath((base as Record<string, unknown>)[key] ?? {}, rest.join("."), value) : value
  ;(base as Record<string, unknown>)[key] = next
  return base as T
}

// A block's data with a board's changes laid over its placeholders.
function withOverrides<T extends object>(defaults: T, overrides: Record<string, string>): T {
  return Object.keys(overrides)
    .sort()
    .reduce((data, path) => writePath(data, path, overrides[path]), defaults)
}

// An app screen: a whole page inside the App Shell, shown as it is. Its
// states are the ones the screen itself takes (the demo first, then the
// page under strain: long, empty, error).
type ScreenManifestEntry = {
  id: string
  name: string
  group: string
  states: { key: string; label: string }[]
  // What can be docked in its aside; none where the screen takes no aside.
  asides: { key: string; label: string }[]
  component: ComponentType<{ state?: string; aside?: AppShellAside | null }>
}

export { allowedWidths, lookOf, readPath, withOverrides, writePath }
export type { BlockManifestEntry, EditableField, Look, PackManifest, ScreenManifestEntry, Spacing, Width }

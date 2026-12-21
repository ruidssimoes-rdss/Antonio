import { readFileSync } from "node:fs"
import { join } from "node:path"

import { items, isLive, type CatalogueItem } from "@/catalogue"

import type { Ref, SourceFile } from "./object"

// The files the installer writes for an item, at the paths it writes them to.
function sourceFiles(item: string): SourceFile[] {
  try {
    const entry = JSON.parse(readFileSync(join(process.cwd(), "public/r", `${item}.json`), "utf8")) as {
      files?: { path: string; target?: string; content?: string }[]
    }
    const path = (file: { path: string; target?: string }) =>
      (file.target ?? file.path).replace(/^@ui\//, "components/ui/").replace(/^@components\//, "components/").replace(/^~\//, "")
    return (entry.files ?? []).flatMap((file) => (file.content ? [{ path: path(file), content: file.content }] : []))
  } catch {
    return []
  }
}

// The other end of the parts: a piece's screens, a screen's pieces, so every
// object leads to the next. Eight at most.
function related(kind: "piece" | "block", slug: string): { title: string; list: Ref[] } | undefined {
  const item = items.find((each) => each.kind === kind && each.slug === slug)
  if (!item) return undefined
  const other = kind === "piece" ? "block" : "piece"
  const refs = (kind === "piece" ? item.usedIn : item.composedOf).filter((ref) => ref.kind === other)
  const list = refs
    .map((ref) => items.find((each) => each.kind === ref.kind && each.slug === ref.slug))
    .filter((each): each is CatalogueItem => Boolean(each && isLive(each)))
    .slice(0, 8)
    .map(({ path, name }) => ({ href: path, name }))
  return list.length ? { title: kind === "piece" ? "Used in" : "Made of", list } : undefined
}

export { related, sourceFiles }

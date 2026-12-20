import { cn } from "cn"

import { Text } from "@/components/ui/text"
import type { BlockManifestEntry } from "@/canvas/manifest"

// A gap: a place on a page for a piece António does not have yet. It
// stands where the piece would, at the width it would take, and carries a
// brief in words: what it is for and what it has to hold. The pick sheet
// lists every gap, so a missing piece is asked for in the open and never
// faked from other blocks. It belongs to every pack and ships no code.

type GapData = { title: string; brief: string }

const defaults: GapData = { title: "A piece that is missing", brief: "What it is for, what it holds, and what it must never do." }

function Gap({ data = defaults, look }: { data?: GapData; look?: string }) {
  const wide = look === "breakout"
  return (
    <div className={cn("flex flex-col gap-2 rounded-lg border border-dashed border-control-edge p-6", wide && "md:-mx-30")}>
      <Text variant="muted">Gap: no block for this yet</Text>
      <Text variant="strong" data-field="title">{data.title}</Text>
      <Text variant="reading" className="whitespace-pre-line" data-field="brief">{data.brief}</Text>
    </div>
  )
}

const gapEntry: BlockManifestEntry = {
  id: "gap",
  name: "Gap: a piece that is missing",
  category: "site",
  pack: "any",
  kind: "section",
  group: "Gap",
  shape: "gap",
  looks: [
    { key: "column", label: "In the column", width: 440 },
    { key: "breakout", label: "Out to 680", width: 680 },
  ],
  spacingSteps: ["section", "joined"],
  editableFields: [
    { path: "title", kind: "text", label: "What is missing" },
    { path: "brief", kind: "text", label: "The brief", multiline: true },
  ],
  export: "",
  file: "",
  defaults,
  component: Gap as BlockManifestEntry["component"],
}

export { gapEntry }

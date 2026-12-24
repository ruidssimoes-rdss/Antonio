import type { Board, Mood, Node } from "./model"
import { indent, placed, specOf, wrap } from "./pieces"

// What is on the table, as the code an app would write: only pieces and
// their props, in the frame of its mood.

const files = "alert avatar badge button card checkbox dialog dropdown-menu field input item navigation-menu page-header search-input segmented-control select stat-card switch table tabs text textarea toolbar".split(" ")
const pascal = (file: string) => file.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join("")
const pageParts = ["FocusedColumn", "PageActions", "PageRow", "PageSection", "PageSections", "ReadingColumn"]
const frames: Record<Mood, string | null> = { app: null, form: "FocusedColumn", reading: "ReadingColumn", site: "SiteColumn" }
const moodNames: Record<Mood, string> = { app: "App panel", form: "Form", reading: "Reading page", site: "Site" }

// The file a name comes from: the longest file name it starts with.
function fileOf(name: string) {
  if (name.endsWith("Icon")) return "icons"
  if (pageParts.includes(name)) return "ui/page-column"
  if (name === "SiteColumn") return "ui/site-column"
  const file = files.filter((each) => name.toLowerCase().startsWith(pascal(each).toLowerCase())).sort((a, b) => b.length - a.length)[0]
  return file && `ui/${file}`
}

const styleOf = (node: Node) => {
  const { fill, ink, corners, padding, width, shadow } = node.off ?? {}
  return {
    ...(fill && { background: fill }),
    ...(ink && { color: ink }),
    ...(corners && { borderRadius: `${corners}px` }),
    ...(padding && { padding: `${padding}px` }),
    ...(width && { width: `${width}px` }),
    ...(shadow && { boxShadow: "var(--paper-shadow)" }),
  }
}

function pieceCode(node: Node, alone: boolean): string {
  const spec = specOf.get(node.use)
  // Its own example is on its page; nothing here is made up for it.
  if (!spec) return `{/* ${node.use.split("/")[1]}: its example is at /${node.use.startsWith("combination") ? "combinations" : "library"}/${node.use.split("/")[1]} */}`
  const code = spec.code(node.values, rowsCode(node.rows ?? []), spec.flow === "inline" ? (node.end ? "ml-auto" : "") : placed(alone, node.end ? "ml-auto" : ""))
  if (!node.off || !Object.keys(styleOf(node)).length) return code
  const style = Object.entries(styleOf(node)).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join(", ")
  return `{/* Not António: ${spec.name} carries a style of its own. */}\n${code.replace(/^(\s*<\w+)/, `$1 style={{ ${style} }}`)}`
}

// How a row stands: on its own, in equal columns, or one after another.
const rowKind = (row: Node[]) => (row.length === 1 && specOf.get(row[0].use)?.flow !== "inline" ? "alone" : row.length > 1 && row.every(({ use }) => specOf.get(use)?.flow === "pairs") ? "columns" : "line")

const rowsCode = (rows: Node[][]): string =>
  rows
    .map((row) => {
      const kind = rowKind(row)
      const inside = row.map((node) => pieceCode(node, kind === "alone")).join("\n")
      return kind === "alone" ? inside : kind === "columns" ? wrap("<PageRow>", inside, "</PageRow>") : wrap("<PageActions>", inside, "</PageActions>")
    })
    .join("\n")

function codeOf({ mood, rows }: Board): string {
  const section = wrap("<PageSection>", rowsCode(rows), "</PageSection>")
  const frame = frames[mood]
  const body = frame ? wrap(`<${frame}>`, section, `</${frame}>`) : section
  const names = [...new Set([...body.matchAll(/<([A-Z]\w+)/g)].map(([, name]) => name)), ...(body.includes("navigationMenuTriggerStyle") ? ["navigationMenuTriggerStyle"] : [])]
  const from = Map.groupBy(names, fileOf)
  const imports = [...from].flatMap(([file, parts]) => (file ? [`import { ${parts.toSorted().join(", ")} } from "@/components/${file}"`] : [])).toSorted()
  return `${imports.join("\n")}\n\n// ${mood === "app" ? "Goes inside App Shell, whose panel sets the mood." : `Mood: ${moodNames[mood]}.`}\nexport function Made() {\n  return (\n${indent(body, 2)}\n  )\n}\n`
}

export { codeOf, moodNames, rowKind, styleOf }

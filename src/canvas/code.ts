import type { BoardPage, BoardSection } from "@/canvas/board"
import { isLocal } from "@/canvas/pictures"
import type { BlockManifestEntry, PackManifest, ScreenManifestEntry } from "@/canvas/manifest"

// A board's page as the code that builds it: the parts the page was laid
// out with, in its order, each in the look that was kept, with the words
// that were changed laid over the pack's own. Written from the manifest,
// so it names only what ships. A gap becomes a remark where the missing
// piece goes, and a picture kept in the browser is named for moving into
// the app.

type Tree = { [key: string]: Tree | string }

// The changes as a tree: "tools.items.0.name" becomes tools > items > 0.
function tree(overrides: Record<string, string>): Tree {
  const root: Tree = {}
  for (const path of Object.keys(overrides).sort()) {
    const keys = path.split(".")
    let at = root
    keys.forEach((key, i) => {
      if (i === keys.length - 1) at[key] = overrides[path]
      else at = (at[key] = typeof at[key] === "object" ? at[key] : {}) as Tree
    })
  }
  return root
}

// The tree written over a value already in code: an object is spread and
// its changed keys set, a list is walked and its changed rows set.
function over(node: Tree | string, from: string, depth: number, pad: string): string {
  if (typeof node === "string") return JSON.stringify(node)
  const keys = Object.keys(node)
  if (keys.every((key) => /^\d+$/.test(key))) {
    const row = `row${depth || ""}`
    const at = `i${depth || ""}`
    return `${from}.map((${row}, ${at}) => (${keys.map((key) => `${at} === ${key} ? ${over(node[key], row, depth + 1, pad)}`).join(" : ")} : ${row})) as typeof ${from}`
  }
  return `{\n${pad}  ...${from},\n${keys.map((key) => `${pad}  ${key}: ${over(node[key], `${from}.${key}`, depth, `${pad}  `)},\n`).join("")}${pad}}`
}

const functionName = (name: string) => {
  const words = name.replace(/[^A-Za-z0-9]+/g, " ").trim().split(" ").filter(Boolean)
  const joined = words.map((word) => word[0].toUpperCase() + word.slice(1)).join("")
  return /^[A-Z]/.test(joined) ? joined : `Page${joined}`
}

function pageCode(page: BoardPage, entries: BlockManifestEntry[], packs: PackManifest[], screens: ScreenManifestEntry[]): string {
  if (page.kind === "app") {
    const screen = screens.find(({ id }) => id === page.screen)
    return [
      `// ${page.name}: the ${screen?.name ?? page.screen} screen, as laid out in Canvas.`,
      `// Bring it into the app with: npx antonio-ui add ${page.screen}`,
      `// It opens in its demo state. The board shows it in the state "${page.state}"${page.aside === "none" ? ", with no aside" : page.aside ? `, with the ${page.aside} aside docked${page.asideWidth ? ` at ${page.asideWidth === "half" ? "half the panel" : `${page.asideWidth}px`}` : ""}` : ""}.`,
      ...(page.note ? [`// Note: ${page.note.replace(/\n/g, " ")}`] : []),
    ].join("\n")
  }
  const pack = packs.find(({ id }) => id === page.pack)
  const code = pack?.code
  if (!pack || !code) return `// ${page.name}: the ${page.pack} pack has no code to copy yet.`

  const entryOf = (section: BoardSection) => entries.find(({ id }) => id === section.blockId)
  const changes: Record<string, string> = {}
  const moved: string[] = []
  // A block used twice on a page keeps each use's words apart: the first
  // reads the page's content, each later one its own.
  const apart = new Map<string, { name: string; changes: Record<string, string> }>()
  const met = new Set<string>()
  // A later use with no words of its own reads the pack's, never the first use's.
  const plain = new Set<string>()
  for (const section of page.sections) {
    // A gap's words are its brief, not the page's.
    if (entryOf(section)?.pack === "any") continue
    const again = met.has(section.blockId)
    met.add(section.blockId)
    const own: Record<string, string> = {}
    for (const [path, value] of Object.entries(section.contentOverrides)) {
      if (isLocal(value)) moved.push(path)
      else (again ? own : changes)[path] = value
    }
    if (Object.keys(own).length) apart.set(section.id, { name: `content${apart.size + 2}`, changes: own })
    else if (again) plain.add(section.id)
  }
  const part = (section: BoardSection, pad: string): string[] => {
    const entry = entryOf(section)
    if (!entry) return []
    if (entry.pack === "any") {
      const { title, brief } = { ...(entry.defaults as { title: string; brief: string }), ...section.contentOverrides }
      return [`${pad}{/* Gap: ${title.replace(/\s+/g, " ").replace(/\*\//g, "")}. No block for this yet. ${brief.replace(/\s+/g, " ").replace(/\*\//g, "")} */}`]
    }
    const look = entry.lookProp ? entry.lookProp(section.look) : entry.looks.length > 1 && section.look !== entry.looks[0].key ? ` look="${section.look}"` : ""
    const note = section.note ? [`${pad}{/* Note: ${section.note.replace(/\s+/g, " ").replace(/\*\//g, "")} */}`] : []
    return [...note, `${pad}<${entry.export}${entry.editableFields.length ? ` data={${apart.get(section.id)?.name ?? (plain.has(section.id) && Object.keys(changes).length ? "own" : "content")}}` : ""}${look} />`]
  }

  // Sections joined to the one above stand in one group with it.
  const groups: BoardSection[][] = []
  for (const section of page.sections) {
    if (section.spaceAbove === "joined" && groups.length) groups[groups.length - 1].push(section)
    else groups.push([section])
  }
  const inner = "        "
  const body = groups.flatMap((group, i) => {
    let lines = group.flatMap((section) => part(section, group.length > 1 ? "  " : ""))
    if (group.length > 1) lines = [code.joined[0], ...lines, code.joined[1]]
    if (i === 0) lines = [code.lead[0], ...lines.map((line) => `  ${line}`), code.lead[1]]
    return lines.map((line) => `${inner}${line}`)
  })

  const used = page.sections.map(entryOf).filter((entry): entry is BlockManifestEntry => !!entry && entry.pack !== "any")
  const names = [...new Set([...[...code.before, ...code.after, ...code.lead].flatMap((line) => [...line.matchAll(/<([A-Z]\w+)/g)].map(([, name]) => name)), ...used.map((entry) => entry.export)])]
  const fromPack = names.filter((name) => !code.imports.some((line) => new RegExp(`\\b${name}\\b`).test(line))).sort()
  const changed = Object.keys(changes).length > 0 || apart.size > 0
  return [
    ...code.imports,
    `import { ${[...fromPack, code.data].join(", ")}${changed ? `, type ${code.dataType}` : ""} } from "${code.from}"`,
    "",
    `// ${page.name}, as laid out in Canvas.${page.note ? ` Note: ${page.note.replace(/\n/g, " ")}` : ""}`,
    ...moved.map((path) => `// ${path}: a picture kept in the browser. Put the file in public/ and set its path here.`),
    // The pack's own words hold every part, so each can be spread.
    ...(changed ? [`const own = ${code.data} as Required<${code.dataType}>`, `const content: ${code.dataType} = ${Object.keys(changes).length ? over(tree(changes), "own", 0, "") : "own"}`, ...[...apart.values()].map((use) => `const ${use.name}: ${code.dataType} = ${over(tree(use.changes), "own", 0, "")}`)] : [`const content = ${code.data}`]),
    "",
    `export default function ${functionName(page.name)}() {`,
    "  return (",
    ...code.before.map((line) => `    ${line}`),
    ...body,
    ...code.after.map((line) => `    ${line}`),
    "  )",
    "}",
    "",
  ].join("\n")
}

export { pageCode }

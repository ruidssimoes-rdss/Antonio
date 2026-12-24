// Reads each piece's demo and writes src/app/library/examples.json: the
// name of every example on its page, in order, and the code that draws it, so
// what a page shows and what it hands over are the same lines. Runs before
// every build.
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const root = join(fileURLToPath(import.meta.url), "..", "..")
const dir = join(root, "src/app/library/demos")
const out = {}

// The lines moved left together, so the outermost starts at the edge.
function dedent(text) {
  const lines = text.replace(/^\s*\n/, "").trimEnd().split("\n")
  const edge = Math.min(...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length))
  return lines.map((line) => line.slice(edge)).join("\n")
}

// A board (demos/board.tsx) is the page's own frame: what is handed over is
// what stands in it, each group's name a comment above it.
function unframed(text) {
  if (!text.includes("<Board>")) return text
  return text
    .replace(/^ *<\/?Board>\n?/gm, "")
    .split(/^ *<BoardGroup name="([^"]*)">\n/m)
    .slice(1)
    .reduce((parts, each, index, all) => (index % 2 ? parts : [...parts, `{/* ${each} */}\n${dedent(all[index + 1].replace(/^ *<\/BoardGroup>\n?/m, ""))}`]), [])
    .join("\n\n")
}

// Every demo file: its imports, and its own functions by name.
const files = new Map()
for (const name of readdirSync(dir).filter((file) => file.endsWith(".tsx"))) {
  const text = readFileSync(join(dir, name), "utf8")
  const file = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const parts = new Map(file.statements.filter((each) => ts.isFunctionDeclaration(each) && each.name).map((each) => [each.name.text, each]))
  const imports = file.statements.filter(ts.isImportDeclaration)
  const near = new Map()
  for (const statement of imports) {
    const from = statement.moduleSpecifier.text
    const names = statement.importClause?.namedBindings
    if (from.startsWith("./") && names && ts.isNamedImports(names)) for (const each of names.elements) near.set(each.name.text, `${from.slice(2)}.tsx`)
  }
  files.set(name, { text, imports, parts, near })
}

// The rows one demo draws, its own and those of the parts it is made of, in
// the order they stand in.
function examplesOf(name, demo) {
  const examples = []
  let known = true
  const seen = new Set()
  const read = (name, demo) => {
    const { text, imports, parts, near } = files.get(name)
    const root = parts.get(demo)
    if (!root || seen.has(`${name} ${demo}`)) return
    seen.add(`${name} ${demo}`)

    // Only what the example uses, from the files that bring it.
    const importsFor = (code) =>
      imports
        .map((statement) => {
          const from = statement.moduleSpecifier.text
          const names = statement.importClause?.namedBindings
          if (from.startsWith(".") || !names || !ts.isNamedImports(names)) return ""
          const used = names.elements.map((each) => each.getText()).filter((each) => new RegExp(`\\b${each.split(" ").pop()}\\b`).test(code))
          return used.length ? `import { ${used.join(", ")} } from "${from}"` : ""
        })
        .filter(Boolean)
        .join("\n")

    const visit = (node) => {
      if (ts.isJsxElement(node) && node.openingElement.tagName.getText() === "Row") {
        const label = node.openingElement.attributes.properties.find((each) => ts.isJsxAttribute(each) && each.name.getText() === "label")
        const value = label?.initializer && ts.isStringLiteral(label.initializer) ? label.initializer.text : null
        if (value === null) known = false
        const body = dedent(unframed(text.slice(node.openingElement.end, node.closingElement.pos)))
        examples.push({ name: value?.replace(/^[A-Z] (?=[A-Z])/, "") ?? "", code: `${importsFor(body)}\n\n${body}` })
        return
      }
      if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag = (ts.isJsxElement(node) ? node.openingElement : node).tagName.getText()
        if (parts.has(tag)) read(name, tag)
        else if (files.has(near.get(tag))) read(near.get(tag), tag)
      }
      ts.forEachChild(node, visit)
    }
    visit(root)
  }
  read(name, demo)
  return { known, examples }
}

const pieces = readFileSync(join(root, "src/app/library/pieces.tsx"), "utf8")
const home = new Map([...pieces.matchAll(/import \{([^}]*)\} from "\.\/demos\/([\w-]+)"/g)].flatMap(([, names, file]) => names.split(",").map((each) => [each.trim(), `${file}.tsx`])))
for (const [, slug, demo] of [...pieces.matchAll(/\n {4}slug: "([\w-]+)"[\s\S]*?\n {4}Demo: (\w+)/g)].sort((a, b) => (a[1] < b[1] ? -1 : 1))) {
  if (!files.has(home.get(demo))) continue
  const found = examplesOf(home.get(demo), demo)
  if (found.examples.length) out[slug] = found
}

// Each combination has one example, in one file.
const combinations = readFileSync(join(dir, "combinations.tsx"), "utf8")
for (const [, slug, demo] of combinations.matchAll(/\n {2}"([\w-]+)": (\w+Demo),/g)) out[slug] = examplesOf("combinations.tsx", demo)

writeFileSync(join(root, "src/app/library/examples.json"), `${JSON.stringify(out, null, 1)}\n`)

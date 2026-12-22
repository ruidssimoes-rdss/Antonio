// Reads each piece's demo file and writes src/app/library/examples.json: the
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

for (const name of readdirSync(dir).filter((file) => file.endsWith(".tsx")).sort()) {
  const text = readFileSync(join(dir, name), "utf8")
  const file = ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const imports = file.statements.filter(ts.isImportDeclaration)
  const examples = []
  let known = true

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
      const body = dedent(text.slice(node.openingElement.end, node.closingElement.pos))
      examples.push({ name: value?.replace(/^[A-Z] (?=[A-Z])/, "") ?? "", code: `${importsFor(body)}\n\n${body}` })
      return
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  if (examples.length) out[name.replace(/\.tsx$/, "")] = { known, examples }
}

writeFileSync(join(root, "src/app/library/examples.json"), `${JSON.stringify(out, null, 1)}\n`)

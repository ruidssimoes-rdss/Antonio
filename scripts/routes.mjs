// Writes src/routes.json: every page slug in each section (the Library's
// pieces, the Blocks, Foundations, Motion and Patterns), read from their lists. The
// proxy (src/proxy.ts) reads it to answer an unknown slug with a 404: the
// pages themselves stream their shell before they know a slug is unknown,
// so on their own they can only answer 200. `parts` are the pages under a
// foundation ("colour/text"), from the list of places. Runs before every build.
import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"

const root = join(import.meta.dirname, "..")

function slugsOf(path, list) {
  const source = ts.createSourceFile(path, readFileSync(join(root, path), "utf8"), ts.ScriptTarget.Latest, true)
  const slugs = []
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === list && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      for (const element of node.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) continue
        for (const prop of element.properties) {
          if (ts.isPropertyAssignment(prop) && prop.name.getText() === "slug" && ts.isStringLiteralLike(prop.initializer)) slugs.push(prop.initializer.text)
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  if (slugs.length === 0) throw new Error(`routes: no slugs found in ${list} (${path})`)
  return slugs
}

const routes = {
  library: slugsOf("src/app/library/pieces.tsx", "pieces"),
  blocks: slugsOf("src/app/blocks/blocks.tsx", "blocks"),
  foundations: slugsOf("src/app/foundations/foundations.tsx", "foundations"),
  motion: slugsOf("src/app/motion/motion.tsx", "behaviours"),
  patterns: ["rules", ...slugsOf("src/app/patterns/patterns.ts", "patterns")],
  parts: [...readFileSync(join(root, "src/app/system/places.ts"), "utf8").matchAll(/\bpart\("([a-z-]+\/[a-z-]+)"/g)].map(([, part]) => part),
}
if (!routes.parts.length) throw new Error("routes: no foundation parts found in src/app/system/places.ts")
writeFileSync(join(root, "src/routes.json"), `${JSON.stringify(routes, null, 2)}\n`)
console.log(`routes: ${Object.values(routes).flat().length} slugs in src/routes.json`)

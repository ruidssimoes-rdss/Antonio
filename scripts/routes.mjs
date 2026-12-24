// Writes src/routes.json: every page slug in each section (the Library's
// pieces, the Blocks, Foundations, Motion and Patterns), read from their lists. The
// proxy (src/proxy.ts) reads it to answer an unknown slug with a 404: the
// pages themselves stream their shell before they know a slug is unknown,
// so on their own they can only answer 200. `parts` are the pages under a
// foundation ("colour/text") and `catalogue` the Catalogue's groups, both from
// the list of places, as are the foundations' groups with no foundation of
// their name. Runs before every build.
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

const places = readFileSync(join(root, "src/app/system/places.ts"), "utf8")
const found = (pattern) => [...places.matchAll(pattern)].map(([, name]) => name)
const foundations = slugsOf("src/app/foundations/foundations.tsx", "foundations")
const { jobs, combinations } = JSON.parse(readFileSync(join(root, "src/catalogue/catalogue.json"), "utf8"))

const routes = {
  library: slugsOf("src/app/library/pieces.tsx", "pieces"),
  blocks: slugsOf("src/app/blocks/blocks.tsx", "blocks"),
  foundations: [...new Set([...found(/href: "\/foundations\/([a-z-]+)"/g), ...foundations])],
  motion: slugsOf("src/app/motion/motion.tsx", "behaviours"),
  patterns: ["rules", ...slugsOf("src/app/patterns/patterns.ts", "patterns")],
  combinations: combinations.map(({ slug }) => slug),
  parts: found(/\b(?:part\(|first\("[a-z-]+", )"([a-z-]+\/[a-z-]+)"/g),
  catalogue: [...jobs, "Combinations", ...found(/^ {2}\["([A-Z][a-z]+)", "/gm)].map((name) => name.toLowerCase()),
}
if (!routes.parts.length || routes.catalogue.length <= jobs.length + 1) throw new Error("routes: no foundation parts or no groups of screens found in src/app/system/places.ts")
writeFileSync(join(root, "src/routes.json"), `${JSON.stringify(routes, null, 2)}\n`)
console.log(`routes: ${Object.values(routes).flat().length} slugs in src/routes.json`)

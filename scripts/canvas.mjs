// Checks the Block Manifest that Canvas reads against the blocks it
// describes, so the two cannot drift apart:
// - every look the manifest lists is a look the block's part takes, and
//   every look the part takes is listed;
// - every field the manifest calls editable is marked in the block with
//   data-field, which is how a frame finds the words to change.
// Run by lint; exits 1 with one line per problem.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const manifests = "src/canvas/blocks"
const blocks = "src/components/blocks"
const problems = []

for (const file of readdirSync(manifests).filter((name) => name.endsWith(".tsx"))) {
  const manifest = readFileSync(join(manifests, file), "utf8")
  if (!existsSync(join(blocks, file))) {
    problems.push(`${file}: no block of that name in ${blocks}`)
    continue
  }
  const block = readFileSync(join(blocks, file), "utf8")

  // Each entry written out in full: its part's name and its looks.
  for (const [, part, looks] of manifest.matchAll(/export: "(\w+)",[\s\S]*?looks: \[([\s\S]*?)\],\n/g)) {
    const listed = [...looks.matchAll(/key: "([\w-]+)"/g)].map(([, key]) => key)
    // The whole signature, on one line or over several: up to the brace
    // that opens the body at the end of a line.
    const signature = block.match(new RegExp(`function ${part}\\(([\\s\\S]*?)\\) \\{\\n`))?.[1]
    if (signature === undefined) {
      problems.push(`${file}: ${part} is not a part of the block`)
      continue
    }
    const union = signature.match(/look\?: ((?:"[\w-]+"(?: \| )?)+)/)?.[1]
    if (!union) continue
    const taken = [...union.matchAll(/"([\w-]+)"/g)].map(([, key]) => key)
    for (const key of listed) if (!taken.includes(key)) problems.push(`${file}: ${part} has no look "${key}" (it takes ${taken.join(", ")})`)
    for (const key of taken) if (!listed.includes(key)) problems.push(`${file}: ${part} takes look "${key}", which the manifest leaves out`)
  }

  // Fields: a path written whole, a heading, or a field of each item.
  const marked = (path) => block.includes(`data-field="${path}"`) || block.includes(`data-field={\`${path}\`}`)
  for (const [, path] of manifest.matchAll(/\{ path: "([\w.]+)", kind: "(?:text|image)"/g)) if (!marked(path)) problems.push(`${file}: field ${path} is not marked with data-field in the block`)
  for (const [, at] of manifest.matchAll(/heading\("(\w+)"\)/g)) if (!block.includes(`field="${at}.heading"`)) problems.push(`${file}: the heading of ${at} is not marked in the block`)
  for (const [, at, fields] of manifest.matchAll(/items\("(\w+)", [^,]+, \[([^\n]*)\]\)/g))
    for (const [, key] of fields.matchAll(/\["(\w+)", /g)) if (!marked(`${at}.items.\${i}.${key}`)) problems.push(`${file}: field ${at}.items.n.${key} is not marked with data-field in the block`)
}

if (problems.length) {
  console.error(`canvas: ${problems.length} problem${problems.length === 1 ? "" : "s"} in the Block Manifest`)
  for (const problem of problems) console.error(`  ${problem}`)
  process.exit(1)
}
console.log("canvas: the Block Manifest matches its blocks")

// Reads the icon each piece and each ready screen already has and writes
// src/app/system/piece-icons.ts, so the list beside every page shows the same
// icon without loading the pieces themselves. Runs before every build.
import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(fileURLToPath(import.meta.url), "..", "..")
const own = new Set([...readFileSync(join(root, "src/components/icons.tsx"), "utf8").matchAll(/function (\w+Icon)\(/g)].map(([, name]) => name))

const rows = []
for (const [file, base] of [["library/pieces", "/library/"], ["blocks/blocks", "/blocks/"]]) {
  const text = readFileSync(join(root, `src/app/${file}.tsx`), "utf8")
  for (const part of text.split(/\n    slug: "/).slice(1)) {
    const slug = part.slice(0, part.indexOf('"'))
    const icon = part.match(/\n    icon: (\w+),/)?.[1]
    if (!icon) throw new Error(`piece-icons: ${slug} has no icon`)
    rows.push([base + slug, icon])
  }
}

const names = [...new Set(rows.map(([, icon]) => icon))].sort()
const from = (list, path) => (list.length ? `import {\n${list.map((name) => `  ${name},\n`).join("")}} from "${path}"\n` : "")
writeFileSync(
  join(root, "src/app/system/piece-icons.ts"),
  `// Written by scripts/piece-icons.mjs. Change an icon in pieces.tsx or blocks.tsx.\n${from(names.filter((name) => own.has(name)), "@/components/icons")}${from(names.filter((name) => !own.has(name)), "@/components/site-icons")}\nconst pieceIcons = {\n${rows.map(([href, icon]) => `  "${href}": ${icon},\n`).join("")}}\n\nexport { pieceIcons }\n`
)

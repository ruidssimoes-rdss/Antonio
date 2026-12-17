// Proof pictures for the theme generator: real blocks under generated
// themes, Day and Night, with one sheet per look. The pictures are for
// looking at, not for the repo: they go to the folder given.
// Run the built site first (npm run build, then npx next start -p 3311), then:
//   node scripts/theme-proof.mjs <out folder> [http://localhost:3311]
import { mkdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"

import { chromium } from "playwright"

import { brandCss, generateTheme } from "../packages/cli/bin/theme.mjs"

const out = resolve(process.argv[2] ?? "theme-proof")
const site = (process.argv[3] ?? "http://localhost:3311").replace(/\/$/, "")
const blocks = ["starter-overview", "billing-usage", "table-with-filters", "today", "course-home", "agent-approval"]
const looks = [
  ["1 António", {}],
  ["2 Blue", { accent: "#2f6af5" }],
  ["3 Clay, warm greys", { accent: "#b4532a", base: "warm" }],
  ["4 Teal, cool greys", { accent: "#0f766e", base: "cool" }],
  ["5 Blue, high contrast", { accent: "#2f6af5", contrast: "high" }],
]
const sides = [["Day", "light"], ["Night", "dark"]]
mkdirSync(out, { recursive: true })

const browser = await chromium.launch(process.env.ANTONIO_CHROME ? { executablePath: process.env.ANTONIO_CHROME } : {})
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
const file = (look, block, side) => `${look}, ${block}, ${side}.png`
for (const [look, inputs] of looks) {
  const css = brandCss(generateTheme(inputs))
  for (const block of blocks) {
    for (const [side, theme] of sides) {
      await page.goto(`${site}/blocks/${block}/preview?theme=${theme}`, { waitUntil: "load", timeout: 60000 })
      await page.addStyleTag({ content: css })
      await page.waitForTimeout(1200)
      await page.screenshot({ path: join(out, file(look, block, side)) })
    }
  }
  console.log(`shot ${look}`)
}

// The sheets: one per look (every block, Day over Night), and one per side
// with every look of two screens next to each other.
const sheet = async (name, title, rows, columns) => {
  const cell = (src, label) => `<figure><img src="${pathToFileURL(join(out, src)).href}"><figcaption>${label}</figcaption></figure>`
  const html = `<!doctype html><meta charset="utf-8"><style>
    body { margin: 0; padding: 40px; background: #f5f5f5; font: 500 22px/1.3 Inter, system-ui, sans-serif; color: #202020 }
    h1 { font: 600 34px/1.2 Inter, system-ui, sans-serif; margin: 0 0 28px }
    .grid { display: grid; grid-template-columns: repeat(${columns}, 1fr); gap: 20px }
    figure { margin: 0 } img { width: 100%; display: block; border-radius: 8px; box-shadow: 0 0 0 1px rgb(0 0 0 / 8%) }
    figcaption { padding: 10px 2px 8px }
  </style><h1>${title}</h1><div class="grid">${rows.map(([src, label]) => cell(src, label)).join("")}</div>`
  const path = join(out, `${name}.html`)
  writeFileSync(path, html)
  await page.setViewportSize({ width: columns * 980 + 80, height: 1000 })
  await page.goto(pathToFileURL(path).href, { waitUntil: "load" })
  await page.screenshot({ path: join(out, `${name}.png`), fullPage: true })
}
for (const [look] of looks) {
  await sheet(`Sheet, ${look}`, look, sides.flatMap(([side]) => blocks.map((block) => [file(look, block, side), `${block}, ${side}`])), 3)
}
for (const [side] of sides) {
  await sheet(`Sheet, every look, ${side}`, `Every look, ${side}`, ["starter-overview", "table-with-filters"].flatMap((block) => looks.map(([look]) => [file(look, block, side), look])), 5)
}
await browser.close()
console.log(`${looks.length * blocks.length * sides.length} pictures and ${looks.length + sides.length} sheets in ${out}`)

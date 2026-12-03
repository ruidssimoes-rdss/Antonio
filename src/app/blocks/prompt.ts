import { readFileSync } from "node:fs"
import { join } from "node:path"

import { add, itemsIn } from "@/app/get-started/install"

import type { Block } from "./blocks"
import { habitsIntro, habitsList, tokensRule } from "./habits"

// A block's one file, read at build time.
function blockCode(block: Block) {
  return readFileSync(join(process.cwd(), "src", "components", "blocks", `${block.slug}.tsx`), "utf8")
}

// An App block fills its parent (App Shell, or a centred screen), so a
// page renders it in a full-height parent. Site blocks are sections and
// size to their content.
function blockFrame(block: Block, code: string) {
  if (block.group !== "App") return ""
  const name = code.match(/export \{ (\w+Block)\b/)?.[1] ?? "Block"
  return `It fills its parent, so render it in a full-height one: <div className="h-svh"><${name} /></div>.`
}

// The pieces a block's file imports, as registry items.
function blockPieces(code: string) {
  return itemsIn(code)
}

// What Copy prompt puts on the clipboard for a block: the install command,
// what it is, the pieces it is made of, when to use it, and the rule: the
// token rule and the four habits, worded as on /llms.txt.
function buildBlockPrompt(block: Block, code: string) {
  return [
    `Install: ${add([block.slug])}`,
    `Build with the António ${block.name} block: ${block.description}`,
    `It lands as one file, components/blocks/${block.slug}.tsx, made only of these pieces: ${blockPieces(code).join(", ")}.`,
    `Use:\n${block.use.map((line) => `- ${line}`).join("\n")}`,
    blockFrame(block, code),
    "Change its content and data to fit the app; keep its pieces and their looks.",
    tokensRule,
    `${habitsIntro}\n${habitsList()}`,
  ]
    .filter(Boolean)
    .join("\n\n")
}

export { blockCode, blockFrame, blockPieces, buildBlockPrompt }

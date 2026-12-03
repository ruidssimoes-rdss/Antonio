import { readFileSync } from "node:fs"
import { join } from "node:path"

// /skill.md: António's agent skill, served as written in skills/antonio/SKILL.md
// (the same file `npx skills add` reads from the repo). Read at build time.
const skill = readFileSync(join(process.cwd(), "skills/antonio/SKILL.md"), "utf8")

export function GET() {
  return new Response(skill, { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
}

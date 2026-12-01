import { tokensRule } from "@/app/blocks/habits"
import { addCommand } from "@/app/get-started/install"

// The text "Copy prompt" puts on the clipboard: a ready prompt for an agent
// building with António, made from a page's own fields. The install command
// comes first, then the code's import lines on their own, then the use
// lines, then the sample without its imports, then the one rule.
const rule = `Use António pieces only. ${tokensRule}`

function splitImports(code: string) {
  const lines = code.split("\n")
  const imports: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith("import ")) {
      // A multi-line import runs until its from line.
      while (i < lines.length && !/ from "[^"]+"/.test(lines[i]) && !/^import "/.test(lines[i])) {
        imports.push(lines[i])
        i++
      }
      if (i < lines.length) imports.push(lines[i])
      i++
    } else if (line.trim() === "" && imports.length > 0 && lines[i + 1]?.startsWith("import ")) {
      i++
    } else break
  }
  return { imports: imports.join("\n"), sample: lines.slice(i).join("\n").trim() }
}

function buildPrompt({ name, use, code }: { name: string; use: string[]; code: string }) {
  const { imports, sample } = splitImports(code)
  const parts = [`Install: ${addCommand(code)}`, `Build with the António ${name}.`]
  if (imports) parts.push(`Import:\n${imports}`)
  if (use.length > 0) parts.push(`Use:\n${use.map((line) => `- ${line}`).join("\n")}`)
  if (sample) parts.push(`Example:\n${sample}`)
  parts.push(rule)
  return parts.join("\n\n")
}

// The code's file name in a page's Code popover: the page's slug, .tsx for
// a component sample and .css for a token sheet.
function codeFile(slug: string, code: string) {
  return `${slug}.${/^import |className=|<[A-Z]/m.test(code) ? "tsx" : "css"}`
}

export { buildPrompt, splitImports, codeFile }

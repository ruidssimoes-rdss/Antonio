import { readFileSync } from "node:fs"
import { join } from "node:path"

// The Motion pages quote the theme and the pieces straight from their source
// files at build time, so the code panels always show what the code says.

// A slice of a file from one marker up to (not including) the next.
function between(source: string, from: string, to: string) {
  const start = source.indexOf(from)
  if (start === -1) return ""
  const end = source.indexOf(to, start + from.length)
  return source.slice(start, end === -1 ? undefined : end).trimEnd()
}

// The lines of a file that match, joined.
function lines(source: string, pattern: RegExp) {
  return source
    .split("\n")
    .filter((line) => pattern.test(line))
    .map((line) => line.trim())
    .join("\n")
}

function readSource() {
  // Fixed paths, so the build traces only these files.
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")
  const genie = readFileSync(join(process.cwd(), "src/components/ui/use-genie.ts"), "utf8")
  const slider = readFileSync(join(process.cwd(), "src/components/ui/slider.tsx"), "utf8")
  const scrollProgress = readFileSync(join(process.cwd(), "src/components/ui/scroll-progress.tsx"), "utf8")
  const resizable = readFileSync(join(process.cwd(), "src/components/ui/resizable.tsx"), "utf8")
  const drum = readFileSync(join(process.cwd(), "src/components/landing/word-drum.tsx"), "utf8")

  return {
    // The motion variables, with their values (the @theme inline lines only
    // point at them, so they are left out).
    variables: lines(css, /^\s+--(ease|duration)-[\w-]+:\s+(?!var\()/),
    pageTransitions: between(css, "html[data-page-nav] {", "/* Clicks go to the live page"),
    genie: lines(genie, /^const (opening|closing) = /),
    springs: lines(slider, /^const (firm|rubber|sway) = /),
    wave: between(scrollProgress, "const edgePitch", "\n\n// Where the edge it sits on"),
    resizable: lines(resizable, /^const (HOLD|STILL_MS|STILL_PX|REPLACE_MS|KEEP|STEP) = /),
    favourite: between(resizable, "function favourite", "\nconst storageKey"),
    drum: lines(drum, /^const (fade|blur|every) = /),
  }
}

let cached: ReturnType<typeof readSource> | undefined

function source() {
  cached ??= readSource()
  return cached
}

export { source }

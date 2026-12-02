import { readdirSync, readFileSync } from "node:fs"
import { join, relative } from "node:path"

// Counts uses in the source at build time, for the Foundations pages' use
// counts. Reads every .ts and .tsx file under src/components and src/app,
// leaving out src/app/foundations, so the pages' own class strings shown as
// text never count themselves.

type SourceFile = { path: string; text: string }

// The reads happen while the pages are prerendered, so they are kept out of
// the server's file tracing (turbopackIgnore), which would otherwise ship
// the whole project with it.
function walk(dir: string, files: SourceFile[]) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(/*turbopackIgnore: true*/ dir, entry.name)
    if (entry.isDirectory()) walk(path, files)
    else if (/\.tsx?$/.test(entry.name)) files.push({ path: relative(process.cwd(), path), text: readFileSync(path, "utf8") })
  }
}

function readSources() {
  const files: SourceFile[] = []
  for (const dir of ["src/components", "src/app"]) walk(join(/*turbopackIgnore: true*/ process.cwd(), dir), files)
  return files.filter(({ path }) => !path.startsWith(join("src", "app", "foundations")))
}

let cached: SourceFile[] | undefined

function sources() {
  cached ??= readSources()
  return cached
}

// Every match of the pattern (it must carry the g flag), across the files
// whose path starts with one of the dirs (all of them by default).
function countUses(pattern: RegExp, dirs: string[] = ["src/components", "src/app"]) {
  let count = 0
  for (const { path, text } of sources()) {
    if (!dirs.some((dir) => path.startsWith(dir))) continue
    count += text.match(pattern)?.length ?? 0
  }
  return count
}

// The colour utilities a token name can follow: bg-muted, hover:bg-muted/50,
// border-t-border, ring-ring/50 and so on.
const colourUtilities =
  "bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|divide|decoration|shadow|inset-shadow|inset-ring|caret|accent|placeholder"

// A token's uses: colour utility classes that name it exactly (bg-muted, but
// not text-muted-foreground or bg-sidebar-muted when counting muted) and
// var(--token) or bg-(--token) references.
function tokenUses(token: string, dirs?: string[]) {
  const name = token.replace(/[-]/g, "\\-")
  return countUses(new RegExp(`(?:(?<![\\w-])(?:${colourUtilities})-${name}(?![\\w-])|\\(--${name}\\))`, "g"), dirs)
}

export { countUses, sources, tokenUses }

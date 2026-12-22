import { readFileSync } from "node:fs"
import { join } from "node:path"

type SourceFile = { path: string; content: string }

// The files the installer writes for an item, at the paths it writes them to.
function sourceFiles(item: string): SourceFile[] {
  try {
    const entry = JSON.parse(readFileSync(join(process.cwd(), "public/r", `${item}.json`), "utf8")) as {
      files?: { path: string; target?: string; content?: string }[]
    }
    const path = (file: { path: string; target?: string }) =>
      (file.target ?? file.path).replace(/^@ui\//, "components/ui/").replace(/^@components\//, "components/").replace(/^~\//, "")
    return (entry.files ?? []).flatMap((file) => (file.content ? [{ path: path(file), content: file.content }] : []))
  } catch {
    return []
  }
}

export { sourceFiles }
export type { SourceFile }

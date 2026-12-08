// The props of every exported piece component, read from the source by
// scripts/props.mjs into props.json before every build, and the lookup a
// code sample's imports go through. The piece pages' tables and the .md
// pages both read it.
import propsData from "./props.json"

type Prop = { name: string; type: string; required: boolean; description: string; default?: string }
type PropsComponent = { name: string; props: Prop[]; also: string }

const props = propsData as Record<string, PropsComponent[]>

// The components a sample imports from the pieces, in the order it imports
// them, each with its file.
function importedComponents(code: string) {
  const out: { file: string; component: PropsComponent }[] = []
  for (const match of code.matchAll(/import\s*\{([^}]+)\}\s*from "@\/components\/ui\/([a-z0-9-]+)"/g)) {
    const file = match[2]
    const names = match[1]
      .split(",")
      .map((name) => name.trim().replace(/^type\s+/, ""))
      .filter((name) => /^[A-Z]/.test(name))
    for (const name of names) {
      const component = props[file]?.find((entry) => entry.name === name)
      if (component) out.push({ file, component })
    }
  }
  return out
}

export { importedComponents }
export type { Prop, PropsComponent }

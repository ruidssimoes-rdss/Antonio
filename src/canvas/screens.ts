import { blocks } from "@/app/blocks/blocks"
import { asideParts } from "@/canvas/asides"
import type { ScreenManifestEntry } from "@/canvas/manifest"

// The app screens Canvas can show: every app block the site lists, with the
// states its own page switches between. A screen with none has the one.
const screens: ScreenManifestEntry[] = blocks
  .filter(({ group }) => group !== "Site")
  .map(({ slug, name, group, states, aside, Block }) => ({
    id: slug,
    name,
    group,
    states: states?.map(({ value, label }) => ({ key: value, label })) ?? [{ key: "demo", label: "Demo" }],
    asides: aside ? asideParts.map(({ key, label }) => ({ key, label })) : [],
    component: Block as ScreenManifestEntry["component"],
  }))

const screenOf = (id?: string) => screens.find((screen) => screen.id === id)

export { screenOf, screens }

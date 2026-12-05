import type { ComponentType } from "react"

import { HeavyListAfter, HeavyListBefore } from "./heavy-list"
import { HeavyRecordAfter, HeavyRecordBefore } from "./heavy-record"

// The worked screens on the Patterns page, each built twice from the same
// data and pieces: before the rules and after them.
type Screen = { slug: string; name: string; Before: ComponentType; After: ComponentType }

const screens: Screen[] = [
  { slug: "heavy-list", name: "Heavy list", Before: HeavyListBefore, After: HeavyListAfter },
  { slug: "heavy-record", name: "Heavy record", Before: HeavyRecordBefore, After: HeavyRecordAfter },
]

function getScreen(slug: string) {
  return screens.find((screen) => screen.slug === slug)
}

export { getScreen, screens }
export type { Screen }

// What a pack has to hold to be a whole app or site, and how far each one
// is. wholes.json is the list: each kind of thing someone makes, the screens
// it needs, and for each screen the block that is it today. A screen with no
// block is owed. scripts/check-whole.mjs holds the list to the blocks and
// fails the build when a kind marked whole still owes a screen.
import data from "./wholes.json"

type Screen = { name: string; roles: string[]; block?: string; state?: string }
type Kind = {
  slug: string
  name: string
  line: string
  group: "app" | "site"
  pack: string
  whole: boolean
  cover: { block: string; state?: string }
  skip?: Record<string, string>
  screens: Screen[]
}

const kinds = data.kinds as Kind[]
// Sample accents for the Make it yours bar.
const accents = data.accents

// How many of a kind's screens exist, and the ones still owed.
function progress(kind: Kind) {
  const owed = kind.screens.filter((screen) => !screen.block)
  return { have: kind.screens.length - owed.length, of: kind.screens.length, owed }
}

export { kinds, accents, progress }
export type { Kind, Screen }

"use client"

import type { ReactNode } from "react"

import { Detail, Part, type Neighbour } from "./detail"
import { Examples, type ExampleCode } from "./example"
import { Install } from "./install"
import { Things, type Card } from "./overview"
import { TryIt } from "./try-it"

// A combination's page: its one example, how to install its pieces, and the
// pieces it is made of.
function CombinationPage({ slug, name, command, examples, parts, previous, next, children }: { slug: string; name: string; command: string; examples: ExampleCode[]; parts: Card[]; previous?: Neighbour; next?: Neighbour; children: ReactNode }) {
  return (
    <Detail
      name={name}
      previous={previous}
      next={next}
      parts={[
        { id: "installation", name: "Installation" },
        { id: "made-of", name: "Made of" },
      ]}
    >
      <Examples.Provider value={{ list: examples, part: "first", fallback: examples[0].code, title: name, tools: <TryIt use={`combination/${slug}`} /> }}>{children}</Examples.Provider>
      <Install command={command} />
      <Part name="Made of">
        <Things cards={parts} />
      </Part>
    </Detail>
  )
}

export { CombinationPage }

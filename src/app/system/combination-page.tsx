"use client"

import type { ReactNode } from "react"

import { Detail, Part, type Neighbour } from "./detail"
import { Examples, type ExampleCode } from "./example"
import { Install } from "./install"
import { Things, type Card } from "./overview"

// A combination's page: its one example, how to install its pieces, and the
// pieces it is made of.
function CombinationPage({ name, command, examples, parts, previous, next, children }: { name: string; command: string; examples: ExampleCode[]; parts: Card[]; previous?: Neighbour; next?: Neighbour; children: ReactNode }) {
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
      <Examples.Provider value={{ list: examples, part: "first", fallback: examples[0].code, title: name }}>{children}</Examples.Provider>
      <Install command={command} />
      <Part name="Made of">
        <Things cards={parts} />
      </Part>
    </Detail>
  )
}

export { CombinationPage }

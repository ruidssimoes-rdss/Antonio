import { Truncate, TruncateLine } from "@/components/ui/truncate"

import { Row } from "./row"

const note =
  "Release 1.0 brings the last of the data pieces: Data Table with sorting, filters and pages, Description List, Stat Card, Timeline, Diff, Tree View, Lightbox and Truncate. Each one is drawn on the theme variables, so it follows Day and Night and keeps to the Night ceiling. Every piece has a page in the Library with a demo, a code sample and a line on when to use it."

function TruncateDemo() {
  return (
    <>
      <Row label="Three lines, Show more and Show less">
        <Truncate lines={3} className="w-96">
          {note}
        </Truncate>
      </Row>
      <Row label="Short text, nothing to show">
        <Truncate lines={3} className="w-96">
          Release 1.0 is due Fri 4 Dec.
        </Truncate>
      </Row>
      <Row label="One line, full text in a Tooltip">
        <div className="flex w-64 flex-col gap-2">
          <TruncateLine>src/app/library/demos/description-list.tsx</TruncateLine>
          <TruncateLine>Night contrast review for Tomás Amaro, before Release 1.0</TruncateLine>
          <TruncateLine>CHANGELOG.md</TruncateLine>
        </div>
      </Row>
    </>
  )
}

export { TruncateDemo }

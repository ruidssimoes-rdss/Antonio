import { Paper } from "@/components/ui/paper"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

const places = ["Peniche", "Baleal", "Ericeira", "Supertubos"]
const rows = Array.from({ length: 34 }, (_, index) => ({
  id: String(index),
  cells: [`Board ${index + 1}, ${["6'2", "7'6", "8'0"][index % 3]} soft top`, places[index % 4], String(2 + (index % 5))],
}))

function PaperDemo() {
  return (
    <Row label="A table over two pages" id="table">
      <Paper
        label="Board count"
        lead={
          <div className="flex flex-col gap-1 pb-8">
            <Text variant="figure" size="display">
              Board count
            </Text>
            <Text variant="muted">Maré, 26 December 2026</Text>
          </div>
        }
        columns={[{ label: "Board" }, { label: "Beach" }, { label: "Dings", align: "end" }]}
        rows={rows}
        end={
          <div className="border-t border-border pt-4">
            <Text>Counted by Miguel Costa</Text>
          </div>
        }
      />
    </Row>
  )
}

export { PaperDemo }

import { Badge } from "@/components/ui/badge"

import { Board, BoardGroup } from "./board"
import { Row } from "./row"

function BadgeDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="Kinds">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </BoardGroup>
          <BoardGroup name="Status">
            <Badge look="status" tone="success">
              Confirmed
            </Badge>
            <Badge look="status" tone="warning">
              Pending
            </Badge>
            <Badge look="status" tone="info">
              Linked
            </Badge>
            <Badge look="status" tone="destructive">
              Cancelled
            </Badge>
            <Badge look="status" tone="neutral">
              Refunded
            </Badge>
          </BoardGroup>
        </Board>
      </Row>
    </>
  )
}

export { BadgeDemo }

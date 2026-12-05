import { Badge } from "@/components/ui/badge"

import { Row } from "./row"

function BadgeDemo() {
  return (
    <>
    <Row label="Variants">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </Row>
    <Row label="Status: confirmed, pending, linked, cancelled, refunded">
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
    </Row>
    </>
  )
}

export { BadgeDemo }

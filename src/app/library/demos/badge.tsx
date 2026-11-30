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
    <Row label="Status: confirmed, pending, cancelled">
      <Badge look="status" tone="success">
        Confirmed
      </Badge>
      <Badge look="status" tone="warning">
        Pending
      </Badge>
      <Badge look="status" tone="destructive">
        Cancelled
      </Badge>
    </Row>
    </>
  )
}

export { BadgeDemo }

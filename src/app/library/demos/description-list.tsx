import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/ui/copy-button"
import {
  DescriptionDetails,
  DescriptionItem,
  DescriptionList,
  DescriptionTerm,
} from "@/components/ui/description-list"

import { Row } from "./row"

function Pairs() {
  return (
    <>
      <DescriptionItem>
        <DescriptionTerm>Owner</DescriptionTerm>
        <DescriptionDetails>Tomás Amaro</DescriptionDetails>
      </DescriptionItem>
      <DescriptionItem>
        <DescriptionTerm>Status</DescriptionTerm>
        <DescriptionDetails>
          <Badge variant="secondary">In review</Badge>
        </DescriptionDetails>
      </DescriptionItem>
      <DescriptionItem>
        <DescriptionTerm>Token</DescriptionTerm>
        <DescriptionDetails>
          <code className="font-mono text-xs">--control-edge</code>
          <CopyButton value="--control-edge" label="Copy token" size="icon-xs" />
        </DescriptionDetails>
      </DescriptionItem>
      <DescriptionItem>
        <DescriptionTerm>Updated</DescriptionTerm>
        <DescriptionDetails>Fri 27 Nov 2026, 14:20</DescriptionDetails>
      </DescriptionItem>
    </>
  )
}

function DescriptionListDemo() {
  return (
    <>
      <Row label="Vertical">
        <DescriptionList className="w-80">
          <Pairs />
        </DescriptionList>
      </Row>
      <Row label="Two columns">
        <DescriptionList layout="columns" className="w-96">
          <Pairs />
        </DescriptionList>
      </Row>
    </>
  )
}

export { DescriptionListDemo }

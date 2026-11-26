import { ChevronsUpDownIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Item, ItemContent, ItemTitle } from "@/components/ui/item"

import { Row } from "./row"

const inReview = ["Card", "Dialog", "Select"]

function Checklist({
  defaultOpen,
  disabled,
}: {
  defaultOpen?: boolean
  disabled?: boolean
}) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      disabled={disabled}
      className="flex w-full max-w-sm flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium">Release 1.0, 4 pieces in review</p>
        <CollapsibleTrigger
          render={<Button variant="ghost" size="icon-sm" />}
          aria-label="Show all pieces in review"
        >
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>Button</ItemTitle>
        </ItemContent>
      </Item>
      <CollapsibleContent className="flex flex-col gap-2">
        {inReview.map((piece) => (
          <Item key={piece} variant="outline" size="sm">
            <ItemContent>
              <ItemTitle>{piece}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

function CollapsibleDemo() {
  return (
    <>
    <Row label="Closed">
      <Checklist />
    </Row>
    <Row label="Open by default">
      <Checklist defaultOpen />
    </Row>
    <Row label="Disabled">
      <Checklist disabled />
    </Row>
    </>
  )
}

export { CollapsibleDemo }

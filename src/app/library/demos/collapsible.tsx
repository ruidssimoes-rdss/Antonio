import { ChevronsUpDownIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Item, ItemContent, ItemTitle } from "@/components/ui/item"

import { Row } from "./row"

const inReview = ["Weather holds", "Tide times on lessons", "School payouts"]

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
        <p className="text-sm font-medium">Maré 2.4, 4 changes in review</p>
        <CollapsibleTrigger
          render={<Button variant="ghost" size="icon-sm" />}
          aria-label="Show all changes in review"
        >
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>New booking flow</ItemTitle>
        </ItemContent>
      </Item>
      <CollapsibleContent className="flex flex-col gap-2">
        {inReview.map((change) => (
          <Item key={change} variant="outline" size="sm">
            <ItemContent>
              <ItemTitle>{change}</ItemTitle>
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

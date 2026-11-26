import { ArrowUpRightIcon, PaletteIcon, PlusIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

import { Row } from "./row"

function EmptyDemo() {
  return (
    <>
    <Row label="With icon and actions">
      <Empty className="max-w-xl">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PaletteIcon />
          </EmptyMedia>
          <EmptyTitle>No tokens yet</EmptyTitle>
          <EmptyDescription>
            Add a token to start Foundations. Day and Night values sit side by
            side.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button>
              <PlusIcon data-icon="inline-start" />
              Add token
            </Button>
            <Button variant="outline">Import tokens</Button>
          </div>
          <Button
            variant="link"
            render={<a href="#" />}
            nativeButton={false}
          >
            Read the guide
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </EmptyContent>
      </Empty>
    </Row>
    <Row label="With border">
      <Empty className="max-w-xl border">
        <EmptyHeader>
          <EmptyTitle>No pieces match &ldquo;Calendar&rdquo;</EmptyTitle>
          <EmptyDescription>
            Check the spelling, or browse the Library from the sidebar.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline">Clear search</Button>
        </EmptyContent>
      </Empty>
    </Row>
    <Row label="Text only">
      <Empty className="max-w-xl">
        <EmptyHeader>
          <EmptyTitle>Nothing in review</EmptyTitle>
          <EmptyDescription>
            Every piece for Release 1.0 has been signed off.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Row>
    </>
  )
}

export { EmptyDemo }

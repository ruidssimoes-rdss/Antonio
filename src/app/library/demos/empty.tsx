import { ArrowUpRightIcon, CalendarIcon, PaletteIcon, PlusIcon, SearchIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyBox,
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
    <Row label="Box: the message in a box, the action at its width">
      <Empty look="box" className="w-120 max-w-full flex-none">
        <EmptyMedia>
          <SearchIcon />
        </EmptyMedia>
        <EmptyBox>
          <EmptyTitle>No booking matches</EmptyTitle>
          <EmptyDescription>Nothing matches these filters this week.</EmptyDescription>
        </EmptyBox>
        <EmptyContent>
          <Button variant="secondary">Clear filters</Button>
        </EmptyContent>
      </Empty>
    </Row>
    <Row label="In an app panel: the icon, title, line and one action">
      <Empty className="max-w-xl">
        <EmptyHeader>
          <EmptyMedia>
            <CalendarIcon />
          </EmptyMedia>
          <EmptyTitle>No bookings yet</EmptyTitle>
          <EmptyDescription>
            Bookings show here once students book. Open a lesson slot at a school to take the first one.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Open a lesson slot</Button>
        </EmptyContent>
      </Empty>
    </Row>
    <Row label="With icon and actions">
      <Empty className="max-w-xl">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PaletteIcon />
          </EmptyMedia>
          <EmptyTitle>No lessons yet</EmptyTitle>
          <EmptyDescription>
            Add a lesson to open bookings at this school. Beginner and Improver
            slots sit side by side.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button>
              <PlusIcon data-icon="inline-start" />
              Add lesson
            </Button>
            <Button variant="outline">Import lessons</Button>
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
          <EmptyTitle>No schools match &ldquo;Sagres&rdquo;</EmptyTitle>
          <EmptyDescription>
            Check the spelling, or browse the schools from the sidebar.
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
          <EmptyTitle>No refunds waiting</EmptyTitle>
          <EmptyDescription>
            Every refund request for November has been paid out.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Row>
    </>
  )
}

export { EmptyDemo }

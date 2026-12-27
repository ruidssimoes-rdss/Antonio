import {
  ArrowUpRightIcon,
  CalendarIcon,
  CircleCheckIcon,
  FilterLinesIcon,
  LockIcon,
  PaletteIcon,
  PlusIcon,
  SearchIcon,
  TriangleAlertIcon,
  type IconComponent,
} from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyBox,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  type EmptyKind,
} from "@/components/ui/empty"

import { MailEnvelopeExample } from "./relatives"
import { Row } from "./row"

// The six kinds, each with its own tile colour, at size card.
const kinds: { kind: EmptyKind; icon: IconComponent; title: string; line: string }[] = [
  { kind: "first-run", icon: CalendarIcon, title: "No bookings yet", line: "Bookings show here once students book." },
  { kind: "no-results", icon: SearchIcon, title: "Nothing matches \u201cSagres\u201d", line: "Check the spelling or search every school." },
  { kind: "filtered", icon: FilterLinesIcon, title: "No confirmed bookings", line: "Two filters hide every row this week." },
  { kind: "error", icon: TriangleAlertIcon, title: "Bookings could not load", line: "The service did not answer." },
  { kind: "no-access", icon: LockIcon, title: "Payouts are private", line: "Ask an owner for access to this page." },
  { kind: "done", icon: CircleCheckIcon, title: "Every review answered", line: "New reviews show here as they come in." },
]

function EmptyDemo() {
  return (
    <>
    <Row label="Page: the tile, a larger title and two actions">
      <Empty kind="first-run" size="page" className="max-w-xl">
        <EmptyMedia variant="tile">
          <CalendarIcon />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No bookings yet</EmptyTitle>
          <EmptyDescription>Bookings show here once students book.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button>
              <PlusIcon data-icon="inline-start" />
              Open a slot
            </Button>
            <Button variant="ghost">How bookings work</Button>
          </div>
        </EmptyContent>
      </Empty>
    </Row>
    <Row label="Kinds: each with its own tile colour">
      <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {kinds.map(({ kind, icon: Icon, title, line }) => (
          <Empty key={kind} kind={kind} size="card" className="rounded-xl border">
            <EmptyMedia variant="tile">
              <Icon />
            </EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>{title}</EmptyTitle>
              <EmptyDescription>{line}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ))}
      </div>
    </Row>
    <Row label="Inline: one line, inside a table row or a menu">
      <Empty kind="filtered" size="inline">
        <EmptyMedia variant="tile">
          <FilterLinesIcon />
        </EmptyMedia>
        <EmptyTitle>No confirmed bookings</EmptyTitle>
        <EmptyContent>
          <Button variant="ghost" size="sm">
            Clear filters
          </Button>
        </EmptyContent>
      </Empty>
    </Row>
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
      <MailEnvelopeExample />
    </>
  )
}

export { EmptyDemo }

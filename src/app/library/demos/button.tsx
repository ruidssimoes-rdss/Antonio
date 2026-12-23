import { ArrowRightIcon, CheckIcon, ChevronDownIcon, EyeIcon, PlusIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

import { Board, BoardGroup } from "./board"
import { SaveBooking } from "./button-busy"
import { Row } from "./row"

function ButtonDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="Kinds">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </BoardGroup>
          <BoardGroup name="Sizes">
            <Button variant="outline" size="xs">Extra small</Button>
            <Button variant="outline" size="sm">Small</Button>
            <Button variant="outline">Default</Button>
            <Button variant="outline" size="lg">Large</Button>
            <Button variant="outline" size="xl">Touch</Button>
          </BoardGroup>
          <BoardGroup name="Icons">
            <Button>
              <CheckIcon data-icon="inline-start" />
              Confirm
            </Button>
            <Button variant="outline">
              Next lesson
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button size="icon" aria-label="New booking">
              <PlusIcon />
            </Button>
            <Button variant="secondary" size="icon" aria-label="View, Secondary">
              <EyeIcon />
            </Button>
            <Button variant="outline" size="icon" aria-label="View, Outline">
              <EyeIcon />
            </Button>
            <Button variant="ghost" size="icon" aria-label="View, Ghost">
              <EyeIcon />
            </Button>
          </BoardGroup>
          <BoardGroup name="Working">
            <Button busy>Save booking</Button>
            <Button variant="secondary" busy>Send again</Button>
            <Button variant="outline" busy>Try again</Button>
            <Button variant="destructive" busy>Cancel booking</Button>
            <Button variant="outline" size="icon" busy aria-label="View, working">
              <EyeIcon />
            </Button>
          </BoardGroup>
          <BoardGroup name="Disabled">
            <Button disabled>Primary</Button>
            <Button variant="secondary" disabled>Secondary</Button>
            <Button variant="outline" disabled>Outline</Button>
            <Button variant="ghost" disabled>Ghost</Button>
            <Button variant="destructive" disabled>Destructive</Button>
          </BoardGroup>
        </Board>
      </Row>
      <Row label="Primary">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
      </Row>
      <Row label="Secondary">
        <Button variant="secondary" size="xs">Extra small</Button>
        <Button variant="secondary" size="sm">Small</Button>
        <Button variant="secondary">Default</Button>
        <Button variant="secondary" size="lg">Large</Button>
      </Row>
      <Row label="Outline">
        <Button variant="outline" size="xs">Extra small</Button>
        <Button variant="outline" size="sm">Small</Button>
        <Button variant="outline">Default</Button>
        <Button variant="outline" size="lg">Large</Button>
      </Row>
      <Row label="Ghost">
        <Button variant="ghost" size="xs">Extra small</Button>
        <Button variant="ghost" size="sm">Small</Button>
        <Button variant="ghost">Default</Button>
        <Button variant="ghost" size="lg">Large</Button>
      </Row>
      <Row label="Destructive">
        <Button variant="destructive" size="xs">Extra small</Button>
        <Button variant="destructive" size="sm">Small</Button>
        <Button variant="destructive">Default</Button>
        <Button variant="destructive" size="lg">Large</Button>
      </Row>
      <Row label="Working">
        <SaveBooking />
      </Row>
      <Row label="Chip" id="chip">
        <Button variant="chip" aria-haspopup="listbox">
          Board hire
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
        <Button variant="chip" empty aria-haspopup="listbox">
          Add an extra
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
        <Button variant="chip" attention aria-haspopup="listbox">
          Choose a school
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
      </Row>
    </>
  )
}

export { ButtonDemo }

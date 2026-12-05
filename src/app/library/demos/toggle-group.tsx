import { ArrowDownIcon, ArrowUpIcon, BoldIcon, ItalicIcon } from "@/components/icons"
import { UnderlineIcon } from "@/components/site-icons"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { Row } from "./row"

const modes = [
  { value: "beginner", name: "Beginner" },
  { value: "improver", name: "Improver" },
  { value: "private", name: "Private" },
]

const sections = [
  { value: "overview", name: "Overview" },
  { value: "bookings", name: "Bookings" },
  { value: "schools", name: "Schools" },
  { value: "payouts", name: "Payouts" },
]

function ToggleGroupDemo() {
  return (
    <>
    <Row label="Default, pick many">
      <ToggleGroup multiple spacing={1}>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    </Row>
    <Row label="Outline, pick one">
      <ToggleGroup variant="outline" spacing={0} defaultValue={["beginner"]}>
        {modes.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    <Row label="Small">
      <ToggleGroup variant="outline" size="sm" spacing={0} defaultValue={["schools"]}>
        {sections.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    <Row label="Large">
      <ToggleGroup variant="outline" size="lg" spacing={0} defaultValue={["schools"]}>
        {sections.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    <Row label="With icons and spacing">
      <ToggleGroup variant="outline" size="sm" spacing={2} defaultValue={["newest"]}>
        <ToggleGroupItem value="newest">
          <ArrowDownIcon />
          Newest
        </ToggleGroupItem>
        <ToggleGroupItem value="oldest">
          <ArrowUpIcon />
          Oldest
        </ToggleGroupItem>
      </ToggleGroup>
    </Row>
    <Row label="Vertical">
      <ToggleGroup
        variant="outline"
        size="sm"
        spacing={0}
        orientation="vertical"
        defaultValue={["overview"]}
      >
        {sections.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    <Row label="Disabled">
      <ToggleGroup variant="outline" spacing={0} defaultValue={["beginner"]} disabled>
        {modes.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    </>
  )
}

export { ToggleGroupDemo }

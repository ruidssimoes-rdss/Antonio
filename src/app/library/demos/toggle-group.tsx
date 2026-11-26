import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "@/components/icons"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { Row } from "./row"

const modes = [
  { value: "day", name: "Day" },
  { value: "night", name: "Night" },
  { value: "system", name: "System" },
]

const sections = [
  { value: "overview", name: "Overview" },
  { value: "foundations", name: "Foundations" },
  { value: "library", name: "Library" },
  { value: "releases", name: "Releases" },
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
      <ToggleGroup variant="outline" spacing={0} defaultValue={["day"]}>
        {modes.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    <Row label="Small">
      <ToggleGroup variant="outline" size="sm" spacing={0} defaultValue={["library"]}>
        {sections.map(({ value, name }) => (
          <ToggleGroupItem key={value} value={value}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Row>
    <Row label="Large">
      <ToggleGroup variant="outline" size="lg" spacing={0} defaultValue={["library"]}>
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
      <ToggleGroup variant="outline" spacing={0} defaultValue={["day"]} disabled>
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

import { BoldIcon, ItalicIcon } from "@/components/icons"
import { BookmarkIcon } from "@/components/icons"
import { UnderlineIcon } from "@/components/site-icons"

import { Toggle } from "@/components/ui/toggle"

import { Row } from "./row"

const toggleSizes = [
  { size: "sm", name: "Small" },
  { size: "default", name: "Default" },
  { size: "lg", name: "Large" },
] as const

function ToggleDemo() {
  return (
    <>
    <Row label="Default">
      <Toggle aria-label="Bold" defaultPressed>
        <BoldIcon />
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
    </Row>
    <Row label="Outline">
      <Toggle variant="outline">
        <ItalicIcon />
        Italic
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <BoldIcon />
        Bold
      </Toggle>
    </Row>
    <Row label="Sizes">
      {toggleSizes.map(({ size, name }) => (
        <Toggle key={size} variant="outline" size={size}>
          {name}
        </Toggle>
      ))}
    </Row>
    <Row label="With icon and text">
      <Toggle defaultPressed>
        <BookmarkIcon />
        Save the spot
      </Toggle>
      <Toggle variant="outline">
        <BookmarkIcon />
        Save the spot
      </Toggle>
    </Row>
    <Row label="Disabled">
      <Toggle disabled>Tide alerts</Toggle>
      <Toggle variant="outline" disabled>
        Tide alerts
      </Toggle>
    </Row>
    </>
  )
}

export { ToggleDemo }

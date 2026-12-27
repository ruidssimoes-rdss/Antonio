import { BoldIcon, ItalicIcon } from "@/components/icons"
import { BookmarkIcon } from "@/components/icons"
import { UnderlineIcon } from "@/components/site-icons"

import { Toggle } from "@/components/ui/toggle"

import { Board, BoardGroup } from "./board"
import { LikeButtonExample } from "./relatives"
import { Row } from "./row"

function ToggleDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="Kinds">
            <Toggle aria-label="Bold" defaultPressed>
              <BoldIcon />
            </Toggle>
            <Toggle aria-label="Italic">
              <ItalicIcon />
            </Toggle>
            <Toggle aria-label="Underline">
              <UnderlineIcon />
            </Toggle>
            <Toggle variant="outline" defaultPressed>
              <BoldIcon />
              Bold
            </Toggle>
            <Toggle variant="outline">
              <ItalicIcon />
              Italic
            </Toggle>
          </BoardGroup>
          <BoardGroup name="Sizes">
            <Toggle variant="outline" size="sm">Small</Toggle>
            <Toggle variant="outline">Default</Toggle>
            <Toggle variant="outline" size="lg">Large</Toggle>
          </BoardGroup>
          <BoardGroup name="Disabled">
            <Toggle disabled>Tide alerts</Toggle>
            <Toggle defaultPressed disabled>Tide alerts</Toggle>
            <Toggle variant="outline" disabled>Tide alerts</Toggle>
          </BoardGroup>
        </Board>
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
      <LikeButtonExample />
    </>
  )
}

export { ToggleDemo }

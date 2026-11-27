"use client"

import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ChevronDownIcon,
  CodeIcon,
  ItalicIcon,
  LinkIcon,
  UnderlineIcon,
} from "@/components/icons"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/components/ui/toolbar"

import { Row } from "./row"

function ToolbarDemo() {
  return (
    <>
      <Row label="Formatting: one Tab stop, arrow keys move between items">
        <Toolbar aria-label="Text formatting">
          <DropdownMenu>
            <DropdownMenuTrigger render={<ToolbarButton />}>
              Body
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40">
              <DropdownMenuItem>Title</DropdownMenuItem>
              <DropdownMenuItem>Heading</DropdownMenuItem>
              <DropdownMenuItem>Body</DropdownMenuItem>
              <DropdownMenuItem>Caption</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ToolbarSeparator />
          <ToggleGroup multiple aria-label="Style" defaultValue={["bold"]}>
            <ToolbarButton render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
              <BoldIcon />
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="italic" aria-label="Italic" />}>
              <ItalicIcon />
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="underline" aria-label="Underline" />}>
              <UnderlineIcon />
            </ToolbarButton>
          </ToggleGroup>
          <ToolbarSeparator />
          <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
            <ToolbarButton render={<ToggleGroupItem value="left" aria-label="Align left" />}>
              <AlignLeftIcon />
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="center" aria-label="Align centre" />}>
              <AlignCenterIcon />
            </ToolbarButton>
            <ToolbarButton render={<ToggleGroupItem value="right" aria-label="Align right" />}>
              <AlignRightIcon />
            </ToolbarButton>
          </ToggleGroup>
          <ToolbarSeparator />
          <ToolbarGroup aria-label="Insert">
            <ToolbarButton size="icon" aria-label="Add link">
              <LinkIcon />
            </ToolbarButton>
            <ToolbarButton size="icon" aria-label="Code">
              <CodeIcon />
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
      </Row>
      <Row label="With a disabled item">
        <Toolbar aria-label="Review">
          <ToolbarButton>Approve</ToolbarButton>
          <ToolbarButton>Request changes</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton disabled>Publish</ToolbarButton>
        </Toolbar>
      </Row>
    </>
  )
}

export { ToolbarDemo }

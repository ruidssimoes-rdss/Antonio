"use client"

import * as React from "react"

import {
  BoldIcon,
  CalendarCheckIcon,
  ChevronDownIcon,
  ItalicIcon,
  LinkIcon,
  MessagesIcon,
  SchoolIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/icons"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  CodeIcon,
  UnderlineIcon,
} from "@/components/site-icons"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/components/ui/toolbar"

import { Row } from "./row"

const dock = [
  { label: "Bookings", Icon: CalendarCheckIcon },
  { label: "Schools", Icon: SchoolIcon },
  { label: "Instructors", Icon: UsersIcon },
  { label: "Payouts", Icon: WalletIcon },
  { label: "Messages", Icon: MessagesIcon },
  { label: "Settings", Icon: SettingsIcon },
]

const textStyles = ["Title", "Heading", "Body", "Caption"]

function ToolbarDemo() {
  const [textStyle, setTextStyle] = React.useState("Body")
  return (
    <>
      <Row label="Formatting, one Tab stop">
        <Toolbar aria-label="Text formatting" className="max-w-full overflow-x-auto overflow-y-hidden *:shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger render={<ToolbarButton aria-label={`Text style, ${textStyle}`} />}>
              {textStyle}
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-40">
              <DropdownMenuRadioGroup value={textStyle} onValueChange={(value) => typeof value === "string" && setTextStyle(value)}>
                {textStyles.map((name) => (
                  <DropdownMenuRadioItem key={name} value={name} closeOnClick>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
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
      <Row label="Dock, grows under the pointer">
        {/* Room above for the tooltip. */}
        <div className="pt-10">
          <Toolbar variant="dock" aria-label="Maré">
            {dock.map(({ label, Icon }) => (
              <ToolbarButton
                key={label}
                size="icon"
                aria-label={label}
                tooltip={label}
                aria-current={label === "Bookings" ? "page" : undefined}
                className="aria-[current=page]:bg-selected"
              >
                <Icon />
              </ToolbarButton>
            ))}
          </Toolbar>
        </div>
      </Row>
      <Row label="With a disabled item">
        <Toolbar aria-label="Maré 2.4 review">
          <ToolbarButton>Approve</ToolbarButton>
          <ToolbarButton>Request changes</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton disabled>Publish</ToolbarButton>
        </Toolbar>
      </Row>
      <Row label="Docked, full width on a phone">
        {/* The transform keeps the fixed bar inside its box here; in an app it sits on the window's edge. */}
        <div className="flex h-40 w-full max-w-110 translate-x-0 items-end justify-center overflow-hidden rounded-xl border bg-muted p-4 max-sm:p-0">
          <Toolbar docked aria-label="Exam part 2">
            <ToolbarButton>Back</ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton>Question 3 of 8</ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton>Next</ToolbarButton>
          </Toolbar>
        </div>
      </Row>
    </>
  )
}

export { ToolbarDemo }

import { ArrowLeftIcon, ArrowRightIcon, SearchIcon } from "@/components/icons"
import { SaveIcon } from "@/components/site-icons"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { KeycapExample } from "./relatives"
import { Row } from "./row"

function KbdDemo() {
  return (
    <>
      <Row label="Single keys">
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>Ctrl</Kbd>
        <Kbd>Esc</Kbd>
        <Kbd>⌘K</Kbd>
      </Row>
      <Row label="Group">
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>Shift</Kbd>
          <Kbd>P</Kbd>
        </KbdGroup>
      </Row>
      <Row label="With icons">
        <KbdGroup>
          <Kbd>
            <ArrowLeftIcon />
          </Kbd>
          <Kbd>
            <ArrowRightIcon />
          </Kbd>
        </KbdGroup>
        <Kbd>
          <ArrowLeftIcon />
          Previous booking
        </Kbd>
      </Row>
      <Row label="In an input group">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Search bookings" placeholder="Search bookings" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="In a tooltip">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" size="icon-sm" aria-label="Save booking" />}>
            <SaveIcon />
          </TooltipTrigger>
          <TooltipContent>
            <div className="flex items-center gap-2">
              Save booking <Kbd>⌘S</Kbd>
            </div>
          </TooltipContent>
        </Tooltip>
      </Row>
      <KeycapExample />
    </>
  )
}

export { KbdDemo }

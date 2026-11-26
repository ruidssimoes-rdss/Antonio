import { ArrowUpIcon, CopyIcon, InfoIcon, SearchIcon } from "@/components/icons"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"

import { Row } from "./row"

function InputGroupDemo() {
  return (
    <>
      <Row label="Icon and text addons">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Search tokens" placeholder="Search tokens" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-80">
          <InputGroupAddon>
            <InputGroupText>#</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Hex value" defaultValue="E1E1E1" />
          <InputGroupAddon align="inline-end">
            <InfoIcon />
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="With a button">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Token name" defaultValue="neutral/control-hover" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Copy token name">
              <CopyIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Release tag" placeholder="Release 1.0" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="secondary">Tag</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="With a shortcut">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Search the Library" placeholder="Search the Library" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="Textarea">
        <InputGroup className="w-80">
          <InputGroupTextarea aria-label="Release notes" placeholder="What changed in Release 1.0?" />
          <InputGroupAddon align="block-end">
            <InputGroupText>0/280</InputGroupText>
            <InputGroupButton variant="default" size="icon-xs" className="ml-auto" aria-label="Send">
              <ArrowUpIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="Loading">
        <InputGroup className="w-80" data-disabled="true">
          <InputGroupInput aria-label="Token name, saving" defaultValue="neutral/control-hover" disabled />
          <InputGroupAddon align="inline-end">
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="Disabled">
        <InputGroup className="w-80" data-disabled="true">
          <InputGroupInput aria-label="Search tokens, disabled" placeholder="Search tokens" disabled />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="Invalid">
        <InputGroup className="w-80">
          <InputGroupAddon>
            <InputGroupText>#</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Hex value, invalid" defaultValue="E1E1E" aria-invalid="true" />
        </InputGroup>
      </Row>
    </>
  )
}

export { InputGroupDemo }

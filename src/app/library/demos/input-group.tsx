"use client"

import * as React from "react"

import { ArrowUpIcon, InfoIcon, SearchIcon } from "@/components/icons"

import { AnimatedCopyCapture } from "@/components/ui/animated-icon"
import { useCopied } from "@/components/ui/copy-button"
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
  const [token, setToken] = React.useState("sea/button-hover")
  const [notes, setNotes] = React.useState("")
  const { copied, copy } = useCopied()
  return (
    <>
      <Row label="Icon and text addons">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Search bookings" placeholder="Search bookings" />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-80">
          <InputGroupAddon>
            <InputGroupText>#</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Hex value" defaultValue="1F6F8B" />
          <InputGroupAddon align="inline-end">
            <InfoIcon />
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="With a button">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Token name" value={token} onChange={(event) => setToken(event.target.value)} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Copy token name" onClick={() => void copy(token)}>
              <AnimatedCopyCapture done={copied} />
            </InputGroupButton>
            <span aria-live="polite" className="sr-only">
              {copied ? "Copied to the clipboard" : ""}
            </span>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Release tag" placeholder="Maré 2.4" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="secondary">Tag</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="With a shortcut">
        <InputGroup className="w-80">
          <InputGroupInput aria-label="Search Maré" placeholder="Search Maré" />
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
          <InputGroupTextarea
            aria-label="Release notes"
            placeholder="What changed in Maré 2.4?"
            maxLength={280}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText className="tabular-nums">{notes.length}/280</InputGroupText>
            <InputGroupButton variant="default" size="icon-xs" className="ml-auto" aria-label="Send">
              <ArrowUpIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="Loading">
        <InputGroup className="w-80" data-disabled="true">
          <InputGroupInput aria-label="Token name, saving" defaultValue="sea/button-hover" disabled />
          <InputGroupAddon align="inline-end">
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
      </Row>
      <Row label="Disabled">
        <InputGroup className="w-80" data-disabled="true">
          <InputGroupInput aria-label="Search bookings, disabled" placeholder="Search bookings" disabled />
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
          <InputGroupInput aria-label="Hex value, invalid" defaultValue="1F6F8" aria-invalid="true" />
        </InputGroup>
      </Row>
    </>
  )
}

export { InputGroupDemo }

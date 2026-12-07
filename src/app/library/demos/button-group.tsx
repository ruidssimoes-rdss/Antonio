import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/icons"
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "@/components/site-icons"

import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

import { Row } from "./row"

function ButtonGroupDemo() {
  return (
    <>
    <Row label="Default">
      <ButtonGroup>
        <Button variant="outline">Beginner</Button>
        <Button variant="outline">Improver</Button>
        <Button variant="outline">Private</Button>
      </ButtonGroup>
    </Row>
    <Row label="Tray, for a site header">
      <ButtonGroup look="tray" aria-label="Main">
        <Button variant="ghost" size="lg">
          FAQ
        </Button>
        <Button variant="outline" size="lg">
          Get in touch
        </Button>
      </ButtonGroup>
    </Row>
    <Row label="Icons">
      <ButtonGroup aria-label="Text alignment">
        <Button variant="outline" size="icon" aria-label="Align left">
          <AlignLeftIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Align centre">
          <AlignCenterIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Align right">
          <AlignRightIcon />
        </Button>
      </ButtonGroup>
    </Row>
    <Row label="Small">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline" size="sm">
          <ArrowLeftIcon data-icon="inline-start" />
          Previous
        </Button>
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
        <Button variant="outline" size="sm">
          Next
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </ButtonGroup>
    </Row>
    <Row label="Split, with a menu">
      <ButtonGroup>
        <Button variant="outline">Publish</Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" size="icon" aria-label="More publish options" />
            }
          >
            <ChevronDownIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Publish as Maré 2.4</DropdownMenuItem>
            <DropdownMenuItem>Save as draft</DropdownMenuItem>
            <DropdownMenuItem variant="destructive">Discard changes</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </Row>
    <Row label="With a separator">
      <ButtonGroup>
        <Button variant="secondary">Export bookings</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary" size="icon" aria-label="More export options">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>
    </Row>
    <Row label="With text and an input">
      <ButtonGroup>
        <ButtonGroupText>€</ButtonGroupText>
        <Input aria-label="Refund amount" defaultValue="45.00" />
        <Button variant="outline">Refund</Button>
      </ButtonGroup>
    </Row>
    <Row label="Vertical">
      <ButtonGroup orientation="vertical" aria-label="Zoom" className="h-fit">
        <Button variant="outline" size="icon" aria-label="Zoom in">
          <PlusIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Zoom out">
          <MinusIcon />
        </Button>
      </ButtonGroup>
    </Row>
    <Row label="Disabled">
      <ButtonGroup>
        <Button variant="outline" disabled>
          Web
        </Button>
        <Button variant="outline" disabled>
          iOS
        </Button>
      </ButtonGroup>
    </Row>
    </>
  )
}

export { ButtonGroupDemo }

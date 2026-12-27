import { CopyIcon, PencilIcon, TrashIcon } from "@/components/icons"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Kbd } from "@/components/ui/kbd"

import { PreviewMenuExample } from "./relatives"
import { Row } from "./row"

function BookingCard({ hint }: { hint: string }) {
  return (
    <ContextMenuTrigger
      tabIndex={0}
      render={
        <Card className="w-full max-w-sm outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid" />
      }
    >
      <CardHeader>
        <CardTitle>Tomás Amaro, Private lesson</CardTitle>
        <CardDescription>{hint}</CardDescription>
      </CardHeader>
    </ContextMenuTrigger>
  )
}

function ContextMenuDemo() {
  return (
    <>
    <Row label="Icons, shortcuts and destructive">
      <ContextMenu>
        <BookingCard hint="Right click for booking actions" />
        <ContextMenuContent className="w-48">
          <ContextMenuGroup>
            <ContextMenuItem>
              <PencilIcon />
              Reschedule
              <ContextMenuShortcut>
                <Kbd>⌘</Kbd>
                <Kbd>R</Kbd>
              </ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <CopyIcon />
              Duplicate
              <ContextMenuShortcut>
                <Kbd>⌘</Kbd>
                <Kbd>D</Kbd>
              </ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>Move to Sagres</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem variant="destructive">
              <TrashIcon />
              Delete
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </Row>
    <Row label="Checkboxes, radio and submenu">
      <ContextMenu>
        <BookingCard hint="Right click to change how it shows" />
        <ContextMenuContent className="w-48">
          <ContextMenuGroup>
            <ContextMenuCheckboxItem defaultChecked>
              Show on calendar
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem>Show tide times</ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>Lesson</ContextMenuLabel>
            <ContextMenuRadioGroup defaultValue="private">
              <ContextMenuRadioItem value="private">Private</ContextMenuRadioItem>
              <ContextMenuRadioItem value="group">Group</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>Copy as</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuGroup>
                <ContextMenuItem>Booking link</ContextMenuItem>
                <ContextMenuItem>Booking ID, MR-2041</ContextMenuItem>
                <ContextMenuItem>Student email</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    </Row>
      <PreviewMenuExample />
    </>
  )
}

export { ContextMenuDemo }

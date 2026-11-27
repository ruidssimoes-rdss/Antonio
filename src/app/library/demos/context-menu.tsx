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

import { Row } from "./row"

function TokenCard({ hint }: { hint: string }) {
  return (
    <ContextMenuTrigger render={<Card className="w-full max-w-sm" />}>
      <CardHeader>
        <CardTitle>neutral/control-hover</CardTitle>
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
        <TokenCard hint="Right click for token actions" />
        <ContextMenuContent className="w-48">
          <ContextMenuGroup>
            <ContextMenuItem>
              <PencilIcon />
              Rename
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
            <ContextMenuItem disabled>Move to Foundations</ContextMenuItem>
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
        <TokenCard hint="Right click to change how it shows" />
        <ContextMenuContent className="w-48">
          <ContextMenuGroup>
            <ContextMenuCheckboxItem defaultChecked>
              Show in Library
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem>Show hex value</ContextMenuCheckboxItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>Mode</ContextMenuLabel>
            <ContextMenuRadioGroup defaultValue="day">
              <ContextMenuRadioItem value="day">Day</ContextMenuRadioItem>
              <ContextMenuRadioItem value="night">Night</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>Copy as</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuGroup>
                <ContextMenuItem>CSS variable</ContextMenuItem>
                <ContextMenuItem>Hex, #E1E1E1</ContextMenuItem>
                <ContextMenuItem>Tailwind class</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    </Row>
    </>
  )
}

export { ContextMenuDemo }

import {
  CopyIcon,
  EyeIcon,
  MonitorIcon,
  MoonIcon,
  PencilIcon,
  SunIcon,
  TrashIcon,
} from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"

import { Row } from "./row"

const modes = [
  { value: "Day", Icon: SunIcon },
  { value: "Night", Icon: MoonIcon },
  { value: "Both", Icon: MonitorIcon },
]

function MenuDemo() {
  return (
    <>
    <Row label="Dropdown Menu">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="secondary" />}>
          Booking options
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Booking</DropdownMenuLabel>
            <DropdownMenuItem>
              <PencilIcon />
              Reschedule
              <DropdownMenuShortcut>
                <Kbd>⌘</Kbd>
                <Kbd>R</Kbd>
              </DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Duplicate
              <DropdownMenuShortcut>
                <Kbd>⌘</Kbd>
                <Kbd>D</Kbd>
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem defaultChecked>
            <EyeIcon />
            Show on calendar
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Theme</DropdownMenuLabel>
            <DropdownMenuRadioGroup defaultValue="Day">
              {modes.map(({ value, Icon }) => (
                <DropdownMenuRadioItem key={value} value={value}>
                  <Icon />
                  {value}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <TrashIcon />
            Delete
            <DropdownMenuShortcut>
              <Kbd>⌘</Kbd>
              <Kbd>⌫</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Row>
    <p className="text-xs text-muted-foreground">Opens out of its button and pours back in.</p>
    </>
  )
}

export { MenuDemo }

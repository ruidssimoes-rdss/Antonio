import { CopyIcon, FileIcon, TrashIcon } from "@/components/icons"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { Kbd } from "@/components/ui/kbd"

import { Row } from "./row"

function MenubarDemo() {
  return (
    <>
      <Row label="Default">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                <MenubarItem>
                  <FileIcon />
                  New booking
                  <MenubarShortcut>
                    <Kbd>⌘</Kbd>
                    <Kbd>N</Kbd>
                  </MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <CopyIcon />
                  Duplicate
                  <MenubarShortcut>
                    <Kbd>⌘</Kbd>
                    <Kbd>D</Kbd>
                  </MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled>Publish Maré 2.4</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Export</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>CSV for schools</MenubarItem>
                  <MenubarItem>PDF invoices</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem variant="destructive">
                <TrashIcon />
                Delete booking
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                <MenubarCheckboxItem defaultChecked>Show weather holds</MenubarCheckboxItem>
                <MenubarCheckboxItem>Show tide times</MenubarCheckboxItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarGroup>
                <MenubarLabel inset>Mode</MenubarLabel>
                <MenubarRadioGroup defaultValue="day">
                  <MenubarRadioItem value="day">Day</MenubarRadioItem>
                  <MenubarRadioItem value="night">Night</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Schools</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Ericeira
                <MenubarShortcut>
                  <Kbd>⌘</Kbd>
                  <Kbd>1</Kbd>
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Peniche
                <MenubarShortcut>
                  <Kbd>⌘</Kbd>
                  <Kbd>2</Kbd>
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem inset>All schools</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Row>
    </>
  )
}

export { MenubarDemo }

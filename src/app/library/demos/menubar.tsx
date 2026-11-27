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
                  New token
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
                <MenubarItem disabled>Publish Release 1.0</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Export</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>CSS variables</MenubarItem>
                  <MenubarItem>JSON tokens</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem variant="destructive">
                <TrashIcon />
                Delete token
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                <MenubarCheckboxItem defaultChecked>Show Foundations</MenubarCheckboxItem>
                <MenubarCheckboxItem>Show hex values</MenubarCheckboxItem>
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
            <MenubarTrigger>Library</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Button
                <MenubarShortcut>
                  <Kbd>⌘</Kbd>
                  <Kbd>1</Kbd>
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Card
                <MenubarShortcut>
                  <Kbd>⌘</Kbd>
                  <Kbd>2</Kbd>
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem inset>All pieces</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Row>
    </>
  )
}

export { MenubarDemo }

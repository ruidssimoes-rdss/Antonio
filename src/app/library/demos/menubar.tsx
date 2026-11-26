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
                  New token <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  <CopyIcon />
                  Duplicate <MenubarShortcut>⌘D</MenubarShortcut>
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
                Button <MenubarShortcut>⌘1</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Card <MenubarShortcut>⌘2</MenubarShortcut>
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

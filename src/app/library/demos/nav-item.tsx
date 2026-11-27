import { FileTextIcon, HomeIcon, LibraryIcon, PaletteIcon, TagIcon } from "@/components/icons"

import { NavItem, NavItemChildren, NavItemTrailing } from "@/components/ui/nav-item"

import { Row } from "./row"

const plain = ["Overview", "Foundations", "Library", "Releases", "Settings"]

function NavItemDemo() {
  return (
    <>
      <Row label="Text only, Overview active">
        <nav aria-label="Sections" className="flex w-60 flex-col gap-0.5">
          {plain.map((item) => (
            <NavItem key={item} href="#" active={item === "Overview"}>
              {item}
            </NavItem>
          ))}
        </nav>
      </Row>
      <Row label="Leading icon, trailing count and text, nested items">
        <nav aria-label="Design kit" className="flex w-60 flex-col gap-0.5">
          <NavItem href="#">
            <HomeIcon />
            Overview
          </NavItem>
          <NavItem href="#">
            <PaletteIcon />
            Foundations
            <NavItemTrailing>12</NavItemTrailing>
          </NavItem>
          <NavItem href="#">
            <LibraryIcon />
            Library
            <NavItemTrailing>68</NavItemTrailing>
          </NavItem>
          <NavItemChildren aria-label="Library">
            <NavItem href="#">Inputs</NavItem>
            <NavItem href="#" active>
              Navigation
            </NavItem>
            <NavItem href="#">Overlays</NavItem>
          </NavItemChildren>
          <NavItem href="#">
            <TagIcon />
            Releases
            <NavItemTrailing>Fri 4 Dec</NavItemTrailing>
          </NavItem>
          <NavItem href="#">
            <FileTextIcon />
            Changelog
            <NavItemTrailing>New</NavItemTrailing>
          </NavItem>
        </nav>
      </Row>
    </>
  )
}

export { NavItemDemo }

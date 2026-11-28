import { FileTextIcon, HomeIcon, LibraryIcon, PaletteIcon, TagIcon } from "@/components/icons"

import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"

import { Row } from "./row"

const plain = ["Overview", "Bookings", "Schools", "Payouts", "Settings"]

function NavItemDemo() {
  return (
    <>
      <Row label="Text only, Overview active">
        <nav aria-label="Sections" className="w-60">
          <NavList>
            {plain.map((item) => (
              <NavItem key={item} href="#" active={item === "Overview"}>
                {item}
              </NavItem>
            ))}
          </NavList>
        </nav>
      </Row>
      <Row label="Leading icon, trailing count and text, nested items">
        <nav aria-label="Maré admin" className="w-60">
          <NavList>
            <NavItem href="#">
              <HomeIcon />
              Overview
            </NavItem>
            <NavItem href="#">
              <PaletteIcon />
              Instructors
              <NavItemTrailing>12</NavItemTrailing>
            </NavItem>
            <NavItem href="#">
              <LibraryIcon />
              Bookings
              <NavItemTrailing>68</NavItemTrailing>
            </NavItem>
            <NavItemChildren aria-label="Bookings">
              <NavItem href="#">Beginner</NavItem>
              <NavItem href="#" active>
                Improver
              </NavItem>
              <NavItem href="#">Private</NavItem>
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
          </NavList>
        </nav>
      </Row>
    </>
  )
}

export { NavItemDemo }

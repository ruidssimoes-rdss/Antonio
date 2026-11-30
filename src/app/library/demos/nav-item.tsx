import { FileTextIcon, HomeIcon, LibraryIcon, PaletteIcon, TagIcon } from "@/components/icons"

import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"

import { Row } from "./row"

const plain = ["Overview", "Bookings", "Schools", "Payouts", "Settings"]

const strip = [
  { label: "Overview" },
  { label: "Bookings", count: "104" },
  { label: "Calendar" },
  { label: "Schools" },
  { label: "Payouts" },
]

function NavItemDemo() {
  return (
    <>
      <Row label="No icon, as in the Strip sidebar: Bookings active">
        <nav aria-label="Maré" className="w-64">
          <NavList hover="sidebar">
            {strip.map(({ label, count }) => (
              <NavItem key={label} look="plain" href="#" active={label === "Bookings"}>
                {label}
                {count && <NavItemTrailing>{count}</NavItemTrailing>}
              </NavItem>
            ))}
          </NavList>
        </nav>
      </Row>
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

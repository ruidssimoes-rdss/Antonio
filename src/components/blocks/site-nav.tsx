"use client"

import * as React from "react"

import { MenuIcon, WavesIcon } from "@/components/icons"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button } from "@/components/ui/button"
import { NavItem, NavList } from "@/components/ui/nav-item"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { OpeningBar } from "@/components/ui/opening-bar"
import { SiteGrid } from "@/components/ui/site-grid"
import { SkyHero, SkyWords } from "@/components/ui/sky-hero"
import { Text } from "@/components/ui/text"

// Site nav: the top of a site built on António. The Maré mark and name, four
// links with the current one marked, and one primary action. Three columns,
// the outer two equal, so the links sit on the page's middle. Below 768px the
// links fold into a menu button that opens a Sheet from the end side; the
// primary action stays in the bar. Two states: bar, and picture, where the
// page opens on a sky and the bar is an Opening Bar that stands on it.

type SiteNavState = "bar" | "picture"

const links = ["Lessons", "Schools", "Pricing", "Questions"]

function NavOnAPicture() {
  return (
    <div className="relative">
      <SkyHero picture="/blocks/editorial/clouds-day.webp" title="Go outside this week" actions={<Button size="lg">Book a lesson</Button>}>
        <SkyWords className="mx-auto">
          We teach in Portuguese and in English, in winter and in summer, and mostly by standing next to you in cold water until something clicks.
        </SkyWords>
      </SkyHero>
      <OpeningBar className="absolute inset-x-4 top-4 md:inset-x-6 md:top-6" links={links.map((label) => ({ label, href: `#${label.toLowerCase()}` }))} aside="Ericeira, 17°" />
    </div>
  )
}

function SiteNavBlock({ state }: { state?: SiteNavState }) {
  const [current, setCurrent] = React.useState("Lessons")
  const [open, setOpen] = React.useState(false)
  if (state === "picture") return <NavOnAPicture />

  return (
    <SiteGrid>
      <header className="flex h-16 w-full items-center gap-6">
        <div className="flex min-w-0 flex-1">
          <a href="#" className="flex min-w-0 items-center gap-2.5">
            <BrandMark>
              <WavesIcon />
            </BrandMark>
            <Text variant="strong" className="truncate">
              Maré
            </Text>
          </a>
        </div>

        <NavigationMenu aria-label="Main" className="hidden max-w-none md:flex">
          <NavigationMenuList>
            {links.map((link) => (
              <NavigationMenuItem key={link}>
                <NavigationMenuLink
                  href="#"
                  active={current === link}
                  aria-current={current === link ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    setCurrent(link)
                  }}
                >
                  {link}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button>Book a lesson</Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Menu" className="md:hidden" />}>
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Main" className="px-2">
                <NavList>
                  {links.map((link) => (
                    <NavItem
                      key={link}
                      href="#"
                      active={current === link}
                      className="h-11"
                      onClick={(event) => {
                        event.preventDefault()
                        setCurrent(link)
                        setOpen(false)
                      }}
                    >
                      {link}
                    </NavItem>
                  ))}
                </NavList>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </SiteGrid>
  )
}

export { SiteNavBlock }
export type { SiteNavState }

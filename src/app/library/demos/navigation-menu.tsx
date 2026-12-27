"use client"

import type { ComponentProps } from "react"
import { CircleCheckIcon, CircleDashedIcon, CircleDotIcon } from "@/components/icons"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

import { ShopBarExample } from "./relatives"
import { Row } from "./row"

const pieces = [
  { title: "Ericeira", description: "Reef and point breaks, best for Improver lessons." },
  { title: "Peniche (Baleal)", description: "Two sides of the bay, so one side is nearly always on." },
  { title: "Costa da Caparica", description: "Long sandy beach, gentle waves for first lessons." },
  { title: "Carcavelos", description: "Twenty minutes from Lisbon by train, lessons at dawn." },
  { title: "Nazaré", description: "Private lessons on the calmer south beach only." },
  { title: "Sagres", description: "Beaches facing west and south, open all winter." },
]

function ListItem({
  title,
  children,
  ...props
}: ComponentProps<"li"> & { title: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink href="#">
        <div className="flex flex-col gap-1 text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  )
}

function NavigationMenuDemo() {
  return (
    <>
      <Row label="Menus, icons and a plain link">
        <NavigationMenu>
          <NavigationMenuList className="flex-wrap">
            <NavigationMenuItem>
              <NavigationMenuTrigger>Lessons</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="w-96">
                  <ListItem title="Beginner">
                    First time on a board, in white water, with a soft top.
                  </ListItem>
                  <ListItem title="Improver">
                    Green waves, turning and reading the line-up.
                  </ListItem>
                  <ListItem title="Private">
                    One instructor, one student, any level.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Schools</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-96 gap-2 md:w-125 md:grid-cols-2">
                  {pieces.map((piece) => (
                    <ListItem key={piece.title} title={piece.title}>
                      {piece.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Maré 2.4</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-48">
                  <li>
                    <NavigationMenuLink href="#">
                      <CircleDashedIcon />
                      To do
                    </NavigationMenuLink>
                    <NavigationMenuLink href="#">
                      <CircleDotIcon />
                      In review
                    </NavigationMenuLink>
                    <NavigationMenuLink href="#">
                      <CircleCheckIcon />
                      Done
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
                Changelog
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Row>
      <ShopBarExample />
    </>
  )
}

export { NavigationMenuDemo }

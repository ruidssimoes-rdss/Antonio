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

import { Row } from "./row"

const pieces = [
  { title: "Button", description: "The one main action, and the quieter ones around it." },
  { title: "Card", description: "A framed group of content with a title and actions." },
  { title: "Select", description: "Pick one value from a short list of options." },
  { title: "Dialog", description: "A focused task that sits above the page." },
  { title: "Tabs", description: "Switch between views of the same subject." },
  { title: "Table", description: "Rows of records you can scan and compare." },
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
    <Row label="Menus, icons and a plain link">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Foundations</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="w-96">
                <ListItem title="Colour">
                  Every token, from neutral/control-hover to the Night greys.
                </ListItem>
                <ListItem title="Type">
                  One family, two weights: 400 and 500.
                </ListItem>
                <ListItem title="Spacing">
                  The steps every gap and padding comes from.
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Library</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-96 gap-2 md:w-[500px] md:grid-cols-2">
                {pieces.map((piece) => (
                  <ListItem key={piece.title} title={piece.title}>
                    {piece.description}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Release 1.0</NavigationMenuTrigger>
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
  )
}

export { NavigationMenuDemo }

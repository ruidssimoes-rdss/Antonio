import { ChevronRightIcon, PaletteIcon, TagIcon, TrashIcon } from "@/components/icons"
import { BoxIcon } from "@/components/site-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemGroupHead,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

const itemVariants = [
  { variant: "default", name: "Default" },
  { variant: "outline", name: "Outline" },
  { variant: "muted", name: "Muted" },
] as const

const itemSizes = [
  { size: "default", name: "Default" },
  { size: "sm", name: "Small" },
  { size: "xs", name: "Extra small" },
] as const

function ItemDemo() {
  return (
    <>
      <Row label="Variants">
        {itemVariants.map(({ variant, name }) => (
          <Item key={variant} variant={variant} className="w-80">
            <ItemMedia variant="icon">
              <PaletteIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
              <ItemDescription>sea/button-hover, #1F6F8B</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </ItemActions>
          </Item>
        ))}
      </Row>
      <Row label="Sizes">
        {itemSizes.map(({ size, name }) => (
          <Item key={size} variant="outline" size={size} className="w-80">
            <ItemMedia variant="icon">
              <BoxIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Beginner lesson</ItemTitle>
              <ItemDescription>{name}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </Row>
      <Row label="As a link">
        <Item variant="outline" className="w-80" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <TagIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Maré 2.4</ItemTitle>
            <ItemDescription>Tag due Fri 4 Dec</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          </ItemActions>
        </Item>
      </Row>
      <Row label="Group with a separator">
        <ItemGroup className="w-80">
          <Item>
            <ItemMedia>
              <Avatar>
                <AvatarFallback>IC</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Inês Carvalho</ItemTitle>
              <ItemDescription>Design lead</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemMedia variant="icon">
              <BoxIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Ericeira</ItemTitle>
              <ItemDescription>12 lessons, Sat 28 Nov</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </Row>
      <Row label="Bordered list" id="bordered-list">
        <ItemGroup variant="outline" className="w-80">
          {[
            { label: "Lessons booked", value: "128", badge: null, href: false },
            { label: "Boards out", value: "14", badge: "Due today", href: false },
            { label: "Instructors on", value: "6", badge: null, href: true },
          ].map((row) => (
            <Item key={row.label} size="sm" render={row.href ? <a href="#" /> : undefined}>
              <ItemContent>
                <ItemTitle className="font-normal">{row.label}</ItemTitle>
              </ItemContent>
              <ItemActions>
                <span className="tabular-nums">{row.value}</span>
                {row.badge && <Badge variant="secondary">{row.badge}</Badge>}
                {row.href && <ChevronRightIcon className="size-4 text-muted-foreground" />}
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </Row>
      <Row label="Blocks" id="blocks">
        <div className="flex w-80 flex-col gap-2">
          {[
            { name: "Leaving today", rows: [{ berth: 2, boat: "Solveig", facts: "11 m", time: "14:00", need: "€70.40 to pay" }, { berth: 6, boat: "Mistral", facts: "12.5 m", time: "15:30" }] },
            { name: "Arriving today", rows: [{ berth: null, boat: "Tern", facts: "8.5 m, until Sunday", time: "14:30", need: "No berth yet" }, { berth: 5, boat: "Albatros", facts: "12 m, until Sunday", time: "16:00" }] },
          ].map((group) => (
            <ItemGroup key={group.name} variant="block">
              <ItemGroupHead count={group.rows.length}>{group.name}</ItemGroupHead>
              {group.rows.map((row) => (
                <Item key={row.boat} size="sm" render={<button type="button" />}>
                  <ItemMedia variant="tile">{row.berth}</ItemMedia>
                  <ItemContent>
                    <ItemTitle>{row.boat}</ItemTitle>
                    <ItemDescription>{row.facts}</ItemDescription>
                  </ItemContent>
                  <ItemContent className="items-end self-stretch tabular-nums">
                    <span className="leading-5">{row.time}</span>
                    {row.need && <Text tone="warning" className="leading-5">{row.need}</Text>}
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          ))}
        </div>
      </Row>
      <Row label="Destructive" id="destructive">
        <ItemGroup className="w-80">
          <Item size="sm" render={<button type="button" />}>
            <ItemMedia variant="icon">
              <TagIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Add a tag</ItemTitle>
            </ItemContent>
          </Item>
          <Item size="sm" variant="destructive" render={<button type="button" />}>
            <ItemMedia variant="icon">
              <TrashIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Cancel 3 bookings</ItemTitle>
            </ItemContent>
          </Item>
        </ItemGroup>
      </Row>
      <Row label="Header and footer">
        <Item variant="outline" className="w-80">
          <ItemHeader>
            <span className="text-xs text-muted-foreground">Maré 2.4</span>
          </ItemHeader>
          <ItemContent>
            <ItemTitle>Booking screen</ItemTitle>
            <ItemDescription>Ready for review on web and iOS.</ItemDescription>
          </ItemContent>
          <ItemFooter>
            <span className="text-xs text-muted-foreground">Tag due Fri 4 Dec</span>
            <Button size="sm">Review</Button>
          </ItemFooter>
        </Item>
      </Row>
    </>
  )
}

export { ItemDemo }

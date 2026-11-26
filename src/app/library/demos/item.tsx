import { BoxIcon, ChevronRightIcon, PaletteIcon, TagIcon } from "@/components/icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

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
              <ItemDescription>neutral/control-hover, #E1E1E1</ItemDescription>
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
              <ItemTitle>Button</ItemTitle>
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
            <ItemTitle>Release 1.0</ItemTitle>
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
                <AvatarFallback>TA</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Tomás Amaro</ItemTitle>
              <ItemDescription>Owns Foundations</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemMedia variant="icon">
              <BoxIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Library</ItemTitle>
              <ItemDescription>63 pieces, Day and Night</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </Row>
      <Row label="Header and footer">
        <Item variant="outline" className="w-80">
          <ItemHeader>
            <span className="text-xs text-muted-foreground">Release 1.0</span>
          </ItemHeader>
          <ItemContent>
            <ItemTitle>Card</ItemTitle>
            <ItemDescription>Ready for review in Day and Night modes.</ItemDescription>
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

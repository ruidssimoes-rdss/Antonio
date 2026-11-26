import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import { Row } from "./row"

const sides = [
  { side: "up", name: "Top" },
  { side: "right", name: "Right" },
  { side: "down", name: "Bottom" },
  { side: "left", name: "Left" },
] as const

function ReleaseDrawer({
  swipeDirection,
  showSwipeHandle,
  label,
}: {
  swipeDirection?: (typeof sides)[number]["side"]
  showSwipeHandle?: boolean
  label: string
}) {
  return (
    <Drawer swipeDirection={swipeDirection} showSwipeHandle={showSwipeHandle}>
      <DrawerTrigger render={<Button variant="outline" />}>{label}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Release 1.0</DrawerTitle>
          <DrawerDescription>
            Tag due Fri 4 Dec. 3 pieces are still in review.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-2 p-4 text-sm">
          <p>Card, Dialog and Select need a last look in Day and Night.</p>
          <p>Foundations and Library pages are ready.</p>
        </div>
        <DrawerFooter>
          <Button>Tag release</Button>
          <DrawerClose render={<Button variant="outline" />}>
            Not yet
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

function DrawerDemo() {
  return (
    <>
    <Row label="Default, from the bottom">
      <ReleaseDrawer label="Open release" />
    </Row>
    <Row label="Sides">
      {sides.map(({ side, name }) => (
        <ReleaseDrawer key={side} swipeDirection={side} label={name} />
      ))}
    </Row>
    <Row label="With swipe handle">
      <ReleaseDrawer showSwipeHandle label="Open release" />
    </Row>
    </>
  )
}

export { DrawerDemo }

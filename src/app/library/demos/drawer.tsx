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

function ReleaseDrawer({ showSwipeHandle, label }: { showSwipeHandle?: boolean; label: string }) {
  return (
    <Drawer showSwipeHandle={showSwipeHandle}>
      <DrawerTrigger render={<Button variant="outline" />}>{label}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Maré 2.4</DrawerTitle>
          <DrawerDescription>
            Tag due Fri 4 Dec. 3 fixes are still in review.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-2 p-4 text-sm">
          <p>Booking, Refund and Tide screens need a last look on iOS.</p>
          <p>Schools and Payouts screens are ready on web.</p>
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
    <Row label="Default, with its swipe handle">
      <ReleaseDrawer label="Open release" />
    </Row>
    <Row label="Without the handle">
      <ReleaseDrawer showSwipeHandle={false} label="Open release" />
    </Row>
    </>
  )
}

export { DrawerDemo }

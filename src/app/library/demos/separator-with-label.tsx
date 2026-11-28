import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

function SeparatorWithLabelDemo() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <Row label="Centred label">
        <div className="flex w-full flex-col gap-4 text-sm">
          <p>Sign in with the code sent to Tomás Amaro.</p>
          <Separator label="or" />
          <p>Use a passkey on this device.</p>
        </div>
      </Row>
      <Row label="Start aligned label">
        <div className="flex w-full flex-col gap-3 text-sm">
          <Separator label="Today" align="start" />
          <p>Booking moved from Pending to Confirmed.</p>
          <Separator label="Yesterday" align="start" />
          <p>Tomás Amaro booked a Beginner lesson in Ericeira.</p>
        </div>
      </Row>
      <Row label="Vertical, unchanged">
        <div className="flex h-5 items-center gap-4 text-sm">
          <div>Bookings</div>
          <Separator orientation="vertical" />
          <div>Schools</div>
          <Separator orientation="vertical" />
          <div>Payouts</div>
        </div>
      </Row>
    </div>
  )
}

export { SeparatorWithLabelDemo }

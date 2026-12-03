import { Truncate, TruncateLine } from "@/components/ui/truncate"

import { Row } from "./row"

const note =
  "Maré 2.4 brings group bookings to every school on the coast: up to eight students in one go, a Beginner, Improver or Private lesson, boards and wetsuits in each size, and one payment. Tide and swell for Ericeira, Peniche, Costa da Caparica, Carcavelos, Nazaré and Sagres now update every hour, and a weather hold moves the lesson and tells every student. Payouts to schools go out each Monday."

function TruncateDemo() {
  return (
    <>
      <Row label="Three lines, Show more and Show less">
        <Truncate lines={3} className="w-96">
          {note}
        </Truncate>
      </Row>
      <Row label="Short text, nothing to show">
        <Truncate lines={3} className="w-96">
          Maré 2.4 is due Fri 4 Dec.
        </Truncate>
      </Row>
      <Row label="One line, full text in a Tooltip">
        {/* The same left edge as the rows above, the lines kept short so they cut. */}
        <div className="flex w-96 max-w-full flex-col gap-2 *:max-w-64">
          <TruncateLine>mare-app/app/bookings/booking-card-actions.tsx</TruncateLine>
          <TruncateLine>Refund for Tomás Amaro, Beginner lesson in Ericeira, Sat 5 Dec</TruncateLine>
          <TruncateLine>CHANGELOG.md</TruncateLine>
        </div>
      </Row>
    </>
  )
}

export { TruncateDemo }

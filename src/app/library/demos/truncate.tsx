import { Truncate, TruncateLine } from "@/components/ui/truncate"

import { Row } from "./row"

const note =
  "Maré 2.4 brings group bookings to every school on the coast: up to eight students in one go, a Beginner, Improver or Private lesson, boards and wetsuits in each size, and one payment. Tide and swell for Ericeira, Peniche, Costa da Caparica, Carcavelos, Nazaré and Sagres now update every hour, and a weather hold moves the lesson and tells every student. Payouts to schools go out each Monday."

// Lines that differ at the start, at both ends, and at the end.
const messages = [
  "Move Saturday's beginner lessons to Sunday morning",
  "Draft the refund note for the weather hold in Peniche",
  "Compare this week's bookings with last week's",
  "Plan the instructor rota for the Christmas break",
]
const files = [
  "waiver-marta-silva-ericeira-signed.pdf",
  "waiver-marta-silva-ericeira-draft.docx",
  "insurance-instructors-2027-signed.pdf",
  "insurance-instructors-2027-renewal.docx",
]
const paths = [
  "mare-app/app/bookings/booking-card-actions.tsx",
  "mare-app/app/bookings/booking-card-header.tsx",
  "mare-app/app/bookings/booking-list-filters.tsx",
  "mare-app/app/bookings/weather-hold-banner.tsx",
]

function Lines({ items, cut }: { items: string[]; cut: "end" | "middle" | "start" }) {
  return (
    <div className="flex w-96 max-w-full flex-col gap-2 *:max-w-56">
      {items.map((item) => (
        <TruncateLine key={item} cut={cut}>
          {item}
        </TruncateLine>
      ))}
    </div>
  )
}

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
      <Row label="Cut the end, for titles and messages">
        <Lines items={messages} cut="end" />
      </Row>
      <Row label="Cut the middle, for file names">
        <Lines items={files} cut="middle" />
      </Row>
      <Row label="Cut the start, for paths">
        <Lines items={paths} cut="start" />
      </Row>
    </>
  )
}

export { TruncateDemo }

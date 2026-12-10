import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

const prices = [
  { name: "Beginner lesson", value: "€45.00" },
  { name: "Improver lesson", value: "€55.00" },
  { name: "Private lesson", value: "€90.00" },
]

const sections = [
  { name: "Bookings", description: "128 this week" },
  { name: "Schools", description: "7 on the coast" },
  { name: "Payouts", description: "€1,240.00 due" },
]

function SeparatorDemo() {
  return (
    <>
      <Row label="Horizontal">
        <div className="flex w-full max-w-md flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <div className="leading-none font-medium">Maré</div>
            <div className="text-muted-foreground">Surf lessons on the Portuguese coast</div>
          </div>
          <Separator />
          <div>Book a lesson, pick a board, then check the tide.</div>
        </div>
      </Row>
      <Row label="Dotted">
        <div className="flex w-full max-w-md flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <div className="leading-none font-medium">Riding the white water</div>
            <div className="text-muted-foreground">Chapter 2 · 6 min</div>
          </div>
          <Separator look="dotted" />
          <div>Stand in water to the waist and hold the tail.</div>
        </div>
      </Row>
      <Row label="Vertical">
        <div className="flex h-5 items-center gap-4 text-sm">
          <div>Bookings</div>
          <Separator orientation="vertical" />
          <div>Schools</div>
          <Separator orientation="vertical" />
          <div>Payouts</div>
        </div>
      </Row>
      <Row label="Vertical, between blocks">
        <div className="flex items-center gap-4 text-sm">
          {sections.map((section, i) => (
            <div key={section.name} className="flex items-center gap-4 self-stretch">
              {i > 0 && <Separator orientation="vertical" />}
              <div className="flex flex-col gap-1">
                <span className="font-medium">{section.name}</span>
                <span className="text-xs text-muted-foreground">{section.description}</span>
              </div>
            </div>
          ))}
        </div>
      </Row>
      <Row label="Label, centred">
        <div className="flex w-full max-w-md flex-col gap-4 text-sm">
          <p>Sign in with the code sent to Tomás Amaro.</p>
          <Separator label="or" />
          <p>Use a passkey on this device.</p>
        </div>
      </Row>
      <Row label="Label, start aligned">
        <div className="flex w-full max-w-md flex-col gap-3 text-sm">
          <Separator label="Today" align="start" />
          <p>Booking moved from Pending to Confirmed.</p>
          <Separator label="Yesterday" align="start" />
          <p>Tomás Amaro booked a Beginner lesson in Ericeira.</p>
        </div>
      </Row>
      <Row label="In a list">
        <div className="flex w-full max-w-md flex-col gap-2 text-sm">
          {prices.map((price, i) => (
            <div key={price.name} className="flex flex-col gap-2">
              {i > 0 && <Separator />}
              <dl className="flex items-center justify-between">
                <dt>{price.name}</dt>
                <dd className="text-muted-foreground">{price.value}</dd>
              </dl>
            </div>
          ))}
        </div>
      </Row>
    </>
  )
}

export { SeparatorDemo }

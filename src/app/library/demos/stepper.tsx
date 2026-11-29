import { Stepper, StepperItem } from "@/components/ui/stepper"

import { Row } from "./row"

function StepperDemo() {
  return (
    <div className="flex w-2xl max-w-full flex-col gap-8">
      <Row label="Horizontal: done, current, upcoming">
        <Stepper aria-label="Release steps">
          <StepperItem status="done" title="Draft" description="Notes written" />
          <StepperItem status="done" title="Review" description="Two approvals" />
          <StepperItem status="current" title="Tag" description="Due Fri 4 Dec" />
          <StepperItem status="upcoming" title="Publish" description="To web and iOS" />
        </Stepper>
      </Row>
      <Row label="Horizontal, with an error step">
        <Stepper aria-label="Import steps">
          <StepperItem status="done" title="Upload" />
          <StepperItem status="error" title="Check prices" />
          <StepperItem status="upcoming" title="Map schools" />
          <StepperItem status="upcoming" title="Import" />
        </Stepper>
      </Row>
      <Row label="Vertical, with descriptions">
        <Stepper orientation="vertical" aria-label="Setup steps" className="w-80">
          <StepperItem status="done" title="Add the school" description="Ericeira, added by Beatriz Lopes." />
          <StepperItem status="done" title="Add instructors" description="Miguel Costa and two others." />
          <StepperItem status="error" title="Connect payouts" description="The bank did not answer. Try again." />
          <StepperItem status="current" title="Add lessons" description="8 of 12 on the timetable." />
          <StepperItem status="upcoming" title="Open bookings" description="From Sat 5 Dec." />
        </Stepper>
      </Row>
      <Row label="Plain and responsive: how something works, across from 672px, down below">
        <Stepper look="plain" orientation="responsive" aria-label="How booking works">
          <StepperItem title="Pick a beach" description="Seven schools, Ericeira to Sagres." />
          <StepperItem title="Choose a lesson" description="Beginner, Improver or Private." />
          <StepperItem title="Meet on the sand" description="Fifteen minutes early." />
        </Stepper>
      </Row>
    </div>
  )
}

export { StepperDemo }

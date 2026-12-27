import { Stepper, StepperItem } from "@/components/ui/stepper"

import { demoColumns, Row } from "./row"
import { ShortStepsExample } from "./relatives"

function StepperDemo() {
  return (
    <>
      <div className={demoColumns["2xl"]}>
        <Row label="Plain and responsive">
          <Stepper look="plain" orientation="responsive" aria-label="A day on the coast">
            <StepperItem title="Pick a beach" description="Seven schools, Ericeira to Sagres." />
            <StepperItem title="Catch a wave" description="Surf lessons for beginners and pros alike." />
            <StepperItem title="Taste local seafood" description="Fresh catches served at seaside restaurants." />
            <StepperItem title="Explore coastal trails" description="Hiking paths with panoramic ocean views." />
          </Stepper>
        </Row>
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
            <StepperItem status="upcoming" title="Publish" />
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
      </div>
      <ShortStepsExample />
    </>
  )
}

export { StepperDemo }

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
          <StepperItem status="upcoming" title="Publish" description="To the Library" />
        </Stepper>
      </Row>
      <Row label="Horizontal, with an error step">
        <Stepper aria-label="Import steps">
          <StepperItem status="done" title="Upload" />
          <StepperItem status="error" title="Check tokens" />
          <StepperItem status="upcoming" title="Map names" />
          <StepperItem status="upcoming" title="Import" />
        </Stepper>
      </Row>
      <Row label="Vertical, with descriptions">
        <Stepper orientation="vertical" aria-label="Setup steps" className="w-80">
          <StepperItem status="done" title="Create the project" description="António, owned by Tomás Amaro." />
          <StepperItem status="done" title="Add Foundations" description="Colour, type, corners and spacing." />
          <StepperItem status="error" title="Connect the icons" description="IconMCP did not answer. Try again." />
          <StepperItem status="current" title="Add pieces" description="104 of 120 in the Library." />
          <StepperItem status="upcoming" title="Tag Release 1.0" description="Due Fri 4 Dec." />
        </Stepper>
      </Row>
    </div>
  )
}

export { StepperDemo }

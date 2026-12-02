import { CircleAlertIcon, InfoIcon, TriangleAlertIcon } from "@/components/icons"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

import { Row } from "./row"

function AlertDemo() {
  return (
    <>
    <Row label="Default">
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert>
          <InfoIcon />
          <AlertTitle>Maré 2.4 is in review</AlertTitle>
          <AlertDescription>
            The tag is due Fri 4 Dec. The booking flow still changes until then.
          </AlertDescription>
        </Alert>
        <Alert>
          <AlertTitle>Payout of €1,240.00 sent to Ericeira</AlertTitle>
        </Alert>
        <Alert>
          <AlertDescription>
            Weather holds move lessons to the next free slot at the same school.
          </AlertDescription>
        </Alert>
      </div>
    </Row>
    <Row label="Destructive">
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Payout failed</AlertTitle>
          <AlertDescription>
            The bank details for Baleal are missing. Add them before the next
            payout.
          </AlertDescription>
        </Alert>
      </div>
    </Row>
    <Row label="Warning" id="warning">
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert variant="warning">
          <TriangleAlertIcon />
          <AlertDescription>Counts did not load. Filters still work; the number shows once you apply them.</AlertDescription>
        </Alert>
      </div>
    </Row>
    <Row label="With an action">
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert>
          <InfoIcon />
          <AlertTitle>Lesson moved to Sun 6 Dec</AlertTitle>
          <AlertAction>
            <Button size="xs">Undo</Button>
          </AlertAction>
        </Alert>
      </div>
    </Row>
    </>
  )
}

export { AlertDemo }

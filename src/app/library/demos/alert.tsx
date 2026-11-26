import { CircleAlertIcon, InfoIcon } from "@/components/icons"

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
          <AlertTitle>Release 1.0 is in review</AlertTitle>
          <AlertDescription>
            The tag is due Fri 4 Dec. Pieces still change until then.
          </AlertDescription>
        </Alert>
        <Alert>
          <AlertTitle>Theme saved to globals.css</AlertTitle>
        </Alert>
        <Alert>
          <AlertDescription>
            Night mode uses the same tokens as Day, with its own values.
          </AlertDescription>
        </Alert>
      </div>
    </Row>
    <Row label="Destructive">
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Token not found</AlertTitle>
          <AlertDescription>
            neutral/control-hover is missing from Night. Add a value before the
            release.
          </AlertDescription>
        </Alert>
      </div>
    </Row>
    <Row label="With an action">
      <div className="flex w-full max-w-lg flex-col gap-3">
        <Alert>
          <InfoIcon />
          <AlertTitle>Button moved to Library</AlertTitle>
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

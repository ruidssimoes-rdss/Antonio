"use client"

import * as React from "react"

import { FileSearchIcon, RefreshCwIcon, TriangleAlertIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  ErrorState,
  ErrorStateBox,
  ErrorStateCode,
  ErrorStateContent,
  ErrorStateDescription,
  ErrorStateHeader,
  ErrorStateMedia,
  ErrorStateTitle,
} from "@/components/ui/error-state"
import { Spinner } from "@/components/ui/spinner"

import { demoColumns, Row } from "./row"

// Retry shows a spinner for a moment, then the panel fails again, so the
// demo can be tried more than once.
function RetryButton() {
  const [busy, setBusy] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <Button
      variant="outline"
      disabled={busy}
      onClick={() => {
        setBusy(true)
        timer.current = window.setTimeout(() => setBusy(false), 1200)
      }}
    >
      {busy ? <Spinner data-icon="inline-start" /> : <RefreshCwIcon data-icon="inline-start" />}
      {busy ? "Trying again" : "Try again"}
    </Button>
  )
}

function ErrorStateDemo() {
  return (
    <div className={demoColumns["2xl"]}>
      <Row label="Tile: Empty's tile in red, at size page">
        <ErrorState scale="page">
          <ErrorStateMedia variant="tile">
            <TriangleAlertIcon />
          </ErrorStateMedia>
          <ErrorStateHeader>
            <ErrorStateTitle>Bookings could not load</ErrorStateTitle>
            <ErrorStateDescription>The booking service did not answer. Nothing was lost.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <RetryButton />
          </ErrorStateContent>
        </ErrorState>
      </Row>
      <Row label="Box: the message in a box, Try again at its width">
        <ErrorState look="box">
          <ErrorStateMedia variant="plain">
            <TriangleAlertIcon />
          </ErrorStateMedia>
          <ErrorStateBox>
            <ErrorStateTitle>Bookings could not load</ErrorStateTitle>
            <ErrorStateDescription>The booking service did not answer. Nothing was lost.</ErrorStateDescription>
          </ErrorStateBox>
          <ErrorStateContent>
            <Button variant="secondary">Try again</Button>
          </ErrorStateContent>
        </ErrorState>
      </Row>
      <Row label="Panel failure with retry">
        <ErrorState className="border">
          <ErrorStateHeader>
            <ErrorStateMedia>
              <TriangleAlertIcon />
            </ErrorStateMedia>
            <ErrorStateTitle>Bookings did not load</ErrorStateTitle>
            <ErrorStateDescription>The server took too long to answer. Nothing was lost.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <RetryButton />
          </ErrorStateContent>
        </ErrorState>
      </Row>
      <Row label="Full page failure">
        <ErrorState size="page" className="border">
          <ErrorStateHeader>
            <ErrorStateMedia>
              <TriangleAlertIcon />
            </ErrorStateMedia>
            <ErrorStateCode>Error 503</ErrorStateCode>
            <ErrorStateTitle>Maré is not available</ErrorStateTitle>
            <ErrorStateDescription>
              Maré is being updated. Try again in a few minutes, or check the status page.
            </ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <div className="flex gap-2">
              <Button variant="outline" render={<a href="#" />} nativeButton={false}>
                Status page
              </Button>
              <RetryButton />
            </div>
          </ErrorStateContent>
        </ErrorState>
      </Row>
      <Row label="Not found">
        <ErrorState size="page" className="border">
          <ErrorStateHeader>
            <ErrorStateMedia tone="neutral">
              <FileSearchIcon />
            </ErrorStateMedia>
            <ErrorStateCode>Error 404</ErrorStateCode>
            <ErrorStateTitle>No school called Baleal Norte</ErrorStateTitle>
            <ErrorStateDescription>It may have been renamed. Search the schools or go back to the overview.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <Button render={<a href="#" />} nativeButton={false}>
              Back to schools
            </Button>
          </ErrorStateContent>
        </ErrorState>
      </Row>
    </div>
  )
}

export { ErrorStateDemo }

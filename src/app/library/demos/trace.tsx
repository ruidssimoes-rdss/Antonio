import { FileSearchIcon, FileTextIcon, TagIcon, TerminalIcon } from "@/components/icons"
import { FileWarningIcon } from "@/components/site-icons"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

import { Row } from "./row"

function TraceDemo() {
  return (
    <>
    <Row label="Rows and states">
      <Trace className="w-md max-w-full">
        <TraceLine>
          <TraceIcon>
            <FileTextIcon />
          </TraceIcon>
          <TraceTitle>Read lib/tides/forecast.ts</TraceTitle>
          <TraceDescription>0.4s</TraceDescription>
        </TraceLine>
        <TraceLine status="running">
          <TraceIcon>
            <FileSearchIcon />
          </TraceIcon>
          <TraceTitle>Checking 42 bookings for weather holds</TraceTitle>
        </TraceLine>
        <TraceLine status="error">
          <TraceIcon>
            <FileWarningIcon />
          </TraceIcon>
          <TraceTitle>Peniche has no swell reading for Sat</TraceTitle>
        </TraceLine>
        <TraceLine status="pending">
          <TraceIcon>
            <TagIcon />
          </TraceIcon>
          <TraceTitle>Tag Maré 2.4</TraceTitle>
        </TraceLine>
      </Trace>
    </Row>
    <Row label="Collapsible">
      <Trace className="w-md max-w-full">
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalIcon />
              </TraceIcon>
              <TraceTitle>Ran the type check on mare-app</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            No type errors in app/bookings.
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine status="error">
              <TraceIcon>
                <FileWarningIcon />
              </TraceIcon>
              <TraceTitle>Checked Peniche payouts, 1 issue</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            November is €1,240.00. December has no invoice yet.
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    </Row>
    </>
  )
}

export { TraceDemo }

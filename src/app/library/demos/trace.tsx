import {
  FileSearchIcon,
  FileTextIcon,
  PaletteIcon,
  TagIcon,
  TerminalIcon,
} from "@/components/icons"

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
          <TraceTitle>Read globals.css</TraceTitle>
          <TraceDescription>0.4s</TraceDescription>
        </TraceLine>
        <TraceLine status="running">
          <TraceIcon>
            <FileSearchIcon />
          </TraceIcon>
          <TraceTitle>Checking 63 pieces for Night mode</TraceTitle>
        </TraceLine>
        <TraceLine status="error">
          <TraceIcon>
            <PaletteIcon />
          </TraceIcon>
          <TraceTitle>Card has no Night border value</TraceTitle>
        </TraceLine>
        <TraceLine status="pending">
          <TraceIcon>
            <TagIcon />
          </TraceIcon>
          <TraceTitle>Tag Release 1.0</TraceTitle>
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
              <TraceTitle>Ran npx tsc --noEmit</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            No type errors in the Library.
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine status="error">
              <TraceIcon>
                <PaletteIcon />
              </TraceIcon>
              <TraceTitle>Checked neutral/control-hover, 1 issue</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            Day is #E1E1E1. Night has no value yet.
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    </Row>
    </>
  )
}

export { TraceDemo }

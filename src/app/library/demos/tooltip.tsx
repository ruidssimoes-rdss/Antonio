import { InfoIcon } from "@/components/icons"
import { SaveIcon } from "@/components/site-icons"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Row } from "./row"

const tooltipSides = [
  { side: "top", name: "Top" },
  { side: "right", name: "Right" },
  { side: "bottom", name: "Bottom" },
  { side: "left", name: "Left" },
] as const

function TooltipDemo() {
  return (
    <>
    <Row label="Default">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Add to timetable
        </TooltipTrigger>
        <TooltipContent>Adds the Beginner lesson to Sat 5 Dec</TooltipContent>
      </Tooltip>
    </Row>
    <Row label="Sides">
      {tooltipSides.map(({ side, name }) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />}>
            {name}
          </TooltipTrigger>
          <TooltipContent side={side}>Ericeira, 1.2 m swell</TooltipContent>
        </Tooltip>
      ))}
    </Row>
    <Row label="With a hint">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Schools
        </TooltipTrigger>
        <TooltipContent hint="Every school, north to south">Schools</TooltipContent>
      </Tooltip>
    </Row>
    <Row label="On an icon button">
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="ghost" size="icon" aria-label="Tide info" />}
        >
          <InfoIcon />
        </TooltipTrigger>
        <TooltipContent>High tide at 14:20</TooltipContent>
      </Tooltip>
    </Row>
    <Row label="With a shortcut">
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline" size="icon-sm" aria-label="Save" />}
        >
          <SaveIcon />
        </TooltipTrigger>
        <TooltipContent>
          Save lesson <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </Row>
    <Row label="On a disabled button">
      <Tooltip>
        <TooltipTrigger render={<span className="inline-block w-fit" />}>
          {/* Focusable while off (aria-disabled), so Tab reaches it and the
              tooltip says why; the span takes the hover. */}
          <Button variant="outline" disabled focusableWhenDisabled className="data-disabled:pointer-events-none data-disabled:text-disabled-foreground">
            Tag release
          </Button>
        </TooltipTrigger>
        <TooltipContent>Maré 2.4 tag is due Fri 4 Dec</TooltipContent>
      </Tooltip>
    </Row>
    </>
  )
}

export { TooltipDemo }

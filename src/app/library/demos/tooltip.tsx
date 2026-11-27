import { InfoIcon, SaveIcon } from "@/components/icons"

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
          Add to Library
        </TooltipTrigger>
        <TooltipContent>Adds Card to the Library page</TooltipContent>
      </Tooltip>
    </Row>
    <Row label="Sides">
      {tooltipSides.map(({ side, name }) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />}>
            {name}
          </TooltipTrigger>
          <TooltipContent side={side}>neutral/control-hover</TooltipContent>
        </Tooltip>
      ))}
    </Row>
    <Row label="With a hint">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Library
        </TooltipTrigger>
        <TooltipContent hint="Every piece, A to Z">Library</TooltipContent>
      </Tooltip>
    </Row>
    <Row label="On an icon button">
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="ghost" size="icon" aria-label="Token info" />}
        >
          <InfoIcon />
        </TooltipTrigger>
        <TooltipContent>#E1E1E1 in Day mode</TooltipContent>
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
          Save token <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </Row>
    <Row label="On a disabled button">
      <Tooltip>
        <TooltipTrigger render={<span className="inline-block w-fit" />}>
          <Button variant="outline" disabled>
            Tag release
          </Button>
        </TooltipTrigger>
        <TooltipContent>Release 1.0 tag is due Fri 4 Dec</TooltipContent>
      </Tooltip>
    </Row>
    </>
  )
}

export { TooltipDemo }

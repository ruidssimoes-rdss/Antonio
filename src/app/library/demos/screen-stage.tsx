import { ScreenStage, ScreenStageBar } from "@/components/ui/screen-stage"

import { Row } from "./row"

const shots = "/blocks/portfolio"

// A project tile with its hover bar, a close-up panned to a detail, the
// wide lead picture and the bar on its own.
function ScreenStageDemo() {
  return (
    <>
      <Row label="Tile, with the hover bar">
        <div className="grid w-full max-w-3xl grid-cols-2 gap-6">
          <ScreenStage href="#" title="Team overview" src={`${shots}/overview-day.webp`} srcDark={`${shots}/overview-night.webp`} alt="An overview page with four numbers, a chart and the latest projects." />
          <ScreenStage src={`${shots}/overview-day.webp`} srcDark={`${shots}/overview-night.webp`} scale={1.2} offset={[-296, -135]} alt="Close up of the four numbers." />
        </div>
      </Row>
      <Row label="Wide">
        <ScreenStage shape="wide" className="max-w-3xl" src={`${shots}/list-day.webp`} srcDark={`${shots}/list-night.webp`} alt="A list of projects with their status, owner and date." />
      </Row>
      <Row label="Bar">
        <ScreenStageBar href="#" title="Sign in" className="w-full max-w-sm" />
      </Row>
    </>
  )
}

export { ScreenStageDemo }

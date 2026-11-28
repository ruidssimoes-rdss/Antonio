import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

function SeparatorWithLabelDemo() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <Row label="Centred label">
        <div className="flex w-full flex-col gap-4 text-sm">
          <p>Sign in with the code sent to Tomás Amaro.</p>
          <Separator label="or" />
          <p>Use a passkey on this device.</p>
        </div>
      </Row>
      <Row label="Start aligned label">
        <div className="flex w-full flex-col gap-3 text-sm">
          <Separator label="Today" align="start" />
          <p>Card moved from In review to Built.</p>
          <Separator label="Yesterday" align="start" />
          <p>Tomás Amaro added Diff to the Library.</p>
        </div>
      </Row>
      <Row label="Vertical, unchanged">
        <div className="flex h-5 items-center gap-4 text-sm">
          <div>Foundations</div>
          <Separator orientation="vertical" />
          <div>Library</div>
          <Separator orientation="vertical" />
          <div>Releases</div>
        </div>
      </Row>
    </div>
  )
}

export { SeparatorWithLabelDemo }

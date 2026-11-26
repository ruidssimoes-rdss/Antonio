import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

const tokens = [
  { name: "neutral/control-hover", value: "#E1E1E1" },
  { name: "neutral/control", value: "#EBEBEB" },
  { name: "neutral/border", value: "#D4D4D4" },
]

const sections = [
  { name: "Foundations", description: "Tokens and type" },
  { name: "Library", description: "All 63 pieces" },
  { name: "Releases", description: "Release 1.0" },
]

function SeparatorDemo() {
  return (
    <>
      <Row label="Horizontal">
        <div className="flex w-full max-w-md flex-col gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <div className="leading-none font-medium">António</div>
            <div className="text-muted-foreground">The design kit, Day and Night</div>
          </div>
          <Separator />
          <div>Foundations first, then the pieces that are built on them.</div>
        </div>
      </Row>
      <Row label="Vertical">
        <div className="flex h-5 items-center gap-4 text-sm">
          <div>Foundations</div>
          <Separator orientation="vertical" />
          <div>Library</div>
          <Separator orientation="vertical" />
          <div>Releases</div>
        </div>
      </Row>
      <Row label="Vertical, between blocks">
        <div className="flex items-center gap-4 text-sm">
          {sections.map((section, i) => (
            <div key={section.name} className="flex items-center gap-4 self-stretch">
              {i > 0 && <Separator orientation="vertical" />}
              <div className="flex flex-col gap-1">
                <span className="font-medium">{section.name}</span>
                <span className="text-xs text-muted-foreground">{section.description}</span>
              </div>
            </div>
          ))}
        </div>
      </Row>
      <Row label="In a list">
        <div className="flex w-full max-w-md flex-col gap-2 text-sm">
          {tokens.map((token, i) => (
            <div key={token.name} className="flex flex-col gap-2">
              {i > 0 && <Separator />}
              <dl className="flex items-center justify-between">
                <dt>{token.name}</dt>
                <dd className="text-muted-foreground">{token.value}</dd>
              </dl>
            </div>
          ))}
        </div>
      </Row>
    </>
  )
}

export { SeparatorDemo }

import { Orb } from "@/components/ui/orb"

import { Row } from "./row"

const tones = [
  { tone: "ink", name: "Ink (default)" },
  { tone: "sea", name: "Sea" },
  { tone: "dusk", name: "Dusk" },
] as const

function OrbDemo() {
  return (
    <>
      <Row label="Tones">
        <div className="flex flex-wrap items-center gap-8">
          {tones.map(({ tone, name }) => (
            <div key={tone} className="flex flex-col items-center gap-3">
              <span className="text-xs text-muted-foreground">{name}</span>
              <Orb tone={tone} className="size-40" />
            </div>
          ))}
        </div>
      </Row>
      <Row label="Hero, follows the pointer">
        <div className="aspect-video w-full max-w-xl">
          <Orb interactive size={0.8} />
        </div>
      </Row>
      <Row label="Quiet">
        <div className="flex items-center gap-8">
          <Orb className="size-24" size={0.7} intensity={0.6} speed={0.5} />
          <Orb tone="sea" className="size-24" size={0.7} intensity={0.6} speed={0.5} />
        </div>
      </Row>
    </>
  )
}

export { OrbDemo }

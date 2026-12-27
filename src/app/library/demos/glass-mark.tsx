import { GlassMark } from "@/components/ui/glass-mark"

import { MarkOnChainExample } from "./relatives"
import { Row } from "./row"

// As a hero picture: the mark fills its share of a big box, the pointer
// pushes its dots and a press scatters them. Then the sizes, and still.
function GlassMarkDemo() {
  return (
    <>
      <Row label="Hero">
        <GlassMark className="aspect-video w-full max-w-3xl rounded-xl border" />
      </Row>
      <Row label="Sizes">
        <div className="flex flex-wrap items-center gap-4">
          {[48, 96, 160].map((size) => (
            <GlassMark key={size} size={size} label="" className="size-48 rounded-xl border" />
          ))}
        </div>
      </Row>
      <Row label="Still">
        <GlassMark speed={0} interactive={false} className="size-48 rounded-xl border" />
      </Row>
      <MarkOnChainExample />
    </>
  )
}

export { GlassMarkDemo }

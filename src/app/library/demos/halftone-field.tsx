import { HalftoneField } from "@/components/ui/halftone-field"

import { FlipDotsExample } from "./relatives"
import { Row } from "./row"

// Behind a header: the field fills the box, the words sit on it. Then the
// same field from six seeds.
function HalftoneFieldDemo() {
  return (
    <>
      <Row label="Behind a header">
        <div className="relative w-full max-w-3xl overflow-hidden rounded-xl border">
          <HalftoneField seed="mare" className="absolute inset-0" />
          <div className="relative flex h-48 flex-col justify-end gap-1 p-6">
            <span className="text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium">Maré</span>
            <span className="text-sm text-muted-foreground">Surf lessons on the Lisbon coast</span>
          </div>
        </div>
      </Row>
      <Row label="Six seeds">
        <div className="grid w-full max-w-3xl grid-cols-3 gap-4">
          {["ericeira", "peniche", "sagres", "nazare", "carcavelos", "caparica"].map((seed) => (
            <HalftoneField key={seed} seed={seed} className="h-32 rounded-xl border" />
          ))}
        </div>
      </Row>
      <FlipDotsExample />
    </>
  )
}

export { HalftoneFieldDemo }

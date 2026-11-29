import { WavesIcon } from "@/components/icons"
import { BrandMark } from "@/components/ui/brand-mark"

import { Row } from "./row"

function BrandMarkDemo() {
  return (
    <>
      <Row label="Default, 32: an App Shell's brand row">
        <div className="flex items-center gap-2.5">
          <BrandMark>
            <WavesIcon />
          </BrandMark>
          <span className="flex flex-col">
            <span className="text-sm font-medium">Maré</span>
            <span className="text-xs text-muted-foreground">Admin</span>
          </span>
        </div>
      </Row>
      <Row label="Large, 40: a screen that stands alone, like Sign in">
        <BrandMark size="lg" role="img" aria-label="Maré">
          <WavesIcon />
        </BrandMark>
      </Row>
    </>
  )
}

export { BrandMarkDemo }

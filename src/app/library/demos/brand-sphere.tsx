import { BrandSphere } from "@/components/ui/brand-sphere"

import { Row } from "./row"

// The sphere in three brand colours, its sizes, and the empty tone.
function BrandSphereDemo() {
  return (
    <>
      <Row label="One colour, three steps">
        <div className="flex items-center gap-4">
          <BrandSphere size="lg" color="#3d6b45" />
          <BrandSphere size="lg" color="#ff8a0d" />
          <BrandSphere size="lg" color="#2f3fa8" />
        </div>
      </Row>
      <Row label="Sizes and the empty tone">
        <div className="flex items-center gap-4">
          <BrandSphere size="sm" color="#3d6b45" />
          <BrandSphere color="#3d6b45" />
          <BrandSphere size="lg" color="#3d6b45" />
          <BrandSphere tone="empty" />
        </div>
      </Row>
    </>
  )
}

export { BrandSphereDemo }

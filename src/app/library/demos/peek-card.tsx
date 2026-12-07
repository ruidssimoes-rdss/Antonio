import { BrandSphere } from "@/components/ui/brand-sphere"
import { PeekCard, PeekCardDescription, PeekCardIntro, PeekCardPanel, PeekCardTitle } from "@/components/ui/peek-card"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

// How ordering works: the intro, and a message thread peeking in.
function PeekCardDemo() {
  return (
    <Row label="How it works">
      <PeekCard className="w-full max-w-2xl">
        <PeekCardIntro>
          <BrandSphere color="#3d6b45" />
          <div className="flex flex-col gap-2">
            <PeekCardTitle>Order by message</PeekCardTitle>
            <PeekCardDescription>Send a photo of what you want, and get a price back within a day.</PeekCardDescription>
          </div>
        </PeekCardIntro>
        <PeekCardPanel title="A new order">
          <div className="flex gap-3">
            <BrandSphere tone="empty" size="sm" />
            <Text>Could you shape a 6&apos;2 fish for small summer waves?</Text>
          </div>
          <div className="flex gap-3">
            <BrandSphere size="sm" color="#3d6b45" />
            <Text>Yes: 640 euros, ready in three weeks.</Text>
          </div>
        </PeekCardPanel>
      </PeekCard>
    </Row>
  )
}

export { PeekCardDemo }

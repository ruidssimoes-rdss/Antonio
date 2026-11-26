import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"

import { Row } from "./row"

const bubbleVariants = [
  { variant: "default", text: "Default: the person writing, on their own side." },
  { variant: "secondary", text: "Secondary: the neutral reply surface." },
  { variant: "muted", text: "Muted: quiet notes, like Release 1.0 tagged." },
  { variant: "tinted", text: "Tinted: a softer primary when the fill is too strong." },
  { variant: "outline", text: "Outline: a framed message with a border." },
  { variant: "destructive", text: "Destructive: Night theme failed to build." },
  {
    variant: "ghost",
    text: "Ghost: no frame, full width. For long replies that read like a page, such as notes on how Foundations feed every piece in the Library.",
  },
] as const

function BubbleDemo() {
  return (
    <>
    <Row label="Variants">
      <div className="flex w-full max-w-md flex-col gap-3">
        {bubbleVariants.map(({ variant, text }) => (
          <Bubble key={variant} variant={variant}>
            <BubbleContent>{text}</BubbleContent>
          </Bubble>
        ))}
      </div>
    </Row>
    <Row label="Alignment">
      <div className="flex w-full max-w-md flex-col gap-3">
        <Bubble variant="secondary">
          <BubbleContent>Is the Button page ready?</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>
            Yes. All five kinds, three sizes and the icon only form are in.
          </BubbleContent>
        </Bubble>
      </div>
    </Row>
    <Row label="Grouped">
      <div className="flex w-full max-w-md flex-col gap-6">
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>I checked every piece in Night mode.</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>
              One token is off: neutral/control-hover reads as #E1E1E1 in both
              modes.
            </BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>Want me to fix it before Fri 4 Dec?</BubbleContent>
          </Bubble>
        </BubbleGroup>
        <BubbleGroup>
          <Bubble variant="tinted" align="end">
            <BubbleContent>Yes, fix it.</BubbleContent>
          </Bubble>
          <Bubble variant="tinted" align="end">
            <BubbleContent>Then tag Release 1.0.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </div>
    </Row>
    <Row label="As a link or button">
      <div className="flex w-full max-w-md flex-col gap-3">
        <Bubble>
          <BubbleContent render={<a href="#" />}>
            Open the Release 1.0 notes.
          </BubbleContent>
        </Bubble>
        <Bubble variant="outline" align="end">
          <BubbleContent render={<button type="button" />}>
            Show me the Card page.
          </BubbleContent>
        </Bubble>
      </div>
    </Row>
    <Row label="With reactions">
      <div className="flex w-full max-w-md flex-col gap-10 pb-4">
        <Bubble variant="secondary">
          <BubbleContent>Day and Night now share one token list.</BubbleContent>
          <BubbleReactions role="img" aria-label="Reaction: thumbs up">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>
            The Library has a page for every piece, with code to copy.
          </BubbleContent>
          <BubbleReactions
            align="start"
            role="img"
            aria-label="Reactions: thumbs up, party, and 2 more"
          >
            <span>👍</span>
            <span>🎉</span>
            <span>+2</span>
          </BubbleReactions>
        </Bubble>
      </div>
    </Row>
    </>
  )
}

export { BubbleDemo }

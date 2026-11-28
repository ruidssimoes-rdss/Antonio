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
  { variant: "muted", text: "Muted: quiet notes, like Maré 2.4 tagged." },
  { variant: "tinted", text: "Tinted: a softer primary when the fill is too strong." },
  { variant: "outline", text: "Outline: a framed message with a border." },
  { variant: "destructive", text: "Destructive: payout to Baleal failed to send." },
  {
    variant: "ghost",
    text: "Ghost: no frame, full width. For long replies that read like a page, such as notes on how tide and swell decide which lessons go ahead each morning.",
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
          <BubbleContent>Is the Ericeira schedule ready?</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>
            Yes. Beginner, Improver and Private lessons are all in for December.
          </BubbleContent>
        </Bubble>
      </div>
    </Row>
    <Row label="Grouped">
      <div className="flex w-full max-w-md flex-col gap-6">
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>Every school is checked for Saturday.</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>
              One is off: Nazaré shows swell over 3 m from 08:00 to 12:00 on
              Sat 5 Dec.
            </BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>Hold the Nazaré lessons?</BubbleContent>
          </Bubble>
        </BubbleGroup>
        <BubbleGroup>
          <Bubble variant="tinted" align="end">
            <BubbleContent>Yes, hold them.</BubbleContent>
          </Bubble>
          <Bubble variant="tinted" align="end">
            <BubbleContent>Then message the students.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </div>
    </Row>
    <Row label="As a link or button">
      <div className="flex w-full max-w-md flex-col gap-3">
        <Bubble>
          <BubbleContent render={<a href="#" />}>
            Open the Maré 2.4 notes.
          </BubbleContent>
        </Bubble>
        <Bubble variant="outline" align="end">
          <BubbleContent render={<button type="button" />}>
            Go to the Ericeira page.
          </BubbleContent>
        </Bubble>
      </div>
    </Row>
    <Row label="With reactions">
      <div className="flex w-full max-w-md flex-col gap-10 pb-4">
        <Bubble variant="secondary">
          <BubbleContent>Baleal now shows tide times on every lesson.</BubbleContent>
          <BubbleReactions role="img" aria-label="Reaction: thumbs up">
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>
            Every school has its own page, with tide and swell for the week.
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

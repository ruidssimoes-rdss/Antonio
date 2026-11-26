import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

import { Row } from "./row"

const sides = ["top", "right", "bottom", "left"] as const

function HoverCardDemo() {
  return (
    <>
    <Row label="Person">
      <HoverCard>
        <HoverCardTrigger render={<Button variant="link" />}>
          Tomás Amaro
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>TA</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Tomás Amaro</p>
              <p className="text-muted-foreground">
                Building the António kit. Release 1.0 tag due Fri 4 Dec.
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Row>
    <Row label="Sides">
      {sides.map((side) => (
        <HoverCard key={side}>
          <HoverCardTrigger
            delay={100}
            closeDelay={100}
            render={<Button variant="outline" className="capitalize" />}
          >
            {side}
          </HoverCardTrigger>
          <HoverCardContent side={side}>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Button</p>
              <p className="text-muted-foreground">
                5 variants and 3 sizes. One Primary per view.
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      ))}
    </Row>
    </>
  )
}

export { HoverCardDemo }

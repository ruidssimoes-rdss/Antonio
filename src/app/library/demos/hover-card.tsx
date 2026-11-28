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
          Inês Carvalho
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>IC</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Inês Carvalho</p>
              <p className="text-muted-foreground">
                Design lead at Maré. Maré 2.4 tag due Fri 4 Dec.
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
              <p className="font-medium">Improver</p>
              <p className="text-muted-foreground">
                90 minutes, up to 6 people. Boards included.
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

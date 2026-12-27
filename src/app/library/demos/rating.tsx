"use client"

import * as React from "react"

import { Rating, RatingDisplay } from "@/components/ui/rating"

import { RatingBarExample } from "./relatives"
import { Row } from "./row"

function RatingDemo() {
  const [score, setScore] = React.useState(3)
  return (
    <>
      <Row label="Pick a rating">
        <div className="flex items-center gap-3">
          <Rating aria-label="Rate the Beginner lesson" value={score} onValueChange={setScore} />
          <span className="w-10 text-sm text-muted-foreground tabular-nums">{score} of 5</span>
        </div>
      </Row>
      <Row label="Empty">
        <Rating aria-label="Rate Miguel Costa" />
      </Row>
      <Row label="Read only">
        <div className="flex items-center gap-3">
          <RatingDisplay value={4} />
          <span className="text-sm text-muted-foreground tabular-nums">4.0 from 32 reviews</span>
        </div>
      </Row>
      <Row label="Read only, half values">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <RatingDisplay value={4.5} />
            <span className="text-sm text-muted-foreground tabular-nums">4.5 from 128 reviews</span>
          </div>
          <div className="flex items-center gap-3">
            <RatingDisplay value={2.5} />
            <span className="text-sm text-muted-foreground tabular-nums">2.5 from 9 reviews</span>
          </div>
        </div>
      </Row>
      <Row label="Disabled">
        <Rating aria-label="Rate the Private lesson, disabled" defaultValue={4} disabled />
      </Row>
      <RatingBarExample />
    </>
  )
}

export { RatingDemo }

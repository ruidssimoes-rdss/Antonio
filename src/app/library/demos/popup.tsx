"use client"

import * as React from "react"

import { Popup, PopupContent, PopupItem, PopupTrigger, PopupValue } from "@/components/ui/popup"

import { Row } from "./row"

const levels = ["Beginner", "Improver", "Intermediate", "Advanced"]
const beaches = ["Carcavelos", "Costa da Caparica", "Ericeira", "Peniche"]

function PopupDemo() {
  const [level, setLevel] = React.useState("Improver")
  const [beach, setBeach] = React.useState("Ericeira")

  return (
    <>
      <Row label="In a booking row">
        {/* On a narrow screen the row wraps whole parts, never inside one. */}
        <div className="flex w-md max-w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border px-3 py-2 text-sm whitespace-nowrap">
          <span className="font-medium">Tomás Amaro</span>
          <span className="text-muted-foreground">Sat 5 Dec, 9:00</span>
          <span className="text-muted-foreground">Ericeira</span>
          <span className="ml-auto">
            <Popup value={level} onValueChange={(value) => value && setLevel(value)}>
              <PopupTrigger aria-label={`Lesson level, ${level}`}>
                <PopupValue />
              </PopupTrigger>
              <PopupContent>
                {levels.map((item) => (
                  <PopupItem key={item} value={item}>
                    {item}
                  </PopupItem>
                ))}
              </PopupContent>
            </Popup>
          </span>
        </div>
      </Row>
      <Row label="In a sentence">
        <p className="text-sm">
          Move Tomás Amaro to the{" "}
          <Popup value={level} onValueChange={(value) => value && setLevel(value)}>
            <PopupTrigger aria-label={`Lesson level, ${level}`}>
              <PopupValue />
            </PopupTrigger>
            <PopupContent>
              {levels.map((item) => (
                <PopupItem key={item} value={item}>
                  {item}
                </PopupItem>
              ))}
            </PopupContent>
          </Popup>{" "}
          group at{" "}
          <Popup value={beach} onValueChange={(value) => value && setBeach(value)}>
            <PopupTrigger aria-label={`Beach, ${beach}`}>
              <PopupValue />
            </PopupTrigger>
            <PopupContent>
              {beaches.map((item) => (
                <PopupItem key={item} value={item}>
                  {item}
                </PopupItem>
              ))}
            </PopupContent>
          </Popup>
          .
        </p>
      </Row>
    </>
  )
}

export { PopupDemo }

"use client"

import * as React from "react"

import { PlayIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { SoundToggle } from "@/components/ui/sound-toggle"
import { playSound, useSounds } from "@/components/ui/use-sounds"

import { SoundWheelExample } from "./relatives"
import { Row } from "./row"

const toy = [
  { name: "success", when: "Something went right" },
  { name: "miss", when: "Not this time" },
  { name: "complete", when: "A whole thing finished" },
  { name: "end", when: "Stopped early" },
  { name: "shuffle", when: "Cards shuffled twice over" },
] as const

const soft = [
  { name: "tap", when: "A button pressed" },
  { name: "on", when: "A switch turned on" },
  { name: "off", when: "A switch turned off" },
  { name: "copy", when: "Something copied" },
  { name: "send", when: "A message sent" },
  { name: "receive", when: "A message came in" },
  { name: "notify", when: "Something needs a look" },
  { name: "saved", when: "Saved, or went right" },
  { name: "done", when: "A long job finished" },
  { name: "undo", when: "A step taken back" },
  { name: "remove", when: "Something deleted" },
  { name: "warning", when: "Check before going on" },
  { name: "error", when: "It did not work" },
] as const

const READY = ["success", "miss", "complete"] as const

const waves = [
  { name: "Whitewater", right: true, says: "Right. Whitewater is soft and slow." },
  { name: "Reef break", right: false, says: "Not this time. A reef is shallow and fast." },
]

function SoundsDemo() {
  useSounds(READY)
  const [picked, setPicked] = React.useState<(typeof waves)[number]>()
  return (
    <>
      <Row label="Toy">
        <ItemGroup className="w-96 max-w-full">
          {toy.map(({ name, when }) => (
            <Item key={name} variant="outline" size="sm">
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{when}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="outline" size="sm" aria-label={`Play ${name}`} onClick={() => playSound(name)}>
                  <PlayIcon data-icon="inline-start" />
                  Play
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </Row>
      <Row label="Soft">
        <ItemGroup className="grid w-full max-w-2xl sm:grid-cols-2">
          {soft.map(({ name, when }) => (
            <Item key={name} variant="outline" size="sm">
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{when}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="outline" size="sm" aria-label={`Play ${name}`} onClick={() => playSound(name)}>
                  <PlayIcon data-icon="inline-start" />
                  Play
                </Button>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </Row>
      <Row label="The switch">
        <SoundToggle />
      </Row>
      <Row label="An answer, right or not">
        <div className="flex w-96 max-w-full flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium">Which wave suits a first lesson?</p>
            <SoundToggle />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {waves.map((wave) => (
              <Button
                key={wave.name}
                variant="outline"
                onClick={() => {
                  setPicked(wave)
                  playSound(wave.right ? "success" : "miss")
                }}
              >
                {wave.name}
              </Button>
            ))}
          </div>
          <p aria-live="polite" className="min-h-4 text-sm">
            {picked?.says}
          </p>
        </div>
      </Row>
      <SoundWheelExample />
    </>
  )
}

export { SoundsDemo }

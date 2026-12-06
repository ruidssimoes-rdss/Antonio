import type { ReactNode } from "react"

import { Row } from "@/app/library/demos/row"

// The Principles page: the seven rules every Motion page follows, then
// press feedback. Words only, no demo, so the stage has no Replay.

function C({ children }: { children: ReactNode }) {
  return <code className="font-mono text-xs whitespace-nowrap">{children}</code>
}

const rules: [string, ReactNode][] = [
  [
    "Nothing moves without intent",
    <>
      Motion responds to user input. No staggered or choreographed load-ins. Only ambient pieces move on their own: Orb, Pulse,
      Glass Mark and Halftone Field. Status Dot never pulses. A programmatic scroll or update never triggers a spring or a wave.
    </>,
  ],
  [
    "Interruptible",
    <>Moving highlights, springs and Genie reverse from where they are. Never queue an animation or block input while one runs.</>,
  ],
  [
    "Exits are quicker",
    <>
      Enter on <C>--duration-quick</C> (150ms), leave on <C>--duration-overlay</C> (100ms). Once dismissed, get out of the way.
    </>,
  ],
  [
    "Warm up hover surfaces",
    <>A hover surface waits 300ms before opening, then hands over to a neighbour within 400ms without waiting.</>,
  ],
  [
    "Frame-rate independent and parked",
    <>
      Script, canvas and WebGL motion scales by frame time, so 60Hz and 120Hz look the same. Every animation-frame loop stops when
      it settles, leaves the viewport or enters a hidden tab. No idle loops.
    </>,
  ],
  [
    "Enter from where it lives",
    <>
      Popups scale from their trigger, the theme from the toggle, pages by their order in the section, toasts from their corner.
      Dialogs fade over the scrim. Nothing scales out of the screen centre.
    </>,
  ],
  [
    "Cheap properties",
    <>
      Animate <C>transform</C>, <C>opacity</C> and <C>clip-path</C>. Width, height and grid rows animate only on a small, contained
      part: an indicator, a bar fill, the sidebar column. Never <C>top</C>, <C>left</C> or <C>margin</C>, and never{" "}
      <C>transition-all</C>.
    </>,
  ],
]

const press: [string, ReactNode][] = [
  ["Buttons", <>Drop 1px while pressed.</>],
  [
    "Toggles",
    <>
      A toggle that stays pressed takes <C>--selected</C>.
    </>,
  ],
  ["Switch and Slider", <>The Switch squishes. The Slider thumb springs.</>],
  ["Never", <>No scale-up on press for buttons or rows.</>],
]

function List({ items, numbered }: { items: [string, ReactNode][]; numbered?: boolean }) {
  return (
    <dl className="grid w-full grid-cols-1 gap-x-6 text-sm sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {items.map(([name, detail], index) => (
        <div key={name} className="grid gap-1 border-t border-border py-2 first:border-t-0 sm:col-span-2 sm:grid-cols-subgrid sm:gap-0">
          <dt className="font-medium">
            {numbered && <span className="mr-2 inline-block w-2 text-muted-foreground tabular-nums">{index + 1}</span>}
            {name}
          </dt>
          <dd className="text-muted-foreground">{detail}</dd>
        </div>
      ))}
    </dl>
  )
}

function PrinciplesStage() {
  return (
    <>
      <Row label="Rules">
        <List items={rules} numbered />
      </Row>
      <Row label="Press feedback">
        <List items={press} />
      </Row>
    </>
  )
}

export { PrinciplesStage }

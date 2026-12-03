"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"

import { XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogClose, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { MarkScope, Marked, SideRow, Tag, useMark } from "./page-marks"
import { ListAndStage, SideList, Stage } from "./page-parts"

// The Focus page's first section: an invite dialog drawn open, with the
// Email field showing its focus edge. The stops are the dialog's real
// controls, in the page's own Tab order: their numbers, kinds and the lead
// are read from the DOM after it renders (what the keyboard reaches, in the
// order it reaches it), so a change to the dialog shows here at once.
// Hovering or focusing a row lights its stop and tag, and the reverse.

const fieldFocus = "border-ring ring-3"

const stops = [
  { key: "close", name: "Close" },
  { key: "name", name: "Name" },
  { key: "email", name: "Email, focused now" },
  { key: "refunds", name: "Can issue refunds" },
  { key: "cancel", name: "Cancel" },
  { key: "send", name: "Send invite" },
]

type Read = { key: string; kind: "Field" | "Outline"; top: number; left: number }
type Order = { stops: Read[]; skipped: boolean; jumps: boolean }

const fieldSlots = ["input", "textarea", "select-trigger", "native-select"]

// What the keyboard reaches inside a box, in DOM order: every element with
// a tab index of 0 or more that is enabled and rendered.
function tabStops(box: HTMLElement) {
  return [...box.querySelectorAll<HTMLElement>("a[href], button, input, textarea, select, [tabindex]")].filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(":disabled") &&
      !element.closest("[inert], [hidden]") &&
      element.getClientRects().length > 0
  )
}

function readOrder(box: HTMLElement): Order {
  const origin = box.getBoundingClientRect()
  const reached = tabStops(box)
  const read: Read[] = []
  for (const element of reached) {
    const key = element.closest<HTMLElement>("[data-stop]")?.dataset.stop
    if (!key) continue
    const rect = element.getBoundingClientRect()
    read.push({
      key,
      kind: fieldSlots.includes(element.dataset.slot ?? "") ? "Field" : "Outline",
      top: rect.top - origin.top,
      left: rect.left - origin.left,
    })
  }
  // Reading order: rows top to bottom (by centre, to the nearest 8), then
  // left to right. Any positive tabindex or any stop out of that order jumps.
  const reading = [...read].sort((a, b) => Math.round(a.top / 8) - Math.round(b.top / 8) || a.left - b.left)
  const jumps = reached.some((element) => element.tabIndex > 0) || reading.some((stop, index) => stop.key !== read[index].key)
  const skipped = stops.some(({ key }) => !read.some((stop) => stop.key === key))
  return { stops: read, skipped, jumps }
}

function StopTag({ stop, number }: { stop: Read; number: number }) {
  const { isOn, handlers } = useMark(stop.key)
  return (
    <span
      className="absolute -translate-x-full -translate-y-1/2 pr-0.5"
      style={{ top: stop.top, left: stop.left }}
      {...handlers}
    >
      <Tag on={isOn}>{number}</Tag>
    </span>
  )
}

function InviteDialog({ order }: { order: Order | null }) {
  const id = useId()
  return (
    <Dialog>
      <div className="relative grid w-96 max-w-full gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10">
        <DialogHeader>
          <DialogTitle>Invite an instructor</DialogTitle>
          <DialogDescription>They can see their lessons and message students.</DialogDescription>
        </DialogHeader>
        <Marked mark="close" className="absolute top-2 right-2">
          <DialogClose data-stop="close" render={<Button variant="ghost" size="icon-sm" />}>
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogClose>
        </Marked>
        <FieldGroup className="gap-3">
          <Field>
            <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
            <Marked mark="name">
              <Input id={`${id}-name`} data-stop="name" defaultValue="Tomás Amaro" />
            </Marked>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
            <Marked mark="email">
              <Input id={`${id}-email`} data-stop="email" type="email" defaultValue="tomas@" className={fieldFocus} />
            </Marked>
          </Field>
          <Field orientation="horizontal">
            <Marked mark="refunds" inline className="flex">
              <Checkbox id={`${id}-refunds`} data-stop="refunds" defaultChecked />
            </Marked>
            <FieldLabel htmlFor={`${id}-refunds`}>Can issue refunds</FieldLabel>
          </Field>
        </FieldGroup>
        <div className="flex justify-end gap-2">
          <Marked mark="cancel" inline className="flex">
            <Button variant="secondary" data-stop="cancel">
              Cancel
            </Button>
          </Marked>
          <Marked mark="send" inline className="flex">
            <Button data-stop="send">Send invite</Button>
          </Marked>
        </div>
      </div>
      {order?.stops.map((stop, index) => <StopTag key={stop.key} stop={stop} number={index + 1} />)}
    </Dialog>
  )
}

function FocusRealPiece() {
  const box = useRef<HTMLDivElement>(null)
  const [order, setOrder] = useState<Order | null>(null)

  useLayoutEffect(() => {
    const element = box.current
    if (!element) return
    const measure = () => setOrder(readOrder(element))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // Fonts change the sizes once they load.
  useEffect(() => {
    const element = box.current
    if (!element) return
    void document.fonts.ready.then(() => setOrder(readOrder(element)))
  }, [])

  // Before the read, the rows stand in the order they are written.
  const rows = order
    ? order.stops.map((stop) => ({ ...stop, name: stops.find(({ key }) => key === stop.key)?.name ?? stop.key }))
    : stops.map((stop) => ({ ...stop, kind: stop.key === "name" || stop.key === "email" ? "Field" : "Outline" }))
  const count = order ? order.stops.length : stops.length
  const verdict =
    order && (order.skipped || order.jumps)
      ? [order.skipped && "A stop is skipped.", order.jumps && "The order jumps."].filter(Boolean).join(" ")
      : "Nothing is skipped and nothing jumps."

  return (
    <MarkScope>
      <ListAndStage
        list={
          <SideList lead={`${count} stops, top to bottom, left to right. ${verdict}`}>
            {rows.map((row, index) => (
              <SideRow key={row.key} mark={row.key} className="grid grid-cols-[--spacing(6)_minmax(0,1fr)_auto] items-baseline gap-x-2">
                <span className="text-muted-foreground tabular-nums">{index + 1}</span>
                <span className="font-medium">{row.name}</span>
                <span className="text-xs text-muted-foreground">{row.kind}</span>
              </SideRow>
            ))}
          </SideList>
        }
      >
        <Stage className="py-16">
          <div ref={box} className="relative w-96 max-w-full">
            <InviteDialog order={order} />
          </div>
        </Stage>
      </ListAndStage>
    </MarkScope>
  )
}

export { FocusRealPiece }

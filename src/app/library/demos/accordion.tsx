"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { Row } from "./row"

const items = [
  {
    value: "foundations",
    trigger: "What is in Foundations?",
    content:
      "Colour tokens, type sizes, corners and spacing. Every piece reads from them, in Day and Night.",
  },
  {
    value: "library",
    trigger: "How many pieces are in the Library?",
    content:
      "All 63 stock shadcn pieces, each with its own page, a live demo and the code to copy.",
  },
  {
    value: "release",
    trigger: "When does Release 1.0 ship?",
    content: "The tag is due Fri 4 Dec, once every piece has a page.",
  },
]

function AccordionDemo() {
  return (
    <>
    <Row label="One open at a time">
      <Accordion defaultValue={["foundations"]} className="w-lg max-w-full">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Row>
    <Row label="Several open">
      <Accordion multiple defaultValue={["foundations", "library"]} className="w-lg max-w-full">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Row>
    <Row label="Disabled item">
      <Accordion className="w-lg max-w-full">
        {items.map((item) => (
          <AccordionItem
            key={item.value}
            value={item.value}
            disabled={item.value === "library"}
          >
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Row>
    </>
  )
}

export { AccordionDemo }

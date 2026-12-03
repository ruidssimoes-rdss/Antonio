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
    value: "weather",
    trigger: "What happens on a weather hold?",
    content:
      "The lesson moves to the next free slot at the same school. Students can take a refund instead.",
  },
  {
    value: "boards",
    trigger: "Are boards and wetsuits included?",
    content:
      "Every Beginner and Improver lesson includes a soft board and a wetsuit, at all seven schools.",
  },
  {
    value: "release",
    trigger: "When does Maré 2.4 ship?",
    content: "The tag is due Fri 4 Dec, once the iOS build clears review.",
  },
]

function AccordionDemo() {
  return (
    <>
    <Row label="One open at a time">
      <Accordion defaultValue={["weather"]} className="w-lg max-w-full">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Row>
    <Row label="Several open">
      <Accordion multiple defaultValue={["weather", "boards"]} className="w-lg max-w-full">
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
            disabled={item.value === "boards"}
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

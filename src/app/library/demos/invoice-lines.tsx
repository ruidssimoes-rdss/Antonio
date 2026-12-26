"use client"

import * as React from "react"

import { InvoiceLines, type InvoiceSuggestion } from "@/components/ui/invoice-lines"
import type { InvoiceLine, InvoiceProblem } from "@/components/ui/invoice-rules"

import { invoice } from "./invoice-data"
import { Row } from "./row"

const sold: InvoiceSuggestion[] = [
  { description: "Group lesson, beginner", price: 18000 },
  { description: "Group lesson, improver", price: 22000 },
  { description: "Private lesson, Peniche", price: 9000 },
  { description: "Wetsuit hire", price: 800 },
  { description: "Van transfer to Baleal", price: 4500 },
]

function Example({ start = invoice.lines, vatRates, problem }: { start?: InvoiceLine[]; vatRates?: number[]; problem?: InvoiceProblem }) {
  const [lines, setLines] = React.useState(start)
  return <InvoiceLines lines={lines} onLinesChange={setLines} suggestions={sold} vatRates={vatRates} vat={23} problem={problem} />
}

function InvoiceLinesDemo() {
  return (
    <>
      <Row label="Lines, with suggestions" id="lines">
        <Example />
      </Row>
      <Row label="A VAT rate on each line" id="vat">
        <Example vatRates={[23, 13, 6, 0]} start={[invoice.lines[0], { id: "9", description: "Surf handbook", quantity: 2, price: 1450, vat: 6 }]} />
      </Row>
      <Row label="Narrow" id="narrow">
        <div className="w-full max-w-90">
          <Example start={invoice.lines.slice(0, 2)} />
        </div>
      </Row>
    </>
  )
}

export { InvoiceLinesDemo }

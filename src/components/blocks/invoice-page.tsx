"use client"

import { AsteriskIcon, PrinterIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Invoice, InvoiceStatus } from "@/components/ui/invoice"
import { invoiceStatus, type InvoiceData } from "@/components/ui/invoice-rules"

// Invoice page: what the link in an invoice's email opens, with no sign-in
// and no app around it. On a phone it is the invoice made for a phone: lines
// folded in two, and a copy button on what goes in the bank's app. With room
// for paper it is the page itself. One button prints it or saves it as a
// PDF, always as paper. A paid invoice says so. The link should be long and
// random, since whoever has it can read the invoice.
//
// state is "open" (the default), "paid", and "part" (some of it is paid).

type InvoicePageState = "open" | "part" | "paid"

const invoice: InvoiceData = {
  number: "MR-2026-118",
  from: { name: "Maré Surf Lessons", lines: ["Av. da Praia 4, 2520 Peniche", "VAT PT 000 000 000"] },
  to: { name: "Vento Norte Hotel", lines: ["Rua do Farol 12, 2655 Ericeira", "VAT PT 000 000 000"] },
  sent: "2026-12-26",
  due: "2027-01-25",
  vat: 23,
  lines: [
    { id: "1", description: "Group lesson, beginner", quantity: 4, price: 18000 },
    { id: "2", description: "Group lesson, improver", quantity: 2, price: 22000 },
    { id: "3", description: "Private lesson, Peniche", quantity: 3, price: 9000 },
  ],
  pay: [
    { label: "IBAN", value: "PT50 0000 0000 0000 0000 0000 0", copy: true },
    { label: "Reference", value: "MR-2026-118", copy: true },
  ],
}

const payments: Record<InvoicePageState, InvoiceData["payments"]> = {
  open: [],
  part: [{ id: "a", amount: 40000, date: "2027-01-04" }],
  paid: [{ id: "a", amount: 175890, date: "2027-01-12" }],
}

function InvoicePageBlock({ state = "open" }: { state?: InvoicePageState }) {
  const shown = { ...invoice, payments: payments[state] }
  const status = invoiceStatus(shown, "2027-01-12")
  return (
    <main data-register="focused" className="flex min-h-full w-full flex-col items-center gap-6 px-4 pt-4 pb-10 sm:p-10">
      <Invoice invoice={shown} look="auto" picture="/blocks/editorial/clouds-day.webp" logo={<AsteriskIcon />} printable />
      <div className="flex flex-wrap items-center justify-center gap-4">
        {status !== "sent" && <InvoiceStatus status={status} />}
        <Button variant="outline" onClick={() => window.print()}>
          <PrinterIcon data-icon="inline-start" />
          Print or save PDF
        </Button>
      </div>
    </main>
  )
}

export { InvoicePageBlock, type InvoicePageState }

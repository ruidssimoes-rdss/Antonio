import type { InvoiceData } from "@/components/ui/invoice-rules"

// The invoice the demos show.
const invoice: InvoiceData = {
  number: "MR-2026-118",
  from: { name: "Maré Surf Lessons", lines: ["Av. da Praia 4, 2520 Peniche", "VAT PT 000 000 000"] },
  to: { name: "Vento Norte Hotel", lines: ["Rua do Farol 12, 2655 Ericeira", "VAT PT 000 000 000"] },
  sent: "2026-12-10",
  due: "2027-01-09",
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

export { invoice }

"use client"

import { AsteriskIcon } from "@/components/icons"
import { Invoice, InvoiceStatus } from "@/components/ui/invoice"

import { invoice } from "./invoice-data"
import { Row } from "./row"

const picture = "/blocks/editorial/clouds-day.webp"

function InvoiceDemo() {
  return (
    <>
      <Row label="Paper" id="paper">
        <Invoice invoice={invoice} picture={picture} logo={<AsteriskIcon />} />
      </Row>
      <Row label="Page, for a phone" id="page">
        <Invoice look="page" invoice={invoice} picture={picture} logo={<AsteriskIcon />} className="max-w-90" />
      </Row>
      <Row label="With a discount and a payment, in Portuguese" id="paid">
        <Invoice
          invoice={{ ...invoice, discount: 10, payments: [{ id: "a", amount: 40000, date: "2026-12-12" }] }}
          locale="pt-PT"
          labels={{
            title: "Fatura",
            from: "De",
            to: "Para",
            sent: "Emitida",
            description: "Descrição",
            quantity: "Quantidade",
            price: "Preço",
            amount: "Valor",
            discount: "Desconto {rate}%",
            vat: "IVA {rate}%",
            paid: "Pago a {date}",
            left: "Por pagar",
            payBy: "Pagar até",
            page: "Página {page} de {pages}",
          }}
          logo={<AsteriskIcon />}
        />
      </Row>
      <Row label="Status" id="status">
        <InvoiceStatus status="draft" />
        <InvoiceStatus status="sent" />
        <InvoiceStatus status="part-paid" />
        <InvoiceStatus status="paid" />
        <InvoiceStatus status="overdue" />
        <InvoiceStatus status="cancelled" />
      </Row>
    </>
  )
}

export { InvoiceDemo }

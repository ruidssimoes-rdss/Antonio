import { Totals } from "@/components/ui/totals"

import { Row } from "./row"

function TotalsDemo() {
  return (
    <>
      <Row label="Total" id="total">
        <Totals
          className="max-w-80"
          rows={[
            { label: "Subtotal", value: "€1,430.00" },
            { label: "VAT 23%", value: "€328.90" },
            { label: "Total", value: "€1,758.90", total: true },
          ]}
        />
      </Row>
      <Row label="With a discount and a payment" id="left">
        <Totals
          className="max-w-80"
          rows={[
            { label: "Subtotal", value: "€1,430.00" },
            { label: "Discount 10%", value: "-€143.00" },
            { label: "VAT 23%", value: "€296.01" },
            { label: "Total", value: "€1,583.01" },
            { label: "Paid 12 December", value: "-€400.00" },
            { label: "Left to pay", value: "€1,183.01", total: true },
          ]}
        />
      </Row>
    </>
  )
}

export { TotalsDemo }

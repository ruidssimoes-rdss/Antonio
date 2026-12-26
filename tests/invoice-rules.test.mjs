import assert from "node:assert/strict"
import { test } from "node:test"

import { addDays, daysBetween, formatMoney, invoiceProblem, invoiceStatus, readMoney, readNumber, sumInvoice } from "../src/components/ui/invoice-rules.ts"

const line = (quantity, price, more = {}) => ({ id: `${quantity}-${price}-${more.vat ?? ""}`, description: "Lesson", quantity, price, ...more })
const base = { number: "1", from: { name: "Maré" }, vat: 23, sent: "2026-12-01", due: "2026-12-31", lines: [line(4, 18000), line(2, 22000), line(3, 9000)] }

test("reads an amount the way it is typed", () => {
  const amounts = { "1250,50": 125050, "1.250,50": 125050, "1,250.50": 125050, "1.250": 125000, "1,250": 125000, "12,5": 1250, "1.250.000": 125000000, "€ 45": 4500, "1 250,50": 125050, "": 0, "abc": 0, "-20": -2000, "4.35": 435, "1.005": 100500 }
  for (const [text, cents] of Object.entries(amounts)) assert.equal(readMoney(text), cents, text)
  assert.equal(readNumber("0,125"), 0.125)
  assert.equal(readNumber("1,5"), 1.5)
})

test("adds up", () => {
  assert.deepEqual(sumInvoice(base), { subtotal: 143000, discount: 0, vat: [{ rate: 23, amount: 32890 }], total: 175890, paid: 0, left: 175890 })
  const part = sumInvoice({ ...base, discount: 10, payments: [{ id: "a", amount: 40000, date: "2026-12-12" }] })
  assert.equal(part.discount, 14300)
  assert.equal(part.total, 158301)
  assert.equal(part.left, 118301)
})

test("mixes VAT rates and shares the discount without losing a cent", () => {
  const sums = sumInvoice({ vat: 23, discount: 33.3, lines: [line(1, 1001), line(1, 1001, { vat: 6 }), line(1, 1001, { vat: 13 })] })
  assert.deepEqual(sums.vat.map((each) => each.rate), [23, 13, 6])
  assert.equal(sums.subtotal - sums.discount + sums.vat.reduce((sum, each) => sum + each.amount, 0), sums.total)
  assert.equal(sums.discount, 1000)
})

test("an odd quantity keeps whole cents", () => {
  assert.equal(sumInvoice({ vat: 0, lines: [line(1.5, 3333)] }).total, 5000)
  assert.equal(sumInvoice({ vat: 0, lines: [line(1.1, 5)] }).total, 6)
})

test("says the status", () => {
  const paid = (amount) => [{ id: "a", amount, date: "2026-12-12" }]
  assert.equal(invoiceStatus({ ...base, draft: true }, "2027-02-01"), "draft")
  assert.equal(invoiceStatus(base, "2026-12-31"), "sent")
  assert.equal(invoiceStatus(base, "2027-01-01"), "overdue")
  assert.equal(invoiceStatus({ ...base, payments: paid(100) }, "2026-12-20"), "part-paid")
  assert.equal(invoiceStatus({ ...base, payments: paid(100) }, "2027-01-01"), "overdue")
  assert.equal(invoiceStatus({ ...base, payments: paid(175890) }, "2027-01-01"), "paid")
  assert.equal(invoiceStatus({ ...base, cancelled: true }, "2027-01-01"), "cancelled")
})

test("finds what stops a send", () => {
  assert.equal(invoiceProblem(base.lines), undefined)
  assert.deepEqual(invoiceProblem([{ id: "x", description: "", quantity: 1, price: 0 }]), { id: "x", field: "description" })
  assert.deepEqual(invoiceProblem([base.lines[0], { id: "x", description: "Board", quantity: 1, price: 0 }]), { id: "x", field: "price" })
  assert.deepEqual(invoiceProblem([base.lines[0], { id: "x", description: " ", quantity: 1, price: 500 }]), { id: "x", field: "description" })
  assert.equal(invoiceProblem([base.lines[0], { id: "x", description: "", quantity: 1, price: 0 }]), undefined)
})

test("counts days over a clock change and a year's end", () => {
  assert.equal(addDays("2026-12-26", 30), "2027-01-25")
  assert.equal(daysBetween("2026-03-28", "2026-03-30"), 2)
  assert.equal(daysBetween("2026-12-26", "2026-12-12"), -14)
  assert.equal(formatMoney(175890), "€1,758.90")
})

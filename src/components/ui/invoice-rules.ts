// An invoice's money and its status, with no look: what an app reads, saves
// and sends. Money is whole cents, so sums never drift. Days are "2026-12-26",
// so an invoice says the same day in every time zone. An app with rules of
// its own (another rounding, one more status) keeps the types and replaces
// the function.

type InvoiceLine = {
  id: string
  description: string
  // Halves are fine: 1.5 hours.
  quantity: number
  // For one, in cents, before VAT.
  price: number
  // This line's own rate; the invoice's rate unless set.
  vat?: number
}

type InvoiceParty = { name: string; lines?: string[]; email?: string }

type InvoicePayment = { id: string; amount: number; date: string; method?: string }

// A line of how to pay: an IBAN, a reference. copy gives it a copy button on
// the phone look.
type InvoicePay = { label: string; value: string; copy?: boolean }

type InvoiceData = {
  number: string
  from: InvoiceParty
  to?: InvoiceParty
  sent?: string
  due?: string
  lines: InvoiceLine[]
  // Percent off the whole invoice.
  discount?: number
  // Percent.
  vat: number
  payments?: InvoicePayment[]
  pay?: InvoicePay[]
  draft?: boolean
  cancelled?: boolean
}

type InvoiceStatusName = "draft" | "sent" | "part-paid" | "paid" | "overdue" | "cancelled"

type InvoiceSums = {
  subtotal: number
  discount: number
  // One amount per rate, the highest rate first.
  vat: { rate: number; amount: number }[]
  total: number
  paid: number
  left: number
}

type MoneyOptions = { currency?: string; locale?: string }

const lineAmount = (line: Pick<InvoiceLine, "quantity" | "price">) => Math.round(Number((line.quantity * line.price).toPrecision(14)))

const percentOf = (amount: number, percent: number) => Math.round(Number(((amount * percent) / 100).toPrecision(14)))

function sumInvoice(invoice: Pick<InvoiceData, "lines" | "discount" | "vat" | "payments">): InvoiceSums {
  const byRate = new Map<number, number>()
  for (const line of invoice.lines) {
    const rate = line.vat ?? invoice.vat
    byRate.set(rate, (byRate.get(rate) ?? 0) + lineAmount(line))
  }
  const groups = [...byRate].sort(([a], [b]) => b - a)
  const subtotal = groups.reduce((sum, [, net]) => sum + net, 0)
  const discount = percentOf(subtotal, invoice.discount ?? 0)
  // The discount is shared over the rates; the last one takes the cent left over.
  let unshared = discount
  const vat = groups.map(([rate, net], index) => {
    const share = index === groups.length - 1 ? unshared : percentOf(net, invoice.discount ?? 0)
    unshared -= share
    return { rate, amount: percentOf(net - share, rate) }
  })
  const total = subtotal - discount + vat.reduce((sum, each) => sum + each.amount, 0)
  const paid = (invoice.payments ?? []).reduce((sum, each) => sum + each.amount, 0)
  return { subtotal, discount, vat, total, paid, left: total - paid }
}

// Overdue wins over part paid: it is the one that needs someone.
function invoiceStatus(invoice: InvoiceData, today: string): InvoiceStatusName {
  if (invoice.cancelled) return "cancelled"
  if (invoice.draft) return "draft"
  const { left } = sumInvoice(invoice)
  if (left <= 0) return "paid"
  if (invoice.due && invoice.due < today) return "overdue"
  return invoice.payments?.length ? "part-paid" : "sent"
}

type InvoiceProblem = { id: string; field: "description" | "price" }

// The first line that cannot be sent yet: a price with no description, or a
// description with no price. A line with neither is left out of the invoice.
function invoiceProblem(lines: InvoiceLine[]): InvoiceProblem | undefined {
  const written = lines.filter((line) => line.description.trim() || line.price)
  if (!written.length) return lines[0] && { id: lines[0].id, field: "description" }
  for (const line of written) {
    if (!line.description.trim()) return { id: line.id, field: "description" }
    if (!line.price) return { id: line.id, field: "price" }
  }
}

function formatMoney(cents: number, { currency = "EUR", locale = "en-GB" }: MoneyOptions = {}) {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(cents / 100)
}

// The amount alone, for a field that has its sign beside it.
function formatAmount(cents: number, { locale = "en-GB" }: MoneyOptions = {}) {
  return new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100)
}

// Reads a number the way people type or paste it: 1250,50 and 1.250,50 and
// 1,250.50 and "€ 45" alike. One sign with exactly three digits after it is a
// thousand (1.250), unless the number starts with 0 (0,125).
function readNumber(text: string) {
  const clean = text.replace(/[^\d.,-]/g, "")
  const at = Math.max(clean.lastIndexOf(","), clean.lastIndexOf("."))
  if (at < 0) return Number(clean) || 0
  const signs = clean.match(/[.,]/g)?.length ?? 0
  const mixed = clean.includes(",") && clean.includes(".")
  const thousands = !mixed && (signs > 1 || clean.length - at - 1 === 3) && !/^-?0[.,]/.test(clean)
  if (thousands) return Number(clean.replace(/[.,]/g, "")) || 0
  return Number(`${clean.slice(0, at).replace(/[.,]/g, "")}.${clean.slice(at + 1)}`) || 0
}

const readMoney = (text: string) => Math.round(Number((readNumber(text) * 100).toPrecision(14)))

const toDate = (day: string) => {
  const [year, month, date] = day.split("-").map(Number)
  return new Date(year, month - 1, date)
}

const toDay = (date: Date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-")

function addDays(day: string, days: number) {
  const date = toDate(day)
  date.setDate(date.getDate() + days)
  return toDay(date)
}

// Whole days from one day to another, below 0 when it is behind.
const daysBetween = (from: string, to: string) => Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86_400_000)

function formatDay(day: string, { locale = "en-GB", year = true }: { locale?: string; year?: boolean } = {}) {
  return toDate(day).toLocaleDateString(locale, { day: "numeric", month: "long", year: year ? "numeric" : undefined })
}

export {
  addDays,
  daysBetween,
  formatAmount,
  formatDay,
  formatMoney,
  invoiceProblem,
  invoiceStatus,
  lineAmount,
  readMoney,
  readNumber,
  sumInvoice,
  toDate,
  toDay,
  type InvoiceData,
  type InvoiceLine,
  type InvoiceParty,
  type InvoicePay,
  type InvoicePayment,
  type InvoiceProblem,
  type InvoiceStatusName,
  type InvoiceSums,
  type MoneyOptions,
}

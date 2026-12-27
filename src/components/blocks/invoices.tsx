"use client"

import * as React from "react"

import { BarChart } from "recharts"

import { AsteriskIcon, LinkIcon, MailIcon, PaperclipIcon, PlusIcon, PrinterIcon, ReceiptIcon, TrashIcon } from "@/components/icons"
import { school } from "@/components/school"
import { AmountInput } from "@/components/ui/amount-input"
import { AppShell, AppShellFigure } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer } from "@/components/ui/chart"
import { useCopied } from "@/components/ui/copy-button"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DatePicker } from "@/components/ui/date-picker"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Invoice, InvoiceStatus } from "@/components/ui/invoice"
import { InvoiceLines, newLine, type InvoiceSuggestion } from "@/components/ui/invoice-lines"
import {
  addDays,
  daysBetween,
  formatDay,
  formatMoney,
  invoiceProblem,
  invoiceStatus,
  sumInvoice,
  toDate,
  toDay,
  type InvoiceData,
  type InvoicePayment,
  type InvoiceProblem,
} from "@/components/ui/invoice-rules"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { StatRow } from "@/components/ui/stat-row"
import { Toaster, toast } from "@/components/ui/toast"
import { Totals } from "@/components/ui/totals"

// Invoices: writing an invoice, sending it and getting it paid, in the App
// Shell (List), told with a surf school's. Three pages, each with one job.
// The list: what is still to come in and what is late, the invoices, a filter
// with a count on each part, and New invoice. A draft opens where it is
// written; any other opens as one invoice. Writing: who it is for, the days,
// the lines and the sums on one side, the paper as the customer gets it on
// the other, page for page. One invoice: what is left to pay with Record
// payment, what happened to it, and the same paper. Sending, a reminder and a
// payment are each a Dialog, and each can be undone from the toast.
// On a phone the paper opens from the bar, a line folds in two and the sum
// and its button stay at the foot.
// The rules (sums, statuses, what stops a send) are in invoice-rules.ts. The
// numbering, the locking of a sent invoice and the email are the app's.
//
// state opens a page: "list", "write", "one", "send", "payment", "long" (an
// invoice of 40 lines, on three pages) and "empty" (no invoice yet).

type InvoicesState = "list" | "write" | "one" | "send" | "payment" | "long" | "empty"

type Event = { id: string; title: string; line: string }
type Entry = InvoiceData & { id: string; terms: number; events: Event[] }

const today = "2026-12-26"
const picture = "/blocks/editorial/clouds-day.webp"
const from = { name: "Maré Surf Lessons", lines: ["Av. da Praia 4, 2520 Peniche", "VAT PT 000 000 000"] }

const customers = [
  { name: "Vento Norte Hotel", email: "reservas@ventonorte.example", lines: ["Rua do Farol 12, 2655 Ericeira", "VAT PT 000 000 000"] },
  { name: "Casa da Duna", email: "ola@casadaduna.example", lines: ["Largo do Mar 3, 2520 Peniche", "VAT PT 000 000 000"] },
  { name: "Escola Básica do Baleal", email: "secretaria@baleal.example", lines: ["Rua da Escola 8, 2520 Baleal", "VAT PT 000 000 000"] },
]

const sold: InvoiceSuggestion[] = [
  { description: "Group lesson, beginner", price: 18000 },
  { description: "Group lesson, improver", price: 22000 },
  { description: "Private lesson, Peniche", price: 9000 },
  { description: "Wetsuit hire", price: 800 },
  { description: "Board hire", price: 1500 },
  { description: "Van transfer to Baleal", price: 4500 },
]

const terms = [7, 14, 30, 60]
const vatRates = [23, 13, 6, 0]
const methods = ["Bank transfer", "Cash", "Card"]

function entry(number: number, customer: number, sent: string, days: number, lines: [item: number, quantity: number][], more: Partial<Entry> = {}): Entry {
  const name = `MR-2026-${number}`
  return {
    id: name,
    number: name,
    from,
    to: customers[customer],
    sent,
    terms: days,
    due: addDays(sent, days),
    lines: lines.map(([item, quantity], index) => ({ id: `${name}-${index}`, ...sold[item], quantity })),
    vat: 23,
    pay: [
      { label: "IBAN", value: "PT50 0000 0000 0000 0000 0000 0", copy: true },
      { label: "Reference", value: name, copy: true },
    ],
    payments: [],
    events: more.draft ? [] : [{ id: "sent", title: "Sent", line: `${formatDay(sent)} to ${customers[customer].email}` }],
    ...more,
  }
}

const paid = (amount: number, date: string, method = "Bank transfer"): InvoicePayment[] => [{ id: `${date}-${amount}`, amount, date, method }]

const demo: Entry[] = [
  entry(118, 0, "2026-12-26", 30, [[0, 4], [1, 2], [2, 3]], { draft: true }),
  entry(117, 2, "2026-12-18", 30, [[0, 6], [3, 48]]),
  entry(116, 1, "2026-12-14", 30, [[2, 2], [5, 1]], { payments: paid(10000, "2026-12-20") }),
  entry(115, 0, "2026-11-20", 30, [[1, 3], [4, 12]]),
  entry(114, 2, "2026-11-12", 30, [[0, 8], [3, 60], [5, 4]], { payments: paid(50000, "2026-12-02") }),
  entry(113, 1, "2026-11-05", 14, [[2, 4]], { cancelled: true }),
  entry(112, 0, "2026-11-03", 30, [[0, 2], [5, 2]], { payments: paid(55350, "2026-11-28") }),
  entry(111, 1, "2026-10-22", 14, [[4, 10]], { payments: paid(18450, "2026-10-30", "Cash") }),
]

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const long: Entry[] = [
  entry(118, 0, "2026-12-26", 30, Array.from({ length: 40 }, (_, index) => [[0, 3, 2, 5, 1][index % 5], [1, 8, 1, 2, 1][index % 5]]), { draft: true, discount: 10 }),
  ...demo.slice(1),
].map((each, at) => (at ? each : { ...each, lines: each.lines.map((line, index) => ({ ...line, description: `${line.description}, ${days[Math.floor(index / 2) % 5]} ${2 + Math.floor(index / 2) + 2 * Math.floor(index / 10)} Nov` })) }))

const statusOf = (invoice: Entry) => invoiceStatus(invoice, today)
const isOpen = (invoice: Entry) => ["sent", "part-paid", "overdue"].includes(statusOf(invoice))

const filters = [
  { value: "all", label: "All", shows: () => true },
  { value: "draft", label: "Draft", shows: (invoice: Entry) => statusOf(invoice) === "draft" },
  { value: "unpaid", label: "Unpaid", shows: isOpen },
  { value: "overdue", label: "Overdue", shows: (invoice: Entry) => statusOf(invoice) === "overdue" },
  { value: "paid", label: "Paid", shows: (invoice: Entry) => statusOf(invoice) === "paid" },
]

// How far off the day it is due is, in the words someone would say.
function dueLine(invoice: Entry) {
  if (invoice.draft) return "Not sent"
  if (!invoice.due) return ""
  const left = daysBetween(today, invoice.due)
  if (!isOpen(invoice) || left > 0) return formatDay(invoice.due, { year: false })
  if (left === 0) return "Today"
  return left === -1 ? "1 day late" : `${-left} days late`
}

const nameOf = (invoice: Entry) => invoice.to?.name ?? "No customer yet"

const helper = createDataTableColumns<Entry>()
const columns = helper.columns([
  helper.accessor((invoice) => nameOf(invoice), { id: "customer", header: "Customer", meta: { kind: "text", emphasis: "strong" } }),
  helper.accessor("number", { header: "Number", meta: { kind: "text", emphasis: "muted", numeric: true } }),
  helper.accessor("due", { header: "Due", meta: { kind: "date", numeric: true }, cell: ({ row }) => dueLine(row.original) }),
  helper.accessor((invoice) => statusOf(invoice), { id: "status", header: "Status", meta: { kind: "status" }, cell: ({ row }) => <InvoiceStatus status={statusOf(row.original)} /> }),
  helper.accessor((invoice) => sumInvoice(invoice).total, { id: "total", header: "Total", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => formatMoney(getValue()) }),
])

// One of a few, in a Select.
function Choice<Value extends string | number>({ id, label, value, options, onChange }: { id?: string; label?: string; value: Value; options: { value: Value; label: string }[]; onChange: (value: Value) => void }) {
  return (
    <Select items={options} value={value} onValueChange={(next) => next !== null && onChange(next)}>
      <SelectTrigger id={id} aria-label={label} className={label ? undefined : "w-full"}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((each) => (
          <SelectItem key={each.value} value={each.value}>
            {each.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// A toast that can take the step back.
function said(title: string, undo?: () => void) {
  const id = toast.add({
    title,
    actionProps: undo && {
      children: "Undo",
      onClick() {
        toast.close(id)
        undo()
      },
    },
  })
}

const leftOf = (list: Entry[]) => list.reduce((total, invoice) => total + sumInvoice(invoice).left, 0)

// On a phone's picture: what came in over the last 30 days, a bar a day with the
// best ones in full ink, and what is still to come.
const cameIn = [180, 225, 210, 250, 690, 430, 190, 215, 200, 240, 275, 750, 420, 205, 230, 90, 210, 985, 460, 190, 205, 215, 235, 260, 820, 410, 195, 240, 255, 430].map((amount, day) => ({ day, amount }))
const best = cameIn.filter(({ amount }) => amount > 600).map(({ day }) => day)

function Standing({ invoices }: { invoices: Entry[] }) {
  const left = leftOf(invoices.filter(isOpen))
  const late = leftOf(invoices.filter(filters[3].shows))
  const all = cameIn.reduce((total, { amount }) => total + amount, 0)
  return (
    <AppShellFigure value={formatMoney(all * 100).replace(/[.,]00$/, "")} detail={`Last 30 days, ${formatMoney(left)} to come in${late ? `, ${formatMoney(late)} late` : ""}`}>
      <ChartContainer config={{ amount: { label: "Came in" } }} className="h-28 w-full" aria-label={`Money in over the last 30 days, ${best.length} days over 600 euros`}>
        <BarChart accessibilityLayer data={cameIn} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} barCategoryGap={2}>
          <ChartBar dataKey="amount" highlight={best} />
        </BarChart>
      </ChartContainer>
    </AppShellFigure>
  )
}

function List({ invoices, onOpen }: { invoices: Entry[]; onOpen: (invoice: Entry) => void }) {
  const [filter, setFilter] = React.useState("all")
  const [search, setSearch] = React.useState("")
  const shows = filters.find((each) => each.value === filter)?.shows ?? filters[0].shows
  const words = search.trim().toLocaleLowerCase()
  const shown = invoices.filter((invoice) => shows(invoice) && `${nameOf(invoice)} ${invoice.number}`.toLocaleLowerCase().includes(words))
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <StatRow
        look="framed"
        className="@max-2xl/app-shell:hidden"
        items={[
          { label: "To come in", value: formatMoney(leftOf(invoices.filter(isOpen))) },
          { label: "Overdue", value: formatMoney(leftOf(invoices.filter(filters[3].shows))) },
        ]}
      />
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="max-w-full min-w-0 overflow-x-auto">
            <SegmentedControl aria-label="Show" value={filter} onValueChange={setFilter}>
              {filters.map((each) => (
                <SegmentedControlItem key={each.value} value={each.value}>
                  {each.label}
                  <Text inline variant="quiet" className="max-sm:hidden">
                    {invoices.filter(each.shows).length}
                  </Text>
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <SearchInput aria-label="Search invoices" placeholder="Customer or number" value={search} onValueChange={setSearch} className="w-full sm:w-60" />
        </div>
        <DataTable
          columns={columns}
          data={shown}
          getRowId={(invoice) => invoice.id}
          onRowClick={onOpen}
          toolbar="none"
          pageSize={12}
          empty={words ? "Nothing matches that search" : "Nothing here"}
          phoneRow={(invoice) => ({
            title: nameOf(invoice),
            description: `${formatMoney(sumInvoice(invoice).total)}, ${isOpen(invoice) && dueLine(invoice) !== "Today" && !dueLine(invoice).endsWith("late") ? "due " : ""}${dueLine(invoice).replace(/^[A-Z]/, (letter) => letter.toLocaleLowerCase())}`,
            end: <InvoiceStatus status={statusOf(invoice)} />,
          })}
        />
      </div>
    </div>
  )
}

function Write({
  invoice,
  problem,
  noCustomer,
  onChange,
}: {
  invoice: Entry
  problem?: InvoiceProblem
  noCustomer: boolean
  onChange: (part: Partial<Entry>) => void
}) {
  const [discounted, setDiscounted] = React.useState(Boolean(invoice.discount))
  const sums = sumInvoice(invoice)
  return (
    <div className="flex min-w-0 flex-col gap-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field data-invalid={noCustomer || undefined} className="sm:col-span-2">
          <FieldLabel htmlFor="invoice-to">To</FieldLabel>
          <Combobox
            items={customers}
            value={customers.find((each) => each.name === invoice.to?.name) ?? null}
            itemToStringLabel={(each) => each.name}
            isItemEqualToValue={(a, b) => a.name === b.name}
            onValueChange={(to) => to && onChange({ to })}
          >
            <ComboboxInput id="invoice-to" placeholder="Find a customer" aria-invalid={noCustomer || undefined} className="w-full" />
            <ComboboxContent>
              <ComboboxEmpty>No customer with that name</ComboboxEmpty>
              <ComboboxList>
                {(each: (typeof customers)[number]) => (
                  <ComboboxItem key={each.name} value={each}>
                    {each.name}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          {noCustomer && <FieldError>Choose who it is for</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="invoice-sent">Sent</FieldLabel>
          <DatePicker
            id="invoice-sent"
            value={invoice.sent ? toDate(invoice.sent) : null}
            onValueChange={(date) => date && onChange({ sent: toDay(date), due: addDays(toDay(date), invoice.terms) })}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="invoice-terms">Pay within</FieldLabel>
          <Choice id="invoice-terms" value={invoice.terms} options={terms.map((each) => ({ value: each, label: `${each} days` }))} onChange={(days) => onChange({ terms: days, due: addDays(invoice.sent ?? today, days) })} />
          <FieldDescription>{invoice.due && `Due ${formatDay(invoice.due)}`}</FieldDescription>
        </Field>
      </div>

      <InvoiceLines
        lines={invoice.lines}
        onLinesChange={(lines) => onChange({ lines })}
        suggestions={sold}
        problem={problem}
        onRemove={(_, restore) => said("Line removed", restore)}
      />

      <div className="flex min-w-0 flex-col sm:items-end">
        <Totals
          className="sm:max-w-80"
          rows={[
            { label: "Subtotal", value: formatMoney(sums.subtotal) },
            discounted
              ? {
                  id: "discount",
                  label: (
                    <span className="flex items-center gap-2">
                      Discount
                      <AmountInput kind="number" aria-label="Discount, percent" autoFocus={!invoice.discount} value={invoice.discount ?? 0} onValueChange={(value) => onChange({ discount: Math.min(100, Math.max(0, value)) })} onBlur={() => setDiscounted(Boolean(invoice.discount))} className="w-14" />%
                    </span>
                  ),
                  value: formatMoney(-sums.discount),
                }
              : {
                  id: "discount",
                  label: (
                    <Button variant="ghost" className="-ml-2.5" onClick={() => setDiscounted(true)}>
                      <PlusIcon data-icon="inline-start" />
                      Add discount
                    </Button>
                  ),
                  value: null,
                },
            {
              id: "vat",
              label: (
                <span className="flex items-center gap-2">
                  VAT
                  <Choice label="VAT rate" value={invoice.vat} options={vatRates.map((rate) => ({ value: rate, label: `${rate}%` }))} onChange={(vat) => onChange({ vat })} />
                </span>
              ),
              value: formatMoney(sums.vat.reduce((total, each) => total + each.amount, 0)),
            },
            { label: "Total", value: formatMoney(sums.total), total: true },
          ]}
        />
      </div>
    </div>
  )
}

function One({ invoice, onRemind, onLink, onRemovePayment }: { invoice: Entry; onRemind: () => void; onLink: () => void; onRemovePayment: (payment: InvoicePayment) => void }) {
  const status = statusOf(invoice)
  const { left, total } = sumInvoice(invoice)
  const open = isOpen(invoice)
  const late = status === "overdue"
  return (
    <div className="flex min-w-0 flex-col gap-8">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <Text variant="title">{nameOf(invoice)}</Text>
          <InvoiceStatus status={status} />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <Text variant="figure" size="display">
            {formatMoney(open ? left : total)}
          </Text>
          <Text variant="muted">
            {status === "cancelled" ? "Cancelled, nothing to pay" : status === "paid" ? "Paid in full" : `Left to pay, ${late ? dueLine(invoice) : `due ${invoice.due ? formatDay(invoice.due) : ""}`}`}
          </Text>
        </div>
        <div className="flex flex-wrap gap-2">
          {open && (
            <Button variant="outline" className="@max-7xl/app-shell:hidden" onClick={onRemind}>
              <MailIcon data-icon="inline-start" />
              Send reminder
            </Button>
          )}
          <Button variant="outline" onClick={() => window.print()}>
            <PrinterIcon data-icon="inline-start" />
            Print or save PDF
          </Button>
          {status !== "cancelled" && (
            <Button variant="outline" onClick={onLink}>
              <LinkIcon data-icon="inline-start" />
              Copy link
            </Button>
          )}
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>What happened</CardTitle>
        </CardHeader>
        <CardContent>
          <ItemGroup>
            {[...(invoice.payments ?? [])].reverse().map((payment) => (
              <Item key={payment.id} size="sm" className="px-0">
                <ItemContent>
                  <ItemTitle>{formatMoney(payment.amount)} paid</ItemTitle>
                  <ItemDescription>
                    {payment.method}, {formatDay(payment.date)}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button variant="ghost" size="icon" aria-label={`Remove the payment of ${formatMoney(payment.amount)}`} onClick={() => onRemovePayment(payment)}>
                    <TrashIcon />
                  </Button>
                </ItemActions>
              </Item>
            ))}
            {[...invoice.events].reverse().map((event) => (
              <Item key={event.id} size="sm" className="px-0">
                <ItemContent>
                  <ItemTitle>{event.title}</ItemTitle>
                  <ItemDescription>{event.line}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </CardContent>
      </Card>
    </div>
  )
}

function SendForm({ invoice, reminder, onCancel, onSend }: { invoice: Entry; reminder: boolean; onCancel: () => void; onSend: (email: string) => void }) {
  const { left } = sumInvoice(invoice)
  const [email, setEmail] = React.useState(invoice.to?.email ?? "")
  const due = invoice.due ? formatDay(invoice.due) : ""
  const message = reminder
    ? `Hello,\n\nInvoice ${invoice.number} was due on ${due} and ${formatMoney(left)} is still open. Could you take a look?\n\n${from.name}`
    : `Hello,\n\nHere is invoice ${invoice.number} for ${formatMoney(left)}, due ${due}.\n\n${from.name}`
  return (
    <form
      className="flex min-w-0 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSend(email)
      }}
    >
      <FieldGroup className="gap-4">
        <Field>
          <FieldLabel htmlFor="invoice-email">To</FieldLabel>
          <Input id="invoice-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Field>
          <FieldLabel htmlFor="invoice-message">Message</FieldLabel>
          <Textarea id="invoice-message" mode="grow" defaultValue={message} />
        </Field>
      </FieldGroup>
      <div className="flex min-w-0 items-start gap-2">
        <PaperclipIcon className="shrink-0" />
        <Text variant="muted">Invoice {invoice.number}.pdf, and a button that opens it on a phone</Text>
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" autoFocus>
          {reminder ? "Send reminder" : `Send ${formatMoney(left)}`}
        </Button>
      </DialogFooter>
    </form>
  )
}

function PaymentForm({ invoice, onCancel, onSave }: { invoice: Entry; onCancel: () => void; onSave: (payment: InvoicePayment) => void }) {
  const { left } = sumInvoice(invoice)
  const [amount, setAmount] = React.useState(left)
  const [date, setDate] = React.useState(today)
  const [method, setMethod] = React.useState(methods[0])
  const [tried, setTried] = React.useState(false)
  const rest = left - amount
  const wrong = rest < 0 ? `${formatMoney(-rest)} more than is left to pay` : tried && amount <= 0 ? "Type how much came in" : undefined
  return (
    <form
      noValidate
      className="flex min-w-0 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
        if (amount <= 0 || rest < 0) return document.getElementById("payment-amount")?.focus()
        onSave({ id: crypto.randomUUID(), amount, date, method })
      }}
    >
      <FieldGroup className="gap-4">
        <Field data-invalid={Boolean(wrong) || undefined}>
          <FieldLabel htmlFor="payment-amount">Amount</FieldLabel>
          <AmountInput id="payment-amount" autoFocus aria-invalid={Boolean(wrong) || undefined} value={amount} onValueChange={setAmount} />
          {wrong ? <FieldError>{wrong}</FieldError> : <FieldDescription aria-live="polite">{rest === 0 ? "This pays it in full" : `${formatMoney(rest)} will be left to pay`}</FieldDescription>}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="payment-date">Received</FieldLabel>
            <DatePicker id="payment-date" value={toDate(date)} onValueChange={(next) => next && setDate(toDay(next))} disabledDays={{ after: toDate(today) }} />
          </Field>
          <Field>
            <FieldLabel htmlFor="payment-method">How</FieldLabel>
            <Choice id="payment-method" value={method} options={methods.map((each) => ({ value: each, label: each }))} onChange={setMethod} />
          </Field>
        </div>
      </FieldGroup>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Record payment</Button>
      </DialogFooter>
    </form>
  )
}

// Beside the page it is the paper; the sheet it opens in on a phone has the
// phone's own look.
function Preview({ invoice }: { invoice: Entry }) {
  const same = { invoice, picture, logo: <AsteriskIcon /> }
  return (
    <>
      <div className="hidden lg:block">
        <Invoice {...same} />
      </div>
      <div className="lg:hidden">
        <Invoice {...same} look="auto" />
      </div>
    </>
  )
}

type Asking = "send" | "reminder" | "payment" | null

function Screen({ state }: { state: InvoicesState }) {
  const [invoices, setInvoices] = React.useState<Entry[]>(state === "empty" ? [] : state === "long" ? long : demo)
  const [openId, setOpenId] = React.useState<string | null>(state === "list" || state === "empty" ? null : state === "one" || state === "payment" ? "MR-2026-114" : "MR-2026-118")
  const [asking, setAsking] = React.useState<Asking>(state === "send" || state === "payment" ? state : null)
  const [problem, setProblem] = React.useState<InvoiceProblem>()
  const [noCustomer, setNoCustomer] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const { copy } = useCopied()
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const invoice = invoices.find((each) => each.id === openId)
  const writing = Boolean(invoice?.draft)
  const sums = invoice && sumInvoice(invoice)

  const update = (id: string, part: (current: Entry) => Partial<Entry>) => setInvoices((list) => list.map((each) => (each.id === id ? { ...each, ...part(each) } : each)))

  // Where an app saves the draft. This one only says so.
  const write = (part: Partial<Entry>) => {
    if (!invoice) return
    update(invoice.id, () => part)
    setProblem(undefined)
    if (part.to) setNoCustomer(false)
    setSaving(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSaving(false), 600)
  }

  // Back to the list; an invoice nobody wrote in is not kept.
  const close = () => {
    setInvoices((list) => list.filter((each) => !each.draft || each.to || each.lines.some((line) => line.description || line.price)))
    setOpenId(null)
    setProblem(undefined)
    setNoCustomer(false)
  }

  const create = () => {
    const number = Math.max(110, ...invoices.map((each) => Number(each.number.slice(-3)))) + 1
    const made = { ...entry(number, 0, today, 30, [], { draft: true }), to: undefined, lines: [newLine()] }
    setInvoices((list) => [made, ...list])
    setOpenId(made.id)
    window.requestAnimationFrame(() => document.getElementById("invoice-to")?.focus())
  }

  const trySend = () => {
    if (!invoice) return
    if (!invoice.to) {
      setNoCustomer(true)
      document.getElementById("invoice-to")?.focus()
      return
    }
    const stop = invoiceProblem(invoice.lines)
    setProblem(stop)
    if (!stop) setAsking("send")
  }

  const send = (email: string) => {
    if (!invoice) return
    const before = invoice
    const reminder = asking === "reminder"
    const event: Event = { id: crypto.randomUUID(), title: reminder ? "Reminder sent" : "Sent", line: `${formatDay(today)} to ${email}` }
    update(invoice.id, (current) => ({
      draft: false,
      lines: current.lines.filter((line) => line.description.trim() || line.price),
      events: [...current.events, event],
    }))
    setAsking(null)
    said(reminder ? "Reminder sent" : "Invoice sent", () => update(before.id, () => before))
  }

  const pay = (payment: InvoicePayment) => {
    if (!invoice || !sums) return
    const id = invoice.id
    update(id, (current) => ({ payments: [...(current.payments ?? []), payment] }))
    setAsking(null)
    said(sums.left === payment.amount ? "Paid in full" : `${formatMoney(payment.amount)} recorded`, () => update(id, (current) => ({ payments: current.payments?.filter((each) => each.id !== payment.id) })))
  }

  const removePayment = (payment: InvoicePayment) => {
    if (!invoice) return
    const { id, payments } = invoice
    update(id, (current) => ({ payments: current.payments?.filter((each) => each.id !== payment.id) }))
    said("Payment removed", () => update(id, () => ({ payments })))
  }

  const link = () => {
    if (!invoice) return
    void copy(`https://mare.example/i/${invoice.number}`)
    said("Link copied")
  }

  const page = invoice
    ? {
        trail: [{ label: "Invoices", onSelect: close }, { label: invoice.number }],
        aside: { title: "Preview", width: 560 as const, closable: true, children: <Preview key={invoice.id} invoice={invoice} /> },
        stripActions: writing ? (
          <>
            <Text inline variant="quiet" aria-live="polite" className="flex items-center pr-2">
              {saving ? "Saving" : "Saved"}
            </Text>
            <Button onClick={trySend}>Send</Button>
          </>
        ) : isOpen(invoice) ? (
          <Button onClick={() => setAsking("payment")}>Record payment</Button>
        ) : undefined,
        phoneLayout: {
          back: true,
          footer:
            invoice && isOpen(invoice) && !writing ? (
              <div className="flex items-center gap-2">
                <Button className="flex-1" onClick={() => setAsking("payment")}>
                  Record payment
                </Button>
                <Button variant="secondary" size="icon" aria-label="Send reminder" onClick={() => setAsking("reminder")}>
                  <MailIcon />
                </Button>
              </div>
            ) : sums && writing ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-col">
                  <Text variant="quiet">Total</Text>
                  <Text variant="title">{formatMoney(sums.total)}</Text>
                </div>
                <Button onClick={trySend}>Send</Button>
              </div>
            ) : undefined,
        },
      }
    : {
        stripActions: <Button onClick={create}>New invoice</Button>,
        phoneLayout: { action: { label: "New invoice", icon: PlusIcon, onClick: create } },
      }

  return (
    <>
      <AppShell key={invoice ? "invoice" : "list"} id={invoice ? "mare-invoice" : "mare-invoices"} {...school("Invoices")} stage={{ ...school("Invoices").stage, children: invoice || !invoices.length ? undefined : <Standing invoices={invoices} /> }} contentAlign="top" {...page}>
        {invoice ? (
          writing ? (
            <Write key={invoice.id} invoice={invoice} problem={problem} noCustomer={noCustomer} onChange={write} />
          ) : (
            <One invoice={invoice} onRemind={() => setAsking("reminder")} onLink={link} onRemovePayment={removePayment} />
          )
        ) : invoices.length ? (
          <List invoices={invoices} onOpen={(each) => setOpenId(each.id)} />
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ReceiptIcon />
              </EmptyMedia>
              <EmptyTitle>No invoices yet</EmptyTitle>
              <EmptyDescription>What you send shows up here, with what is still to come in.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button onClick={create}>New invoice</Button>
            </EmptyContent>
          </Empty>
        )}
      </AppShell>
      <Dialog open={asking !== null} onOpenChange={(open) => !open && setAsking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{asking === "payment" ? "Record payment" : asking === "reminder" ? "Send a reminder" : "Send invoice"}</DialogTitle>
          </DialogHeader>
          {invoice && asking === "payment" && <PaymentForm invoice={invoice} onCancel={() => setAsking(null)} onSave={pay} />}
          {invoice && (asking === "send" || asking === "reminder") && <SendForm invoice={invoice} reminder={asking === "reminder"} onCancel={() => setAsking(null)} onSend={send} />}
        </DialogContent>
      </Dialog>
      {invoice && (
        <div className="hidden">
          <Invoice invoice={invoice} picture={picture} logo={<AsteriskIcon />} printable />
        </div>
      )}
      <Toaster />
    </>
  )
}

// A state picked from outside starts its screen over.
function InvoicesBlock({ state = "list" }: { state?: InvoicesState }) {
  return <Screen key={state} state={state} />
}

export { InvoicesBlock, type InvoicesState }

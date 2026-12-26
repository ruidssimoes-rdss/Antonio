"use client"

import * as React from "react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/ui/copy-button"
import {
  formatDay,
  formatMoney,
  lineAmount,
  sumInvoice,
  type InvoiceData,
  type InvoiceParty,
  type InvoicePay,
  type InvoiceStatusName,
  type MoneyOptions,
} from "@/components/ui/invoice-rules"
import { Paper } from "@/components/ui/paper"
import { Totals, type TotalsRow } from "@/components/ui/totals"

// Invoice: the document a customer gets, from one InvoiceData. look "paper"
// is the A4 page (Paper): a picture across the top, the title and number with
// the sender's round logo, who it is from and to, the lines, the totals and
// how to pay. look "page" is the same invoice for a narrow screen, where a
// page of paper would be read at half its size: each line folds in two, and
// what someone has to type in their bank's app has a copy button. look "auto"
// is the paper where there is room for it (672) and the page where there is
// not. Lines with nothing in them are left out. Every word on it is in labels,
// so an invoice can go out in the customer's language while the app stays in
// its own.
// Invoice Status is the badge: colour is for what needs someone.

const invoiceLabels = {
  title: "Invoice",
  from: "From",
  to: "To",
  sent: "Sent",
  description: "Description",
  quantity: "Quantity",
  price: "Price",
  amount: "Amount",
  subtotal: "Subtotal",
  discount: "Discount {rate}%",
  vat: "VAT {rate}%",
  total: "Total",
  paid: "Paid {date}",
  left: "Left to pay",
  payBy: "Pay by",
  each: "{quantity} at {price}",
  page: "Page {page} of {pages}",
  copy: "Copy {label}",
}

type InvoiceLabels = typeof invoiceLabels

type InvoiceProps = MoneyOptions & {
  invoice: InvoiceData
  look?: "paper" | "page" | "auto"
  // Across the top, 698 by 128 on paper.
  picture?: string
  // A mark or an img, in a round 56.
  logo?: React.ReactNode
  labels?: Partial<InvoiceLabels>
  // The paper prints, or saves as a PDF, on its own.
  printable?: boolean
  className?: string
}

const figure = (rate: number, locale?: string) => new Intl.NumberFormat(locale ?? "en-GB", { maximumFractionDigits: 3 }).format(rate)

// The rows under the lines: with a payment on it, the total and what is left.
function invoiceTotals(invoice: InvoiceData, labels: InvoiceLabels, money: MoneyOptions): TotalsRow[] {
  const sums = sumInvoice(invoice)
  const rows: TotalsRow[] = [{ label: labels.subtotal, value: formatMoney(sums.subtotal, money) }]
  if (sums.discount) rows.push({ label: labels.discount.replace("{rate}", figure(invoice.discount ?? 0, money.locale)), value: formatMoney(-sums.discount, money) })
  for (const { rate, amount } of sums.vat.length ? sums.vat : [{ rate: invoice.vat, amount: 0 }])
    rows.push({ label: labels.vat.replace("{rate}", figure(rate, money.locale)), value: formatMoney(amount, money) })
  if (!invoice.payments?.length) return [...rows, { label: labels.total, value: formatMoney(sums.total, money), total: true }]
  rows.push({ label: labels.total, value: formatMoney(sums.total, money) })
  for (const payment of invoice.payments)
    rows.push({ id: payment.id, label: labels.paid.replace("{date}", formatDay(payment.date, { locale: money.locale, year: false })), value: formatMoney(-payment.amount, money) })
  return [...rows, { label: labels.left, value: formatMoney(sums.left, money), total: true }]
}

// Nothing left to pay, nothing on how to: nobody pays twice.
function howToPay(invoice: InvoiceData, labels: InvoiceLabels, locale?: string): InvoicePay[] {
  if (invoice.cancelled || (invoice.payments?.length && sumInvoice(invoice).left <= 0)) return []
  return [...(invoice.due ? [{ label: labels.payBy, value: formatDay(invoice.due, { locale }) }] : []), ...(invoice.pay ?? [])]
}

function Party({ label, party }: { label: string; party?: InvoiceParty }) {
  return (
    <div className="min-w-0 wrap-break-word text-muted-foreground">
      <p>{label}</p>
      <p className="font-medium text-foreground">{party?.name || "\u00a0"}</p>
      {party?.lines?.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  )
}

function Head({ invoice, labels, picture, logo, small = false }: { invoice: InvoiceData; labels: InvoiceLabels; picture?: string; logo?: React.ReactNode; small?: boolean }) {
  const Title = small ? "h1" : "h2"
  return (
    <>
      {picture && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={picture} alt="" className={cn("block w-full object-cover", small ? "h-24 rounded-xl" : "h-32 rounded-(--paper-round)")} />
      )}
      <div className={cn("flex items-start justify-between gap-6", small ? "py-6" : picture ? "py-8" : "pb-8")}>
        <div className="min-w-0">
          <Title className={cn("font-medium", small ? "text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing)" : "text-[length:var(--text-display)] leading-(--text-display--line-height) tracking-(--text-display--letter-spacing)")}>
            {labels.title}
          </Title>
          <p className={cn("wrap-anywhere text-muted-foreground", small ? "text-[length:var(--text-lead)] leading-(--text-lead--line-height)" : "pt-0.5 text-[length:var(--text-heading)] leading-(--text-heading--line-height)")}>{invoice.number}</p>
        </div>
        {logo && (
          <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-primary-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-7">{logo}</div>
        )}
      </div>
    </>
  )
}

function InvoicePaper({ invoice, picture, logo, labels, printable, currency, locale }: Omit<InvoiceProps, "labels" | "look"> & { labels: InvoiceLabels }) {
  const money = { currency, locale }
  const pay = howToPay(invoice, labels, locale)
  return (
    <Paper
      label={`${labels.title} ${invoice.number}`}
      foot={labels.page}
      printable={printable}
      lead={
        <>
          <Head invoice={invoice} labels={labels} picture={picture} logo={logo} />
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-6 pb-8">
            <Party label={labels.from} party={invoice.from} />
            <Party label={labels.to} party={invoice.to} />
            <div className="text-right text-muted-foreground">
              <p>{labels.sent}</p>
              <p>{invoice.sent ? formatDay(invoice.sent, { locale }) : "\u00a0"}</p>
            </div>
          </div>
        </>
      }
      columns={[
        { label: labels.description },
        { label: labels.quantity, align: "end", quiet: true },
        { label: labels.price, align: "end", quiet: true },
        { label: labels.amount, align: "end" },
      ]}
      rows={invoice.lines.map((line) => ({
        id: line.id,
        cells: [line.description, figure(line.quantity, locale), formatMoney(line.price, money), formatMoney(lineAmount(line), money)],
      }))}
      end={
        <div className="border-t border-border pt-3.5">
          <Totals rows={invoiceTotals(invoice, labels, money)} className="ml-auto max-w-85" />
          {pay.length > 0 && (
            <dl className="grid grid-cols-[--spacing(24)_minmax(0,1fr)] gap-y-1 pt-9">
              {pay.map((each) => (
                <React.Fragment key={each.label}>
                  <dt className="text-muted-foreground">{each.label}</dt>
                  <dd className="wrap-anywhere">{each.value}</dd>
                </React.Fragment>
              ))}
            </dl>
          )}
        </div>
      }
    />
  )
}

function InvoicePhone({ invoice, picture, logo, labels, currency, locale }: Omit<InvoiceProps, "labels" | "look"> & { labels: InvoiceLabels }) {
  const money = { currency, locale }
  return (
    <article data-slot="invoice-phone" className="flex w-full min-w-0 flex-col text-[length:var(--text-touch)] leading-(--text-touch--line-height) text-foreground [--text-body--line-height:var(--text-touch--line-height)] [--text-body:var(--text-touch)] [--text-heading--line-height:var(--text-figure--line-height)] [--text-heading:calc(var(--text-touch)*1.6)]">
      <Head invoice={invoice} labels={labels} picture={picture} logo={logo} small />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(--spacing(36),100%),1fr))] gap-4 pb-6">
        <Party label={labels.from} party={{ name: invoice.from.name }} />
        <Party label={labels.to} party={invoice.to && { name: invoice.to.name }} />
      </div>
      <ul>
        {invoice.lines.map((line) => (
          <li key={line.id} className="flex flex-wrap items-start justify-between gap-x-4 border-t border-border py-3">
            <div className="min-w-0 flex-1 basis-40">
              <p className="wrap-anywhere">{line.description}</p>
              <p className="text-muted-foreground tabular-nums">
                {labels.each.replace("{quantity}", figure(line.quantity, locale)).replace("{price}", formatMoney(line.price, money))}
              </p>
            </div>
            <p className="tabular-nums">{formatMoney(lineAmount(line), money)}</p>
          </li>
        ))}
      </ul>
      <div className="border-t border-border pt-4">
        <Totals rows={invoiceTotals(invoice, labels, money)} />
      </div>
      <dl className="pt-8">
        {howToPay(invoice, labels, locale).map((each) => (
          <div key={each.label} className="flex items-center justify-between gap-3 border-t border-border py-2">
            <div className="min-w-0 py-1">
              <dt className="text-muted-foreground">{each.label}</dt>
              <dd className="wrap-anywhere">{each.value}</dd>
            </div>
            {each.copy && <CopyButton value={each.value} label={labels.copy.replace("{label}", each.label)} variant="outline" className="size-11 [&_svg]:size-5" />}
          </div>
        ))}
      </dl>
    </article>
  )
}

function Invoice({ look = "paper", labels: labelsSet, invoice: given, className, ...rest }: InvoiceProps) {
  const labels = { ...invoiceLabels, ...labelsSet }
  // What is being written shows as it comes; an untouched line does not.
  const invoice = { ...given, lines: given.lines.filter((line) => line.description.trim() || line.price) }
  const props = { ...rest, invoice, labels }
  if (look === "auto")
    return (
      <div data-slot="invoice" className={cn("@container w-full min-w-0", className)}>
        <div className="hidden @2xl:block">
          <InvoicePaper {...props} />
        </div>
        <div className="@2xl:hidden">
          <InvoicePhone {...props} />
        </div>
      </div>
    )
  return (
    <div data-slot="invoice" className={cn("w-full min-w-0", className)}>
      {look === "paper" ? <InvoicePaper {...props} /> : <InvoicePhone {...props} />}
    </div>
  )
}

const statuses: Record<InvoiceStatusName, { label: string; tone: "neutral" | "success" | "warning" | "destructive" }> = {
  draft: { label: "Draft", tone: "neutral" },
  sent: { label: "Sent", tone: "neutral" },
  "part-paid": { label: "Part paid", tone: "warning" },
  paid: { label: "Paid", tone: "success" },
  overdue: { label: "Overdue", tone: "destructive" },
  cancelled: { label: "Cancelled", tone: "neutral" },
}

function InvoiceStatus({ status, label }: { status: InvoiceStatusName; label?: string }) {
  return (
    <Badge look="status" tone={statuses[status].tone}>
      {label ?? statuses[status].label}
    </Badge>
  )
}

export { Invoice, InvoiceStatus, type InvoiceLabels }

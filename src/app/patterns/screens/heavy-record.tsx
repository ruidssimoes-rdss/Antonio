"use client"

import * as React from "react"

import {
  AsteriskIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  MailIcon,
  RefreshCwIcon,
  TriangleAlertIcon,
  UploadIcon,
} from "@/components/icons"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AppShell } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { DocumentViewer } from "@/components/ui/document-viewer"
import { InlineEdit } from "@/components/ui/inline-edit"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { Timeline, TimelineContent, TimelineGroup, TimelineItem, TimelineMark, TimelineTime, TimelineTitle } from "@/components/ui/timeline"

import { euros, formatDate, nav, Section, settings } from "./shared"

// The heavy record, a worked screen on the Patterns page: one school's
// November payout. 46 lines, totals that do not match the school's own
// statement, facts, history, notes and the statement itself. Before: every
// part added at the same weight. After: the same data and pieces with the
// composition rules applied (rule numbers as on the page).

type Line = {
  id: string
  date: string
  booking: string
  student: string
  lesson: string
  gross: number
  fee: number
  refund: number
  adjustment: string
  net: number
}

const school = "Costa da Caparica"

const students = [
  "Joana Pacheco",
  "Maria Inês Albuquerque de Vasconcelos Sampaio",
  "Team offsite, 14 people",
  "Duarte Barata",
  "School trip, year 6, 22 pupils",
  "Lena Fischer",
  "Tomás Amaro",
  "Carolina Rocha e Castro",
]
const lessons = ["Beginner", "Improver", "Private", "Group, 8+", "Surf camp, 5 days"]
const grossFor = [45, 55, 90, 360, 1240]

const lines: Line[] = Array.from({ length: 46 }, (_, index) => {
  const gross = grossFor[(index * 3) % grossFor.length]
  const fee = Math.round(gross * 15) / 100
  const refund = index % 9 === 4 ? gross : index % 7 === 3 ? Math.round(gross / 2) : 0
  const adjustment = index === 12 ? "-50.00" : index === 30 ? "+12.50" : ""
  const net = gross - fee - refund + (adjustment ? Number(adjustment) : 0)
  return {
    id: `L${index + 1}`,
    date: `2026-11-${String(1 + Math.floor(index / 1.6)).padStart(2, "0")}`,
    booking: `MR-${1800 + index * 3}`,
    student: students[(index * 5) % students.length],
    lesson: lessons[(index * 3) % lessons.length],
    gross,
    fee,
    refund,
    adjustment,
    net,
  }
})

const sum = (key: "gross" | "fee" | "refund" | "net") => lines.reduce((total, line) => total + line[key], 0)

const totals = [
  { label: "Lines", kind: "subtotal" as const, values: { gross: euros.format(sum("gross")), fee: euros.format(-sum("fee")), refund: euros.format(-sum("refund")), net: euros.format(sum("net")) } },
  { label: "School's statement", kind: "subtotal" as const, values: { net: euros.format(sum("net") + 50) } },
  { label: "Difference", kind: "attention" as const, values: { net: euros.format(-50) } },
  { label: "Net to pay", kind: "total" as const, values: { net: euros.format(sum("net")) } },
]

const helper = createDataTableColumns<Line>()

const columnsBefore = helper.columns([
  helper.accessor("date", { header: "Date", meta: { kind: "date", numeric: true }, cell: ({ getValue }) => formatDate(getValue()) }),
  helper.accessor("booking", { header: "Booking", meta: { kind: "text", numeric: true } }),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("lesson", { header: "Lesson", meta: { kind: "text" }, cell: ({ getValue }) => <Badge variant="secondary">{getValue()}</Badge> }),
  helper.accessor("gross", { header: "Gross", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
  helper.accessor("fee", { header: "Maré fee", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(-getValue()) }),
  helper.accessor("refund", { header: "Refund", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => (getValue() ? euros.format(-getValue()) : "") }),
  helper.accessor("adjustment", {
    header: "Adjustment",
    meta: { kind: "number", align: "end", numeric: true },
    cell: ({ getValue, row }) => <InlineEdit aria-label={`Adjustment for ${row.original.booking}`} defaultValue={getValue()} placeholder="Add" />,
  }),
  helper.accessor("net", { header: "Net", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
])

// After: who and when, the money, then the rest under Columns (rule 8);
// adjustments read as figures, edited from the line, not in every row (11).
const columnsAfter = helper.columns([
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("date", { header: "Date", meta: { kind: "date", numeric: true }, cell: ({ getValue }) => formatDate(getValue()) }),
  helper.accessor("gross", { header: "Gross", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
  helper.accessor("fee", { header: "Fee", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(-getValue()) }),
  helper.accessor("refund", { header: "Refund", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => (getValue() ? euros.format(-getValue()) : "") }),
  helper.accessor("adjustment", { header: "Adjusted", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => (getValue() ? euros.format(Number(getValue())) : "") }),
  helper.accessor("net", { header: "Net", meta: { kind: "number", align: "end", numeric: true }, cell: ({ getValue }) => euros.format(getValue()) }),
  helper.accessor("booking", { header: "Booking", meta: { kind: "text", numeric: true } }),
  helper.accessor("lesson", { header: "Lesson", meta: { kind: "text", emphasis: "muted" } }),
])

const history = [
  { icon: CircleAlertIcon, title: "Statement total differs by €50.00", time: "Thu 3 Dec, 09:12", dateTime: "2026-12-03T09:12" },
  { icon: UploadIcon, title: "School uploaded their statement (2 pages)", time: "Thu 3 Dec, 09:10", dateTime: "2026-12-03T09:10" },
  { icon: RefreshCwIcon, title: "Recalculated after 2 refunds", time: "Wed 2 Dec, 17:40", dateTime: "2026-12-02T17:40" },
  { icon: MailIcon, title: "Draft sent to the school", time: "Tue 1 Dec, 08:00", dateTime: "2026-12-01T08:00" },
  { icon: CircleCheckIcon, title: "Draft made from 46 lessons", time: "Tue 1 Dec, 08:00", dateTime: "2026-12-01T08:00" },
]

function StatementPage({ part }: { part: 1 | 2 }) {
  const rows = lines.slice(part === 1 ? 0 : 23, part === 1 ? 23 : 46)
  return (
    <div className="flex flex-col gap-2 p-5">
      <Text variant="title">{school}</Text>
      <Text variant="quiet">Statement, November 2026, page {part} of 2</Text>
      {rows.map((line) => (
        <Text key={line.id} mono>
          {line.booking} {line.student.slice(0, 18)} {euros.format(line.net)}
        </Text>
      ))}
    </div>
  )
}

const pages = [
  { id: "s1", width: 595, height: 842, content: <StatementPage part={1} /> },
  { id: "s2", width: 595, height: 842, content: <StatementPage part={2} /> },
]

const statement = (
  <DocumentViewer
    pages={pages}
    tools={
      <>
        <Button variant="ghost" size="icon" aria-label="Replace the statement">
          <UploadIcon />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Open in a new tab">
          <ExternalLinkIcon />
        </Button>
      </>
    }
  />
)

const breadcrumb = (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbSection>
        <BreadcrumbLink href="#">Payouts</BreadcrumbLink>
      </BreadcrumbSection>
      <BreadcrumbItem>
        <BreadcrumbPage>{school}, November 2026</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

const facts = (
  <DescriptionList>
    <DescriptionItem>
      <DescriptionTerm>School</DescriptionTerm>
      <DescriptionDetails>{school}</DescriptionDetails>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionTerm>Period</DescriptionTerm>
      <DescriptionDetails numeric>1 to 30 Nov 2026</DescriptionDetails>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionTerm>Bank account</DescriptionTerm>
      <DescriptionDetails numeric>PT50 •••• •••• •••• 4417</DescriptionDetails>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionTerm>Pays on</DescriptionTerm>
      <DescriptionDetails numeric>Thu 10 Dec</DescriptionDetails>
    </DescriptionItem>
  </DescriptionList>
)

const historySection = (
  <Section title="History">
    <Timeline>
      <TimelineGroup label="This payout">
        {history.map(({ icon: Icon, title, time, dateTime }) => (
          <TimelineItem key={title}>
            <TimelineMark>
              <Icon />
            </TimelineMark>
            <TimelineContent>
              <TimelineTitle>{title}</TimelineTitle>
              <TimelineTime dateTime={dateTime}>{time}</TimelineTime>
            </TimelineContent>
          </TimelineItem>
        ))}
      </TimelineGroup>
    </Timeline>
  </Section>
)

const notesSection = (
  <Section title="Notes">
    <Textarea aria-label="Notes for this payout" defaultValue="Two camp refunds were weather cancellations, agreed with the school by phone on 27 Nov." />
  </Section>
)

const phoneRow = (line: Line) => ({ title: line.student, description: `${line.booking}, ${formatDate(line.date)}`, end: euros.format(line.net) })

function HeavyRecordBefore() {
  const [aside, setAside] = React.useState(true)
  return (
    <AppShell
      id="patterns-record-before"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav("Payouts", { Payouts: "7" })}
      settings={settings}
      breadcrumb={breadcrumb}
      aside={aside ? { title: "Statement", width: "half", closable: true, children: statement } : undefined}
      header={
        <PageHeader look="toprow">
          <PageHeaderActions
            secondary={[
              { label: "Download statement", icon: DownloadIcon },
              { label: "Recalculate", icon: RefreshCwIcon },
              { label: "Email school", icon: MailIcon },
              { label: "Show statement", icon: FileTextIcon, onClick: () => setAside((open) => !open) },
              { label: "Delete draft", variant: "destructive" },
            ]}
            primary={{ label: "Approve payout" }}
          />
        </PageHeader>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard label="Gross" value={euros.format(sum("gross"))} />
          <StatCard label="Maré fee" value={euros.format(-sum("fee"))} />
          <StatCard label="Refunds" value={euros.format(-sum("refund"))} caption="7 lessons" />
          <StatCard label="Net to pay" value={euros.format(sum("net"))} />
        </div>
        <Alert variant="warning">
          <TriangleAlertIcon />
          <AlertTitle>The totals do not match the school&apos;s statement</AlertTitle>
          <AlertDescription>
            Lines add up to {euros.format(sum("net"))}; the statement says {euros.format(sum("net") + 50)}. The €50.00 adjustment on MR-1836 is the likely cause.
          </AlertDescription>
          <AlertAction>
            <Button variant="outline">Go to line</Button>
          </AlertAction>
        </Alert>
        <Section title="Payout" end={<Badge look="status" tone="warning">Draft, needs review</Badge>}>
          {facts}
        </Section>
        <Section title="Lines" end={<Text variant="quiet">46 lessons</Text>}>
          <DataTable
            id="patterns-record-before-lines"
            columns={columnsBefore}
            data={lines}
            getRowId={(line) => line.id}
            pagination={false}
            toolbar="none"
            totals={totals}
            phoneRow={phoneRow}
          />
        </Section>
        {historySection}
        {notesSection}
      </div>
    </AppShell>
  )
}

function HeavyRecordAfter() {
  // Rule 8: the statement opens on demand (the panel button at the top
  // row's end), so the lines fit the panel.
  const [statementOpen, setStatementOpen] = React.useState(false)
  return (
    <AppShell
      id="patterns-record-after"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav("Payouts", { Payouts: "7" })}
      settings={settings}
      breadcrumb={breadcrumb}
      asideOpen={statementOpen}
      onAsideOpenChange={setStatementOpen}
      aside={{ title: "Statement", width: "half", closable: true, children: statement }}
      // Rule 2: one primary, one secondary, the rest in More, Delete draft
      // always in More.
      header={
        <PageHeader look="toprow">
          <PageHeaderActions
            secondary={[{ label: "Download statement", icon: DownloadIcon }]}
            more={[
              { label: "Recalculate", icon: RefreshCwIcon },
              { label: "Email school", icon: MailIcon },
              { label: "Delete draft", variant: "destructive" as const },
            ]}
            primary={{ label: "Approve payout" }}
          />
        </PageHeader>
      }
    >
      {/* Rules 1 and 11: the job (the money) first, then the facts, then
          history and notes. Rules 5 and 7: no metric cards and no warning;
          the totals row is the metric, and the difference shows once, by
          the lines. */}
      <div className="flex flex-col gap-6">
        <Section title="46 lessons" end={<Badge look="status" tone="warning">€50.00 off the statement</Badge>}>
          <DataTable
            id="patterns-record-after-lines"
            columns={columnsAfter}
            defaultHidden={["booking", "lesson"]}
            // Rule 8: with the statement open, the table keeps who and the net.
            focusColumns={statementOpen ? ["student", "net"] : undefined}
            pinFirst
            // Rule 9: the titles and the totals, with the difference, stay
            // in view while the lines scroll.
            pinHead
            data={lines}
            getRowId={(line) => line.id}
            pagination={false}
            toolbar="columns"
            totals={totals}
            phoneRow={phoneRow}
          />
        </Section>
        <Section title="Payout">{facts}</Section>
        {historySection}
        {notesSection}
      </div>
    </AppShell>
  )
}

export { HeavyRecordAfter, HeavyRecordBefore }

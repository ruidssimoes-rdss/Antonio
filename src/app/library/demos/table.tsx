"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableTotalRow,
} from "@/components/ui/table"

import { Row } from "./row"

const schools = [
  { name: "Ericeira", status: "Paid", lessons: 6, students: 14, updated: "26 Nov" },
  { name: "Carcavelos", status: "Paid", lessons: 4, students: 9, updated: "26 Nov" },
  { name: "Peniche, Baleal", status: "Due", lessons: 2, students: 7, updated: "27 Nov" },
  { name: "Costa da Caparica", status: "Paid", lessons: 3, students: 11, updated: "25 Nov" },
  { name: "Sagres", status: "Due", lessons: 1, students: 8, updated: "27 Nov" },
]

const selected = "Peniche, Baleal"

const total = (key: "lessons" | "students") => schools.reduce((sum, school) => sum + school[key], 0)

// Numbers align right in tabular figures, so their digits line up. Rows
// take the muted fill on hover; the selected row keeps the selected fill.
function TableDemo() {
  return (
    <>
      <Row label="Schools">
        <SchoolsTable />
      </Row>
      <Row label="Group rows">
        <SchoolsByCoast />
      </Row>
      <Row label="Totals: subtotals, then the total">
        <PayoutTable />
      </Row>
      <Row label="Totals: a figure that does not add up">
        <PayoutTable paid="€1,092.00" />
      </Row>
    </>
  )
}

function SchoolsTable() {
  return (
    // As Group rows: the frame is the Table's own box, so the width goes on a wrapper.
    <div className="w-full max-w-xl">
    <Table bordered>
      <TableHeader>
        <TableRow>
          <TableHead>School</TableHead>
          <TableHead>Payout</TableHead>
          <TableHead>Updated</TableHead>
          <TableHead className="text-right">Lessons</TableHead>
          <TableHead className="text-right">Students</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {schools.map((school) => (
          <TableRow key={school.name} data-state={school.name === selected ? "selected" : undefined}>
            <TableCell>{school.name}</TableCell>
            <TableCell>
              <Badge variant={school.status === "Paid" ? "default" : "outline"}>{school.status}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{school.updated}</TableCell>
            <TableCell className="text-right tabular-nums">{school.lessons}</TableCell>
            <TableCell className="text-right tabular-nums">{school.students}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total, {schools.length} schools</TableCell>
          <TableCell className="text-right tabular-nums">{total("lessons")}</TableCell>
          <TableCell className="text-right tabular-nums">{total("students")}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
    </div>
  )
}

// One school's November payout: its lines, then the totals foot, quiet
// subtotals and the payout as the bottom line. With paid, what Maré has
// paid so far, and the gap as an attention line.
const payoutLines = [
  { line: "Group lessons", count: 18, price: "€35.00", amount: "€630.00" },
  { line: "Private lessons", count: 4, price: "€70.00", amount: "€280.00" },
  { line: "Board hire", count: 9, price: "€12.00", amount: "€108.00" },
]

function PayoutTable({ paid }: { paid?: string }) {
  return (
    <div className="w-full max-w-xl">
    <Table bordered>
      <TableHeader>
        <TableRow>
          <TableHead>Line</TableHead>
          <TableHead className="text-right">Count</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {payoutLines.map((line) => (
          <TableRow key={line.line}>
            <TableCell>{line.line}</TableCell>
            <TableCell numeric className="text-right">{line.count}</TableCell>
            <TableCell numeric className="text-right">{line.price}</TableCell>
            <TableCell numeric className="text-right">{line.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableTotalRow kind="subtotal">
          <TableCell colSpan={3}>Lessons and hire</TableCell>
          <TableCell numeric className="text-right">€1,018.00</TableCell>
        </TableTotalRow>
        <TableTotalRow kind="subtotal">
          <TableCell colSpan={3}>VAT 23%</TableCell>
          <TableCell numeric className="text-right">€234.14</TableCell>
        </TableTotalRow>
        <TableTotalRow kind="total">
          <TableCell colSpan={3}>Payout</TableCell>
          <TableCell numeric className="text-right">€1,252.14</TableCell>
        </TableTotalRow>
        {paid && (
          <TableTotalRow kind="attention">
            <TableCell colSpan={3}>Paid {paid}, still to pay</TableCell>
            <TableCell numeric className="text-right">€160.14</TableCell>
          </TableTotalRow>
        )}
      </TableFooter>
    </Table>
    </div>
  )
}

// The same schools by coast, each coast a Table Group Row that folds its
// schools; the Lisbon coast starts open.
const coasts = [
  { id: "lisbon", label: "Lisbon coast", schools: ["Carcavelos", "Costa da Caparica"] },
  { id: "west", label: "West coast", schools: ["Ericeira", "Peniche, Baleal"] },
  { id: "south", label: "Algarve", schools: ["Sagres"] },
]

function SchoolsByCoast() {
  const [open, setOpen] = React.useState(["lisbon"])
  const id = React.useId()
  return (
    // The frame is the Table's own box, so the width goes on a wrapper.
    <div className="w-full max-w-xl">
    <Table bordered>
      <TableHeader>
        <TableRow>
          <TableHead>School</TableHead>
          <TableHead>Updated</TableHead>
          <TableHead className="text-right">Students</TableHead>
        </TableRow>
      </TableHeader>
      {coasts.map((coast, index) => {
        const isOpen = open.includes(coast.id)
        const rows = schools.filter((school) => coast.schools.includes(school.name))
        return (
          <TableBody
            key={coast.id}
            id={`${id}-${coast.id}`}
            className={index < coasts.length - 1 ? "[&_tr:last-child]:border-b" : undefined}
          >
            <TableGroupRow
              open={isOpen}
              onOpenChange={(next) => setOpen((old) => (next ? [...old, coast.id] : old.filter((each) => each !== coast.id)))}
              label={coast.label}
              detail={rows.length === 1 ? "1 school" : `${rows.length} schools`}
              span={2}
              controls={`${id}-${coast.id}`}
            >
              <TableCell className="text-right tabular-nums">
                {rows.reduce((sum, school) => sum + school.students, 0)}
              </TableCell>
            </TableGroupRow>
            {isOpen &&
              rows.map((school) => (
                <TableRow key={school.name}>
                  <TableCell>{school.name}</TableCell>
                  <TableCell className="text-muted-foreground">{school.updated}</TableCell>
                  <TableCell className="text-right tabular-nums">{school.students}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        )
      })}
    </Table>
    </div>
  )
}

export { TableDemo }

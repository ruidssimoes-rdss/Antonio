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
    </>
  )
}

function SchoolsTable() {
  return (
    <Table className="w-full max-w-xl">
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

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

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

export { TableDemo }

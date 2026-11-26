import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const pieces = ["Button", "Field", "Card", "Dialog", "Table"]

function TableDemo() {
  return (
    <>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Piece</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pieces.map((piece) => (
          <TableRow key={piece}>
            <TableCell>{piece}</TableCell>
            <TableCell>
              <Badge>Built</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">26 Nov</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </>
  )
}

export { TableDemo }

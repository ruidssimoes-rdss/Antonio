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

const pieces = [
  { name: "Button", status: "Built", variants: 6, tokens: 14, updated: "26 Nov" },
  { name: "Field", status: "Built", variants: 4, tokens: 9, updated: "26 Nov" },
  { name: "Card", status: "In review", variants: 2, tokens: 7, updated: "27 Nov" },
  { name: "Dialog", status: "Built", variants: 3, tokens: 11, updated: "25 Nov" },
  { name: "Table", status: "In review", variants: 1, tokens: 8, updated: "27 Nov" },
]

const selected = "Card"

const total = (key: "variants" | "tokens") => pieces.reduce((sum, piece) => sum + piece[key], 0)

// Numbers align right in tabular figures, so their digits line up. Rows
// take the muted fill on hover; the selected row keeps the selected fill.
function TableDemo() {
  return (
    <Table className="w-xl max-w-full">
      <TableHeader>
        <TableRow>
          <TableHead>Piece</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Updated</TableHead>
          <TableHead className="text-right">Variants</TableHead>
          <TableHead className="text-right">Tokens</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pieces.map((piece) => (
          <TableRow key={piece.name} data-state={piece.name === selected ? "selected" : undefined}>
            <TableCell>{piece.name}</TableCell>
            <TableCell>
              <Badge variant={piece.status === "Built" ? "default" : "outline"}>{piece.status}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{piece.updated}</TableCell>
            <TableCell className="text-right tabular-nums">{piece.variants}</TableCell>
            <TableCell className="text-right tabular-nums">{piece.tokens}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total, {pieces.length} pieces</TableCell>
          <TableCell className="text-right tabular-nums">{total("variants")}</TableCell>
          <TableCell className="text-right tabular-nums">{total("tokens")}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export { TableDemo }

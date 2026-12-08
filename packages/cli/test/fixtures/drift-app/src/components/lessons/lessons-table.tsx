import { DataTable } from "@/components/ui/data-table"
import { Input } from "@/components/ui/input"
import { TableCell } from "@/components/ui/table"
import { WavesIcon } from "some-icon-set"

const columns = [
  { id: "select" },
  { accessorKey: "surfer", header: "Surfer" },
  { accessorKey: "beach", header: "Beach" },
  { accessorKey: "time", header: "Time" },
  { accessorKey: "level", header: "Level" },
  { accessorKey: "board", header: "Board" },
  { accessorKey: "instructor", header: "Instructor" },
  { accessorKey: "wetsuit", header: "Wetsuit" },
  { accessorKey: "notes", header: "Notes", cell: ({ value }: { value?: string }) => <Input defaultValue={value} /> },
  { accessorKey: "paid", header: "Paid", cell: ({ value }: { value?: string }) => <TableCell>{value ?? "N/A"}</TableCell> },
]

export function LessonsTable() {
  return (
    <section className="mt-7 w-[312px] rounded-[10px] bg-sky-500 p-5 text-white">
      <WavesIcon />
      <p className="font-semibold transition-opacity duration-200">Lessons this week</p>
      <DataTable columns={columns} data={[]} />
    </section>
  )
}

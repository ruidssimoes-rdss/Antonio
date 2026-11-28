"use client"

import { CopyIcon, InboxIcon, MoreHorizontalIcon, PencilIcon, SearchIcon, TrashIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DataTable,
  DataTableColumnHeader,
  createDataTableColumns,
  dataTableSelectColumn,
} from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

import { Row } from "./row"

type Piece = { id: string; name: string; status: "Built" | "In review" | "Draft"; owner: string; updated: string; tokens: number }

const pieces: Piece[] = [
  { id: "button", name: "Button", status: "Built", owner: "Tomás Amaro", updated: "26 Nov", tokens: 14 },
  { id: "card", name: "Card", status: "In review", owner: "Tomás Amaro", updated: "27 Nov", tokens: 7 },
  { id: "checkbox", name: "Checkbox", status: "Built", owner: "Inês Duarte", updated: "25 Nov", tokens: 6 },
  { id: "data-table", name: "Data Table", status: "Draft", owner: "Tomás Amaro", updated: "27 Nov", tokens: 12 },
  { id: "dialog", name: "Dialog", status: "Built", owner: "Rita Lopes", updated: "25 Nov", tokens: 11 },
  { id: "diff", name: "Diff", status: "Draft", owner: "Inês Duarte", updated: "27 Nov", tokens: 5 },
  { id: "field", name: "Field", status: "Built", owner: "Rita Lopes", updated: "26 Nov", tokens: 9 },
  { id: "lightbox", name: "Lightbox", status: "In review", owner: "Tomás Amaro", updated: "27 Nov", tokens: 8 },
  { id: "select", name: "Select", status: "Built", owner: "Inês Duarte", updated: "24 Nov", tokens: 10 },
  { id: "stat-card", name: "Stat Card", status: "Draft", owner: "Rita Lopes", updated: "27 Nov", tokens: 4 },
  { id: "table", name: "Table", status: "Built", owner: "Tomás Amaro", updated: "27 Nov", tokens: 8 },
  { id: "timeline", name: "Timeline", status: "In review", owner: "Inês Duarte", updated: "27 Nov", tokens: 6 },
  { id: "tooltip", name: "Tooltip", status: "Built", owner: "Rita Lopes", updated: "26 Nov", tokens: 9 },
  { id: "tree-view", name: "Tree View", status: "Draft", owner: "Tomás Amaro", updated: "27 Nov", tokens: 7 },
  { id: "truncate", name: "Truncate", status: "In review", owner: "Rita Lopes", updated: "27 Nov", tokens: 3 },
]

const helper = createDataTableColumns<Piece>()

const columns = helper.columns([
  dataTableSelectColumn<Piece>(),
  helper.accessor("name", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Piece" />,
    meta: { label: "Piece" },
    filterFn: "includesString",
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  helper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue()
      return <Badge variant={status === "Built" ? "default" : status === "In review" ? "secondary" : "outline"}>{status}</Badge>
    },
  }),
  helper.accessor("owner", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Owner" />,
    meta: { label: "Owner" },
    cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
  }),
  helper.accessor("updated", {
    header: "Updated",
    enableSorting: false,
    cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
  }),
  helper.accessor("tokens", {
    header: ({ column }) => (
      <div className="flex justify-end">
        <DataTableColumnHeader column={column} title="Tokens" align="end" />
      </div>
    ),
    meta: { label: "Tokens" },
    cell: ({ getValue }) => <div className="text-right tabular-nums">{getValue()}</div>,
  }),
  helper.display({
    id: "actions",
    enableHiding: false,
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => (
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${row.original.name}`} />}
          >
            <MoreHorizontalIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <PencilIcon />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigator.clipboard?.writeText(row.original.name)}>
                <CopyIcon />
                Copy name
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  }),
])

// The body holds five rows' height, so filtering does not move the pager.
function DataTableDemo() {
  return (
    <>
      <Row label="Sort, filter, select, hide columns, page">
        <DataTable
          columns={columns}
          data={pieces}
          getRowId={(piece) => piece.id}
          filterColumn="name"
          filterPlaceholder="Filter pieces"
          className="w-[46rem] max-w-full"
          bodyClassName="min-h-[247px]"
          empty={
            <Empty className="py-8">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <SearchIcon />
                </EmptyMedia>
                <EmptyTitle>No piece matches</EmptyTitle>
                <EmptyDescription>Try another name, or clear the filter.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          }
        />
      </Row>
      <Row label="Empty">
        <DataTable
          columns={columns}
          data={[]}
          filterColumn="name"
          filterPlaceholder="Filter pieces"
          className="w-[46rem] max-w-full"
          empty={
            <Empty className="py-8">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <InboxIcon />
                </EmptyMedia>
                <EmptyTitle>No pieces yet</EmptyTitle>
                <EmptyDescription>Pieces show here once the first one is added.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          }
        />
      </Row>
    </>
  )
}

export { DataTableDemo }

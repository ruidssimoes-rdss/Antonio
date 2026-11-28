"use client"

import * as React from "react"
import { cn } from "cn"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  metaHelper,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type ColumnDef,
  type Row,
  type ReactTable,
} from "@tanstack/react-table"

import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
} from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SearchInput } from "@/components/ui/search-input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Data Table: shadcn's Data Table recipe on TanStack Table v9 and António's
// Table. Sorting, a text filter on one column (Search Input), row selection
// with Checkbox, a column menu, pagination and an empty slot. The features are
// fixed, so columns are typed against dataTableFeatures.

const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text, basic: sortFn_basic },
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  rowSelectionFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  // meta.label names a column in the column menu when its header is not text.
  columnMeta: metaHelper<{ label?: string }>(),
})

type DataTableFeatures = typeof dataTableFeatures

function createDataTableColumns<TData extends object>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

// The column's name for the column menu: meta.label, else its header when
// that is text, else its id.
function columnName<TData extends object>(column: Column<DataTableFeatures, TData>) {
  const header = column.columnDef.header
  return column.columnDef.meta?.label ?? (typeof header === "string" ? header : column.id)
}

// A sortable heading: a ghost button that cycles ascending, descending and
// off. aria-sort sits on the th (see DataTable).
function DataTableColumnHeader<TData extends object, TValue>({
  column,
  title,
  align = "start",
}: {
  column: Column<DataTableFeatures, TData, TValue>
  title: string
  align?: "start" | "end"
}) {
  if (!column.getCanSort()) return <span>{title}</span>
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUpIcon : sorted === "desc" ? ArrowDownIcon : ChevronsUpDownIcon
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={column.getToggleSortingHandler()}
      className={cn("-mx-2 font-medium", align === "end" && "flex-row-reverse")}
    >
      {title}
      <Icon className={cn(!sorted && "text-muted-foreground")} />
    </Button>
  )
}

// The selection column: a select-all box for the page in the header and a
// box per row.
function dataTableSelectColumn<TData extends object>(): ColumnDef<DataTableFeatures, TData> {
  return {
    id: "select",
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows on this page"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
  }
}

function DataTableColumnMenu<TData extends object>({ table }: { table: ReactTable<DataTableFeatures, TData> }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Columns
        <ChevronDownIcon data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Show columns</DropdownMenuLabel>
          {table
            .getAllLeafColumns()
            .filter((column) => column.getCanHide())
            .map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                checked={column.getIsVisible()}
                onCheckedChange={(checked) => column.toggleVisibility(checked)}
                closeOnClick={false}
              >
                {columnName(column)}
              </DropdownMenuCheckboxItem>
            ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function DataTablePagination<TData extends object>({ table }: { table: ReactTable<DataTableFeatures, TData> }) {
  const selected = table.getFilteredSelectedRowModel().rows.length
  const rows = table.getFilteredRowModel().rows.length
  const pages = Math.max(1, table.getPageCount())
  return (
    <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
      <p aria-live="polite" className="tabular-nums">
        {selected} of {rows} {rows === 1 ? "row" : "rows"} selected
      </p>
      <div className="flex items-center gap-3">
        <p className="tabular-nums">
          Page {table.state.pagination.pageIndex + 1} of {pages}
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous page"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next page"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}

function DataTable<TData extends object>({
  columns,
  data,
  getRowId,
  filterColumn,
  filterPlaceholder = "Filter",
  pageSize = 5,
  empty,
  className,
  bodyClassName,
}: {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  getRowId?: (row: TData) => string
  filterColumn?: string
  filterPlaceholder?: string
  pageSize?: number
  empty?: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    initialState: { pagination: { pageIndex: 0, pageSize } },
  })

  const filter = filterColumn ? table.getColumn(filterColumn) : undefined
  const rows = table.getRowModel().rows
  const visible = table.getVisibleLeafColumns().length

  return (
    <div data-slot="data-table" className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-3">
        {filter ? (
          <SearchInput
            aria-label={filterPlaceholder}
            placeholder={filterPlaceholder}
            value={String(filter.getFilterValue() ?? "")}
            onValueChange={(value) => {
              filter.setFilterValue(value || undefined)
              table.setPageIndex(0)
            }}
            className="w-64"
          />
        ) : (
          <span />
        )}
        <DataTableColumnMenu table={table} />
      </div>
      <div className={cn("rounded-xl ring-1 ring-border", bodyClassName)}>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="hover:bg-transparent">
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        header.column.getCanSort()
                          ? sorted === "asc"
                            ? "ascending"
                            : sorted === "desc"
                              ? "descending"
                              : "none"
                          : undefined
                      }
                      className="px-3 first:pl-4 last:pr-4"
                    >
                      {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((row: Row<DataTableFeatures, TData>) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="px-3 first:pl-4 last:pr-4">
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={visible} className="p-0 whitespace-normal">
                  {empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  )
}

export {
  DataTable,
  DataTableColumnHeader,
  createDataTableColumns,
  dataTableFeatures,
  dataTableSelectColumn,
}
export type { DataTableFeatures }

"use client"

import * as React from "react"
import { cn } from "cn"
import { ScrollEdge } from "@/components/ui/scroll-progress"
import {
  columnFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  functionalUpdate,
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
  type ColumnOrderState,
  type ColumnVisibilityState,
  type RowSelectionState,
  type Row,
  type ReactTable,
  type Updater,
} from "@tanstack/react-table"

import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowLeftToLineIcon,
  ArrowRightIcon,
  ArrowRightToLineIcon,
  ArrowUpIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  CircleDotIcon,
  EyeOffIcon,
  FilterLinesIcon,
  HashIcon,
  RefreshCwIcon,
  TriangleAlertIcon,
  TypeIcon,
  UserIcon,
  XIcon,
} from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ErrorState,
  ErrorStateContent,
  ErrorStateDescription,
  ErrorStateHeader,
  ErrorStateMedia,
  ErrorStateTitle,
} from "@/components/ui/error-state"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { SearchInput } from "@/components/ui/search-input"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableGroupRow,
  TableHeader,
  TableRow,
  TableTotalRow,
} from "@/components/ui/table"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"
import { useIsMobile } from "@/hooks/use-mobile"

const noStore = () => () => {}

// Data Table: shadcn's Data Table recipe on António's Table. Every table
// sorts, filters, selects rows, pages, and lets people resize, reorder and
// hide columns. Each column header is a button that opens a menu (sort,
// filter that column, move, hide) and can be dragged sideways to reorder.
// With an id, widths, order and hidden columns are kept in localStorage.

type DataTableKind = "text" | "number" | "date" | "status" | "person"

const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text, basic: sortFn_basic },
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  rowSelectionFeature,
  columnVisibilityFeature,
  columnOrderingFeature,
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  // label names a column when its header is not text; align "end" for
  // numbers (header and cells); kind picks the header icon; fixed columns (selection, actions)
  // do not resize, move or open a menu; emphasis is the Table cell's
  // (strong for the cell that names the row, muted for a quieter one);
  // numeric sets the cells in tabular figures, so numbers line up;
  // truncate (added) lets a long text column (a note, an address) give way:
  // it takes the width the other columns leave and its text ends in an
  // ellipsis, so the figures beside it are never squeezed.
  columnMeta: metaHelper<{
    label?: string
    align?: "start" | "end"
    kind?: DataTableKind
    fixed?: boolean
    emphasis?: "strong" | "muted"
    numeric?: boolean
    truncate?: boolean
  }>(),
})

type DataTableFeatures = typeof dataTableFeatures
type DataTableColumn<TData extends object> = Column<DataTableFeatures, TData>

const kindIcons = {
  text: TypeIcon,
  number: HashIcon,
  date: CalendarIcon,
  status: CircleDotIcon,
  person: UserIcon,
} satisfies Record<DataTableKind, React.ComponentType<{ className?: string }>>

// Every string Data Table puts on screen or in front of a screen reader, in
// English unless set through labels. {name}, {selected}, {rows}, {page} and
// {pages} are filled in.
const dataTableLabels = {
  columns: "Columns",
  showColumns: "Show columns",
  selectAll: "Select all rows on this page",
  selectRow: "Select row",
  selectedOne: "{selected} of {rows} row selected",
  selectedMany: "{selected} of {rows} rows selected",
  page: "Page {page} of {pages}",
  previousPage: "Previous page",
  nextPage: "Next page",
  filtered: "{name}, filtered",
  resize: "Resize {name}",
  filter: "Filter",
  filterNamed: "Filter {name}",
  removeFilter: "Remove {name} filter",
  ascending: "Ascending",
  descending: "Descending",
  noSorting: "No sorting",
  filterColumn: "Filter column",
  moveRight: "Move right",
  moveLeft: "Move left",
  moveToEnd: "Move to right end",
  moveToStart: "Move to left end",
  hideColumn: "Hide column",
  loading: "Loading",
  failed: "This did not load",
  failedLine: "Nothing was lost. Try again in a moment.",
  retry: "Try again",
}

type DataTableLabels = Record<keyof typeof dataTableLabels, string>

const LabelsContext = React.createContext<DataTableLabels>(dataTableLabels)

function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole))
}

// A row group (groupBy names each row's group): its label, an optional
// quiet detail after it (a range, a count), optional content in the
// groupEndColumn's cell (a progress figure), and whether it starts open.
type DataTableGroup = {
  id: string
  label: React.ReactNode
  detail?: React.ReactNode
  end?: React.ReactNode
  defaultOpen?: boolean
}

// A line of Data Table's totals foot: see totals on DataTable.
type DataTableTotal = {
  label: React.ReactNode
  values?: Record<string, React.ReactNode>
  kind?: "subtotal" | "total" | "attention"
}

// The bars that stand in for rows on their way, uneven as words are, and in
// parts of the column, so they never make a column wider.
const barWidths = ["w-4/5", "w-3/5", "w-9/10", "w-7/10", "w-1/2"]

// Columns are never narrower than this, by drag, keys or fit.
const minWidth = 64
// One Arrow key press on a resize edge.
const keyStep = 8
// pinFirst's pinned data column is never wider than this.
const pinnedMax = 240
// The pointer travels this far on a header before it counts as a drag.
const dragSlop = 4

function createDataTableColumns<TData extends object>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

// The column's name: meta.label, else its header when that is text, else its id.
function columnName<TData extends object>(column: DataTableColumn<TData>) {
  const header = column.columnDef.header
  return column.columnDef.meta?.label ?? (typeof header === "string" ? header : column.id)
}

const isFixed = <TData extends object>(column: DataTableColumn<TData>) => Boolean(column.columnDef.meta?.fixed)

// The selection column: a select-all box for the page in the header and a
// box per row.
function dataTableSelectColumn<TData extends object>(): ColumnDef<DataTableFeatures, TData> {
  return {
    id: "select",
    enableSorting: false,
    enableHiding: false,
    enableColumnFilter: false,
    meta: { fixed: true },
    header: ({ table }) => (
      <LabelledCheckbox
        label="selectAll"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <LabelledCheckbox
        label="selectRow"
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
  }
}

// The selection column's boxes, named from the table's labels.
function LabelledCheckbox({
  label,
  ...props
}: Omit<React.ComponentProps<typeof Checkbox>, "aria-label"> & { label: "selectAll" | "selectRow" }) {
  const labels = React.useContext(LabelsContext)
  return <Checkbox aria-label={labels[label]} {...props} />
}

// What an id keeps between visits.
type Stored = { widths: Record<string, number>; order: ColumnOrderState; hidden: ColumnVisibilityState }

const storageKey = (id: string) => `antonio:data-table:${id}`

function readStored(id: string): Partial<Stored> {
  try {
    const raw = window.localStorage.getItem(storageKey(id))
    const value: unknown = raw ? JSON.parse(raw) : null
    return value && typeof value === "object" ? (value as Partial<Stored>) : {}
  } catch {
    return {}
  }
}

function writeStored(id: string, stored: Stored) {
  try {
    window.localStorage.setItem(storageKey(id), JSON.stringify(stored))
  } catch {
    // Storage full or blocked: the layout lasts for this page only.
  }
}

// Moves one column id before or after another in the full order.
function moveColumn(order: string[], id: string, target: string, after: boolean) {
  const next = order.filter((each) => each !== id)
  const at = next.indexOf(target)
  next.splice(after ? at + 1 : at, 0, id)
  return next
}

function DataTableColumnMenu<TData extends object>({
  table,
  triggerRef,
  secondary = false,
  className,
  onHide,
}: {
  table: ReactTable<DataTableFeatures, TData>
  triggerRef: React.Ref<HTMLButtonElement>
  secondary?: boolean
  className?: string
  onHide: (columnId: string) => void
}) {
  const labels = React.useContext(LabelsContext)
  const columns = table.getAllLeafColumns().filter((column) => column.getCanHide() && !isFixed(column))
  const shown = columns.filter((column) => column.getIsVisible()).length
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button ref={triggerRef} variant={secondary ? "secondary" : "outline"} className={className} />}>
        {secondary && <ChevronDownIcon data-icon="inline-start" />}
        {labels.columns}
        {!secondary && <ChevronDownIcon data-icon="inline-end" />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={secondary ? "start" : "end"} className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{labels.showColumns}</DropdownMenuLabel>
          {columns.map((column) => (
            <DropdownMenuCheckboxItem
              key={column.id}
              checked={column.getIsVisible()}
              // At least one column stays on.
              disabled={column.getIsVisible() && shown === 1}
              onCheckedChange={(checked) => (checked ? column.toggleVisibility(true) : onHide(column.id))}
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

function DataTablePagination<TData extends object>({ table, className }: { table: ReactTable<DataTableFeatures, TData>; className?: string }) {
  const labels = React.useContext(LabelsContext)
  const selected = table.getFilteredSelectedRowModel().rows.length
  const rows = table.getFilteredRowModel().rows.length
  const pages = Math.max(1, table.getPageCount())
  // The selected count shows only when rows can be selected: the table has
  // the selection column (dataTableSelectColumn).
  const selectable = table.getAllLeafColumns().some((column) => column.id === "select")
  return (
    <div className={cn("flex items-center justify-between gap-4 text-sm text-muted-foreground", className)}>
      {selectable && (
        <p aria-live="polite" className="tabular-nums">
          {fill(rows === 1 ? labels.selectedOne : labels.selectedMany, { selected, rows })}
        </p>
      )}
      <div className="ml-auto flex items-center gap-3">
        <p className="tabular-nums">
          {fill(labels.page, { page: table.state.pagination.pageIndex + 1, pages })}
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            aria-label={labels.previousPage}
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={labels.nextPage}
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

// A header drag in progress: the column, how far it has travelled, where it
// started among the movable columns, where it would land, and the movable
// headers' edges and the frame's left edge as they were when it started.
type Edge = { left: number; right: number; width: number }
type Drag = { id: string; dx: number; from: number; target: number; edges: Edge[]; frameLeft: number }

function DataTable<TData extends object>({
  id,
  columns,
  data,
  getRowId,
  filterColumn,
  filterPlaceholder = "Filter",
  pageSize = 5,
  headerIcons = false,
  empty,
  onRowClick,
  toolbar = "default",
  controls,
  pagination = true,
  phoneRow,
  groupBy,
  groups,
  groupEndColumn,
  openGroups,
  onOpenGroupsChange,
  hideHeaderWhenFolded = false,
  currentRowId,
  totals,
  focusColumns,
  defaultHidden,
  pinFirst = false,
  pinHead = false,
  selectedRowIds,
  onSelectedRowIdsChange,
  scrollWave = "outside",
  evenColumns = false,
  loading = false,
  loadingRows = 5,
  error,
  onRetry,
  labels: labelsSet,
  className,
  bodyClassName,
}: {
  // Keeps widths, order and hidden columns between visits.
  id?: string
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  getRowId?: (row: TData) => string
  filterColumn?: string
  filterPlaceholder?: string
  pageSize?: number
  // A small icon for each column's kind before its name.
  headerIcons?: boolean
  empty?: React.ReactNode
  // A click on a row, or Enter on it: rows take keyboard focus. Clicks on
  // a control inside the row (a checkbox, a menu) stay with the control.
  onRowClick?: (row: TData) => void
  // The row above the table. default: the filter field and Columns at the
  // end. columns: the controls row of an app panel, 28 tall, Columns
  // (Secondary, its chevron first) at the start and `controls` at the end,
  // 8 apart: the list's own search first (a Search Input, expandable, so it
  // never reads as the app's search in the top strip), then a Filter Bar.
  // 10 above the table. none: no row.
  toolbar?: "default" | "columns" | "none"
  controls?: React.ReactNode
  // Page through the rows (the default), or show them all.
  pagination?: boolean
  // Below 768 the rows become a list, one Item each: its title, a line
  // under it and what sits at its end (a status).
  phoneRow?: (row: TData) => { media?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; end?: React.ReactNode }
  // Row groups (added): groupBy names each row's group, groups gives their
  // order, labels and which start open (a group not listed follows, named
  // by its id). Each group heads its rows with a row that folds them; rows
  // keep the table's columns. A grouped table shows every row, unpaged.
  groupBy?: (row: TData) => string
  groups?: DataTableGroup[]
  // The column whose cell holds each group's end content.
  groupEndColumn?: string
  // The open groups' ids, to control them; onOpenGroupsChange hears every fold.
  openGroups?: string[]
  onOpenGroupsChange?: (open: string[]) => void
  // Hides the column titles while every group is folded.
  hideHeaderWhenFolded?: boolean
  // The row (its getRowId) people are at now: marked current, aria-current.
  currentRowId?: string
  // A totals foot under the rows (added), one Table Total Row each: its
  // label from the first data column up to the first column with a value,
  // and each value under its column (by column id), in tabular figures.
  // Subtotals first, the total last. It follows the columns as they are
  // moved or hidden.
  totals?: DataTableTotal[]
  // Only these columns (by id), plus fixed ones, while it is set (added):
  // the screen sets it when an aside takes half the panel, and the columns
  // people chose come back when it is unset. Never stored.
  focusColumns?: string[]
  // Columns (by id) hidden until people show them from Columns (added): a
  // wide table opens on the ones the job needs. What people choose after
  // is kept as usual.
  defaultHidden?: string[]
  // The selection column and the first data column stay put while the rest
  // scroll sideways, and an edge shows there is more to either side (added).
  // For a table on App Shell's panel (the pinned cells take --sheet).
  pinFirst?: boolean
  // The column titles and the totals foot stay put while the rows scroll
  // (added): the table scrolls inside its own frame, up to the window's
  // height less the top row.
  pinHead?: boolean
  // The selected rows (by getRowId), to control them, and every change
  // (added): what a bulk Action Bar reads and clears.
  selectedRowIds?: string[]
  onSelectedRowIdsChange?: (ids: string[]) => void
  // Where the waveform scroll sits (added): outside the frame (the default,
  // for a table on an open canvas, needing about 10 clear around it), or
  // inside (a table flush in a Sheet, a Dialog or a box that clips).
  scrollWave?: "outside" | "inside"
  // Every data column the same width, sharing the frame evenly (added), for
  // an index where no column leads. Columns people drag keep their width.
  evenColumns?: boolean
  // The rows are on their way (added). With none yet, grey bars stand in for
  // them under the real column titles, loadingRows of them; with rows already
  // there, they stay, dimmed, until the new ones land.
  loading?: boolean
  loadingRows?: number
  // The rows did not come (added): the message takes their place, true for
  // the table's own words (labels.failed, labels.failedLine), or an Error
  // State of the app's. onRetry adds Try again to the table's own, which
  // works while loading is set.
  error?: React.ReactNode
  onRetry?: () => void
  // Every word the table shows or reads out (added).
  labels?: Partial<DataTableLabels>
  className?: string
  bodyClassName?: string
}) {
  const labels = React.useMemo(() => ({ ...dataTableLabels, ...labelsSet }), [labelsSet])
  const grouped = Boolean(groupBy)
  const paged = pagination && !grouped
  // The open groups when nobody controls them: those set to start open.
  const [ownOpen, setOwnOpen] = React.useState<string[]>(() =>
    (groups ?? []).filter((group) => group.defaultOpen).map((group) => group.id)
  )
  const open = openGroups ?? ownOpen
  function toggleGroup(groupId: string) {
    const next = open.includes(groupId) ? open.filter((each) => each !== groupId) : [...open, groupId]
    if (!openGroups) setOwnOpen(next)
    onOpenGroupsChange?.(next)
  }
  const [columnOrder, setColumnOrder] = React.useState<ColumnOrderState>([])
  const hiddenAtFirst = React.useMemo<ColumnVisibilityState>(
    () => Object.fromEntries((defaultHidden ?? []).map((columnId) => [columnId, false])),
    // Read once, as a default.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )
  const [columnVisibility, setColumnVisibility] = React.useState<ColumnVisibilityState>(hiddenAtFirst)
  // Widths people set, and widths measured from the first layout.
  const [widths, setWidths] = React.useState<Record<string, number>>({})
  const [measured, setMeasured] = React.useState<Record<string, number>>({})
  const [loaded, setLoaded] = React.useState(false)
  // Columns showing a filter field under the header row.
  const [filtering, setFiltering] = React.useState<string[]>([])
  const [focusFilter, setFocusFilter] = React.useState<string | null>(null)
  const [menu, setMenu] = React.useState<string | null>(null)
  // The column whose menu stays mounted through its exit, so it closes on the
  // same motion as every other menu instead of in one frame.
  const [menuLeaving, setMenuLeaving] = React.useState<string | null>(null)
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [reduced, setReduced] = React.useState(false)

  // Every data column can be filtered from its menu, as text.
  const allColumns = React.useMemo(
    () =>
      columns.map((column) =>
        "accessorKey" in column || "accessorFn" in column ? { filterFn: "includesString" as const, ...column } : column
      ),
    [columns]
  )

  // focusColumns narrows what shows without touching what people chose.
  const shownVisibility = React.useMemo<ColumnVisibilityState>(() => {
    if (!focusColumns) return columnVisibility
    return Object.fromEntries(
      allColumns.map((column) => {
        const columnId = column.id ?? ("accessorKey" in column ? String(column.accessorKey) : "")
        return [columnId, Boolean(column.meta?.fixed) || focusColumns.includes(columnId)]
      })
    )
  }, [focusColumns, columnVisibility, allColumns])

  // Unpaged (pagination off, or grouped): one page as long as the rows, kept
  // in step with data, so rows that arrive after the first render (an empty
  // table while loading) all show. Initial state is read once, so it cannot.
  const allRows = React.useMemo(() => ({ pageIndex: 0, pageSize: Math.max(data.length, 1) }), [data.length])

  const table = useTable({
    features: dataTableFeatures,
    columns: allColumns,
    data,
    getRowId,
    initialState: { pagination: { pageIndex: 0, pageSize } },
    state: {
      ...(paged ? {} : { pagination: allRows }),
      columnOrder,
      columnVisibility: shownVisibility,
      ...(selectedRowIds ? { rowSelection: Object.fromEntries(selectedRowIds.map((rowId) => [rowId, true as const])) } : {}),
    },
    ...(onSelectedRowIdsChange
      ? {
          onRowSelectionChange: (updater: Updater<RowSelectionState>) => {
            const before: RowSelectionState = Object.fromEntries((selectedRowIds ?? []).map((rowId) => [rowId, true as const]))
            const next = functionalUpdate(updater, before)
            onSelectedRowIdsChange(Object.keys(next).filter((rowId) => next[rowId]))
          },
        }
      : {}),
    onColumnOrderChange: (updater: Updater<ColumnOrderState>) => setColumnOrder((old) => functionalUpdate(updater, old)),
    onColumnVisibilityChange: (updater: Updater<ColumnVisibilityState>) =>
      setColumnVisibility((old) => functionalUpdate(updater, old)),
  })

  const phone = useIsMobile() && Boolean(phoneRow)
  // In the server's markup and while hydrating, the width is not known yet:
  // with phoneRow, both the list and the table are drawn and the window's
  // own width (768, as useIsMobile) shows one, so a phone opens on its rows.
  const unmeasured = React.useSyncExternalStore(noStore, () => false, () => true) && Boolean(phoneRow)
  const tableId = React.useId()
  const tableRef = React.useRef<HTMLTableElement>(null)
  const frameRef = React.useRef<HTMLDivElement>(null)
  // The table's scroll container, for the waveform scroll.
  const [scroller, setScroller] = React.useState<HTMLElement | null>(null)
  React.useLayoutEffect(() => {
    // The scroll container mounts with the table: read it once it is there.
     
    setScroller(tableRef.current?.parentElement ?? null)
  }, [phone])
  // Whether the table has more to either side (pinFirst's edges).
  const [edges, setEdges] = React.useState({ start: false, end: false })
  React.useEffect(() => {
    const scroller = tableRef.current?.parentElement
    if (!pinFirst || !scroller) return
    const measure = () => {
      const start = scroller.scrollLeft > 0
      const end = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1
      setEdges((old) => (old.start === start && old.end === end ? old : { start, end }))
    }
    measure()
    scroller.addEventListener("scroll", measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    if (tableRef.current) observer.observe(tableRef.current)
    return () => {
      scroller.removeEventListener("scroll", measure)
      observer.disconnect()
    }
  }, [pinFirst])
  const columnsButton = React.useRef<HTMLButtonElement>(null)
  const cols = React.useRef(new Map<string, HTMLTableColElement>())
  const heads = React.useRef(new Map<string, HTMLTableCellElement>())
  const buttons = React.useRef(new Map<string, HTMLButtonElement>())
  const filterInputs = React.useRef(new Map<string, HTMLInputElement>())
  // Where focus goes when the header menu closes.
  const afterMenu = React.useRef<"header" | "filter" | "columns">("header")
  const suppressClick = React.useRef(false)
  // A header drag's window listeners, let go if the table leaves mid drag.
  const stopDrag = React.useRef<(() => void) | null>(null)
  React.useEffect(() => () => stopDrag.current?.(), [])

  const filter = filterColumn ? table.getColumn(filterColumn) : undefined
  const rows = table.getRowModel().rows
  // The shown rows in their groups: listed groups first, in their order,
  // then any other group as its rows meet it. Groups with no rows drop out.
  const sections = React.useMemo(() => {
    if (!groupBy) return null
    const byGroup = new Map<string, Row<DataTableFeatures, TData>[]>()
    for (const group of groups ?? []) byGroup.set(group.id, [])
    for (const row of rows) {
      const groupId = groupBy(row.original)
      const list = byGroup.get(groupId)
      if (list) list.push(row)
      else byGroup.set(groupId, [row])
    }
    return [...byGroup].flatMap(([groupId, groupRows]) =>
      groupRows.length
        ? [{ group: groups?.find((each) => each.id === groupId) ?? { id: groupId, label: groupId }, rows: groupRows }]
        : []
    )
  }, [groupBy, groups, rows])
  const allFolded = !!sections && sections.length > 0 && sections.every(({ group }) => !open.includes(group.id))
  const headerHidden = hideHeaderWhenFolded && allFolded
  const leaves = table.getVisibleLeafColumns()
  const movable = leaves.filter((column) => !isFixed(column))
  const width = (columnId: string) => widths[columnId] ?? measured[columnId]
  // What stands in the rows' place: the failure, else the bars while the
  // first rows load, else empty when there are none.
  const failed = error != null && error !== false && error !== ""
  const waiting = loading && !failed && data.length === 0
  const bare = failed || !rows.length
  // Fixed layout once every shown column has a width; until then the
  // browser lays the table out and the missing widths are measured.
  const fixed = loaded && leaves.every((column) => width(column.id) !== undefined)
  const total = leaves.reduce((sum, column) => sum + (width(column.id) ?? 0), 0)

  // The stored layout, before the first paint.
  React.useLayoutEffect(() => {
    if (id) {
      const stored = readStored(id)
      // Storage is read before the first paint, so the stored layout never flashes.
      // A new id starts from the defaults: nothing carries over from the last one.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWidths(stored.widths ?? {})
      setColumnOrder(Array.isArray(stored.order) ? stored.order : [])
      setColumnVisibility(stored.hidden ?? hiddenAtFirst)
    }
    setLoaded(true)
  }, [id, hiddenAtFirst])

  // Measures the shown columns that have no width yet.
  const missing = loaded ? leaves.filter((column) => width(column.id) === undefined).map((column) => column.id) : []
  const missingKey = missing.join(" ")
  const firstDataId = leaves.find((column) => !isFixed(column))?.id
  React.useLayoutEffect(() => {
    // Bars say nothing about the columns, so widths wait for the rows.
    if (!missingKey || phone || waiting) return
    const next: Record<string, number> = {}
    // A table that fits its frame keeps the widths it was laid out at, to
    // the fraction, so its columns add up to the frame and it never scrolls
    // sideways. One wider than its frame rounds each width up instead: a
    // fraction short would cut the text with an ellipsis.
    const tableElement = tableRef.current
    const frame = tableElement?.parentElement
    // Inside a scaled box (a preview stage) the box's measures shrink with
    // it; widths are set in the table's own pixels, so the scale comes out.
    const scale = tableElement && tableElement.offsetWidth ? tableElement.getBoundingClientRect().width / tableElement.offsetWidth : 1
    const fits = !!tableElement && !!frame && tableElement.getBoundingClientRect().width / scale <= frame.clientWidth
    // evenColumns: the frame less the fixed columns, shared by the data columns.
    const dataColumns = leaves.filter((column) => !isFixed(column))
    const fixedRoom = leaves.filter(isFixed).reduce((sum, column) => sum + (heads.current.get(column.id)?.getBoundingClientRect().width ?? 0) / scale, 0)
    const share = evenColumns && frame && dataColumns.length ? Math.floor((frame.clientWidth - fixedRoom) / dataColumns.length) : undefined
    for (const columnId of missingKey.split(" ")) {
      const head = heads.current.get(columnId)
      const column = table.getColumn(columnId)
      if (!head || !column) continue
      const exact = head.getBoundingClientRect().width / scale
      const natural = fits ? exact : Math.ceil(exact)
      // Fixed columns (selection, actions) keep their natural width.
      // With pinFirst the pinned data column keeps to pinnedMax, so it never
      // takes half the frame; its text ends in an ellipsis.
      const capped = pinFirst && columnId === firstDataId ? Math.min(natural, pinnedMax) : natural
      next[columnId] = isFixed(column) ? natural : Math.max(minWidth, share ?? capped)
    }
    // Measured from the layout, before paint: the documented use of a layout effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMeasured((old) => ({ ...old, ...next }))
  }, [missingKey, table, phone, waiting, pinFirst, firstDataId, evenColumns, leaves])

  // When the frame's width changes (a docked aside dragged, the window
  // resized), measured widths are laid out again, so the columns share the
  // new room. Widths people set are kept.
  React.useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    let last = frame.clientWidth
    const observer = new ResizeObserver(() => {
      const now = frame.clientWidth
      if (Math.abs(now - last) < 1) return
      last = now
      setMeasured({})
    })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  // Widths measured before the web font arrived are too narrow: measure
  // again once it has. Widths people set are kept.
  React.useEffect(() => {
    let live = true
    document.fonts?.ready.then(() => {
      if (live) setMeasured({})
    })
    return () => {
      live = false
    }
  }, [])

  React.useEffect(() => {
    if (id && loaded) writeStored(id, { widths, order: columnOrder, hidden: columnVisibility })
  }, [id, loaded, widths, columnOrder, columnVisibility])

  // A filter field opened from a header menu takes focus.
  React.useEffect(() => {
    if (!focusFilter) return
    const frame = requestAnimationFrame(() => {
      filterInputs.current.get(focusFilter)?.focus()
      setFocusFilter(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [focusFilter])

  function setWidth(columnId: string, next: number) {
    setWidths((old) => ({ ...old, [columnId]: Math.max(minWidth, Math.ceil(next)) }))
  }

  // Fits a column to its widest content on this page: for one synchronous
  // layout the table is laid out at its natural size, then put back.
  function fit(columnId: string) {
    const element = tableRef.current
    const col = cols.current.get(columnId)
    const head = heads.current.get(columnId)
    if (!element || !col || !head) return
    const before = { layout: element.style.tableLayout, width: element.style.width, col: col.style.width }
    element.style.tableLayout = "auto"
    element.style.width = "max-content"
    col.style.width = ""
    const natural = head.getBoundingClientRect().width
    element.style.tableLayout = before.layout
    element.style.width = before.width
    col.style.width = before.col
    setWidth(columnId, natural)
  }

  function startResize(event: React.PointerEvent<HTMLElement>, columnId: string) {
    if (event.button !== 0) return
    event.preventDefault()
    const handle = event.currentTarget
    handle.setPointerCapture(event.pointerId)
    const startX = event.clientX
    const startWidth = width(columnId) ?? heads.current.get(columnId)?.getBoundingClientRect().width ?? minWidth
    handle.dataset.dragging = ""
    // While held, the column and the table are sized on the page directly,
    // so the rows do not render again on every move; the width is kept once
    // the edge is let go.
    const col = cols.current.get(columnId)
    const element = tableRef.current
    const others = total - (width(columnId) ?? 0)
    let next: number | null = null
    const move = (moveEvent: PointerEvent) => {
      next = Math.max(minWidth, Math.ceil(startWidth + moveEvent.clientX - startX))
      if (col) col.style.width = `${next}px`
      if (element) element.style.width = `max(100%, ${others + next}px)`
    }
    const end = () => {
      delete handle.dataset.dragging
      handle.removeEventListener("pointermove", move)
      handle.removeEventListener("pointerup", end)
      handle.removeEventListener("pointercancel", end)
      if (next !== null) setWidth(columnId, next)
    }
    handle.addEventListener("pointermove", move)
    handle.addEventListener("pointerup", end)
    handle.addEventListener("pointercancel", end)
  }

  // Every column id in order: a stored order keeps the ids that still exist,
  // and columns added since it was stored follow at the end, as they show.
  function fullOrder() {
    const all = table.getAllLeafColumns().map((column) => column.id)
    if (!columnOrder.length) return all
    const kept = columnOrder.filter((columnId) => all.includes(columnId))
    return [...kept, ...all.filter((columnId) => !kept.includes(columnId))]
  }

  // Header drag: past a few pixels the header follows the pointer, the
  // others make room and a marker shows where it lands.
  function startDrag(event: React.PointerEvent<HTMLButtonElement>, columnId: string) {
    if (event.button !== 0 || event.pointerType === "touch") return
    const from = movable.findIndex((column) => column.id === columnId)
    if (from < 0) return
    const edges: Edge[] = []
    for (const column of movable) {
      const rect = heads.current.get(column.id)?.getBoundingClientRect()
      if (!rect) return
      edges.push({ left: rect.left, right: rect.right, width: rect.width })
    }
    const own = edges[from]
    const frameLeft = frameRef.current?.getBoundingClientRect().left ?? 0
    const startX = event.clientX
    const head = heads.current.get(columnId)
    const isReduced = prefersReducedMotion(tableRef.current)
    let current: Drag | null = null
    const move = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX
      if (!current && Math.abs(dx) < dragSlop) return
      if (!current) {
        setMenu(null)
        setReduced(isReduced)
      }
      const centre = own.left + own.width / 2 + dx
      const target = edges.filter((edge, index) => index !== from && edge.left + edge.width / 2 < centre).length
      // The dragged header follows the pointer on the page directly; the
      // table renders again only when the place it would land changes.
      if (head && !isReduced) head.style.transform = `translateX(${dx}px)`
      const changed = !current || current.target !== target
      current = { id: columnId, dx, from, target, edges, frameLeft }
      if (changed) setDrag(current)
    }
    const stop = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", end)
      window.removeEventListener("pointercancel", end)
      if (stopDrag.current === stop) stopDrag.current = null
    }
    const end = () => {
      stop()
      if (!current) return
      // The click that follows a drag on the same header is not a click.
      // Released anywhere else no click comes, so the flag goes on the next
      // turn either way and the next header click is never lost.
      suppressClick.current = true
      setTimeout(() => {
        suppressClick.current = false
      })
      const { from: start, target } = current
      if (target !== start) {
        setColumnOrder(moveColumn(fullOrder(), columnId, movable[target].id, target > start))
      }
      setDrag(null)
    }
    stopDrag.current?.()
    stopDrag.current = stop
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", end)
    window.addEventListener("pointercancel", end)
  }

  // How far each header moves aside while another is dragged, and where
  // the drop marker sits, from the frame's left edge.
  function dragLayout() {
    if (!drag) return null
    const { from, target, edges } = drag
    const dragged = edges[from]
    const shifts = new Map<string, number>()
    if (!reduced) {
      movable.forEach((column, index) => {
        if (index > from && index <= target) shifts.set(column.id, -dragged.width)
        if (index >= target && index < from) shifts.set(column.id, dragged.width)
      })
    }
    let marker: number | null = null
    if (target !== from) {
      // The far edge of the slot it lands in, in the direction it travels.
      marker = (target > from ? edges[target].right : edges[target].left) - drag.frameLeft
    }
    return { shifts, marker }
  }
  const layout = dragLayout()

  function moveTo(columnId: string, place: "left" | "right" | "start" | "end") {
    const index = movable.findIndex((column) => column.id === columnId)
    const order = fullOrder()
    if (place === "left") setColumnOrder(moveColumn(order, columnId, movable[index - 1].id, false))
    if (place === "right") setColumnOrder(moveColumn(order, columnId, movable[index + 1].id, true))
    if (place === "start") setColumnOrder(moveColumn(order, columnId, movable[0].id, false))
    if (place === "end") setColumnOrder(moveColumn(order, columnId, movable[movable.length - 1].id, true))
  }

  function openFilter(columnId: string) {
    setFiltering((old) => (old.includes(columnId) ? old : [...old, columnId]))
    setFocusFilter(columnId)
  }

  // A column people hide lets go of its filter, so no rows stay hidden by a
  // field nobody can see. The toolbar's own filter column keeps its value:
  // its field stays in view.
  function hideColumn(columnId: string) {
    table.getColumn(columnId)?.toggleVisibility(false)
    if (columnId === filterColumn) return
    table.getColumn(columnId)?.setFilterValue(undefined)
    setFiltering((old) => old.filter((each) => each !== columnId))
  }

  function closeFilter(columnId: string) {
    table.getColumn(columnId)?.setFilterValue(undefined)
    setFiltering((old) => old.filter((each) => each !== columnId))
    buttons.current.get(columnId)?.focus()
  }

  const shownColumns = leaves.length + (fixed ? 1 : 0)

  // pinFirst: the leading fixed columns and the first data column stay put.
  const firstData = leaves.findIndex((column) => !isFixed(column))
  const pinnedCount = pinFirst && fixed && firstData >= 0 ? firstData + 1 : 0
  function pinned(index: number, head = false) {
    if (index >= pinnedCount) return {}
    const left = leaves.slice(0, index).reduce((sum, column) => sum + (width(column.id) ?? 0), 0)
    return {
      style: { left },
      className: cn(
        "sticky z-1 bg-(--ground-fill,var(--background))",
        !head && "[tr:hover>&]:bg-muted [tr[data-state=selected]>&]:bg-selected [tr[data-current]>&]:bg-selected",
        index === pinnedCount - 1 && edges.start && "shadow-pinned-edge"
      ),
    }
  }

  // A row below 768, when phoneRow is set: one Item.
  function phoneItem(row: Row<DataTableFeatures, TData>) {
    if (!phoneRow) return null
    const { media, title, description, end } = phoneRow(row.original)
    const current = currentRowId !== undefined && row.id === currentRowId
    return (
      <Item
        key={row.id}
        role="listitem"
        aria-current={current ? "true" : undefined}
        data-current={current ? "" : undefined}
        // text-start: a row that opens is a button, which would centre a
        // title long enough to wrap.
        className={cn("rounded-none border-0 border-t border-border px-4 text-start", current && "bg-selected")}
        render={onRowClick ? <button type="button" onClick={() => onRowClick(row.original)} /> : undefined}
      >
        {media && <ItemMedia>{media}</ItemMedia>}
        <ItemContent className="min-w-0">
          <ItemTitle>{title}</ItemTitle>
          {description && <ItemDescription className="tabular-nums">{description}</ItemDescription>}
        </ItemContent>
        {end && <ItemActions>{end}</ItemActions>}
      </Item>
    )
  }

  // The totals foot: fixed columns before the first data column stay empty;
  // the label spans from there up to the first column with a value.
  function renderTotals(lines: DataTableTotal[]) {
    const start = Math.max(0, leaves.findIndex((column) => !isFixed(column)))
    // pinFirst: the foot's pinned cells stay put with the columns above them,
    // in the sheet with the foot's tint laid over it.
    const pinnedFoot = (index: number) => {
      const pin = pinned(index, true)
      return pin.className ? { style: pin.style, className: cn(pin.className, "bg-linear-to-r from-muted/50 to-muted/50") } : {}
    }
    return (
      <TableFooter className={cn(pinHead && "sticky bottom-0 z-2 bg-(--ground-fill,var(--background)) [&>tr]:bg-muted/50")}>
        {lines.map((line, lineIndex) => {
          const values = line.values ?? {}
          const firstValue = leaves.findIndex((column, index) => index > start && column.id in values)
          const end = firstValue === -1 ? leaves.length : firstValue
          // Pinned, the label keeps to the pinned column, so it stays with it;
          // an empty cell takes the rest of its span.
          const labelEnd = pinnedCount > start ? Math.min(end, pinnedCount) : end
          return (
            <TableTotalRow key={lineIndex} kind={line.kind}>
              {leaves.slice(0, start).map((column, index) => (
                <TableCell
                  key={column.id}
                  aria-hidden="true"
                  style={pinnedFoot(index).style}
                  className={cn("px-3 first:pl-4", pinnedFoot(index).className)}
                />
              ))}
              <TableCell
                colSpan={labelEnd - start}
                style={pinnedFoot(start).style}
                className={cn(
                  "px-3 first:pl-4",
                  labelEnd === leaves.length && "pr-4",
                  labelEnd < end && "overflow-hidden text-ellipsis",
                  pinnedFoot(start).className
                )}
              >
                {line.label}
              </TableCell>
              {labelEnd < end && <TableCell aria-hidden="true" colSpan={end - labelEnd} className="p-0" />}
              {leaves.slice(end).map((column, index) => (
                <TableCell
                  key={column.id}
                  numeric
                  className={cn(
                    "px-3",
                    end + index === leaves.length - 1 && "pr-4",
                    column.columnDef.meta?.align === "end" && "text-right",
                    fixed && "overflow-hidden text-ellipsis"
                  )}
                >
                  {values[column.id]}
                </TableCell>
              ))}
              {fixed && <TableCell aria-hidden="true" className="p-0" />}
            </TableTotalRow>
          )
        })}
      </TableFooter>
    )
  }

  function renderRow(row: Row<DataTableFeatures, TData>, measuring = false) {
    const current = currentRowId !== undefined && row.id === currentRowId
    return (
      <TableRow
        key={row.id}
        aria-hidden={measuring || undefined}
        data-state={row.getIsSelected() ? "selected" : undefined}
        data-current={current ? "" : undefined}
        aria-current={current ? "true" : undefined}
        tabIndex={onRowClick ? 0 : undefined}
        className={cn(onRowClick && "cursor-pointer", current && "bg-selected", measuring && "collapse")}
        onClick={
          onRowClick
            ? (event) => {
                if ((event.target as Element).closest("button, a, input, [role=checkbox], [role=menuitem]")) return
                onRowClick(row.original)
              }
            : undefined
        }
        onKeyDown={
          onRowClick
            ? (event) => {
                if (event.key === "Enter" && event.target === event.currentTarget) {
                  event.preventDefault()
                  onRowClick(row.original)
                }
              }
            : undefined
        }
      >
        {row.getVisibleCells().map((cell, index, cells) => (
          <TableCell
            key={cell.id}
            emphasis={cell.column.columnDef.meta?.emphasis}
            numeric={cell.column.columnDef.meta?.numeric}
            style={pinned(index).style}
            className={cn(
              "px-3 first:pl-4",
              index === cells.length - 1 && "pr-4",
              cell.column.columnDef.meta?.align === "end" && "text-right",
              fixed && "overflow-hidden text-ellipsis",
              cell.column.columnDef.meta?.truncate && "max-w-0 w-full truncate",
              pinned(index).className
            )}
          >
            <table.FlexRender cell={cell} />
          </TableCell>
        ))}
        {fixed && <TableCell aria-hidden="true" className="p-0" />}
      </TableRow>
    )
  }

  // A group's head row, on the rows' grid: the fold button in the first
  // cell (it covers the row), the end content in groupEndColumn's cell.
  function renderGroupRow(group: DataTableGroup, isOpen: boolean, bodyId: string) {
    const endIndex = group.end != null && groupEndColumn ? leaves.findIndex((column) => column.id === groupEndColumn) : -1
    const endColumn = endIndex >= 0 ? leaves[endIndex] : undefined
    const before = endIndex > 0 ? endIndex : endIndex === 0 ? 1 : shownColumns
    return (
      <TableGroupRow
        open={isOpen}
        onOpenChange={() => toggleGroup(group.id)}
        label={group.label}
        detail={group.detail}
        span={endIndex === 0 ? shownColumns : before}
        controls={bodyId}
        // Pinned, the fold button sticks to the frame, and its cover stays
        // inside it: a click anywhere else on the row folds it too.
        onClick={
          pinnedCount > 0
            ? (event) => {
                if ((event.target as Element).closest("button, a, input, [role=checkbox], [role=menuitem]")) return
                toggleGroup(group.id)
              }
            : undefined
        }
        className={cn(
          "[&>td:first-child]:px-3 [&>td:first-child]:pl-4",
          pinnedCount > 0 && "cursor-pointer [&>td:first-child]:overflow-visible [&_[data-slot=table-group-toggle]]:sticky [&_[data-slot=table-group-toggle]]:left-4"
        )}
      >
        {endColumn && endIndex > 0 && (
          <>
            <TableCell
              numeric={endColumn.columnDef.meta?.numeric}
              className={cn(
                "px-3",
                endIndex === leaves.length - 1 && "pr-4",
                endColumn.columnDef.meta?.align === "end" && "text-right",
                fixed && "overflow-hidden text-ellipsis"
              )}
            >
              {group.end}
            </TableCell>
            {shownColumns - endIndex - 1 > 0 && <TableCell colSpan={shownColumns - endIndex - 1} className="p-0" />}
          </>
        )}
      </TableGroupRow>
    )
  }

  // A row on its way: a bar in each cell, at the end where the figures end;
  // a column of controls stays empty but for the selection's box.
  function renderBars(index: number) {
    return (
      <TableRow key={index} aria-hidden="true" data-slot="data-table-loading-row" className="hover:bg-transparent">
        {leaves.map((column, at) => (
          <TableCell key={column.id} className={cn("h-10 px-3 first:pl-4", at === leaves.length - 1 && "pr-4")}>
            {isFixed(column) ? (
              column.id === "select" && <Skeleton className="size-4" />
            ) : (
              <Skeleton
                className={cn(
                  "h-3",
                  barWidths[(index * 2 + at) % barWidths.length],
                  (column.columnDef.meta?.align === "end" || column.columnDef.meta?.numeric) && "ml-auto w-1/2"
                )}
              />
            )}
          </TableCell>
        ))}
        {fixed && <TableCell className="p-0" />}
      </TableRow>
    )
  }

  const failure = !failed ? null : error !== true ? (
    <div role="alert">{error}</div>
  ) : (
    <ErrorState role="alert" className="py-8">
      <ErrorStateHeader>
        <ErrorStateMedia>
          <TriangleAlertIcon />
        </ErrorStateMedia>
        <ErrorStateTitle>{labels.failed}</ErrorStateTitle>
        <ErrorStateDescription>{labels.failedLine}</ErrorStateDescription>
      </ErrorStateHeader>
      {onRetry && (
        <ErrorStateContent>
          <Button variant="outline" busy={loading} onClick={onRetry}>
            <RefreshCwIcon data-icon="inline-start" />
            {labels.retry}
          </Button>
        </ErrorStateContent>
      )}
    </ErrorState>
  )

  const menuColumnId = menu ?? menuLeaving
  const menuColumn = menuColumnId ? table.getColumn(menuColumnId) : undefined
  const shownFilters = filtering.filter((columnId) => leaves.some((column) => column.id === columnId))

  return (
    <LabelsContext.Provider value={labels}>
      <div data-slot="data-table" className={cn("flex flex-col gap-3", toolbar === "columns" && "gap-2.5", className)}>
        {toolbar === "columns" && (
          <div data-slot="data-table-controls" className="flex min-h-7 items-center justify-between gap-3">
            <DataTableColumnMenu table={table} triggerRef={columnsButton} secondary className={phoneRow && "max-md:hidden"} onHide={hideColumn} />
            {controls && <div className="flex min-w-0 items-center gap-2">{controls}</div>}
          </div>
        )}
        {toolbar === "default" && (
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
          <DataTableColumnMenu table={table} triggerRef={columnsButton} className={phoneRow && "max-md:hidden"} onHide={hideColumn} />
        </div>
        )}
        {(phone || unmeasured) && phoneRow && (
          <ItemGroup role="list" data-slot="data-table-list" className={cn("gap-0 overflow-hidden mx-(--frame-bleed,0px) rounded-(--frame-radius,var(--radius-xl)) ring-1 ring-(--frame-edge,var(--border)) [&>:first-child]:border-t-0", unmeasured && "md:hidden")}>
            {!bare && sections && sections.length > 0
              ? sections.map(({ group, rows: groupRows }, index) => {
                  const isOpen = open.includes(group.id)
                  const listId = `${tableId}-list-${index}`
                  return (
                    <React.Fragment key={group.id}>
                      <div role="listitem" data-slot="data-table-group-row" className="border-t border-border">
                        <button
                          type="button"
                          data-slot="table-group-toggle"
                          aria-expanded={isOpen}
                          aria-controls={listId}
                          onClick={() => toggleGroup(group.id)}
                          className="flex min-h-10 w-full min-w-0 items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-accent"
                        >
                          <ChevronRightIcon
                            aria-hidden="true"
                            className={cn(
                              "size-4 shrink-0 text-muted-foreground transition-transform duration-quick ease-even motion-reduce:transition-none",
                              isOpen && "rotate-90"
                            )}
                          />
                          {/* The detail goes under the label, as an Item's line does. */}
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate font-medium">{group.label}</span>
                            {group.detail != null && <span className="truncate text-muted-foreground tabular-nums">{group.detail}</span>}
                          </span>
                          {group.end != null && <span className="ml-auto shrink-0 tabular-nums">{group.end}</span>}
                        </button>
                      </div>
                      <div id={listId} role="none" className="contents">
                        {isOpen && groupRows.map(phoneItem)}
                      </div>
                    </React.Fragment>
                  )
                })
              : !bare
                ? rows.map(phoneItem)
                : waiting
                  ? Array.from({ length: loadingRows }, (_, index) => (
                      <Item key={index} aria-hidden="true" className="rounded-none border-0 border-t border-border px-4">
                        <ItemContent className="min-w-0 gap-2 py-0.75">
                          <Skeleton className={cn("h-3", barWidths[index % barWidths.length])} />
                          <Skeleton className="h-3 w-2/5" />
                        </ItemContent>
                      </Item>
                    ))
                  : failed
                    ? failure
                    : empty}
          </ItemGroup>
        )}
        <div
          ref={frameRef}
          hidden={phone}
          // The table's own box takes the frame's corners, so a row's fill stays inside them.
          className={cn(
            "relative mx-(--frame-bleed,0px) rounded-(--frame-radius,var(--radius-xl)) ring-1 ring-(--frame-edge,var(--border)) [&>[data-slot=table-container]]:rounded-[inherit] [&>[data-slot=table-container]]:[scrollbar-width:none] [&>[data-slot=table-container]::-webkit-scrollbar]:hidden",
            pinHead && "[&>[data-slot=table-container]]:max-h-(--size-table-pinned) [&>[data-slot=table-container]]:overflow-y-auto",
            bare && "@container",
            "[&_tbody]:transition-opacity [&_tbody]:duration-quick [&_tbody]:ease-even",
            loading && !bare && "[&_tbody]:opacity-60",
            unmeasured && "max-md:hidden",
            bodyClassName
          )}
        >
          {/* The waveform scroll, outside the frame: on the right edge for rows
              (a table that scrolls inside its frame), on the bottom edge for
              columns. The browser's own scrollbar stays hidden. */}
          {scrollWave === "outside" ? (
            <>
              <ScrollEdge target={scroller} side="outside" edge="right" corner="var(--radius-xl)" className="absolute inset-y-0 left-full w-2.5" />
              <ScrollEdge target={scroller} side="outside" axis="x" edge="bottom" corner="var(--radius-xl)" className="absolute inset-x-0 top-full h-2.5" />
            </>
          ) : (
            <>
              <ScrollEdge target={scroller} side="inside" edge="right" corner="var(--radius-xl)" className="absolute inset-y-0 right-0 z-3 w-1.5" />
              <ScrollEdge target={scroller} side="inside" axis="x" edge="bottom" corner="var(--radius-xl)" className="absolute inset-x-0 bottom-0 z-3 h-1.5" />
            </>
          )}
          {pinnedCount > 0 && edges.end && (
            <div
              aria-hidden="true"
              data-slot="data-table-edge"
              className="pointer-events-none absolute inset-y-0 right-0 z-3 w-10 rounded-r-xl bg-linear-to-l from-sheet to-transparent"
            />
          )}
          <Table
            ref={tableRef}
            aria-busy={loading || undefined}
            style={fixed ? { tableLayout: "fixed", width: `max(100%, ${total}px)` } : undefined}
          >
            {fixed && (
              <colgroup>
                {leaves.map((column) => (
                  <col
                    key={column.id}
                    ref={(element) => {
                      if (element) cols.current.set(column.id, element)
                      else cols.current.delete(column.id)
                    }}
                    style={{ width: width(column.id) }}
                  />
                ))}
                {/* Takes up the room the columns leave. */}
                <col />
              </colgroup>
            )}
            <TableHeader
              aria-hidden={headerHidden || undefined}
              data-folded={headerHidden ? "" : undefined}
              className={cn(headerHidden && "collapse [&_tr]:border-0", pinHead && "sticky top-0 z-2 bg-(--ground-fill,var(--background))")}
            >
              {table.getHeaderGroups().map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => {
                    const column = header.column
                    const sorted = column.getIsSorted()
                    const dragged = drag?.id === column.id
                    const shift = layout?.shifts.get(column.id) ?? 0
                    return (
                      <TableHead
                        key={header.id}
                        ref={(element) => {
                          if (element) heads.current.set(column.id, element)
                          else heads.current.delete(column.id)
                        }}
                        aria-sort={
                          column.getCanSort()
                            ? sorted === "asc"
                              ? "ascending"
                              : sorted === "desc"
                                ? "descending"
                                : "none"
                            : undefined
                        }
                        data-dragging={dragged ? "" : undefined}
                        style={{
                          ...pinned(header.index, true).style,
                          ...(dragged && !reduced
                            ? { transform: `translateX(${drag.dx}px)` }
                            : shift
                              ? { transform: `translateX(${shift}px)` }
                              : {}),
                        }}
                        className={cn(
                          "relative px-3 first:pl-4",
                          header.index === group.headers.length - 1 && "pr-4",
                          fixed && "overflow-hidden",
                          // The others make room on the move duration; the
                          // dragged header rides on top in the selected fill.
                          drag && !dragged && "transition-transform duration-move ease-drum",
                          dragged && "z-10 bg-selected",
                          dragged && !reduced && "rounded-md",
                          pinned(header.index, true).className
                        )}
                      >
                        {header.isPlaceholder ? null : isFixed(column) ? (
                          <table.FlexRender header={header} />
                        ) : (
                          <DataTableHeaderButton
                            column={column}
                            headerIcons={headerIcons}
                            open={menu === column.id}
                            buttonRef={(element) => {
                              if (element) buttons.current.set(column.id, element)
                              else buttons.current.delete(column.id)
                            }}
                            onPointerDown={(event) => startDrag(event, column.id)}
                            onClick={() => {
                              if (suppressClick.current) {
                                suppressClick.current = false
                                return
                              }
                              afterMenu.current = "header"
                              setMenuLeaving(column.id)
                              setMenu((open) => (open === column.id ? null : column.id))
                            }}
                          />
                        )}
                        {fixed && !isFixed(column) && (
                          <DataTableResizeEdge
                            name={columnName(column)}
                            width={width(column.id) ?? minWidth}
                            onPointerDown={(event) => startResize(event, column.id)}
                            onFit={() => fit(column.id)}
                            onStep={(delta) => setWidth(column.id, (width(column.id) ?? minWidth) + delta)}
                          />
                        )}
                      </TableHead>
                    )
                  })}
                  {fixed && <TableHead aria-hidden="true" className="p-0" />}
                </TableRow>
              ))}
              {shownFilters.length > 0 && (
                <TableRow>
                  {leaves.map((column, index) => (
                    <TableHead
                      key={column.id}
                      style={pinned(index, true).style}
                      className={cn("h-9 px-3 py-0 first:pl-4", pinned(index, true).className)}
                    >
                      {shownFilters.includes(column.id) && (
                        <DataTableColumnFilter
                          name={columnName(column)}
                          value={String(column.getFilterValue() ?? "")}
                          inputRef={(element) => {
                            if (element) filterInputs.current.set(column.id, element)
                            else filterInputs.current.delete(column.id)
                          }}
                          onChange={(value) => {
                            column.setFilterValue(value || undefined)
                            table.setPageIndex(0)
                          }}
                          onRemove={() => closeFilter(column.id)}
                        />
                      )}
                    </TableHead>
                  ))}
                  {fixed && <TableHead aria-hidden="true" className="p-0" />}
                </TableRow>
              )}
            </TableHeader>
            {!bare && sections && sections.length > 0 ? (
              sections.map(({ group, rows: groupRows }, index) => {
                const isOpen = open.includes(group.id)
                const bodyId = `${tableId}-group-${index}`
                return (
                  <TableBody
                    key={group.id}
                    id={bodyId}
                    data-slot="data-table-group"
                    data-state={isOpen ? "open" : "closed"}
                    // Lines run on between groups; only the last row of the table has none.
                    className={cn(index < sections.length - 1 && "[&_tr:last-child]:border-b")}
                  >
                    {renderGroupRow(group, isOpen, bodyId)}
                    {isOpen
                      ? groupRows.map((row) => renderRow(row))
                      : // While widths are measured, a folded group's rows are laid out
                        // collapsed: they set the column widths but take no room.
                        !fixed && groupRows.map((row) => renderRow(row, true))}
                  </TableBody>
                )
              })
            ) : (
              <TableBody>
                {!bare ? (
                  rows.map((row) => renderRow(row))
                ) : waiting ? (
                  Array.from({ length: loadingRows }, (_, index) => renderBars(index))
                ) : (
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={shownColumns} className="p-0 whitespace-normal">
                      {/* As wide as the frame and pinned to its start, so a table wider than a phone keeps its empty state in view. */}
                      <div className="sticky left-0 w-[100cqw]">{failed ? failure : empty}</div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            )}
            {totals && totals.length > 0 && !bare && renderTotals(totals)}
          </Table>
          {layout?.marker != null && (
            <span
              aria-hidden="true"
              data-slot="data-table-drop-marker"
              className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 rounded-full bg-foreground"
              style={{ left: layout.marker }}
            />
          )}
        </div>
        {/* With no rows to page through its place is kept, so nothing moves when they land. */}
        {paged && <DataTablePagination table={table} className={waiting || failed ? "invisible" : undefined} />}
        <span role="status" className="sr-only">
          {loading ? labels.loading : ""}
        </span>
      </div>
      {menuColumn && (
        <DropdownMenu
          open={menu !== null}
          onOpenChange={(open) => {
            if (!open) setMenu(null)
          }}
          onOpenChangeComplete={(open) => {
            if (!open) setMenuLeaving(null)
          }}
        >
          <DataTableHeaderMenu
            column={menuColumn}
            index={movable.findIndex((column) => column.id === menuColumn.id)}
            count={movable.length}
            canHide={movable.length > 1}
            anchor={() => buttons.current.get(menuColumn.id) ?? null}
            finalFocus={() =>
              afterMenu.current === "filter"
                ? false
                : afterMenu.current === "columns"
                  ? columnsButton.current
                  : (buttons.current.get(menuColumn.id) ?? null)
            }
            onFilter={() => {
              afterMenu.current = "filter"
              openFilter(menuColumn.id)
            }}
            onMove={(place) => {
              afterMenu.current = "header"
              moveTo(menuColumn.id, place)
            }}
            onHide={() => {
              afterMenu.current = "columns"
              hideColumn(menuColumn.id)
            }}
          />
        </DropdownMenu>
      )}
    </LabelsContext.Provider>
  )
}

// The header itself: a button with the kind icon (headerIcons), the name, a
// dot on its corner while the column is filtered and an arrow while it is
// sorted. The arrow's room is kept while unsorted, so sorting never cuts the
// name; end aligned columns keep it before the name, so the name lines up
// with the numbers under it.
function DataTableHeaderButton<TData extends object>({
  column,
  headerIcons,
  open,
  buttonRef,
  onPointerDown,
  onClick,
}: {
  column: DataTableColumn<TData>
  headerIcons: boolean
  open: boolean
  buttonRef: React.Ref<HTMLButtonElement>
  onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => void
  onClick: () => void
}) {
  const meta = column.columnDef.meta
  const sorted = column.getIsSorted()
  const KindIcon = headerIcons && meta?.kind ? kindIcons[meta.kind] : null
  const SortIcon = sorted === "desc" ? ArrowDownIcon : ArrowUpIcon
  const end = meta?.align === "end"
  const labels = React.useContext(LabelsContext)
  const name = columnName(column)
  const arrow = column.getCanSort() ? <SortIcon className={cn(!sorted && "invisible")} /> : null
  return (
    <div className={cn("flex", end && "justify-end")}>
      <Button
        ref={buttonRef}
        variant="ghost"
        size="sm"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={column.getIsFiltered() ? fill(labels.filtered, { name }) : name}
        data-popup-open={open ? "" : undefined}
        onPointerDown={onPointerDown}
        onClick={onClick}
        className="-mx-2 max-w-[calc(100%+--spacing(4))] min-w-0 font-medium data-popup-open:bg-selected"
      >
        {end && arrow}
        {KindIcon && <KindIcon className="text-muted-foreground" />}
        <span className="relative flex min-w-0">
          <span className="truncate">{name}</span>
          {column.getIsFiltered() && (
            <span
              aria-hidden="true"
              data-slot="data-table-filter-dot"
              className="absolute top-0 -right-1.25 size-1 rounded-full bg-foreground"
            />
          )}
        </span>
        {!end && arrow}
      </Button>
    </div>
  )
}

// The resize edge on a header's end: drag it, double click to fit the
// content, or focus it and use the arrow keys (8px a press) and Enter to fit.
function DataTableResizeEdge({
  name,
  width,
  onPointerDown,
  onFit,
  onStep,
}: {
  name: string
  width: number
  onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void
  onFit: () => void
  onStep: (delta: number) => void
}) {
  const labels = React.useContext(LabelsContext)
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={fill(labels.resize, { name })}
      aria-valuenow={Math.round(width)}
      aria-valuemin={minWidth}
      tabIndex={0}
      data-slot="data-table-resize"
      onPointerDown={onPointerDown}
      onDoubleClick={onFit}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          onStep(event.key === "ArrowLeft" ? -keyStep : keyStep)
        }
        // Enter fits the column to its content, as a double click does.
        if (event.key === "Enter") {
          event.preventDefault()
          onFit()
        }
      }}
      className="group/resize absolute inset-y-0 right-0 z-10 flex w-2 cursor-col-resize touch-none justify-center outline-none"
    >
      {/* A hairline on hover, the 2px text colour line while held or focused. */}
      <span className="h-full w-px bg-transparent transition-colors duration-quick group-hover/resize:bg-border group-focus-visible/resize:w-0.5 group-focus-visible/resize:bg-foreground group-data-dragging/resize:w-0.5 group-data-dragging/resize:bg-foreground" />
    </div>
  )
}

// The small filter field under a header: typing filters that column; Esc
// or the clear button removes it.
function DataTableColumnFilter({
  name,
  value,
  inputRef,
  onChange,
  onRemove,
}: {
  name: string
  value: string
  inputRef: React.Ref<HTMLInputElement>
  onChange: (value: string) => void
  onRemove: () => void
}) {
  const labels = React.useContext(LabelsContext)
  return (
    <InputGroup className="h-6 font-normal">
      <InputGroupAddon className="py-0">
        <FilterLinesIcon className="size-3.5" />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        aria-label={fill(labels.filterNamed, { name })}
        placeholder={labels.filter}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault()
            onRemove()
          }
        }}
        className="h-6 text-sm"
      />
      <InputGroupAddon align="inline-end" className="py-0">
        <InputGroupButton size="icon-xs" aria-label={fill(labels.removeFilter, { name })} onClick={onRemove}>
          <XIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

// The header menu, in four groups: sort, filter, move, hide.
function DataTableHeaderMenu<TData extends object>({
  column,
  index,
  count,
  canHide,
  anchor,
  finalFocus,
  onFilter,
  onMove,
  onHide,
}: {
  column: DataTableColumn<TData>
  index: number
  count: number
  canHide: boolean
  anchor: () => Element | null
  finalFocus: () => HTMLElement | false | null
  onFilter: () => void
  onMove: (place: "left" | "right" | "start" | "end") => void
  onHide: () => void
}) {
  const labels = React.useContext(LabelsContext)
  const sorted = column.getIsSorted() || "none"
  const canSort = column.getCanSort()
  const sorts = [
    { value: "asc", label: labels.ascending, Icon: ArrowUpIcon },
    { value: "desc", label: labels.descending, Icon: ArrowDownIcon },
    { value: "none", label: labels.noSorting, Icon: ChevronsUpDownIcon },
  ] as const
  return (
    <DropdownMenuContent anchor={anchor} finalFocus={finalFocus} align="start" className="w-52">
      <DropdownMenuRadioGroup
        value={sorted}
        onValueChange={(value) => {
          if (value === "asc") column.toggleSorting(false)
          else if (value === "desc") column.toggleSorting(true)
          else column.clearSorting()
        }}
      >
        {sorts.map(({ value, label, Icon }) => (
          <DropdownMenuRadioItem key={value} value={value} disabled={!canSort} closeOnClick>
            <Icon />
            {label}
            {sorted === value && <CheckIcon className="ml-auto text-foreground!" />}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem disabled={!column.getCanFilter()} onClick={onFilter}>
          <FilterLinesIcon />
          {labels.filterColumn}
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem disabled={index >= count - 1} onClick={() => onMove("right")}>
          <ArrowRightIcon />
          {labels.moveRight}
        </DropdownMenuItem>
        <DropdownMenuItem disabled={index <= 0} onClick={() => onMove("left")}>
          <ArrowLeftIcon />
          {labels.moveLeft}
        </DropdownMenuItem>
        <DropdownMenuItem disabled={index >= count - 1} onClick={() => onMove("end")}>
          <ArrowRightToLineIcon />
          {labels.moveToEnd}
        </DropdownMenuItem>
        <DropdownMenuItem disabled={index <= 0} onClick={() => onMove("start")}>
          <ArrowLeftToLineIcon />
          {labels.moveToStart}
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem disabled={!column.getCanHide() || !canHide} onClick={onHide}>
          <EyeOffIcon />
          {labels.hideColumn}
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  )
}

export { DataTable, createDataTableColumns, dataTableFeatures, dataTableLabels, dataTableSelectColumn }
export type { DataTableFeatures, DataTableGroup, DataTableKind, DataTableLabels, DataTableTotal }

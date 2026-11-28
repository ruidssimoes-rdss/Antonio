"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronRightIcon, FileIcon, FolderIcon, FolderOpenIcon, type IconComponent } from "@/components/icons"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"

// Tree View: nested rows on the ARIA tree pattern, each folder a Collapsible.
// One row is in the Tab order at a time. Up and Down move between visible
// rows, Right opens a folder or steps into it, Left closes it or steps out
// to the parent, Home and End go to the first and last row, Enter and Space
// pick a row (and open or close a folder). Clicking does the same.

type TreeNode = {
  id: string
  name: string
  icon?: IconComponent
  children?: TreeNode[]
}

type Visible = { node: TreeNode; parent: string | null }

// The rows that show now, in order, with their parent.
function visibleRows(nodes: TreeNode[], expanded: Set<string>, parent: string | null = null): Visible[] {
  return nodes.flatMap((node) => [
    { node, parent },
    ...(node.children && expanded.has(node.id) ? visibleRows(node.children, expanded, node.id) : []),
  ])
}

type TreeContext = {
  expanded: Set<string>
  selected: string | null
  focused: string | null
  toggle: (id: string) => void
  select: (node: TreeNode) => void
  setFocused: (id: string) => void
  onKey: (event: React.KeyboardEvent, node: TreeNode) => void
  register: (id: string, element: HTMLLIElement | null) => void
}

const TreeContext = React.createContext<TreeContext | null>(null)

function useTree() {
  const context = React.useContext(TreeContext)
  if (!context) throw new Error("TreeView rows must sit inside TreeView.")
  return context
}

function TreeView({
  items,
  defaultExpanded = [],
  defaultSelected = null,
  onSelect,
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "onSelect"> & {
  items: TreeNode[]
  defaultExpanded?: string[]
  defaultSelected?: string | null
  onSelect?: (node: TreeNode) => void
}) {
  const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded))
  const [selected, setSelected] = React.useState(defaultSelected)
  const [focused, setFocused] = React.useState<string | null>(null)
  const elements = React.useRef(new Map<string, HTMLLIElement>())

  // The row in the Tab order: the one last focused, else the picked one,
  // else the first.
  const tabStop = focused ?? selected ?? items[0]?.id ?? null

  const toggle = React.useCallback((id: string) => {
    setExpanded((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const select = React.useCallback(
    (node: TreeNode) => {
      setSelected(node.id)
      onSelect?.(node)
    },
    [onSelect]
  )

  const move = React.useCallback((id: string | undefined) => {
    if (!id) return
    setFocused(id)
    elements.current.get(id)?.focus()
  }, [])

  const onKey = React.useCallback(
    (event: React.KeyboardEvent, node: TreeNode) => {
      const rows = visibleRows(items, expanded)
      const index = rows.findIndex((row) => row.node.id === node.id)
      const isFolder = Boolean(node.children)
      const open = expanded.has(node.id)
      let handled = true
      switch (event.key) {
        case "ArrowDown":
          move(rows[index + 1]?.node.id)
          break
        case "ArrowUp":
          move(rows[index - 1]?.node.id)
          break
        case "Home":
          move(rows[0]?.node.id)
          break
        case "End":
          move(rows[rows.length - 1]?.node.id)
          break
        case "ArrowRight":
          if (isFolder && !open) toggle(node.id)
          else if (isFolder) move(node.children?.[0]?.id)
          break
        case "ArrowLeft":
          if (isFolder && open) toggle(node.id)
          else move(rows[index]?.parent ?? undefined)
          break
        case "Enter":
        case " ":
          select(node)
          if (isFolder) toggle(node.id)
          break
        default:
          handled = false
      }
      if (handled) {
        event.preventDefault()
        event.stopPropagation()
      }
    },
    [items, expanded, move, toggle, select]
  )

  const register = React.useCallback((id: string, element: HTMLLIElement | null) => {
    if (element) elements.current.set(id, element)
    else elements.current.delete(id)
  }, [])

  const context = React.useMemo<TreeContext>(
    () => ({ expanded, selected, focused: tabStop, toggle, select, setFocused, onKey, register }),
    [expanded, selected, tabStop, toggle, select, onKey, register]
  )

  // Hover is António's fluid hover down every visible row, nested ones too.
  const hover = useFluidHover<HTMLUListElement>({ rows: "[data-slot=tree-view-row]" })

  return (
    <TreeContext.Provider value={context}>
      <ul
        ref={hover}
        data-slot="tree-view"
        role="tree"
        className={cn("relative flex flex-col gap-px text-sm", className)}
        {...props}
      >
        <li aria-hidden="true" role="none" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
        {items.map((node, index) => (
          <TreeRow key={node.id} node={node} level={1} position={index + 1} size={items.length} />
        ))}
      </ul>
    </TreeContext.Provider>
  )
}

function TreeRow({ node, level, position, size }: { node: TreeNode; level: number; position: number; size: number }) {
  const tree = useTree()
  const isFolder = Boolean(node.children)
  const open = tree.expanded.has(node.id)
  const isSelected = tree.selected === node.id
  const Icon = node.icon ?? (isFolder ? (open ? FolderOpenIcon : FolderIcon) : FileIcon)

  return (
    <li
      ref={(element) => tree.register(node.id, element)}
      role="treeitem"
      aria-level={level}
      aria-posinset={position}
      aria-setsize={size}
      aria-expanded={isFolder ? open : undefined}
      aria-selected={isSelected}
      tabIndex={tree.focused === node.id ? 0 : -1}
      onFocus={(event) => {
        if (event.target === event.currentTarget) tree.setFocused(node.id)
      }}
      onKeyDown={(event) => tree.onKey(event, node)}
      className="outline-none [&:focus-visible>[data-slot=tree-view-row]]:outline-[1.5px] [&:focus-visible>[data-slot=tree-view-row]]:outline-offset-1 [&:focus-visible>[data-slot=tree-view-row]]:outline-ring [&:focus-visible>[data-slot=tree-view-row]]:outline-solid"
    >
      <div
        data-slot="tree-view-row"
        data-selected={isSelected || undefined}
        onClick={(event) => {
          event.stopPropagation()
          tree.select(node)
          if (isFolder) tree.toggle(node.id)
          tree.setFocused(node.id)
        }}
        style={{ paddingInlineStart: `calc(var(--spacing) * ${2 + (level - 1) * 5})` }}
        className="relative flex h-7 cursor-default items-center gap-1.5 rounded-md pr-2 text-foreground transition-colors duration-quick select-none data-selected:bg-selected"
      >
        {isFolder ? (
          <ChevronRightIcon
            aria-hidden="true"
            className={cn(
              "size-3.5 shrink-0 text-muted-foreground transition-transform duration-quick ease-even motion-reduce:transition-none",
              open && "rotate-90"
            )}
          />
        ) : (
          <span aria-hidden="true" className="size-3.5 shrink-0" />
        )}
        <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate">{node.name}</span>
      </div>
      {isFolder && (
        <Collapsible open={open}>
          <CollapsibleContent render={<ul role="group" className="flex flex-col gap-px pt-px" />}>
            {node.children?.map((child, index) => (
              <TreeRow
                key={child.id}
                node={child}
                level={level + 1}
                position={index + 1}
                size={node.children?.length ?? 0}
              />
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}
    </li>
  )
}

export { TreeView }
export type { TreeNode }

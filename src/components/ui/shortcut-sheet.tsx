"use client"

import * as React from "react"
import { cn } from "cn"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { SearchInput } from "@/components/ui/search-input"

// Shortcut Sheet: every keyboard shortcut in the app, on one dialog that
// opens on ? (Shift and /) from anywhere outside a field. A filter field at
// the top narrows the list as you type, by name or by key. Groups (Global,
// Navigation, Table, Editing) sit in two columns from 640 up and one column
// on a phone, each under a 12 quiet heading. A row: what it does on the
// left in the text colour, its keys on the right as Kbd caps, 28 tall; a
// sequence (G then I) puts "then" in the quiet grey between its steps.
// The dialog is 640 wide, at most 80 percent of the screen tall, scrolling
// inside; it opens and closes like Dialog (150 in, 100 out).
// hotkey: the key that opens it, "?" by default; false leaves opening to
// the app (a Help menu row). Shortcuts are written as the app shows them
// (⌘, ⇧, Ctrl); the sheet does not translate between Mac and the rest.
// Caps sit on the secondary fill, a step above the dialog's paper, so they
// read in Night where the muted fill is the paper's own colour.

type Shortcut = {
  label: string
  // One step is a list of keys pressed together (["⌘", "K"]); a sequence is
  // a list of steps ([["G"], ["I"]]).
  keys: string[] | string[][]
}

type ShortcutGroup = { title: string; shortcuts: Shortcut[] }

const shortcutSheetLabels = {
  title: "Keyboard shortcuts",
  description: "Press ? anywhere to open this list.",
  filter: "Filter shortcuts",
  then: "then",
  none: "No shortcut matches",
}

function steps(keys: Shortcut["keys"]): string[][] {
  return Array.isArray(keys[0]) ? (keys as string[][]) : [keys as string[]]
}

function typing(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
}

function ShortcutKeys({ keys, then = shortcutSheetLabels.then, className }: { keys: Shortcut["keys"]; then?: string; className?: string }) {
  const list = steps(keys)
  return (
    <span data-slot="shortcut-keys" className={cn("inline-flex shrink-0 items-center gap-1.5", className)}>
      {list.map((step, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span className="text-xs text-muted-foreground">{then}</span>}
          <KbdGroup>
            {step.map((key) => (
              <Kbd key={key} className="bg-secondary">
                {key}
              </Kbd>
            ))}
          </KbdGroup>
        </React.Fragment>
      ))}
    </span>
  )
}

function ShortcutSheet({
  groups,
  open,
  defaultOpen = false,
  onOpenChange,
  hotkey = "?",
  labels: given,
  className,
}: {
  groups: ShortcutGroup[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  hotkey?: string | false
  labels?: Partial<typeof shortcutSheetLabels>
  className?: string
}) {
  const labels = { ...shortcutSheetLabels, ...given }
  const [inner, setInner] = React.useState(defaultOpen)
  const shown = open ?? inner
  const [query, setQuery] = React.useState("")

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next)
      onOpenChange?.(next)
      if (!next) setQuery("")
    },
    [open, onOpenChange]
  )

  React.useEffect(() => {
    if (!hotkey) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== hotkey || event.metaKey || event.ctrlKey || event.altKey || typing(event.target)) return
      event.preventDefault()
      setOpen(true)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [hotkey, setOpen])

  const needle = query.trim().toLowerCase()
  const filtered = groups
    .map((group) => ({
      ...group,
      shortcuts: group.shortcuts.filter(
        (shortcut) =>
          !needle ||
          shortcut.label.toLowerCase().includes(needle) ||
          group.title.toLowerCase().includes(needle) ||
          steps(shortcut.keys).flat().join(" ").toLowerCase().includes(needle)
      ),
    }))
    .filter((group) => group.shortcuts.length > 0)
  const total = groups.reduce((sum, group) => sum + group.shortcuts.length, 0)
  const matches = filtered.reduce((sum, group) => sum + group.shortcuts.length, 0)

  return (
    <Dialog open={shown} onOpenChange={setOpen}>
      <DialogContent
        data-slot="shortcut-sheet"
        className={cn("flex max-h-[80dvh] flex-col gap-4 sm:max-w-160", className)}
      >
        <DialogHeader className="gap-1 pe-8">
          <DialogTitle>{labels.title}</DialogTitle>
          <DialogDescription>{labels.description}</DialogDescription>
        </DialogHeader>
        <SearchInput
          className="w-full"
          aria-label={labels.filter}
          placeholder={labels.filter}
          value={query}
          onValueChange={setQuery}
          matches={needle ? matches : undefined}
          total={needle ? total : undefined}
        />
        <div className="-mx-4 min-h-0 flex-1 overflow-y-auto px-4">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">{labels.none}</p>
          ) : (
            <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {filtered.map((group) => (
                <section key={group.title} aria-label={group.title} className="flex min-w-0 flex-col">
                  <h3 className="flex h-6 items-center text-xs text-muted-foreground">{group.title}</h3>
                  <ul className="flex flex-col">
                    {group.shortcuts.map((shortcut) => (
                      <li key={shortcut.label} className="flex h-(--size-row) min-w-0 items-center gap-3 text-sm">
                        <span className="min-w-0 flex-1 truncate text-foreground">{shortcut.label}</span>
                        <ShortcutKeys keys={shortcut.keys} then={labels.then} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { ShortcutSheet, ShortcutKeys, shortcutSheetLabels }
export type { Shortcut, ShortcutGroup }

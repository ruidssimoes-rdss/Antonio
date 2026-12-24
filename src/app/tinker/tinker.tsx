"use client"

import { useEffect, useEffectEvent, useMemo, useReducer, useState, useSyncExternalStore } from "react"
import { useSearchParams } from "next/navigation"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { focus, iconButton } from "@/app/system/example"
import type { Place } from "@/app/system/places"
import { Tip } from "@/app/system/tip"
import { Tool } from "@/app/system/tools"
import type { CatalogueRow } from "@/catalogue"
import { BookOpenIcon, CheckIcon, PlusIcon, RefreshCwIcon, RotateCwIcon, type IconComponent } from "@/components/icons"
import { AppShellIcon, CodeIcon, FormFieldsIcon, MonitorWideIcon, RefreshCcwIcon, SaveIcon } from "@/components/site-icons"
import { Button } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"

import { codeOf, moodNames } from "./code"
import { Ask, Choice, Shelf, useFound, keyOf } from "./finder"
import { fresh, make, spotFor, swap } from "./make"
import { empty, find, insert, keep, keys, move, nudge, read, remove, step, update, where, type Board, type Mood, type Node, type Saved } from "./model"
import { Outline, Panel } from "./panel"
import { breaks, strays, type Break } from "./rules"
import { Stage } from "./stage"

// Tinker: pick a mood, click pieces from the Catalogue, and see how they
// look and behave together. Not a page builder: a few pieces side by side,
// the real ones, with only the settings António allows. A combination that
// breaks a rule is marked where it stands, with the change that fixes it.

const moodIcons: Record<Mood, IconComponent> = { app: AppShellIcon, form: FormFieldsIcon, reading: BookOpenIcon, site: MonitorWideIcon }
const moodKeys: Mood[] = ["app", "form", "reading", "site"]

const still = () => () => {}
const useSpot = (id: string) => useSyncExternalStore(still, () => document.getElementById(id), () => null)

// The board as it was left, with what the address brings (?add=piece/card).
function start(use: string | null): { past: Board[]; now: Board; next: Board[] } {
  const now = read<Board>(keys.board, empty)
  if (!use || !/^(piece|combination)\/[a-z-]+$/.test(use)) return { past: [], now, next: [] }
  return { past: [now], now: { ...now, rows: [...now.rows, ...make(use)] }, next: [] }
}

function Tinker({ groups, rows: catalogue }: { groups: Place[]; rows: CatalogueRow[] }) {
  const [history, dispatch] = useReducer(step, useSearchParams().get("add"), start)
  const [chosen, setChosen] = useState<string | null>(null)
  const [saved, setSaved] = useState<Saved[]>(() => read<Saved[]>(keys.saved, []))
  const [adding, setAdding] = useState(false)
  const { copied, copy } = useCopied()
  const bar = useSpot("site-tools")
  const side = useSpot("site-list")
  const board = history.now
  const { mood, rows } = board
  const things = useMemo(() => groups.flatMap((group) => group.things), [groups])
  const broken = useMemo(() => breaks(board), [board])
  const node = find(rows, chosen)

  useEffect(() => keep(keys.board, board), [board])
  useEffect(() => keep(keys.saved, saved), [saved])
  useEffect(() => {
    if (location.search) window.history.replaceState(window.history.state, "", location.pathname)
  }, [])

  const put = (next: Node[][], tag?: string) => dispatch({ type: "set", board: { ...board, rows: next }, tag })

  function add(use: string) {
    const made = make(use)
    const [[first]] = made
    setAdding(false)
    if (made.length === 1 && made[0].length === 1) put(insert(rows, first, spotFor(rows, first, chosen)))
    else put([...rows, ...made])
    setChosen(first.id)
  }
  function bring({ board: kept }: Saved) {
    const made = kept.rows.map((row) => row.map(fresh))
    dispatch({ type: "set", board: { mood: rows.length ? mood : kept.mood, rows: [...rows, ...made] } })
    setChosen(null)
    setAdding(false)
  }
  const drop = (id: string) => {
    put(remove(rows, id))
    setChosen(null)
  }
  const twice = (id: string) => {
    const at = where(rows, id)
    const own = find(rows, id)
    if (!at || !own) return
    const copy = fresh(own)
    const spot = spotFor(rows, copy, id)
    put(insert(rows, copy, own.rows ? { holder: at.holder, row: at.row + 1 } : spot))
    setChosen(copy.id)
  }
  const fix = (one: Break) => {
    put(one.rows)
    if (!find(one.rows, one.id)) setChosen(null)
  }

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target instanceof HTMLElement ? event.target : null
    if (event.defaultPrevented || target?.closest("input, textarea, [contenteditable], [role=menu], [role=listbox], [role=dialog]")) return
    const command = event.metaKey || event.ctrlKey
    if (command && event.key.toLowerCase() === "z") {
      event.preventDefault()
      dispatch({ type: event.shiftKey ? "redo" : "undo" })
    } else if (chosen && command && event.key.toLowerCase() === "d") {
      event.preventDefault()
      twice(chosen)
    } else if (chosen && (event.key === "Delete" || event.key === "Backspace")) {
      event.preventDefault()
      drop(chosen)
    } else if (chosen && event.altKey && event.key.startsWith("Arrow")) {
      event.preventDefault()
      put(nudge(rows, chosen, event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 1))
    } else if (event.key === "Escape") setChosen(null)
  })
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event)
    window.addEventListener("keydown", listen)
    return () => window.removeEventListener("keydown", listen)
  }, [])

  const setMood = (next: Mood) => dispatch({ type: "set", board: { ...board, mood: next } })
  const shelf = <Shelf groups={groups} rows={catalogue} saved={saved} onPick={add} onSaved={bring} onForget={(one) => setSaved(saved.filter((each) => each !== one))} />
  const tools = rows.length > 0 && (
    <>
      {moodKeys.map((key) => {
        const Icon = moodIcons[key]
        return (
          <Tool key={key} label={moodNames[key]} pressed={mood === key} onClick={() => setMood(key)}>
            <Icon />
          </Tool>
        )
      })}
      <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-border" />
      <Tool label="Undo" onClick={() => dispatch({ type: "undo" })}>
        <RefreshCcwIcon />
      </Tool>
      <Tool label="Redo" onClick={() => dispatch({ type: "redo" })}>
        <RotateCwIcon />
      </Tool>
      <Tool label={copied ? "Copied" : "Copy the code"} onClick={() => void copy(codeOf(board))}>
        {copied ? <CheckIcon /> : <CodeIcon />}
      </Tool>
      <Save board={board} broken={broken.length} saved={saved} onSave={(name) => setSaved([...saved.filter((each) => each.name !== name), { name, board }])} />
      <Tool
        label="Start again"
        onClick={() => {
          dispatch({ type: "set", board: { mood, rows: [] } })
          setChosen(null)
        }}
      >
        <RefreshCwIcon />
      </Tool>
    </>
  )
  const row = chosen ? where(rows, chosen) : null
  const lines = row?.holder ? (find(rows, row.holder)?.rows ?? []) : rows
  return (
    <>
      {bar && createPortal(tools, bar)}
      {side && createPortal(shelf, side)}
      <div className="flex min-h-[calc(100dvh-(--spacing(16.25)))] flex-col max-lg:mt-1.25 lg:-mt-0.75 lg:h-[calc(100dvh-(--spacing(14.25)))] lg:flex-row">
        {rows.length > 0 && <div className="flex h-14 shrink-0 items-center justify-between overflow-x-auto border-b border-border px-2 lg:hidden">{tools}</div>}
        <div className="relative min-h-[50dvh] min-w-0 flex-1 bg-background lg:overflow-y-auto">
          {rows.length > 0 ? (
            <Stage board={board} chosen={node ? chosen : null} broken={broken} onChoose={setChosen} onMove={(id, spot) => put(move(rows, id, spot))} onFix={fix} />
          ) : (
            <Start mood={mood} groups={groups} rows={catalogue} onMood={setMood} onPick={add} />
          )}
          {rows.length > 0 && (
            <Button size="icon-lg" aria-label="Add" className="fixed right-4 bottom-4 z-30 lg:hidden" onClick={() => setAdding(true)}>
              <PlusIcon />
            </Button>
          )}
        </div>
        {rows.length > 0 && (
          <aside aria-label="Settings" className="shrink-0 border-border bg-background max-lg:border-t max-lg:pb-20 lg:site-scroll lg:w-72 lg:border-l">
            {node && row ? (
              <Panel
                key={`${node.id}-${node.use}`}
                node={node}
                shared={lines[row.row].length > 1}
                things={things}
                onChange={(next, tag) => put(update(rows, node.id, () => next), tag)}
                onStep={(by) => put(nudge(rows, node.id, by))}
                onSwap={(use) => put(update(rows, node.id, () => swap(node, use)))}
                onCopy={() => twice(node.id)}
                onRemove={() => drop(node.id)}
              />
            ) : (
              <div className="p-2 pt-4">
                <h2 className="px-2 pb-2 site-sm font-strong">{moodNames[mood]}</h2>
                <Outline rows={rows} things={things} broken={broken} onChoose={setChosen} />
              </div>
            )}
          </aside>
        )}
      </div>
      <Sheet open={adding} onOpenChange={setAdding}>
        <SheetContent side="left" className="w-full gap-0 bg-background p-0 pt-12 lg:hidden">
          <SheetTitle className="sr-only">Add</SheetTitle>
          {shelf}
        </SheetContent>
      </Sheet>
    </>
  )
}

// Keeps what is on the page by a name, in this browser. Not while a rule is
// broken or a piece has gone off them: what is saved here is António.
function Save({ board, broken, saved, onSave }: { board: Board; broken: number; saved: Saved[]; onSave: (name: string) => void }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const off = strays(board).length
  const why = off ? `${off === 1 ? "One piece is" : `${off} pieces are`} not António. Put ${off === 1 ? "it" : "them"} back on the rules to save this.` : broken ? `${broken === 1 ? "One rule is" : `${broken} rules are`} broken. Fix ${broken === 1 ? "it" : "them"} first.` : ""
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tip label="Save">
        <PopoverTrigger aria-label="Save" className={cn(iconButton, "max-lg:size-11 max-lg:[&_svg]:size-5")}>
          <SaveIcon />
        </PopoverTrigger>
      </Tip>
      <PopoverContent align="end" className="w-64">
        {why ? (
          <p>{why}</p>
        ) : (
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (!name.trim()) return
              onSave(name.trim())
              setName("")
              setOpen(false)
            }}
          >
            <Field>
              <FieldLabel htmlFor="save-name">Name</FieldLabel>
              <Input id="save-name" value={name} onChange={(event) => setName(event.target.value)} />
            </Field>
            <Button type="submit" className="self-end">
              {saved.some((each) => each.name === name.trim()) ? "Replace" : "Save"}
            </Button>
          </form>
        )}
      </PopoverContent>
    </Popover>
  )
}

// An empty page: what is it for, and what is it.
function Start({ mood, groups, rows, onMood, onPick }: { mood: Mood; groups: Place[]; rows: CatalogueRow[]; onMood: (mood: Mood) => void; onPick: (use: string) => void }) {
  const [query, setQuery] = useState("")
  const things = useMemo(() => groups.flatMap((group) => group.things), [groups])
  const { options, rest } = useFound(query, things, rows)
  const shown = query.trim() ? [...options, ...rest.slice(0, 6).map((thing) => ({ thing, when: undefined }))] : things.filter(({ kind }) => kind === "combination").slice(0, 6).map((thing) => ({ thing, when: undefined }))
  return (
    <div className="mx-auto flex w-full max-w-180 flex-col gap-6 px-4 py-12 lg:px-8 lg:py-20">
      <h2 className="text-center site-title font-strong">What are you making?</h2>
      <div role="group" aria-label="Where it goes" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {moodKeys.map((key) => {
          const Icon = moodIcons[key]
          return (
            <button key={key} type="button" aria-pressed={mood === key} onClick={() => onMood(key)} className={cn("group/mood flex h-24 flex-col justify-between rounded-xl bg-muted p-4 text-left site-sm font-strong text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:inset-ring-2 aria-pressed:inset-ring-foreground", focus)}>
              <Icon className="size-5" />
              {moodNames[key]}
            </button>
          )
        })}
      </div>
      <Ask label="Describe a piece, or what it looks like" value={query} onValue={setQuery} onEnter={() => shown[0] && onPick(keyOf(shown[0].thing))} />
      <div className="-mx-1.5 grid gap-x-1.5 gap-y-3 md:grid-cols-3">
        {shown.map((option) => (
          <Choice key={option.thing.href} {...option} onPick={onPick} />
        ))}
      </div>
      {!shown.length && <p className="text-center site-sm text-muted-foreground">Nothing like that in António.</p>}
    </div>
  )
}

export { Tinker }

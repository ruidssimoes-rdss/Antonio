"use client"

import Link from "next/link"
import { useMemo, useState, type ReactNode } from "react"
import { cn } from "cn"

import { focus } from "@/app/system/example"
import { row as listRow, rowIcon } from "@/app/system/frame"
import { navIcons } from "@/app/system/nav-icons"
import type { Thing } from "@/app/system/places"
import { Tool } from "@/app/system/tools"
import { alike } from "@/catalogue/alike"
import { ArrowDownIcon, ArrowUpIcon, CopyIcon, ExternalLinkIcon, TrashIcon, TriangleAlertIcon } from "@/components/icons"
import { SwapSquareIcon } from "@/components/site-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

import { Choice, keyOf } from "./finder"
import type { Node, Off, Value } from "./model"
import { specOf, type Setting } from "./pieces"
import type { Break } from "./rules"

// Beside the page: the chosen piece's settings, only the ones António
// allows, and what can be done with it. With none chosen, what is there.

function ThingIcon({ href, className }: { href: string; className: string }) {
  const Icon = navIcons[href]
  return Icon ? <Icon className={className} /> : null
}

function Row({ name, id, children }: { name: string; id: string; children: ReactNode }) {
  return (
    <Field orientation="horizontal" className="justify-between">
      <FieldLabel htmlFor={id}>{name}</FieldLabel>
      {children}
    </Field>
  )
}

function Set({ setting, value, onValue }: { setting: Setting; value: Value | undefined; onValue: (value: Value) => void }) {
  const id = `set-${setting.key}`
  if (setting.kind === "flag")
    return (
      <Row name={setting.name} id={id}>
        <Switch id={id} checked={value === true} onCheckedChange={(checked) => onValue(checked)} />
      </Row>
    )
  if (setting.kind === "list")
    return (
      <Field>
        <FieldLabel htmlFor={id}>{setting.name}</FieldLabel>
        <Textarea id={id} value={Array.isArray(value) ? value.join("\n") : ""} onChange={(event) => onValue(event.target.value.split("\n"))} />
        <FieldDescription>{setting.line ? `One on each line. ${setting.line}.` : "One on each line."}</FieldDescription>
      </Field>
    )
  if (setting.kind === "text")
    return (
      <Field>
        <FieldLabel htmlFor={id}>{setting.name}</FieldLabel>
        <Input id={id} value={typeof value === "string" ? value : ""} onChange={(event) => onValue(event.target.value)} />
      </Field>
    )
  const options = Object.entries(setting.options)
  if (options.length <= 2)
    return (
      <Field>
        <FieldLabel id={id}>{setting.name}</FieldLabel>
        <SegmentedControl aria-labelledby={id} value={String(value)} onValueChange={(next) => onValue(next)}>
          {options.map(([key, name]) => (
            <SegmentedControlItem key={key} value={key}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Field>
    )
  return (
    <Field>
      <FieldLabel htmlFor={id}>{setting.name}</FieldLabel>
      <Select items={setting.options} value={String(value)} onValueChange={(next) => next && onValue(next)}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map(([key, name]) => (
            <SelectItem key={key} value={key}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

// Where the colour field starts from; its box stays empty until one is picked.
const unset = "#".padEnd(7, "8")
const measures = [
  ["corners", "Corners, px"],
  ["padding", "Padding, px"],
  ["width", "Width, px"],
] as const

// What António has no say in: free, and marked for as long as it is there.
function OffRules({ off, onOff }: { off: Off | undefined; onOff: (off: Off | undefined, tag?: string) => void }) {
  const put = (key: keyof Off, value: string | boolean | undefined) => onOff({ ...off, [key]: value }, `off-${key}`)
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-4">
      <Row name="Go off the rules" id="off">
        <Switch id="off" checked={!!off} onCheckedChange={(checked) => onOff(checked ? {} : undefined)} />
      </Row>
      {off && (
        <>
          <Badge look="status" tone="warning">
            Not António
          </Badge>
          {(["fill", "ink"] as const).map((key) => (
            <Row key={key} name={key === "fill" ? "Background" : "Text colour"} id={`off-${key}`}>
              <div className="flex items-center gap-2">
                {off[key] && (
                  <Button variant="ghost" size="sm" onClick={() => put(key, undefined)}>
                    Clear
                  </Button>
                )}
                <span style={{ background: off[key] }} className={cn("relative block h-7 w-10 rounded-md border border-control-edge has-focus-visible:ring-3 has-focus-visible:ring-ring/50", !off[key] && "border-dashed")}>
                  <input id={`off-${key}`} type="color" value={off[key] ?? unset} onChange={(event) => put(key, event.target.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
                </span>
              </div>
            </Row>
          ))}
          {measures.map(([key, name]) => (
            <Row key={key} name={name} id={`off-${key}`}>
              <Input id={`off-${key}`} inputMode="numeric" className="w-20" value={off[key] ?? ""} onChange={(event) => put(key, event.target.value.replace(/\D/g, "").slice(0, 4) || undefined)} />
            </Row>
          ))}
          <Row name="Shadow" id="off-shadow">
            <Switch id="off-shadow" checked={!!off.shadow} onCheckedChange={(checked) => put("shadow", checked || undefined)} />
          </Row>
        </>
      )}
    </div>
  )
}

type PanelProps = {
  node: Node
  shared: boolean
  things: Thing[]
  onChange: (node: Node, tag?: string) => void
  onStep: (step: -1 | 1) => void
  onSwap: (use: string) => void
  onCopy: () => void
  onRemove: () => void
}

// The settings of the chosen piece. Give it the piece's id as its key.
function Panel({ node, shared, things, onChange, onStep, onSwap, onCopy, onRemove }: PanelProps) {
  const [swapping, setSwapping] = useState(false)
  const spec = specOf.get(node.use)
  const thing = things.find((each) => keyOf(each) === node.use)
  // What it is easily taken for, each with when to use it.
  const closer = useMemo(() => {
    const members = alike.filter((group) => group.members.some(({ use }) => use === node.use)).flatMap((group) => group.members)
    const seen = new Map(members.filter(({ use }) => use !== node.use).map((member) => [member.use, member.when]))
    return [...seen].flatMap(([use, when]) => {
      const other = things.find((each) => keyOf(each) === use)
      return other ? [{ thing: other, when }] : []
    })
  }, [node.use, things])
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-2">
        <h2 className="flex items-center gap-2 site-sm font-strong">
          {thing && <ThingIcon href={thing.href} className="size-4 text-quiet-foreground" />}
          <span className="truncate">{thing?.name}</span>
        </h2>
        <div className="-mx-1.5 flex items-center">
          {closer.length > 0 && (
            <Tool label="Something closer" pressed={swapping} onClick={() => setSwapping(!swapping)}>
              <SwapSquareIcon />
            </Tool>
          )}
          <Tool label="Move back" onClick={() => onStep(-1)}>
            <ArrowUpIcon />
          </Tool>
          <Tool label="Move on" onClick={() => onStep(1)}>
            <ArrowDownIcon />
          </Tool>
          <Tool label="Duplicate" onClick={onCopy}>
            <CopyIcon />
          </Tool>
          {thing && (
            <Tool label="Open its page" onClick={() => window.open(thing.href, "_blank", "noopener")}>
              <ExternalLinkIcon />
            </Tool>
          )}
          <Tool label="Remove" onClick={onRemove}>
            <TrashIcon />
          </Tool>
        </div>
      </div>
      {swapping ? (
        <div className="-mx-1.5 flex flex-col gap-1">
          {closer.map((option) => (
            <Choice key={option.thing.href} {...option} onPick={onSwap} />
          ))}
        </div>
      ) : (
        <>
          <FieldGroup className="gap-4">
            {spec?.settings.map((setting) => <Set key={setting.key} setting={setting} value={node.values[setting.key]} onValue={(value) => onChange({ ...node, values: { ...node.values, [setting.key]: value } }, setting.kind === "text" || setting.kind === "list" ? `${node.id}-${setting.key}` : undefined)} />)}
            {shared && (
              <Row name="Push to the end" id="set-end">
                <Switch id="set-end" checked={!!node.end} onCheckedChange={(checked) => onChange({ ...node, end: checked || undefined })} />
              </Row>
            )}
          </FieldGroup>
          {!spec && (
            <p className="site-sm text-muted-foreground">
              Its own example, as on <Link href={thing?.href ?? "/catalogue"} className={cn("text-foreground underline underline-offset-4", focus)}>its page</Link>. It has no settings here yet.
            </p>
          )}
          <OffRules off={node.off} onOff={(off, tag) => onChange({ ...node, off }, tag && `${node.id}-${tag}`)} />
        </>
      )}
    </div>
  )
}

// What is on the page, a row for each, those inside another set in.
function Outline({ rows, things, broken, onChoose, level = 0 }: { rows: Node[][]; things: Thing[]; broken: Break[]; onChoose: (id: string) => void; level?: number }) {
  return (
    <ul className="flex flex-col gap-0.5">
      {rows.flat().map((node) => {
        const thing = things.find((each) => keyOf(each) === node.use)
              return (
          <li key={node.id}>
            <button type="button" onClick={() => onChoose(node.id)} style={{ paddingInlineStart: 8 + level * 20 }} className={listRow}>
              {thing && <ThingIcon href={thing.href} className={cn("size-4 shrink-0", rowIcon)} />}
              <span className="flex-1 truncate">{thing?.name}</span>
              {broken.some(({ id }) => id === node.id) && <TriangleAlertIcon aria-label="Breaks a rule" className="size-4 shrink-0 text-warning-ink" />}
              {node.off && (
                <Badge look="status" tone="warning">
                  Not António
                </Badge>
              )}
            </button>
            {node.rows && node.rows.length > 0 && <Outline rows={node.rows} things={things} broken={broken} onChoose={onChoose} level={level + 1} />}
          </li>
        )
      })}
    </ul>
  )
}

export { Outline, Panel }

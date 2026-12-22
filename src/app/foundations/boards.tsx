import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { ReactNode } from "react"
import { cn } from "cn"

import * as kitIcons from "@/components/icons"
import { CalendarIcon, PlusIcon, SettingsIcon, type IconComponent } from "@/components/icons"
import * as siteIcons from "@/components/site-icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Toggle } from "@/components/ui/toggle"
import { getBehaviour } from "@/app/motion/motion"
import { principles } from "@/app/motion/principles"
import type { BoardTile } from "@/app/system/board"
import { Code } from "@/app/system/panel"

import { contrast, shownValue, type Mode } from "./colour-values"
import { focusValues } from "./focus-values"
import { iconsValues } from "./icons-values"
import { namedSizes } from "./size-values"
import { statesValues } from "./states-values"
import { theme } from "./theme"
import { styleRows } from "./type-values"

// The foundations as boards. Every value is read from globals.css and the
// pieces at build time. A board fills its canvas: its tiles, four across,
// close every row, or the build stops.

type Board = { name: string; small?: boolean; tiles: BoardTile[] }

const words = (token: string) => {
  const text = token.replace(/-/g, " ")
  return text.charAt(0).toUpperCase() + text.slice(1)
}
const modes: Mode[] = ["day", "night"]
const ratio = (value: number) => `${(Math.floor(value * 100) / 100).toFixed(2)}:1`

// ---- Colour ---------------------------------------------------------------

const paintOf = (token: string) => `linear-gradient(var(--${token}), var(--${token})), var(--background)`

const dayAndNight = (token: string) =>
  modes.map((mode) => ({ name: mode === "day" ? "Day" : "Night", value: shownValue(token, mode), swatch: `var(--${token})`, night: mode === "night" }))

// The words on a swatch, whichever of the two inks reads better on it.
const inkOf = (token: string, mode: Mode) => (contrast("antonio-975", token, mode) >= contrast("antonio-50", token, mode) ? "var(--antonio-975)" : "var(--antonio-50)")

function swatch(token: string, name = words(token), utility = "bg"): BoardTile {
  return {
    key: token,
    name,
    swatch: { paint: paintOf(token), day: inkOf(token, "day"), night: inkOf(token, "night") },
    facts: [...dayAndNight(token), { name: "Token", value: `--${token}` }],
    code: `className="${utility}-${token}"\n\nbackground: var(--${token});`,
  }
}

const line = "Lessons in Ericeira"

function textTile(token: string, name: string, on = "background"): BoardTile {
  return {
    key: token,
    name,
    w: 2,
    h: 2,
    ...(on === "background"
      ? { body: <span className="text-heading" style={{ color: `var(--${token})` }}>{line}</span> }
      : {
          body: <span className="text-heading">{line}</span>,
          swatch: { paint: paintOf(on), day: `var(--${token})`, night: `var(--${token})` },
        }),
    facts: [...dayAndNight(token), ...modes.map((mode) => ({ name: mode === "day" ? "Day contrast" : "Night contrast", value: ratio(contrast(token, on, mode)) })), { name: "Token", value: `--${token}` }],
    code: `className="text-${token}"\n\ncolor: var(--${token});`,
  }
}

function edgeTile(token: string, name: string, halo = false): BoardTile {
  return {
    key: token,
    name,
    body: <span aria-hidden="true" className={cn("size-24 rounded-xl", halo ? "ring-3" : "border")} style={halo ? { boxShadow: `0 0 0 3px var(--${token})` } : { borderColor: `var(--${token})` }} />,
    facts: [...dayAndNight(token), { name: "Token", value: `--${token}` }],
    code: `className="${halo ? "ring-3 ring" : "border border"}-${token}"\n\n${halo ? `box-shadow: 0 0 0 3px var(--${token})` : `border: 1px solid var(--${token})`};`,
  }
}

// One role in both themes, side by side.
function split(token: string, name: string): BoardTile {
  return {
    key: token,
    name,
    body: (
      <span aria-hidden="true" className="flex h-24 w-full max-w-40 overflow-hidden rounded-md">
        {(["light", "dark"] as const).map((mode) => (
          <span key={mode} className={cn(mode, "flex-1 bg-background")}>
            <span className="block size-full" style={{ background: `var(--${token})` }} />
          </span>
        ))}
      </span>
    ),
    facts: [...dayAndNight(token), { name: "Token", value: `--${token}` }],
    code: `/* One role, two values. Night is .dark on <html>. */\nvar(--${token})`,
  }
}

const statuses = [
  ["success", "Success"],
  ["warning", "Warning"],
  ["destructive", "Destructive"],
  ["info", "Info"],
]

const colour: Record<string, () => Board> = {
  "": () => ({
    name: "Surfaces",
    tiles: [
      swatch("sidebar", "Frame"),
      swatch("background", "Page"),
      swatch("sheet", "Panel"),
      swatch("card", "Card"),
      swatch("popover", "Popover"),
      swatch("tooltip", "Tooltip"),
      swatch("sunken", "Sunken"),
      swatch("scrim", "Scrim"),
    ],
  }),
  text: () => ({
    name: "Text",
    tiles: [textTile("foreground", "Text"), textTile("muted-foreground", "Secondary text"), textTile("primary-foreground", "On primary", "primary"), textTile("disabled-foreground", "Disabled")],
  }),
  lines: () => ({
    name: "Lines",
    tiles: [
      edgeTile("border", "Border"),
      edgeTile("border-subtle", "Border subtle"),
      edgeTile("control-edge", "Control edge"),
      edgeTile("mark-edge", "Mark edge"),
      edgeTile("quiet-foreground", "Marks"),
      edgeTile("field-focus", "Field focus"),
      edgeTile("ring", "Focus ring"),
      edgeTile("halo", "Halo", true),
    ],
  }),
  actions: () => ({
    name: "Actions",
    tiles: ["primary", "primary-hover", "primary-active", "disabled", "secondary", "secondary-hover", "secondary-active", "accent"].map((token) => swatch(token)),
  }),
  status: () => ({
    name: "Status",
    tiles: ["", "-ink", "-subtle", "-border"].flatMap((step) => statuses.map(([token, name]) => swatch(`${token}${step}`, `${name}${step.replace("-", " ")}`, step === "-ink" ? "text" : step === "-border" ? "border" : "bg"))),
  }),
  charts: () => ({
    name: "Charts",
    tiles: [...[1, 2, 3, 4, 5, 6, 7].map((n) => swatch(`chart-${n}`, `Chart ${n}`)), swatch("track", "Track")],
  }),
  selection: () => ({
    name: "Selection",
    tiles: [
      swatch("selected", "Selected"),
      swatch("popover-accent", "Menu hover"),
      swatch("popover-selected", "Menu chosen"),
      swatch("selection", "Selected text"),
      swatch("cobalt", "Cobalt"),
      swatch("cobalt-subtle", "Cobalt subtle"),
      swatch("cobalt-border", "Cobalt border"),
      swatch("range", "Range"),
    ],
  }),
}

const nights = (): Board => ({
  name: "Day and Night",
  tiles: [
    split("background", "Page"),
    split("card", "Card"),
    split("popover", "Popover"),
    split("primary", "Primary"),
    split("foreground", "Text"),
    split("muted-foreground", "Secondary text"),
    split("control-edge", "Control edge"),
    split("cobalt", "Cobalt"),
  ],
})

// ---- Type -----------------------------------------------------------------

const px = (value: number) => (Number.isNaN(value) ? "" : String(value))

function typeTile(key: string, name: string, w: 2 | 4, options: { text?: string; site?: string; h?: 1 | 2; className?: string; code?: string } = {}): BoardTile {
  const style = styleRows().find((each) => each.key === key)
  if (!style) throw new Error(`boards: no text style ${key}`)
  const { type } = theme()
  const className = options.className ?? style.className
  const display = className.includes("weight-display")
  return {
    key: name,
    name,
    note: `${px(style.px)} / ${px(style.line)}`,
    w,
    h: options.h,
    body: <span className={cn("mr-auto max-w-full truncate", className)}>{options.text ?? line}</span>,
    facts: [
      { name: "Size", value: `${px(style.px)}px` },
      { name: "Line", value: `${px(style.line)}px` },
      { name: "Weight", value: display ? "400" : className.includes("font-medium") ? "500" : "400" },
      ...(type[`${style.size}--letter-spacing`] ? [{ name: "Spacing", value: type[`${style.size}--letter-spacing`] }] : []),
      ...(options.site ? [{ name: "On a site", value: options.site }] : []),
    ],
    code: options.code ?? `className="${style.size}${display ? " weight-display" : className.includes("font-medium") ? " font-medium" : ""}"`,
  }
}

function face(name: string, className: string, w: 2 | 4, facts: BoardTile["facts"], text = line): BoardTile {
  return { key: name, name, w, body: <span className={cn("mr-auto max-w-full truncate text-heading", className)}>{text}</span>, facts, code: `className="${className}"` }
}

function tone(token: string, name: string, text: string): BoardTile {
  return {
    key: token,
    name,
    body: <span className="text-sm" style={{ color: `var(--${token})` }}>{text}</span>,
    facts: [...dayAndNight(token), { name: "Token", value: `--${token}` }],
    code: `<Text tone="${token.replace("-ink", "")}">${text}</Text>`,
  }
}

const typeBoards: Record<string, () => Board> = {
  faces: () => {
    const facts = (family: string, weight: string) => [{ name: "Face", value: family }, { name: "Weight", value: weight }]
    return {
      name: "Faces",
      tiles: [
        face("Inter", "font-normal", 4, facts("Inter", "400")),
        face("Inter medium", "font-medium", 4, facts("Inter", "500")),
        face("Geist Mono", "font-mono", 4, facts("Geist Mono", "400")),
        face("Latin extended", "font-sans", 2, facts("Inter", "400"), "ã ç é õ ü ß ø € £ %"),
        face("Italic", "italic", 2, facts("Inter", "400, one word in a line"), "Surf season"),
      ],
    }
  },
  text: () => ({
    name: "Text",
    tiles: [
      typeTile("body", "Body", 2),
      typeTile("medium", "Medium", 2),
      typeTile("reading", "Reading", 4, { text: "Meet at the blue tower at 8:45. Boards and wetsuits are included.", site: "15px on 24px" }),
      typeTile("small", "Small", 2),
      typeTile("lead", "Lead", 2, { site: "20px on 28px" }),
      tone("success-ink", "Success", "Paid"),
      tone("warning-ink", "Warning", "Due tomorrow"),
      tone("destructive-ink", "Destructive", "Card declined"),
      tone("cobalt", "Cobalt", "Today"),
    ],
  }),
  headings: () => ({
    name: "Headings",
    tiles: [
      { ...heroTile(), w: 4 },
      typeTile("display-lg", "Display large", 4),
      typeTile("display", "Display", 2, { site: "36px on 40px" }),
      typeTile("heading", "Heading", 2),
      typeTile("section", "Section head", 2, { site: "24px on 32px" }),
      typeTile("title", "Title", 2),
    ],
  }),
  figures: () => ({
    name: "Figures",
    tiles: [
      typeTile("display", "Display figure", 2, { h: 2, text: "€12,480", className: "text-display weight-display tabular-nums", code: `<Text variant="figure" size="display">€12,480</Text>` }),
      typeTile("figure", "Figure", 2, { h: 2, text: "€12,480", code: `<Text variant="figure">€12,480</Text>` }),
      ...(["tabular-nums", "proportional-nums"] as const).map((name): BoardTile => ({
        key: name,
        name: name === "tabular-nums" ? "Tabular" : "Proportional",
        w: 2,
        h: 2,
        body: (
          <span className={cn("mr-auto flex flex-col items-start text-sm", name)}>
            <span>€1,111.11</span>
            <span>€2,888.80</span>
            <span>€4,017.41</span>
          </span>
        ),
        facts: [{ name: "Figures", value: name === "tabular-nums" ? "One width, for columns and live values" : "Their own widths, for figures in a sentence" }],
        code: `className="${name}"`,
      })),
    ],
  }),
  code: () => {
    const plain = (key: string, name: string, body: ReactNode, facts: BoardTile["facts"], code: string): BoardTile => ({ key, name, w: 2, h: 2, body, facts, code })
    const mono = (size: string) => {
      const style = styleRows().find((each) => each.key === size)
      return [{ name: "Face", value: "Geist Mono" }, { name: "Size", value: `${px(style?.px ?? NaN)}px` }, { name: "Line", value: `${px(style?.line ?? NaN)}px` }]
    }
    return {
      name: "Code",
      tiles: [
        plain("body", "Code", <code className="font-mono text-sm">BookingProvider</code>, mono("body"), 'className="font-mono text-sm"'),
        plain("small", "Small code", <code className="font-mono text-xs">BookingProvider</code>, mono("small"), 'className="font-mono text-xs"'),
        plain(
          "inline",
          "In a line",
          <span className="text-sm">
            Wrap the app in <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-xs">BookingProvider</code>
          </span>,
          mono("small"),
          'className="rounded-sm bg-muted px-1 py-0.5 font-mono text-xs"'
        ),
        plain("keys", "Keys", <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>, mono("small"), "<KbdGroup>\n  <Kbd>⌘</Kbd>\n  <Kbd>K</Kbd>\n</KbdGroup>"),
      ],
    }
  },
}

// The landing's own step: outside the ladder's styles, read from the theme.
function heroTile(): BoardTile {
  const { type } = theme()
  const [size, height, spacing] = [type["text-hero"], type["text-hero--line-height"], type["text-hero--letter-spacing"]]
  return {
    key: "Hero",
    name: "Hero",
    note: `${parseFloat(size)} / ${parseFloat(height)}`,
    body: <span className="mr-auto max-w-full truncate text-hero weight-display">
        Lessons<span className="max-sm:hidden"> in Ericeira</span>
      </span>,
    facts: [{ name: "Size", value: size }, { name: "Line", value: height }, { name: "Weight", value: "400" }, { name: "Spacing", value: spacing }],
    code: 'className="text-hero weight-display"',
  }
}

// ---- Space ----------------------------------------------------------------

// Lengths drawn to their size, or to a share of the longest.
function lengths(key: string, name: string, rows: { name: string; px: number; note?: string }[], code: string, share = false): BoardTile {
  const longest = Math.max(...rows.map((row) => row.px))
  return {
    key,
    name,
    w: 4,
    h: 2,
    body: (
      <span className="grid h-full w-full content-evenly">
        {rows.map((row) => (
          <span key={row.name} className="grid grid-cols-[1fr_3fr_auto] items-center gap-4 text-sm">
            <span className="truncate">{row.name}</span>
            <span aria-hidden="true">
              <span className="block h-1.5 rounded-xs bg-muted-foreground" style={{ width: share ? `${(row.px / longest) * 100}%` : `${row.px}px` }} />
            </span>
            <span className="w-24 text-right text-faint tabular-nums">{row.note ?? `${row.px}px`}</span>
          </span>
        ))}
      </span>
    ),
    facts: rows.map((row) => ({ name: row.name, value: row.note ?? `${row.px}px` })),
    code,
  }
}

const steps = ["0.5", "1", "1.5", "2", "2.5", "3", "4", "5", "6", "8", "10", "12", "16"]
const intervals = [
  { name: "tight", app: 4, site: 8 },
  { name: "near", app: 8, site: 16 },
  { name: "block", app: 16, site: 24 },
  { name: "part", app: 24, site: 40 },
  { name: "section", app: 40, site: 128 },
]

const space: Record<string, () => Board> = {
  size: () => {
    const { heights } = theme()
    const buttons = (["lg", "default", "sm", "xs"] as const).map((size): BoardTile => ({
      key: size,
      name: `Button ${size}`,
      note: `${heights[size]}px`,
      h: 2,
      body: (
        <Button size={size} variant="secondary" tabIndex={-1}>
          Book lesson
        </Button>
      ),
      facts: [{ name: "Height", value: `${heights[size]}px` }],
      code: `<Button size="${size}">Book lesson</Button>`,
    }))
    const named = (namedSizes()[0]?.rows ?? []).filter(({ px: size }) => size > 4).slice(0, 4)
    return {
      name: "Size",
      tiles: [
        ...buttons,
        ...named.map(({ name, px: size }): BoardTile => ({
          key: name,
          name: words(name.replace("size-", "")),
          note: `${size}px`,
          h: 2,
          body: <span aria-hidden="true" className="w-24 rounded-sm bg-selected" style={{ height: `${size}px` }} />,
          facts: [{ name: "Height", value: `${size}px` }, { name: "Token", value: `--${name}` }],
          code: `className="h-(--${name})"`,
        })),
      ],
    }
  },
  spacing: () => ({
    name: "Spacing",
    tiles: [
      lengths("steps", "Steps", steps.map((step) => ({ name: step, px: Number(step) * 4 })), 'className="gap-4"\n\n/* A step is 4px: gap-4 is 16px. */'),
      lengths("intervals", "Intervals", intervals.map(({ name, app, site }) => ({ name: words(name), px: site, note: `${app} / ${site}px` })), `${intervals.map(({ name }) => `className="gap-(--space-${name})"`).join("\n")}\n\n/* The first length in an app, the second on a site. */`),
    ],
  }),
  corners: () => {
    const { radius } = theme()
    return {
      name: "Corners",
      tiles: [...["xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((name) => ({ name, value: `${radius[`radius-${name}`]}px` })), { name: "full", value: "Half its height" }].map(({ name, value }): BoardTile => ({
        key: name,
        name,
        note: name === "full" ? undefined : value,
        body: <span aria-hidden="true" className="size-24 bg-selected" style={{ borderRadius: name === "full" ? "calc(infinity * 1px)" : `var(--radius-${name})` }} />,
        facts: [{ name: "Radius", value }],
        code: `className="rounded-${name}"`,
      })),
    }
  },
  layout: () => {
    const { breakpoints, size, code } = theme()
    return {
      name: "Layout",
      tiles: [
        lengths("breakpoints", "Breakpoints", breakpoints.map(({ name, px: at }) => ({ name, px: at })), `className="md:grid-cols-2"\n\n${code.layout.slice(code.layout.indexOf("/* Breakpoints"))}`, true),
        lengths(
          "widths",
          "Widths",
          [
            { name: "Page", px: size["size-page"] },
            { name: "Reading", px: 768 },
            { name: "Aside", px: size["size-aside"] },
            { name: "Sidebar", px: 224 },
          ],
          'className="max-w-(--size-page)"\nclassName="max-w-192"\nclassName="w-(--size-aside)"\nclassName="w-56"',
          true
        ),
      ],
    }
  },
  surfaces: () => {
    const { day, night } = theme()
    const both = (token: string) => [{ name: "Day", value: day[token] }, { name: "Night", value: night[token] }]
    const depth = (key: string, name: string, body: ReactNode, facts: BoardTile["facts"], code: string): BoardTile => ({ key, name, w: 2, body, facts, code })
    const box = "h-20 w-48 rounded-xl"
    return {
      name: "Depth",
      tiles: [
        depth("raised", "Raised", <span className="rounded-xl bg-background p-4"><span className={cn(box, "block bg-card ring-1 ring-(--raised-edge)")} /></span>, dayAndNight("card"), 'className="rounded-xl bg-card ring-1 ring-(--raised-edge)"'),
        depth("panel", "Panel", <span className="rounded-xl bg-sidebar p-4"><span className={cn(box, "block border border-(--panel-edge) bg-sheet shadow-(--panel-shadow)")} /></span>, both("panel-shadow"), 'className="border border-(--panel-edge) bg-sheet shadow-(--panel-shadow)"'),
        depth("paper", "Paper", <span className={cn(box, "bg-popover shadow-paper")} />, both("paper-shadow"), 'className="border border-popover-border bg-popover shadow-paper"'),
        depth(
          "overlay",
          "Overlay",
          <span className="relative h-28 w-56 overflow-hidden rounded-xl bg-background">
            <span className="absolute inset-0 bg-scrim" />
            <span className="absolute inset-x-8 inset-y-6 rounded-xl bg-popover" />
          </span>,
          both("scrim"),
          'className="bg-scrim"\nclassName="rounded-xl bg-popover shadow-paper"'
        ),
        depth(
          "glass",
          "Glass",
          <span className="relative h-28 w-56 overflow-hidden rounded-xl bg-background">
            <span className="absolute top-4 left-6 size-12 rounded-full bg-cobalt" />
            <span className="absolute right-6 bottom-3 size-14 rounded-full bg-success" />
            <span className="absolute inset-x-8 inset-y-6 rounded-xl bg-popover/60 bg-(image:--grain) backdrop-blur-(--blur-glass)" />
          </span>,
          [{ name: "Blur", value: "var(--blur-glass)" }, { name: "Grain", value: "var(--grain)" }],
          'className="bg-popover/60 bg-(image:--grain) backdrop-blur-(--blur-glass)"'
        ),
        depth(
          "thumb",
          "Thumb",
          <span className="block h-5 w-10 rounded-full bg-track p-0.5">
            <span className="block size-4 rounded-full bg-background shadow-thumb dark:bg-primary" />
          </span>,
          both("thumb-shadow"),
          'className="rounded-full shadow-thumb"'
        ),
      ],
    }
  },
}

// ---- States ---------------------------------------------------------------

// Keyboard focus cannot be held on a still page: these draw what the focus
// rules in globals.css draw.
const keyboardOutline = "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"
const rowOutline = "outline-(length:--size-focus) -outline-offset-(--size-focus) outline-ring outline-solid"
const fieldFocus = "border-ring ring-3"

const state = (key: string, name: string, body: ReactNode, value: string, code: string, size: Pick<BoardTile, "w" | "h"> = {}): BoardTile => ({ key, name, body, facts: [{ name: "Look", value }], code, ...size })

const statesBoards: Record<string, () => Board> = {
  states: () => {
    const v = statesValues()
    const button = (extra: Record<string, unknown> = {}, className?: string, busy = false) => (
      <Button tabIndex={-1} className={className} {...extra}>
        {busy && <Spinner data-icon="inline-start" aria-hidden="true" />}
        Save
      </Button>
    )
    const input = (extra: Record<string, unknown> = {}, className?: string) => <Input aria-label="Student" defaultValue="Tomás Amaro" tabIndex={-1} className={cn("max-w-40", className)} {...extra} />
    return {
      name: "States",
      tiles: [
        state("rest", "Rest", button(), "bg-primary", "<Button>Save</Button>"),
        state("hover", "Hover", button({ "data-hover": "" }), v.primaryHover, `className="hover:${v.primaryHover}"`),
        state("pressed", "Pressed", button({ "data-hover": "" }, "translate-y-px"), v.pressedClass, `className="${v.pressedClass}"`),
        state("focused", "Focused", button({}, keyboardOutline), "outline-ring", 'className="focus-visible:outline-ring"'),
        state("disabled", "Disabled", button({ disabled: true }), `${v.disabledPercent}% opacity`, "<Button disabled>Save</Button>"),
        state("busy", "Busy", button({ "aria-busy": "true" }, undefined, true), "A spinner before its word", '<Button aria-busy="true">\n  <Spinner data-icon="inline-start" />\n  Save\n</Button>'),
        state(
          "selected",
          "Selected",
          <Toggle aria-label="Month" defaultPressed tabIndex={-1}>
            Month
          </Toggle>,
          "bg-selected",
          "<Toggle defaultPressed>Month</Toggle>"
        ),
        state("field", "Field", input(), "border-control-edge", '<Input defaultValue="Tomás Amaro" />'),
        state("field-focused", "Field focused", input({}, fieldFocus), "border-field-focus, ring-halo", 'className="focus-visible:border-ring focus-visible:ring-3"'),
        state("field-invalid", "Field invalid", input({ "aria-invalid": true }), "border-destructive", "<Input aria-invalid />"),
        state("field-disabled", "Field disabled", input({ disabled: true }), `${v.disabledPercent}% opacity`, "<Input disabled />"),
        state("field-read", "Field read only", input({ readOnly: true }), "As at rest, not editable", "<Input readOnly />"),
      ],
    }
  },
  selection: () => ({
    name: "Selection",
    tiles: [
      state("checkbox", "Checkbox", <Checkbox aria-label="Off" tabIndex={-1} />, "border-mark-edge", "<Checkbox />"),
      state("checkbox-on", "Checkbox on", <Checkbox aria-label="On" defaultChecked tabIndex={-1} />, "bg-primary", "<Checkbox defaultChecked />"),
      state("checkbox-some", "Checkbox some", <Checkbox aria-label="Some" indeterminate tabIndex={-1} />, "bg-primary, a dash", "<Checkbox indeterminate />"),
      state("checkbox-disabled", "Checkbox disabled", <Checkbox aria-label="Disabled" disabled defaultChecked />, "50% opacity", "<Checkbox disabled />"),
      state("radio", "Radio", <RadioGroup aria-label="Off" className="w-auto"><RadioGroupItem value="off" aria-label="Off" tabIndex={-1} /></RadioGroup>, "border-mark-edge", '<RadioGroupItem value="off" />'),
      state("radio-on", "Radio on", <RadioGroup aria-label="On" defaultValue="on" className="w-auto"><RadioGroupItem value="on" aria-label="On" tabIndex={-1} /></RadioGroup>, "bg-primary", '<RadioGroup defaultValue="on">\n  <RadioGroupItem value="on" />\n</RadioGroup>'),
      state("switch", "Switch", <Switch aria-label="Off" tabIndex={-1} />, "bg-control-edge", "<Switch />"),
      state("switch-on", "Switch on", <Switch aria-label="On" defaultChecked tabIndex={-1} />, "bg-primary", "<Switch defaultChecked />"),
    ],
  }),
  focus: () => {
    const v = focusValues()
    const big = { w: 2, h: 2 } as const
    const outline = `${v.width}px, ${v.offset}px away`
    return {
      name: "Focus",
      tiles: [
        state("button", "Button", <Button variant="secondary" tabIndex={-1} className={keyboardOutline}>Export</Button>, outline, 'className="focus-visible:outline-ring"', big),
        state("mark", "Mark", <Checkbox aria-label="Selected" defaultChecked tabIndex={-1} className={keyboardOutline} />, outline, 'className="focus-visible:outline-ring"', big),
        state("field", "Field", <Input aria-label="Student name" defaultValue="Tomás Amaro" tabIndex={-1} className={cn("max-w-48", fieldFocus)} />, `Edge and a ${v.haloWidth}px halo`, 'className="focus-visible:border-ring focus-visible:ring-3"', big),
        state(
          "row",
          "Row",
          <div>
          <Table className="w-auto">
            <TableBody>
              <TableRow tabIndex={-1} data-hover="" className={cn("border-b-0", rowOutline)}>
                <TableCell>MR-2041</TableCell>
                <TableCell>Tomás Amaro</TableCell>
                <TableCell>€90.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          </div>,
          `${v.width}px, inside the row`,
          'className="focus-visible:-outline-offset-(--size-focus)"',
          big
        ),
      ],
    }
  },
}

// ---- Icons ----------------------------------------------------------------

const iconSet = { ...kitIcons, ...siteIcons } as unknown as Record<string, IconComponent>

const icons: Record<string, () => Board> = {
  "": () => {
    const { names, grid, stroke } = iconsValues()
    return {
      name: "Icon set",
      small: true,
      tiles: names.map((name): BoardTile => {
        const Icon = iconSet[name]
        const from = name in kitIcons ? "icons" : "site-icons"
        return {
          key: name,
          name: name.replace(/Icon$/, "").replace(/(?<=[a-z0-9])(?=[A-Z])/g, " "),
          body: <Icon className="size-4" />,
          facts: [{ name: "Grid", value: `${grid}px` }, { name: "Stroke", value: `${stroke}px at any size` }],
          code: `import { ${name} } from "@/components/${from}"\n\n<${name} className="size-4" />`,
        }
      }),
    }
  },
  sizes: () => {
    const { sizes, inButton, inRow } = iconsValues()
    return {
      name: "Icon sizes",
      tiles: [
        ...sizes.map(({ className, px: size, job }): BoardTile => ({
          key: className,
          name: `${size}px`,
          body: <CalendarIcon className={className} />,
          facts: [{ name: "Size", value: `${size}px` }, { name: "For", value: job }],
          code: `<CalendarIcon className="${className}" />`,
        })),
        {
          key: "button",
          name: "In a button",
          body: (
            <Button variant="secondary" tabIndex={-1}>
              <PlusIcon data-icon="inline-start" />
              Add
            </Button>
          ),
          facts: [{ name: "Icon", value: `${inButton.icon}px` }, { name: "Gap", value: `${inButton.gap}px` }],
          code: '<Button>\n  <PlusIcon data-icon="inline-start" />\n  Add\n</Button>',
        },
        {
          key: "row",
          name: "In a row",
          body: (
            <span className="flex items-center gap-2 text-sm">
              <SettingsIcon className="size-3.5 text-muted-foreground" />
              Settings
            </span>
          ),
          facts: [{ name: "Icon", value: `${inRow.icon}px` }, { name: "Gap", value: `${inRow.gap}px` }],
          code: `<SettingsIcon className="size-3.5 text-${inRow.colour}" />`,
        },
        {
          key: "alone",
          name: "Alone",
          body: (
            <Button variant="ghost" size="icon" aria-label="Add lesson" tabIndex={-1}>
              <PlusIcon />
            </Button>
          ),
          facts: [{ name: "Icon", value: `${inButton.icon}px` }, { name: "Name", value: "aria-label, and a Tooltip" }],
          code: '<Button variant="ghost" size="icon" aria-label="Add lesson">\n  <PlusIcon />\n</Button>',
        },
      ],
    }
  },
}

// ---- Motion ---------------------------------------------------------------

// A curve on its axes, time across and distance up.
function Curve({ points: [x1, y1, x2, y2] }: { points: number[] }) {
  return (
    <svg viewBox="-1 -5 290 231" fill="none" aria-hidden="true" className="w-full max-w-72 overflow-visible">
      <path d="M0 -10 V220 H288" className="stroke-border" />
      <path d={`M0 220 C${x1 * 288} ${220 - y1 * 220} ${x2 * 288} ${220 - y2 * 220} 288 0`} strokeWidth="2" className="stroke-foreground" />
    </svg>
  )
}

const durations = [
  { name: "Overlay", token: "duration-overlay" },
  { name: "Quick", token: "duration-quick" },
  { name: "Leave", token: "duration-leave" },
  { name: "Move", token: "duration-move" },
  { name: "Theme", token: "duration-theme" },
]

function motionValue(name: string) {
  const value = new RegExp(`--${name}:(?!\\s*var)\\s*([^;]+);`).exec(readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8"))?.[1].trim()
  if (!value) throw new Error(`boards: globals.css has no --${name}`)
  return value
}

const motionBoards: Record<string, () => Board> = {
  principles: () => {
    const code = getBehaviour("principles")?.code ?? ""
    return {
    name: "Principles",
    tiles: [...principles, { name: "Press feedback", text: "A button drops 1px. A switch squishes, a slider's thumb springs. Buttons and rows never grow." }].map(({ name, text }): BoardTile => ({
      key: name,
      name,
      w: 2,
      body: <span className="mb-auto w-full text-sm leading-5 text-pretty">{text}</span>,
      pages: [{ value: "snippet", label: "Code", copy: code, body: <Code>{code}</Code> }],
    })),
    }
  },
  "curves-and-timings": () => {
    const curve = (key: string, name: string, use: string): BoardTile => {
      const value = motionValue(key)
      const points = value.match(/-?[\d.]+/g)?.map(Number) ?? []
      return {
        key,
        name,
        note: points.join(", "),
        w: 2,
        h: 2,
        body: <Curve points={points} />,
        facts: [{ name: "Curve", value }, { name: "For", value: use }, { name: "Token", value: `--${key}` }],
        code: `className="${key}"\n\ntransition-timing-function: var(--${key});`,
      }
    }
    return {
      name: "Curves and timings",
      tiles: [
        curve("ease-drum", "Drum", "Arriving"),
        curve("ease-even", "Even", "Resizing and leaving"),
        lengths(
          "timings",
          "Timings",
          durations.map(({ name, token }) => ({ name, px: parseFloat(motionValue(token)), note: motionValue(token) })),
          durations.map(({ token }) => `className="${token}"`).join("\n"),
          true
        ),
      ],
    }
  },
}

// ---- By address -----------------------------------------------------------

const boards: Record<string, () => Board> = {
  ...Object.fromEntries(Object.entries(colour).map(([part, make]) => [part ? `colour/${part}` : "colour", make])),
  "day-and-night": nights,
  ...typeBoards,
  ...space,
  ...motionBoards,
  ...statesBoards,
  ...Object.fromEntries(Object.entries(icons).map(([part, make]) => [part ? `icons/${part}` : "icons", make])),
}

const parts = Object.keys(boards)
  .filter((address) => address.includes("/"))
  .map((address) => {
    const [slug, part] = address.split("/")
    return { slug, part }
  })

function boardAt(address: string) {
  const board = boards[address]?.()
  if (!board) return undefined
  const area = board.tiles.reduce((sum, { w = 1, h = 1 }) => sum + w * h, 0)
  if (!board.small && area % 4) throw new Error(`boards: ${address} leaves a hole in its last row`)
  return board
}

export { boardAt, parts }

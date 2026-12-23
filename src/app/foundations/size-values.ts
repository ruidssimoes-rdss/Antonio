import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { countUses } from "./uses"

// The Size page's facts, read at build time: the control heights from
// button.tsx (through theme.ts), every --size token from globals.css, their
// uses in src, and the hit area classes from checkbox.tsx.

// The heights a control comes in, small to large, with the size step that
// makes each on Button.
const stepJobs: Record<string, string> = {
  xs: "Inline actions inside a row or a chip",
  sm: "Toolbars, table headers, dense panels",
  default: "Buttons, inputs, selects, tabs, nav items. Start here.",
  lg: "The one main action on a sparse page",
}

// The h class's uses: h-7 and md:h-7, never h-7.5 or size-7.
const hUses = (step: number) => countUses(new RegExp(`(?<![\\w-])h-${step}(?![\\w.\\-/])`, "g"))

// Two of them have a name of their own, so a finger can have them taller.
const named: Record<string, RegExp> = { default: /--size-control(?!-)/g, lg: /--size-control-lg/g }

function controlHeights() {
  const { heights } = theme()
  return Object.entries(heights)
    .map(([step, px]) => ({ step, px, className: `h-${px / 4}`, job: stepJobs[step] ?? "", uses: hUses(px / 4) + (step in named ? countUses(named[step]) : 0) }))
    .sort((a, b) => a.px - b.px)
}

// The two steps past the four: no control size, counted all the same.
function offHeights() {
  return [9, 10].map((step) => ({ px: step * 4, className: `h-${step}`, uses: hUses(step) }))
}

// Every named size, in the frame's two groups, with its job.
const sizeGroups: { label: string; tokens: [string, string][] }[] = [
  {
    label: "Pieces",
    tokens: [
      ["size-control", "A button, a select or a field"],
      ["size-control-lg", "The large button"],
      ["size-control-text", "The words in a button"],
      ["size-row", "A row in a menu, select, combobox or list"],
      ["size-row-label", "A menu's group label"],
      ["size-pill", "Header tabs, view switch, Slider value tag"],
      ["size-thumb", "Long side of the Slider thumb"],
      ["size-tick", "Slider major tick, Stepper mark"],
      ["size-step", "Stepper, one mark to the next"],
      ["size-tooltip-y", "Tooltip padding on one line"],
      ["size-tooltip-y-stacked", "Tooltip padding, stacked"],
      ["size-focus", "Keyboard outline width"],
    ],
  },
  {
    label: "Page and stages",
    tokens: [
      ["size-page", "Page content width"],
      ["size-page-gutters", "Page width plus px-6 gutters"],
      ["size-library-nav", "Library side nav"],
      ["size-aside", "App Shell aside"],
      ["size-tile", "Library tile"],
      ["size-tile-lg", "Library tile, large"],
      ["size-stage", "Specimen stage width"],
      ["size-stage-block", "Block stage height"],
      ["size-stage-offset", "Stage offset"],
      ["size-stage-min", "Stage minimum"],
      ["size-code-panel", "Code panel width"],
      ["size-code-block", "Code block height"],
      ["size-breadcrumb-section", "Kept, since tokens are never removed"],
    ],
  },
]

// A token's uses: every --size-row in .ts and .tsx (h-(--size-row),
// var(--size-row)) outside the Foundations pages, and every var(--size-row)
// in globals.css.
function sizeUses(name: string) {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")
  const inCss = css.match(new RegExp(`var\\(--${name}\\)`, "g"))?.length ?? 0
  return countUses(new RegExp(`--${name}(?![\\w-])`, "g")) + inCss
}

function namedSizes() {
  const { size } = theme()
  return sizeGroups.map(({ label, tokens }) => ({
    label,
    rows: tokens.map(([name, job]) => ({ name, px: size[name], job, uses: sizeUses(name) })),
  }))
}

// Every --size token in the theme (the frame's groups may lag behind it).
function sizeTokenCount() {
  return Object.keys(theme().size).filter((name) => name.startsWith("size-")).length
}

// The raw value of a size token, as globals.css writes it (28px).
function sizeSource(name: string) {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")
  return css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim() ?? ""
}

// The invisible hit area's classes on Checkbox (Switch and Radio carry the
// same), and whether Radio has it too.
function hitArea() {
  // Fixed paths, so the build traces only these files.
  const checkbox = readFileSync(join(process.cwd(), "src/components/ui/checkbox.tsx"), "utf8")
  const toggle = readFileSync(join(process.cwd(), "src/components/ui/switch.tsx"), "utf8")
  const radio = readFileSync(join(process.cwd(), "src/components/ui/radio-group.tsx"), "utf8")
  const classes = checkbox.match(/after:-inset-x-\S+ after:-inset-y-[^\s"]+/)?.[0] ?? ""
  return { classes, switchToo: classes !== "" && toggle.includes(classes), radioToo: classes !== "" && radio.includes(classes) }
}

export { controlHeights, hitArea, namedSizes, offHeights, sizeSource, sizeTokenCount }

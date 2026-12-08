import { readFileSync } from "node:fs"
import { join } from "node:path"

import { contrast, type Mode } from "./colour-values"
import { theme } from "./theme"

// The Focus page's facts, read at build time: the focus rules block in
// globals.css (its width, offset and colour, the pieces each rule reaches,
// the declarations each indicator is drawn with), the halo's strength and
// width, and the contrast of each indicator on what sits next to it.

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

function found(text: string, pattern: RegExp, what: string) {
  const match = text.match(pattern)
  if (!match) throw new Error(`Focus page: ${what} not found`)
  return match
}

// The names a rule's selector reaches, from its tags, roles and data-slots.
const pieceNames: Record<string, string> = {
  button: "Buttons",
  a: "links",
  '[role="checkbox"]': "Checkbox",
  '[role="radio"]': "Radio",
  '[role="switch"]': "Switch",
  '[role="tab"]': "tabs",
  '[data-slot="input"]': "Input",
  '[data-slot="textarea"]': "Textarea",
  '[data-slot="select-trigger"]': "Select",
  '[data-slot="native-select"]': "Native Select",
  '[data-slot="input-group"]': "Input Group",
  '[data-slot="combobox-chips"]': "Combobox",
}

const namesOf = (list: string) =>
  list
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => pieceNames[part] ?? part)
    .join(", ")

const modes: Mode[] = ["day", "night"]

function focusValues() {
  const globals = read("src/app/globals.css")
  const input = read("src/components/ui/input.tsx")
  const { size, day } = theme()

  const block = globals.slice(globals.indexOf("The focus rules. Outside any layer"))

  // The outline: what it reaches, and how it is drawn.
  const outlineRule = found(block, /:is\(([^)]*)\):focus-visible:not\([^{]*\{([^}]*)\}/, "the outline rule")
  const outlineFor = namesOf(outlineRule[1])
  const outline = found(outlineRule[2], /outline: [^;]+/, "the outline")[0]
  const offset = Number(found(outlineRule[2], /outline-offset: ([\d.]+)px/, "the outline offset")[1])

  // A clickable row: the same outline, drawn inside.
  const rowRule = found(block, /tr\[tabindex\]:focus-visible \{([^}]*)\}/, "the row rule")[1]
  const rowOffset = found(rowRule, /outline-offset: [^;]+/, "the row offset")[0]

  // Fields: the edge (Input's focus-visible:border-ring, which the theme
  // points at --field-focus) and the halo (the ring's colour, set here).
  const fieldRule = found(block, /:is\(([^)]*)\):not\(\[aria-invalid="true"\][^{]*\{([^}]*)\}/, "the field rule")
  const fieldFor = namesOf(fieldRule[1])
  const haloLine = found(fieldRule[2], /--tw-ring-color: [^;]+/, "the halo colour")[0]
  const edgeLine = found(block, /border-color: var\(--field-focus\)/, "the field edge")[0]
  const ringToken = found(globals, /--color-ring: var\(--([\w-]+)\)/, "the ring utility's colour")[1]
  const haloWidth = found(input, /focus-visible:ring-(\d+)/, "Input's halo width")[1]
  const haloStrength = found(day.halo ?? "", /([\d.]+)%/, "the halo's strength")[1]

  const pair = (text: string, on: string) => modes.map((mode) => contrast(text, on, mode)) as [number, number]

  return {
    width: size["size-focus"],
    offset,
    outline,
    outlineFor,
    rowOffset,
    fieldFor,
    fieldCode: `${edgeLine}; ${haloLine}`,
    edgeToken: ringToken,
    haloWidth,
    contrast: [
      { name: "Outline on the page", tokens: "ring on background", values: pair("ring", "background") },
      { name: "Outline on a hover fill", tokens: "ring on muted", values: pair("ring", "muted") },
      { name: "Field edge", tokens: "field-focus on background", values: pair("field-focus", "background") },
      { name: "Unfocused Checkbox edge", tokens: "mark-edge on background", values: pair("mark-edge", "background") },
      { name: "Halo", tokens: `halo, ${haloStrength}%`, values: pair("halo", "background"), decorative: true },
    ],
  }
}

export { focusValues }

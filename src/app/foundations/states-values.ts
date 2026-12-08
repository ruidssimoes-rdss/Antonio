import { readFileSync } from "node:fs"
import { join } from "node:path"

import { countUses, sources } from "./uses"

// The States page's facts, read at build time: the classes each state is
// made of, from the pieces, and how often each is used in src (Foundations
// left out, as everywhere).

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")

// A class string's whole token, as written in the file.
function classIn(text: string, pattern: RegExp) {
  const found = text.match(pattern)?.[0]
  if (found === undefined) throw new Error(`States page: ${pattern} not found`)
  return found
}

// Title case from a file name: search-input.tsx is Search Input.
const pieceName = (path: string) =>
  path
    .replace(/^.*\//, "")
    .replace(/\.tsx?$/, "")
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ")

function joinNames(names: string[]) {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
}

function statesValues() {
  const button = read("src/components/ui/button.tsx")
  const input = read("src/components/ui/input.tsx")
  const select = read("src/components/ui/select.tsx")
  const toggle = read("src/components/ui/toggle.tsx")
  const field = read("src/components/ui/field.tsx")
  const globals = read("src/app/globals.css")

  // Disabled: Button's opacity, in percent.
  const disabledClass = classIn(button, /disabled:opacity-\d+/)
  const disabledPercent = Number(disabledClass.replace(/\D+/g, ""))

  // Pressed: the class that drops a button, and how far.
  const pressedClass = classIn(button, /active:[^\s"]*translate-y-px/)

  // Hover: bg-tint-*'s mix, from the utility in globals.css; Primary's own fade.
  const tintMix = classIn(globals, /var\(--foreground\) \d+%/).replace(/\D+/g, "") + "%"
  const primaryHover = classIn(button, /hover:bg-primary-[\w-]+/).replace(/^hover:/, "")

  // Toggles that stay pressed: Toggle's aria-pressed fill.
  const toggleUsesSelected = /aria-pressed:bg-selected/.test(toggle)

  // Invalid: the ring's width and strength, Day and Night, from Input.
  const ringWidth = classIn(input, /aria-invalid:ring-\d+/).replace(/\D+/g, "")
  const ringDay = classIn(input, /(?<!dark:)aria-invalid:ring-destructive\/\d+/).replace(/^.*\//, "")
  const ringNight = classIn(input, /dark:aria-invalid:ring-destructive\/\d+/).replace(/^.*\//, "")
  const errorColour = classIn(field.slice(field.indexOf("function FieldError")), /text-destructive[\w-]*/).replace(/^text-/, "")

  // Disabled extras: what a field adds to half opacity.
  const inputDisabledFill = classIn(input, /(?<!dark:)disabled:bg-\S+/).replace(/^disabled:/, "")

  // Loading and read-only: which pieces carry them.
  const filesWith = (pattern: RegExp) =>
    sources()
      .filter(({ path, text }) => path.startsWith("src/components/ui") && pattern.test(text))
      .map(({ path }) => pieceName(path))
  const busyPieces = filesWith(/aria-busy/)
  const buttonHasLoading = /aria-busy|loading/.test(button)
  const inputHasReadOnly = /read-only:/.test(input)
  const selectHasReadOnly = /data-readonly:/.test(select)

  const uses = {
    hover: countUses(/hover:bg-(?:accent|secondary-hover|primary-hover|muted)(?![\w-])/g) + countUses(/hover:bg-tint-[\w-]+/g),
    pressed: countUses(new RegExp(escape(pressedClass), "g")),
    selected: countUses(/bg-selected(?![\w-])/g),
    focus: countUses(/focus-visible:/g),
    disabled: countUses(new RegExp(`${escape(disabledClass)}(?![\\w-])`, "g")),
    invalid: countUses(/aria-invalid:border-destructive(?![\w-])/g),
    loading: countUses(/aria-busy/g),
    readOnly: countUses(/read-only:|data-readonly:/g),
  }

  return {
    disabledClass,
    disabledPercent,
    pressedClass,
    tintMix,
    primaryHover,
    toggleUsesSelected,
    ringWidth,
    ringDay,
    ringNight,
    errorColour,
    inputDisabledFill,
    busyPieces: joinNames(busyPieces),
    buttonHasLoading,
    inputHasReadOnly,
    selectHasReadOnly,
    uses,
  }
}

export { statesValues }

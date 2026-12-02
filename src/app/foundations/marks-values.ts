import { readFileSync } from "node:fs"
import { join } from "node:path"

import { contrast } from "./colour-values"
import { countUses } from "./uses"
import { theme } from "./theme"

// The Marks page's facts, read at build time from checkbox.tsx,
// radio-group.tsx and switch.tsx: sizes from their size, h and w classes (4
// a step), corners through the theme, the disabled opacity, which marks keep
// a Primary edge once checked and invalid, the Switch's hover grow and its
// two durations, and mark-edge's contrast on the page.

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

function found(text: string, pattern: RegExp, what: string) {
  const match = text.match(pattern)
  if (!match) throw new Error(`Marks page: ${what} not found`)
  return match
}

// size-3.5 is 14, h-4.5 is 18.
const step = (value: string) => Number(value) * 4

function marksValues() {
  const checkbox = read("src/components/ui/checkbox.tsx")
  const radio = read("src/components/ui/radio-group.tsx")
  const toggle = read("src/components/ui/switch.tsx")
  const globals = read("src/app/globals.css")
  const { radius } = theme()
  const radiusOf = (name: string) => radius[`radius-${name}`]

  const checkboxCorner = found(checkbox, /\brounded-(\w+)/, "Checkbox's corner")[1]
  const thumb = toggle.slice(toggle.indexOf("SwitchPrimitive.Thumb"))
  const transition = found(toggle, /duration-\[([^,\]]+),([^\]]+)\]/, "the Switch's durations")

  // Disabled: Base UI draws Checkbox and Radio as a span, which :disabled
  // never matches, so disabled: classes do nothing on them; data-disabled:
  // does. A Checkbox also fades inside a Field that holds a disabled input.
  const fades = (text: string) => /data-disabled:opacity-\d+/.test(text)
  const fadesInField = (text: string) => /group-has-disabled\/field:opacity-\d+/.test(text)

  // Checked and invalid: the marks whose edge goes back to Primary.
  const keepsPrimary = (text: string) => /aria-invalid:aria-checked:border-primary/.test(text)
  // In Night, dark:aria-invalid:border-destructive/50 wins over it unless a
  // dark: rule puts Primary back.
  const nightKeepsPrimary = (text: string) =>
    !/dark:aria-invalid:border-destructive/.test(text) || /dark:aria-invalid:aria-checked:border-primary/.test(text)

  return {
    checkbox: {
      size: step(found(checkbox, /\bsize-([\d.]+)/, "Checkbox's size")[1]),
      check: step(found(checkbox, /\[&>svg\]:size-([\d.]+)/, "the check's size")[1]),
      corner: checkboxCorner,
      cornerPx: radiusOf(checkboxCorner),
      icons: found(checkbox, /import \{ ([^}]+) \} from "@\/components\/icons"/, "Checkbox's icons")[1]
        .split(",")
        .map((name) => name.trim()),
      fades: fades(checkbox),
      fadesInField: fadesInField(checkbox),
      disabled: Number(found(checkbox, /disabled:opacity-(\d+)/, "Checkbox's disabled opacity")[1]),
      keepsPrimary: keepsPrimary(checkbox),
      nightKeepsPrimary: nightKeepsPrimary(checkbox),
      invalidRing: Number(found(checkbox, /aria-invalid:ring-(\d+)/, "Checkbox's invalid ring")[1]),
    },
    radio: {
      size: step(found(radio, /aspect-square size-([\d.]+)/, "Radio's size")[1]),
      dot: step(found(radio, /absolute[^"]*?\bsize-([\d.]+)[^"]*rounded-full/, "Radio's dot")[1]),
      round: /aspect-square size-[\d.]+ shrink-0 rounded-full/.test(radio),
      keepsPrimary: keepsPrimary(radio),
      nightKeepsPrimary: nightKeepsPrimary(radio),
      fades: fades(radio),
      fadesInField: fadesInField(radio),
    },
    switch: {
      height: step(found(toggle, /data-\[size=default\]:h-([\d.]+)/, "the Switch's height")[1]),
      width: step(found(toggle, /data-\[size=default\]:w-([\d.]+)/, "the Switch's width")[1]),
      thumb: step(found(thumb, /group-data-\[size=default\]\/switch:size-([\d.]+)/, "the thumb's size")[1]),
      smHeight: step(found(toggle, /data-\[size=sm\]:h-([\d.]+)/, "the small Switch's height")[1]),
      smWidth: step(found(toggle, /data-\[size=sm\]:w-([\d.]+)/, "the small Switch's width")[1]),
      smThumb: step(found(thumb, /group-data-\[size=sm\]\/switch:size-([\d.]+)/, "the small thumb's size")[1]),
      corner: found(toggle, /\brounded-(\w+)/, "the Switch's corner")[1],
      thumbCorner: found(thumb, /\brounded-(\w+)/, "the thumb's corner")[1],
      grow: found(toggle, /hover:scale-\[([\d.]+)\]/, "the Switch's hover grow")[1],
      fillMs: transition[1],
      growMs: transition[2].startsWith("var(--")
        ? found(globals, new RegExp(`${transition[2].slice(4, -1)}: ([\\d.]+ms)`), "the grow's duration")[1]
        : transition[2],
      fades: fades(toggle),
      nightThumb: /dark:data-unchecked:bg-muted-foreground/.test(thumb),
      keepsPrimary: keepsPrimary(toggle),
      // Uses of the small Switch outside Foundations.
      smUses: countUses(/<Switch\b[^>]*size="sm"/g),
    },
    edge: { day: contrast("mark-edge", "background", "day"), night: contrast("mark-edge", "background", "night") },
  }
}

export { marksValues }

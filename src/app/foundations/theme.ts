import { readFileSync } from "node:fs"
import { join } from "node:path"

// Reads the theme straight from the source files at build time, so the
// foundation pages always show what the theme says.

// The text between a selector's braces (blocks here hold no nested braces).
function blockBody(source: string, selector: string) {
  const start = source.indexOf(`${selector} {`)
  if (start === -1) return ""
  const open = source.indexOf("{", start)
  return source.slice(open + 1, source.indexOf("}", open))
}

function variables(body: string) {
  const values: Record<string, string> = {}
  for (const match of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    values[match[1]] = match[2].trim()
  }
  return values
}

// A slice of a file from one marker up to (not including) the next.
function between(source: string, from: string, to: string) {
  const start = source.indexOf(from)
  if (start === -1) return ""
  const end = source.indexOf(to, start + from.length)
  return source.slice(start, end === -1 ? undefined : end).trimEnd()
}

function readTheme() {
  // Fixed paths, so the build traces only these three files.
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")
  const button = readFileSync(join(process.cwd(), "src/components/ui/button.tsx"), "utf8")
  const slider = readFileSync(join(process.cwd(), "src/components/ui/slider.tsx"), "utf8")

  const dayBody = blockBody(css, ":root,\n.light")
  const nightBody = blockBody(css, ".dark")
  const scaleBody = blockBody(css, ":root")
  const typeBody = blockBody(css, "@theme")
  const inlineBody = blockBody(css, "@theme inline")

  const scale = Object.entries(variables(scaleBody))
    .filter(([name]) => name.startsWith("antonio-"))
    .map(([name, hex]) => ({ step: name.slice("antonio-".length), hex: hex.toLowerCase() }))

  const radius = Object.fromEntries(
    Object.entries(variables(inlineBody)).filter(([name]) => name.startsWith("radius-"))
  )

  // Button heights, from the size classes: h-5 is 20px, and so on.
  const sizeBlock = between(button, "      size: {", "\n      },")
  const heights = Object.fromEntries(
    [...sizeBlock.matchAll(/^\s+"?([\w-]+)"?:\s*\n?\s*"h-(\d+)/gm)].map((match) => [match[1], Number(match[2]) * 4])
  )

  return {
    day: variables(dayBody),
    night: variables(nightBody),
    scale,
    type: variables(typeBody),
    radius,
    heights,
    code: {
      colour: `:root,\n.light {${dayBody}}\n\n.dark {${nightBody}}`,
      type: `@theme {${typeBody}}`,
      size: sizeBlock,
      radius: inlineBody
        .split("\n")
        .filter((line) => line.includes("--radius-"))
        .join("\n"),
      variants: between(button, "      variant: {", "\n      },"),
      focus: between(css, "/* Buttons, marks, switch, tabs, links", "/* A Select opened"),
      icons: between(css, "/* Icon strokes", "/*\n  Focus E."),
      springs: [...slider.matchAll(/^const (firm|rubber|sway) = .*$/gm)].map((match) => match[0]).join("\n"),
    },
  }
}

type Theme = ReturnType<typeof readTheme>

let cached: Theme | undefined

function theme() {
  cached ??= readTheme()
  return cached
}

// The scale step a colour sits on, by its hex; "red" for the destructive hue.
function stepOf(value: string | undefined) {
  if (!value) return ""
  const match = theme().scale.find(({ hex }) => hex === value.toLowerCase())
  return match ? match.step : value.startsWith("oklch") ? "red" : ""
}

export { theme, stepOf }
export type { Theme }

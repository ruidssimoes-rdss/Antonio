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

// Every body of a selector's blocks, in order (the sizes sit in the second
// plain @theme block, after the type steps).
function blockBodies(source: string, selector: string) {
  const bodies: string[] = []
  let start = source.indexOf(`${selector} {`)
  while (start !== -1) {
    const open = source.indexOf("{", start)
    bodies.push(source.slice(open + 1, source.indexOf("}", open)))
    start = source.indexOf(`${selector} {`, open)
  }
  return bodies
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

// A length in px from a theme value: px, rem (16 a rem), var() of another
// value in the same table, and calc() with + - * / and brackets. Anything
// else gives NaN, so a value the reader cannot follow never shows a number.
function pxOf(value: string | undefined, table: Record<string, string>, depth = 0): number {
  if (value === undefined || depth > 8) return NaN
  const resolved = value.replace(/var\(--([\w-]+)\)/g, (_, name: string) => `(${pxOf(table[name], table, depth + 1)}px)`)
  const tokens = resolved.replace(/calc\(/g, "(").match(/-?[\d.]+(?:px|rem)?|[-+*/()]/g) ?? []
  let at = 0
  const sum = (): number => {
    let total = product()
    while (tokens[at] === "+" || tokens[at] === "-") total = tokens[at++] === "+" ? total + product() : total - product()
    return total
  }
  const product = (): number => {
    let total = factor()
    while (tokens[at] === "*" || tokens[at] === "/") total = tokens[at++] === "*" ? total * factor() : total / factor()
    return total
  }
  const factor = (): number => {
    const token = tokens[at++]
    if (token === "(") {
      const inner = sum()
      at++
      return inner
    }
    if (token === undefined) return NaN
    const number = parseFloat(token)
    return token.endsWith("rem") ? number * 16 : number
  }
  const result = sum()
  return at === tokens.length ? result : NaN
}

function readTheme() {
  // Fixed paths, so the build traces only these files.
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")
  const button = readFileSync(join(process.cwd(), "src/components/ui/button.tsx"), "utf8")
  const tailwind = readFileSync(join(process.cwd(), "node_modules/tailwindcss/theme.css"), "utf8")

  const dayBody = blockBody(css, ":root,\n.light")
  const nightBody = blockBody(css, ".dark")
  const scaleBody = blockBody(css, ":root")
  const typeBody = blockBody(css, "@theme")
  const inlineBody = blockBody(css, "@theme inline")

  const scale = Object.entries(variables(scaleBody))
    .filter(([name]) => name.startsWith("antonio-"))
    .map(([name, hex]) => ({ step: name.slice("antonio-".length), hex: hex.toLowerCase() }))

  const day = variables(dayBody)
  const sizes = variables(blockBodies(css, "@theme")[1] ?? "")
  const inline = variables(inlineBody)
  // Every length the pages show, in px: the radius steps (which read
  // --radius), the sizes, and the breakpoints from the default theme.
  const lengths = { ...day, ...inline, ...sizes }
  const radius = Object.fromEntries(
    Object.keys(inline)
      .filter((name) => name.startsWith("radius-"))
      .map((name) => [name, pxOf(inline[name], lengths)])
  )
  const size = Object.fromEntries(Object.keys(sizes).map((name) => [name, pxOf(sizes[name], lengths)]))
  const breakpoints = Object.entries(variables(tailwind))
    .filter(([name]) => name.startsWith("breakpoint-"))
    .map(([name, value]) => ({ name: name.slice("breakpoint-".length), px: pxOf(value, {}) }))

  // Button heights, from the size classes: h-5 is 20px, and so on.
  const sizeBlock = between(button, "      size: {", "\n      },")
  const heights = Object.fromEntries(
    [...sizeBlock.matchAll(/^\s+"?([\w-]+)"?:\s*\n?\s*"h-(\d+)/gm)].map((match) => [match[1], Number(match[2]) * 4])
  )

  return {
    day,
    night: variables(nightBody),
    scale,
    type: variables(typeBody),
    radius,
    size,
    breakpoints,
    heights,
    code: {
      colour: `:root,\n.light {${dayBody}}\n\n.dark {${nightBody}}`,
      type: `@theme {${typeBody}}`,
      size: sizeBlock,
      radius: [`--radius: ${day.radius};`, ...inlineBody.split("\n").filter((line) => line.includes("--radius-"))]
        .map((line) => line.trim())
        .join("\n"),
      sizes: ["size-row", "size-row-label", "size-pill", "size-thumb", "size-focus"]
        .map((name) => `--${name}: ${sizes[name]};`)
        .join("\n"),
      layout: [
        ...["size-page", "size-page-gutters", "size-aside"].map((name) => `--${name}: ${sizes[name]};`),
        "",
        "/* Breakpoints, from the default theme */",
        ...Object.entries(variables(tailwind))
          .filter(([name]) => name.startsWith("breakpoint-"))
          .map(([name, value]) => `--${name}: ${value};`),
      ].join("\n"),
      variants: between(button, "      variant: {", "\n      },"),
      focus: between(css, "/* Buttons, marks, switch, tabs, links", "/* A Select opened"),
      icons: between(css, "/* Icon strokes", "/*\n  Focus E."),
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
  if (match) return match.step
  // Destructive is the only red: an oklch value with a hue under 40.
  const hue = /^oklch\([\d.]+ [\d.]+ ([\d.]+)\)$/.exec(value)?.[1]
  return hue !== undefined && Number(hue) < 40 ? "red" : ""
}

export { theme, stepOf }
export type { Theme }

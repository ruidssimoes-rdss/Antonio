import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { sources } from "./uses"

// The Icons page's facts, read at build time: the set from icons.tsx and
// site-icons.tsx (one entry per drawing, aliases folded into the drawing they name), the grid
// and stroke from the Icon base and globals.css, each icon's references in
// src (imports included, icons.tsx and the Foundations pages left out), the
// explicit uses of each icon size, the icon in a Button from button.tsx and
// in a menu row from menuRow, and how many icon Buttons carry a name.

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

function found(text: string, pattern: RegExp, what: string) {
  const match = text.match(pattern)
  if (!match) throw new Error(`Icons page: ${what} not found`)
  return match
}

// gap-1.5 is 6, size-3.5 is 14.
const step = (value: string) => Number(value) * 4

// The text of a JSX opening tag starting at index, braces and quotes
// followed, so an arrow or a > inside a prop never ends it early.
function tagAt(text: string, index: number) {
  let depth = 0
  let quote = ""
  for (let at = index + 1; at < text.length; at++) {
    const char = text[at]
    if (quote) {
      if (char === quote && text[at - 1] !== "\\") quote = ""
      continue
    }
    if (char === '"' || char === "'" || char === "`") quote = char
    else if (char === "{") depth++
    else if (char === "}") depth--
    else if (char === ">" && depth === 0) return text.slice(index, at + 1)
  }
  return ""
}

// An icon Button names its action when the Button, or the element it is
// the render of, carries aria-label, or its content holds sr-only words.
function iconButtons(files: { text: string }[]) {
  let total = 0
  let named = 0
  for (const { text } of files) {
    for (const match of text.matchAll(/<Button\b/g)) {
      const tag = tagAt(text, match.index)
      if (!/\bsize=(?:"icon(?:-xs|-sm|-lg)?"|\{\s*["']icon)/.test(tag)) continue
      total++
      let ok = /aria-label/.test(tag)
      const before = text.slice(0, match.index)
      if (!ok && /render\s*=\s*\{?\s*$/.test(before)) {
        // The render of an element (or a default render prop): that element's
        // own tag, or the next element after the default, and its content.
        const outerAt = before.search(/<[A-Za-z][\w.]*[^<]*$/)
        const outer = outerAt === -1 ? "" : tagAt(text, outerAt)
        const after = text.slice(match.index + tag.length, match.index + tag.length + 400)
        ok = /aria-label/.test(outer) || /aria-label|sr-only/.test(after.split(/<\/[A-Z]/)[0])
      }
      if (!ok && !tag.endsWith("/>")) {
        const rest = text.slice(match.index + tag.length)
        ok = /sr-only|aria-label/.test(rest.slice(0, rest.indexOf("</Button>")))
      }
      if (ok) named++
    }
  }
  return { total, named }
}

const iconSizes = [
  { className: "size-3", job: "Extra small buttons, Badge, Kbd" },
  { className: "size-3.5", job: "Menu rows, small buttons, the Checkbox check" },
  { className: "size-4", job: "The default: buttons, inputs, nav" },
  { className: "size-5", job: "Brand Mark lg, Empty and Error State" },
  { className: "size-6", job: "Feature Grid in Blocks, Alert Dialog's media, a vertical Attachment" },
]

function iconsValues() {
  const icons = read("src/components/icons.tsx")
  const siteIcons = read("src/components/site-icons.tsx")
  const button = read("src/components/ui/button.tsx")
  const globals = read("src/app/globals.css")
  // dropdown-menu.tsx is a client module: read its row classes as text.
  const menuRow = found(read("src/components/ui/dropdown-menu.tsx"), /const menuRow =\s*"([^"]*)"/, "the menu row")[1]
  const { type } = theme()

  // The set: every exported name, folded onto the drawings. A drawing is a
  // function in icons.tsx; an alias is const XIcon = CloseIcon.
  // Both files: icons.tsx ships with the pieces, site-icons.tsx is the site's own.
  const exportsOf = (text: string) =>
    found(text, /^export \{([^}]*)\}/m, "the export list")[1]
      .split(",")
      .map((name) => name.trim())
      .filter((name) => /^\w+Icon$/.test(name))
  const exported = [...exportsOf(icons), ...exportsOf(siteIcons)]
  const kit = new Set(exportsOf(icons))
  const both = icons + siteIcons
  const drawn = new Set([...both.matchAll(/^function (\w+Icon)\(/gm)].map((match) => match[1]))
  const aliases = new Map([...both.matchAll(/^const (\w+Icon) = (\w+Icon)$/gm)].map((match) => [match[1], match[2]]))
  // A to Z by the name shown (without Icon), so Calendar comes before
  // CalendarCheck.
  const shown = (name: string) => name.replace(/Icon$/, "")
  const names = exported.filter((name) => drawn.has(name)).sort((a, b) => shown(a).localeCompare(shown(b)))

  const iconFiles = [join("src", "components", "icons.tsx"), join("src", "components", "site-icons.tsx")]
  const files = sources().filter(({ path }) => !iconFiles.includes(path))
  const references: Record<string, number> = {}
  for (const name of names) references[name] = 0
  for (const { text } of files) {
    for (const match of text.matchAll(/\b\w+Icon\b/g)) {
      const name = aliases.get(match[0]) ?? match[0]
      if (name in references) references[name]++
    }
  }
  const unused = names.filter((name) => references[name] === 0)

  // The Icon base: its grid, stroke and aria-hidden; the non-scaling stroke
  // from the .icon class in globals.css.
  const base = icons.slice(icons.indexOf("function Icon("), icons.indexOf("function Icon(") + 800)
  const grid = Number(found(base, /viewBox="0 0 (\d+) \1"/, "the grid")[1])
  const stroke = Number(found(base, /strokeWidth="([\d.]+)"/, "the stroke")[1])
  const nonScaling = /\.icon \*\s*\{\s*vector-effect: non-scaling-stroke;/.test(globals)
  const hidden = /aria-hidden="true"/.test(base)

  // Explicit uses of each size: the class on an icon element, or on svg
  // through a selector ([&_svg]:size-4, [&>svg]:size-3).
  const sizes = iconSizes.map(({ className, job }) => {
    const size = className.replace("size-", "").replace(".", "\\.")
    const onIcon = new RegExp(`<\\w*Icon\\b[^>]*?(?<![\\w-])size-${size}(?![\\w.])`, "g")
    const onSvg = new RegExp(`svg[^\\s"\`]*?\\]:size-${size}(?![\\w.])`, "g")
    let uses = 0
    for (const { text } of files) uses += (text.match(onIcon)?.length ?? 0) + (text.match(onSvg)?.length ?? 0)
    return { className, px: step(className.replace("size-", "")), job, uses }
  })

  // In a button: the base icon size, the default size's height, gap and
  // padding, and the padding on the icon's side.
  const defaultSize = found(button, /default:\s*"(h-\d[^"]*)"/, "Button's default size")[1]
  const inButton = {
    icon: step(found(button, /\[&_svg:not\(\[class\*='size-'\]\)\]:size-([\d.]+)/, "Button's icon size")[1]),
    height: step(found(defaultSize, /\bh-([\d.]+)/, "Button's height")[1]),
    gap: step(found(defaultSize, /\bgap-([\d.]+)/, "Button's gap")[1]),
    padding: step(found(defaultSize, /\bpx-([\d.]+)/, "Button's padding")[1]),
    iconSide: step(found(defaultSize, /icon=inline-start\]:pl-([\d.]+)/, "Button's icon side")[1]),
  }

  // In a row: the menu row's icon size, gap and icon colour.
  const inRow = {
    icon: step(found(menuRow, /:size-([\d.]+)/, "the row's icon size")[1]),
    gap: step(found(menuRow, /\bgap-([\d.]+)/, "the row's gap")[1]),
    colour: found(menuRow, /\*:\[svg\]:text-([\w-]+)/, "the row's icon colour")[1],
  }

  // In a line of text: the body line box.
  const line = Number.parseFloat(type["text-sm--line-height"])

  return {
    names,
    kitCount: names.filter((name) => kit.has(name)).length,
    references,
    unused,
    grid,
    stroke,
    nonScaling,
    hidden,
    sizes,
    inButton,
    inRow,
    line,
    buttons: iconButtons(files),
  }
}

export { iconsValues }

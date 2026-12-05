// Builds António's icon files from the raw drawings in icons/.
//
//   icons/kit/*.svg   ->  src/components/icons.tsx       (ships with the pieces: antonio-icons)
//   icons/site/*.svg  ->  src/components/site-icons.tsx  (the site's own, never installed)
//   icons/aliases.json   second names for one drawing, { "XIcon": "CloseIcon" }
//
// Draw on the 16 grid, 1.4px stroke, round caps and joins, 2px corners, currentColor, and
// export the SVG into the right folder. The file name is the component name:
// calendar-check.svg becomes CalendarCheckIcon. Each file is cleaned with
// SVGO, then written as JSX on the shared Icon base, so nobody edits paths by
// hand. A drawing with fill="currentColor" on its root (a filled state icon)
// keeps that fill; every other root attribute comes from the base.
//
// Two layers. class="i2" marks the secondary layer (40% at rest), class="if"
// a part that fills when the icon is active (an outline at rest, or invisible
// when it has stroke="none"). António's CSS (globals.css) does the switch.
//
// The kit file holds every icon a piece or block imports, every icon a code
// sample on the site shows, and every icon an app on António already
// imports. The site file holds the rest. A piece can never import the site
// file: the registry build stops on it.
//
// Run: npm run icons:build. Both .tsx files are generated: change the SVGs.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { optimize } from "svgo"

const root = join(import.meta.dirname, "..")
const aliases = JSON.parse(readFileSync(join(root, "icons/aliases.json"), "utf8"))

const svgoConfig = {
  multipass: true,
  floatPrecision: 3,
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          // Keep circles, rects and lines as drawn, and one element per shape:
          // the files stay readable and diffs stay small.
          convertShapeToPath: false,
          mergePaths: false,
          collapseGroups: false,
          moveElemsAttrsToGroup: false,
          moveGroupAttrsToElems: false,
          removeUnknownsAndDefaults: { keepRoleAttr: true, keepDataAttrs: false },
        },
      },
    },
    "removeDimensions",
    { name: "removeAttrs", params: { attrs: ["style", "id", "data-.*"] } },
  ],
}

// The one stroke, in CSS px at every size (non-scaling, globals.css).
const stroke = "1.4"

// The base's own root attributes; anything else on a root is an error.
const baseRoot = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 16 16",
  stroke: "currentColor",
  "stroke-width": stroke,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
}

const pascal = (file) =>
  file
    .replace(/\.svg$/, "")
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("") + "Icon"

const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())

const layers = new Set(["i2", "if"])

function attributes(text) {
  return [...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value])
}

// SVGO's output is one line of plain elements; turn it into indented JSX.
function toJsx(inner, file) {
  const lines = []
  let depth = 3
  for (const [, close, name, attrText, selfClose] of inner.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>/g)) {
    if (close) {
      depth--
      lines.push(`${"  ".repeat(depth)}</${name}>`)
      continue
    }
    if (!["path", "circle", "rect", "line", "polyline", "polygon", "ellipse", "g"].includes(name)) {
      throw new Error(`${file}: <${name}> is not allowed in an icon`)
    }
    const attrs = attributes(attrText)
      .map(([key, value]) => {
        if (key !== "class") return `${camel(key)}="${value}"`
        if (!value.split(" ").every((layer) => layers.has(layer))) throw new Error(`${file}: class is only i2 or if`)
        return `className="${value}"`
      })
      .join(" ")
    lines.push(`${"  ".repeat(depth)}<${name}${attrs ? " " + attrs : ""}${selfClose ? " />" : ">"}`)
    if (!selfClose) depth++
  }
  return lines.join("\n")
}

function build(folder) {
  const files = readdirSync(join(root, "icons", folder))
    .filter((file) => file.endsWith(".svg"))
    .sort()
  return files.map((file) => {
    const raw = readFileSync(join(root, "icons", folder, file), "utf8")
    const { data } = optimize(raw, { ...svgoConfig, path: file })
    const [, rootText, inner] = data.match(/^<svg([^>]*)>([\s\S]*)<\/svg>$/) ?? []
    if (rootText === undefined) throw new Error(`${file}: not an svg`)
    let filled = false
    for (const [key, value] of attributes(rootText)) {
      if (key === "fill") filled = value === "currentColor"
      else if (key === "stroke-width" && value !== stroke) throw new Error(`${file}: strokes are ${stroke}px`)
      else if (key === "viewBox" && value !== baseRoot.viewBox) throw new Error(`${file}: draw on the 16 grid`)
      else if (!(key in baseRoot)) throw new Error(`${file}: root attribute ${key} is not allowed`)
    }
    return { name: pascal(file), filled, jsx: toJsx(inner, file) }
  })
}

function source(icons, { kit }) {
  const names = new Set(icons.map(({ name }) => name))
  const ownAliases = Object.entries(aliases).filter(([, target]) => names.has(target))
  const body = icons
    .map(
      ({ name, filled, jsx }) => `function ${name}(props: IconProps) {
  return (
    <Icon${filled ? ' fill="currentColor"' : ""} {...props}>
${jsx}
    </Icon>
  )
}
`,
    )
    .join("\n")
  const aliasLines = ownAliases.map(([alias, target]) => `const ${alias} = ${target}\n`).join("")
  const exported = [...icons.map(({ name }) => name), ...ownAliases.map(([alias]) => alias)].sort()
  return `import type { JSX, SVGProps } from "react"

// ${kit ? "António Icons" : "The site's own icons (never installed), on the same base"}. Generated by scripts/build-icons.mjs from
// icons/${kit ? "kit" : "site"}/*.svg: change the drawings there, not this file.
// 16 grid, currentColor. The .icon class gives every child a non-scaling
// stroke (globals.css), so strokes draw at ${stroke}px at any size.
type IconProps = SVGProps<SVGSVGElement>

type IconComponent = (props: IconProps) => JSX.Element

function Icon({ children, className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="${stroke}"
      className={className ? \`icon \${className}\` : "icon"}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

${body}
${aliasLines}${aliasLines ? "\n" : ""}export type { IconComponent, IconProps }

export {
${exported.map((name) => `  ${name},`).join("\n")}
}
`
}

const kit = build("kit")
const site = build("site")
const clash = kit.filter(({ name }) => site.some((other) => other.name === name))
if (clash.length) throw new Error(`In both kit and site: ${clash.map(({ name }) => name).join(", ")}`)

writeFileSync(join(root, "src/components/icons.tsx"), source(kit, { kit: true }))
writeFileSync(join(root, "src/components/site-icons.tsx"), source(site, { kit: false }))
console.log(`icons.tsx: ${kit.length} drawings. site-icons.tsx: ${site.length} drawings.`)

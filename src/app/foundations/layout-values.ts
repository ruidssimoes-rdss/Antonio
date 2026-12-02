import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { countUses, sources } from "./uses"

// The Layout page's facts, read at build time: the shell's class strings
// from site-shell.tsx, the page column's from the Foundations route, the
// numbers those classes make (a step is 4px), the breakpoints and container
// sizes from Tailwind's theme.css, and uses counted in src.

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

// The first className string after an anchor in a file.
function classAfter(source: string, anchor: string) {
  const at = source.indexOf(anchor)
  if (at === -1) return ""
  return /className="([^"]+)"/.exec(source.slice(at))?.[1] ?? ""
}

// The classes that size, space or shape a region: display (hidden, block),
// width, height, max width, padding, margin, gap, corner and the plain
// border. Colour, position, overflow and motion are left out.
function shapeClasses(classes: string) {
  return classes
    .split(/\s+/)
    .filter((name) => /^(?:[\w-]+:)*(?:hidden$|block$|border$|rounded|m[xy]?-|p[xytblr]?-|gap-|w-|h-|max-w-)/.test(name))
    .join(" ")
}

// The px a class makes, 4 a step: step(classes, "md:p") reads md:p-3 as 12.
function step(classes: string, utility: string) {
  const match = new RegExp(`(?:^|\\s)${utility.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-([\\d.]+)(?=\\s|$)`).exec(classes)
  return match ? Number(match[1]) * 4 : NaN
}

function readLayout() {
  const { size, radius, breakpoints } = theme()
  const shellSource = read("src/app/site-shell.tsx")
  const routeSource = read("src/app/foundations/[slug]/page.tsx")
  const tailwind = read("node_modules/tailwindcss/theme.css")
  const css = read("src/app/globals.css")

  const raw = {
    shell: classAfter(shellSource, "return (\n    <div"),
    sidebar: classAfter(shellSource, "data-site-side"),
    panel: classAfter(shellSource, 'data-slot="site-panel"'),
    header: classAfter(shellSource, 'data-slot="app-shell-top"'),
    content: classAfter(shellSource, "onScrollCapture"),
    page: classAfter(routeSource, "data-page-content"),
    sheet: classAfter(shellSource, "<SheetContent"),
  }

  const page = size["size-page"]
  const shellPad = step(raw.shell, "md:p")
  const shellGap = step(raw.shell, "md:gap")
  const rail = step(raw.sidebar, "md:w")
  const sidebar = step(raw.sidebar, "lg:w")
  const corner = /rounded-([\w-]+)/.exec(raw.panel)?.[1]
  const panelCorner = corner ? (radius[`radius-${corner}`] ?? NaN) : NaN
  const headerTop = step(raw.header, "md:pt")
  const headerBottom = step(raw.header, "md:pb")
  const headerBottomPhone = step(raw.header, "pb")
  const contentTop = step(raw.content, "md:pt")
  const contentBottom = step(raw.content, "md:pb")
  const gutterPhone = step(raw.content, "px")
  const gutter = step(raw.content, "md:px")
  const border = raw.panel.includes("md:border") ? 1 : 0

  // At the frame's 1440 window: the panel and the page inside it, and the
  // window from which the page reaches its cap.
  const reference = 1440
  const panelAt = reference - 2 * shellPad - sidebar - shellGap
  const pageAt = Math.min(page, panelAt - 2 * border - 2 * gutter)
  const capFrom = page + 2 * gutter + 2 * border + 2 * shellPad + sidebar + shellGap

  const sm = breakpoints.find(({ name }) => name === "sm")?.px ?? NaN
  const md = breakpoints.find(({ name }) => name === "md")?.px ?? NaN
  const lg = breakpoints.find(({ name }) => name === "lg")?.px ?? NaN

  // Prefix uses: sm: and max-sm: as classes (a colon not opening a value).
  const prefixUses = (name: string) =>
    countUses(new RegExp(`(?<![\\w@/:\\[-])(?:max-)?${name}:(?=[\\w!\\[(*@-])`, "g"))
  const containers = Object.fromEntries(
    [...tailwind.matchAll(/--container-([\w-]+):\s*([\d.]+)rem;/g)].map((match) => [match[1], Number(match[2]) * 16])
  )
  // Container queries on named containers: @md/field-group: and so on.
  const queryPattern = /@(\dxs|xs|sm|md|lg|xl|\dxl)\/([\w-]+):/g
  const queries = sources().flatMap(({ text }) => [...text.matchAll(queryPattern)].map((match) => ({ at: match[1], container: match[2] })))
  const querySizes = [...new Set(queries.map(({ at }) => at))].sort((a, b) => (containers[a] ?? 0) - (containers[b] ?? 0))
  const queryContainers = [...new Set(queries.map(({ container }) => container))].map((container) => {
    const words = container.replace(/-/g, " ")
    return words.charAt(0).toUpperCase() + words.slice(1)
  })

  const rows = [
    { prefix: "sm:", from: sm, changes: "Grids go to 2 and 3 columns, dialog footers to a row", uses: prefixUses("sm") },
    { prefix: "md:", from: md, changes: `The sidebar rail and shell padding appear; ${gutter} gutters`, uses: prefixUses("md") },
    { prefix: "lg:", from: lg, changes: `The full ${sidebar} sidebar`, uses: prefixUses("lg") },
    ...breakpoints
      .filter(({ name }) => !["sm", "md", "lg"].includes(name))
      .map(({ name, px }) => ({ prefix: `${name}:`, from: px, changes: "", uses: prefixUses(name) })),
  ].map((row) => ({ ...row, changes: row.uses === 0 ? "No uses" : row.changes }))

  const sheetWidth = step(raw.sheet, "w")
  const blockClasses = classAfter(read("src/components/blocks/section-header.tsx"), "<section")
  // App Shell's content: the first string in the cn() after its page's ScrollProgress.
  const appShell = read("src/components/ui/app-shell.tsx")
  const appContent = /className=\{cn\(\s*"([^"]+)"/.exec(appShell.slice(appShell.indexOf("const page = (")))?.[1] ?? ""
  const wide = /max-w-(\w+)/.exec(blockClasses)?.[1] ?? ""
  // The page column is used by the Foundations route too: it counts here,
  // since it is a real use and not a class shown as text.
  const pageClass = "max-w-(--size-page)"
  const pageUses = countUses(/max-w-\(--size-page\)/g) + (routeSource.match(/max-w-\(--size-page\)/g)?.length ?? 0)

  const widths = [
    { surface: "Site pages", width: String(page), classes: pageClass, uses: pageUses },
    {
      surface: "Blocks, marketing",
      width: String(containers[wide]),
      classes: blockClasses,
      uses: countUses(new RegExp(`max-w-${wide}(?![\\w-])`, "g"), ["src/components/blocks"]),
    },
    { surface: "App Shell content", width: "fluid", classes: shapeClasses(appContent), uses: undefined },
    {
      surface: "App Shell aside",
      width: String(size["size-aside"]),
      classes: "w-(--size-aside)",
      uses: countUses(/w-\(--size-aside\)/g),
    },
    {
      surface: "Library nav",
      width: String(size["size-library-nav"]),
      classes: "w-(--size-library-nav)",
      uses: countUses(/w-\(--size-library-nav\)/g),
    },
    { surface: "Phone nav", width: String(sheetWidth), classes: `Sheet ${raw.sheet}`, uses: countUses(new RegExp(raw.sheet.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) },
  ]

  return {
    page,
    pageAt,
    capFrom,
    reference,
    panelAt,
    shellPad,
    shellGap,
    rail,
    sidebar,
    panelCorner,
    headerTop,
    headerBottom,
    headerBottomPhone,
    contentTop,
    contentBottom,
    gutter,
    gutterPhone,
    border,
    md,
    lg,
    regions: {
      shell: shapeClasses(raw.shell),
      sidebar: shapeClasses(raw.sidebar),
      panel: shapeClasses(raw.panel),
      header: shapeClasses(raw.header),
      content: shapeClasses(raw.content),
      page: shapeClasses(raw.page),
      gutter: raw.content
        .split(/\s+/)
        .filter((name) => /^(?:[\w-]+:)?px-/.test(name))
        .join(" "),
    },
    noBreakpoint: !css.includes("--breakpoint"),
    breakpoints,
    rows,
    query: {
      prefix: querySizes.map((name) => `@${name}/`).join(" "),
      from: querySizes.map((name) => containers[name]).join(", "),
      containers: queryContainers,
      uses: queries.length,
    },
    widths,
    blockWidth: containers[wide],
    blockClass: `max-w-${wide}`,
    libraryNav: size["size-library-nav"],
    libraryNavUses: countUses(/--size-library-nav/g),
    sidebarClass: `lg:w-${sidebar / 4}`,
  }
}

let cached: ReturnType<typeof readLayout> | undefined

function layout() {
  cached ??= readLayout()
  return cached
}

export { layout }

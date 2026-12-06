import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { countUses, sources } from "./uses"

// The Layout page's facts, read at build time: the shell's class strings
// from App Shell's Strip (app-shell.tsx, which the site uses), the page column's from the Foundations route, the
// numbers those classes make (a step is 4px), the breakpoints and container
// sizes from Tailwind's theme.css, and uses counted in src.

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

// The first className string after an anchor in a file, plain or the
// first string in a cn().
function classAfter(source: string, anchor: string) {
  const at = source.indexOf(anchor)
  if (at === -1) return ""
  return /className=(?:"([^"]+)"|\{cn\(\s*"([^"]+)")/.exec(source.slice(at))?.slice(1).find(Boolean) ?? ""
}

// One class per variant and utility, the first: a cn() lists the compact
// gutter branch (the default) before the wide one, so this keeps compact.
function firstPerUtility(classes: string) {
  const seen = new Set<string>()
  return classes
    .split(/\s+/)
    .filter((name) => {
      const key = name.replace(/-[^-:/]+$/, "")
      if (!name || seen.has(key)) return false
      seen.add(key)
      return true
    })
    .join(" ")
}

// Every class string in a stretch of a file, joined (a cn() with branches).
function classesBetween(source: string, from: string, to: string) {
  const start = source.indexOf(from)
  const end = source.indexOf(to, start)
  if (start === -1 || end === -1) return ""
  return [...source.slice(start, end).matchAll(/"([^"]*)"/g)].map((match) => match[1]).join(" ")
}

// The classes that size, space or shape a region: display (hidden, block),
// width, height, max width, padding, margin, gap, corner and the plain
// border. Colour, position, overflow and motion are left out.
function shapeClasses(classes: string) {
  return classes
    .split(/\s+/)
    .filter((name) => /^(?:[\w@/-]+:)*(?:hidden$|block$|border$|rounded|m[xy]?-|p[xytblr]?-|gap-|w-|h-|max-w-)/.test(name))
    .join(" ")
}

// The px a class makes, 4 a step: step(classes, "md:p") reads md:p-3 as 12.
// last takes the last one, where a cn() lists one per branch.
function step(classes: string, utility: string, last = false) {
  const pattern = new RegExp(`(?:^|\\s)${utility.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}-([\\d.]+)(?=\\s|$)`, "g")
  const matches = [...classes.matchAll(pattern)]
  const match = last ? matches.at(-1) : matches[0]
  return match ? Number(match[1]) * 4 : NaN
}

function readLayout() {
  const { size, radius, breakpoints } = theme()
  const shellSource = read("src/components/ui/app-shell.tsx")
  const routeSource = read("src/app/foundations/[slug]/page.tsx")
  const tailwind = read("node_modules/tailwindcss/theme.css")
  const css = read("src/app/globals.css")

  const raw = {
    shell: classAfter(shellSource, "inert={takeoverOpen || (panelFull && panelOpen)}"),
    sidebar: classesBetween(shellSource, "const column = cn(", ")\n"),
    panel: classAfter(shellSource, 'data-slot="app-shell-panel"'),
    header: firstPerUtility(classesBetween(shellSource, 'data-slot="app-shell-top"', "// Before the measure")),
    content: firstPerUtility(classesBetween(shellSource, "viewportRef={setMainRefs}", 'data-slot="app-shell-content"')),
    page: classAfter(routeSource, "data-page-content"),
    sheet: classAfter(shellSource, 'side="left"\n              closeLabel={labels.close}'),
  }

  const page = size["size-page"]
  const shellPad = step(raw.shell, "p")
  const shellGap = step(raw.shell, "gap")
  const rail = step(raw.sidebar, "group-data-folded/app-shell:w")
  // The content room under which the sidebar starts folded.
  const foldRoom = Number(/const foldRoom = (\d+)/.exec(shellSource)?.[1] ?? NaN)
  const sidebar = step(raw.sidebar, "w")
  const corner = /rounded-([\w-]+)/.exec(raw.panel)?.[1]
  const panelCorner = corner ? (radius[`radius-${corner}`] ?? NaN) : NaN
  const wide = "@3xl/app-shell:"
  const headerTop = step(raw.header, `${wide}pt`)
  const headerBottom = step(raw.header, `${wide}pb`)
  const headerBottomPhone = step(raw.header, "pb")
  const contentTop = step(raw.content, `${wide}pt`)
  const contentBottom = step(raw.content, `${wide}pb`)
  const gutterPhone = step(raw.content, "px")
  const gutter = step(raw.content, `${wide}px`)
  // The compact gutter's wide step, from a window of --container-wide.
  const gutterWide = step(raw.content, "@wide/app-shell:px")
  const wideFrom = Number(/--container-wide:\s*([\d.]+)rem/.exec(css)?.[1] ?? NaN) * 16
  const border = /(?:^|\s)border(?=\s|$)/.test(raw.panel) ? 1 : 0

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
    { prefix: "md:", from: md, changes: `The sidebar appears: ${sidebar}px open, ${rail}px folded. ${gutter}px gutters`, uses: prefixUses("md") },
    { prefix: "lg:", from: lg, changes: "Search shows as a field in the top strip", uses: prefixUses("lg") },
    ...breakpoints
      .filter(({ name }) => !["sm", "md", "lg"].includes(name))
      .map(({ name, px }) => ({
        prefix: `${name}:`,
        from: px,
        changes: "",
        uses: prefixUses(name),
      })),
  ].map((row) => ({ ...row, changes: row.uses === 0 ? "No uses" : row.changes }))

  const sheetWidth = step(raw.sheet, "w")
  const blockClasses = classAfter(read("src/components/blocks/section-header.tsx"), "<section")
  // App Shell's content: the first string in the cn() after its page's ScrollProgress.
  const appShell = read("src/components/ui/app-shell.tsx")
  const appContent = /className=\{cn\(\s*"([^"]+)"/.exec(appShell.slice(appShell.indexOf("const page = (")))?.[1] ?? ""
  const blockWide = /max-w-(\w+)/.exec(blockClasses)?.[1] ?? ""
  // The page column is used by the Foundations route too: it counts here,
  // since it is a real use and not a class shown as text.
  const pageClass = "max-w-(--size-page)"
  const pageUses = countUses(/max-w-\(--size-page\)/g) + (routeSource.match(/max-w-\(--size-page\)/g)?.length ?? 0)

  const widths = [
    { surface: "Site pages", width: String(page), classes: pageClass, uses: pageUses },
    {
      surface: "Blocks, marketing",
      width: String(containers[blockWide]),
      classes: blockClasses,
      uses: countUses(new RegExp(`max-w-${blockWide}(?![\\w-])`, "g"), ["src/components/blocks"]),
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
    foldRoom,
    panelCorner,
    headerTop,
    headerBottom,
    headerBottomPhone,
    contentTop,
    contentBottom,
    gutter,
    gutterPhone,
    gutterWide,
    wideFrom,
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
    blockWidth: containers[blockWide],
    blockClass: `max-w-${blockWide}`,
    libraryNav: size["size-library-nav"],
    libraryNavUses: countUses(/--size-library-nav/g),
    sidebarClass: `w-${sidebar / 4}`,
  }
}

let cached: ReturnType<typeof readLayout> | undefined

function layout() {
  cached ??= readLayout()
  return cached
}

export { layout }

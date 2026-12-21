import { allowedWidths, lookOf, readPath, type BlockManifestEntry, type PackManifest, type ScreenManifestEntry, type Spacing, type Width } from "@/canvas/manifest"

// A board: the one thing Canvas and an assistant both read and write. Flat
// and plain, so a person can read it; written the same way every time (keys
// in one order, a page's sections in theirs, no dates), so two boards that
// say the same thing are the same text.

type Theme = "day" | "night"
type FrameWidth = 1920 | 1440 | 1024 | 390

type BoardSection = {
  // Stable inside the board ("s1").
  id: string
  blockId: string
  look: string
  // Only where the block has this look at more than one width.
  width?: Width
  spaceAbove: Spacing
  // A field's path to its value, only where it differs from the block's own
  // placeholder. A picture is a path or address, or "local:<key>" for one
  // kept in this browser.
  contentOverrides: Record<string, string>
  // A remark for whoever reads the board next. It changes nothing drawn.
  note?: string
}

// A site page is a pack's sections, top to bottom. An app page is one
// screen in one of its states; its pack is "app" and it has no sections.
type BoardPage = {
  id: string
  name: string
  kind: "site" | "app"
  pack: string
  // Set when the board's pages are alternatives to pick from.
  letter?: "A" | "B" | "C" | "D"
  sections: BoardSection[]
  // An app page only.
  screen?: string
  state?: string
  // What is docked in the screen's aside: one of the screen's asides, or
  // "none" for a page without one. Left out, the screen shows its own.
  aside?: string
  // The aside's width: 280, 360, 480, 560 or "half". Left out, 360.
  asideWidth?: number | "half"
  // A remark about the whole page.
  note?: string
}

type BoardFrame = { pageId: string; width: FrameWidth; theme: Theme }

type Board = {
  version: 1
  // The António release the board was written against.
  antonio: string
  name: string
  pages: BoardPage[]
  frames: BoardFrame[]
}

type Parsed = { ok: true; board: Board } | { ok: false; errors: string[] }

const frameWidths: FrameWidth[] = [1920, 1440, 1024, 390]
const letters = ["A", "B", "C", "D"] as const
const asideWidths = [280, 360, 480, 560, "half"] as const
const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value)
// A note as a board keeps it: only where there are words.
const noted = (note: unknown) => (typeof note === "string" && note.trim() ? { note: note.trim() } : {})
const list = (values: readonly (string | number)[]) => values.join(", ")
// Where a picture may come from: this site, a secure address, or this
// browser's own store.
const pictureFrom = /^(\/(?!\/).*|https:\/\/.+|local:.+)$/
const boardKeys = ["version", "antonio", "name", "pages", "frames"]
const sitePageKeys = ["id", "name", "kind", "pack", "letter", "sections", "note"]
const appPageKeys = [...sitePageKeys, "screen", "state", "aside", "asideWidth"]
const sectionKeys = ["id", "blockId", "look", "width", "spaceAbove", "contentOverrides", "note"]
const frameKeys = ["pageId", "width", "theme"]

// A board written by an older Canvas, brought to the shape this one
// reads. There has only been the one shape so far; the next one gets its
// step here, so an old board keeps opening.
function migrateBoard(raw: Record<string, unknown>): Record<string, unknown> {
  return raw
}

// Reads a board from text or from an object. Every problem is named with
// its place and what would be right there, so whoever wrote the board can
// put it right. A picture kept in another browser ("local:<key>") is
// valid: the frame shows the block's own picture when the key is not here.
function parseBoard(input: unknown, entries: BlockManifestEntry[], packs: PackManifest[], screens: ScreenManifestEntry[] = []): Parsed {
  let raw = input
  if (typeof input === "string") {
    try {
      raw = JSON.parse(input)
    } catch (error) {
      return { ok: false, errors: [`Not JSON: ${error instanceof Error ? error.message : "it could not be read"}`] }
    }
  }
  const errors: string[] = []
  if (!isObject(raw)) return { ok: false, errors: ["A board is an object with version, antonio, name, pages and frames."] }
  if (typeof raw.version === "number" && raw.version > 1) return { ok: false, errors: [`version: ${raw.version} is newer than this Canvas reads (1). Open the board where it was made, or in a newer Canvas.`] }
  raw = migrateBoard(raw)
  if (!isObject(raw)) return { ok: false, errors: ["A board is an object with version, antonio, name, pages and frames."] }
  // A key Canvas does not know is a slip of the hand more often than not.
  const known = (value: Record<string, unknown>, keys: string[], at: string) => {
    for (const key of Object.keys(value)) if (!keys.includes(key)) errors.push(`${at}${key}: not a key that goes here (${list(keys)})`)
  }
  known(raw, boardKeys, "")
  if (raw.version !== 1) errors.push(`version: ${JSON.stringify(raw.version)} is not a version this Canvas reads (1)`)
  if (typeof raw.antonio !== "string" || !raw.antonio.trim()) errors.push("antonio: the António release the board was written against, as text")
  if (typeof raw.name !== "string" || !raw.name.trim()) errors.push("name: the board needs a name")
  if (!Array.isArray(raw.pages) || raw.pages.length === 0) errors.push("pages: a board needs at least one page")
  if (!Array.isArray(raw.frames) || raw.frames.length === 0) errors.push("frames: a list of { pageId, width, theme }, at least one for every page")

  const pages: BoardPage[] = []
  const pageIds = new Set<string>()
  for (const [p, page] of (Array.isArray(raw.pages) ? raw.pages : []).entries()) {
    const at = `pages[${p}]`
    if (!isObject(page)) {
      errors.push(`${at}: a page is an object with id, name, kind, pack and sections`)
      continue
    }
    known(page, page.kind === "app" ? appPageKeys : sitePageKeys, `${at}.`)
    if (typeof page.id !== "string" || !page.id) errors.push(`${at}.id: the page needs an id`)
    else if (pageIds.has(page.id)) errors.push(`${at}.id: "${page.id}" is used by another page`)
    else pageIds.add(page.id)
    if (typeof page.name !== "string" || !page.name.trim()) errors.push(`${at}.name: the page needs a name`)
    if (page.kind !== "site" && page.kind !== "app") errors.push(`${at}.kind: ${JSON.stringify(page.kind)} is not a kind of page (site, app)`)
    if (page.kind === "app") {
      if (page.pack !== undefined && page.pack !== "app") errors.push(`${at}.pack: an app page's pack is "app", not ${JSON.stringify(page.pack)}`)
      const screen = screens.find(({ id }) => id === page.screen)
      if (!screen) errors.push(`${at}.screen: ${JSON.stringify(page.screen)} is not a screen (${list(screens.map(({ id }) => id))})`)
      const state = screen?.states.find(({ key }) => key === (page.state ?? screen.states[0].key))
      if (screen && !state) errors.push(`${at}.state: ${JSON.stringify(page.state)} is not a state of ${screen.id} (${list(screen.states.map(({ key }) => key))})`)
      if (page.letter !== undefined && !letters.includes(page.letter as (typeof letters)[number])) errors.push(`${at}.letter: ${JSON.stringify(page.letter)} is not a letter (${list(letters)})`)
      if (page.sections !== undefined && !(Array.isArray(page.sections) && page.sections.length === 0)) errors.push(`${at}.sections: an app page has no sections; its screen is the whole page`)
      if (page.note !== undefined && typeof page.note !== "string") errors.push(`${at}.note: a note is text`)
      const asides = ["none", ...(screen?.asides.map(({ key }) => key) ?? [])]
      if (page.aside !== undefined && screen && !screen.asides.length) errors.push(`${at}.aside: ${screen.id} takes no aside; leave aside out`)
      else if (page.aside !== undefined && screen && !asides.includes(String(page.aside))) errors.push(`${at}.aside: ${JSON.stringify(page.aside)} is not an aside of ${screen.id} (${list(asides)})`)
      if (page.asideWidth !== undefined && !asideWidths.includes(page.asideWidth as (typeof asideWidths)[number])) errors.push(`${at}.asideWidth: ${JSON.stringify(page.asideWidth)} is not an aside width (${list(asideWidths)})`)
      const docked = { ...(page.aside !== undefined ? { aside: String(page.aside) } : {}), ...(page.asideWidth !== undefined && page.asideWidth !== 360 && page.aside !== undefined && page.aside !== "none" ? { asideWidth: page.asideWidth as number | "half" } : {}) }
      if (screen && state)
        pages.push({ id: String(page.id), name: String(page.name).trim(), kind: "app", pack: "app", ...(page.letter !== undefined ? { letter: page.letter as BoardPage["letter"] } : {}), sections: [], screen: screen.id, state: state.key, ...docked, ...noted(page.note) })
      continue
    }
    const pack = packs.find(({ id }) => id === page.pack)
    if (!pack) errors.push(`${at}.pack: ${JSON.stringify(page.pack)} is not a pack (${list(packs.map(({ id }) => id))})`)
    if (page.letter !== undefined && !letters.includes(page.letter as (typeof letters)[number])) errors.push(`${at}.letter: ${JSON.stringify(page.letter)} is not a letter (${list(letters)})`)
    if (page.note !== undefined && typeof page.note !== "string") errors.push(`${at}.note: a note is text`)
    if (!Array.isArray(page.sections)) {
      errors.push(`${at}.sections: a list of sections, top to bottom`)
      continue
    }
    const sections: BoardSection[] = []
    const sectionIds = new Set<string>()
    for (const [i, section] of page.sections.entries()) {
      const here = `${at}.sections[${i}]`
      if (!isObject(section)) {
        errors.push(`${here}: a section is an object with id, blockId, look, spaceAbove and contentOverrides`)
        continue
      }
      known(section, sectionKeys, `${here}.`)
      if (typeof section.id !== "string" || !section.id) errors.push(`${here}.id: the section needs an id`)
      else if (sectionIds.has(section.id)) errors.push(`${here}.id: "${section.id}" is used by another section of this page`)
      else sectionIds.add(section.id)
      const entry = entries.find(({ id, aliases }) => id === section.blockId || aliases?.includes(String(section.blockId)))
      if (!entry) {
        errors.push(`${here}.blockId: ${JSON.stringify(section.blockId)} is not a block (${list(entries.filter((e) => !pack || e.pack === pack.id || e.pack === "any").map(({ id }) => id))})`)
        continue
      }
      if (pack && entry.pack !== pack.id && entry.pack !== "any") errors.push(`${here}.blockId: "${entry.id}" belongs to the ${entry.pack} pack, not ${pack.id}`)
      const look = entry.looks.find(({ key }) => key === section.look)
      if (!look) errors.push(`${here}.look: ${JSON.stringify(section.look)} is not a look of ${entry.id} (${list(entry.looks.map(({ key }) => key))})`)
      if (section.width !== undefined) {
        const widths = look ? entry.looks.filter(({ key }) => key === look.key).map(({ width }) => width) : allowedWidths(entry)
        if (!widths.includes(section.width as Width)) errors.push(`${here}.width: ${JSON.stringify(section.width)} is not a width of ${entry.id}${look ? ` in the look ${look.key}` : ""} (${list(widths)}); leave width out to take the look's own`)
      }
      if (!entry.spacingSteps.includes(section.spaceAbove as Spacing)) errors.push(`${here}.spaceAbove: ${JSON.stringify(section.spaceAbove)} is not a space ${entry.id} takes (${list(entry.spacingSteps)})`)
      const overrides: Record<string, string> = {}
      if (section.contentOverrides !== undefined && !isObject(section.contentOverrides)) errors.push(`${here}.contentOverrides: an object of field path to text`)
      for (const [path, value] of Object.entries(isObject(section.contentOverrides) ? section.contentOverrides : {})) {
        const field = entry.editableFields.find((item) => item.path === path || (item.kind === "image" && item.nightPath === path))
        if (!field) errors.push(`${here}.contentOverrides: "${path}" is not a field of ${entry.id} (${entry.editableFields.length ? list(entry.editableFields.map((item) => item.path)) : "it has none"})`)
        else if (typeof value !== "string") errors.push(`${here}.contentOverrides["${path}"]: the value is text`)
        else if (field.kind === "image" && !pictureFrom.test(value)) errors.push(`${here}.contentOverrides["${path}"]: a picture is a path that starts with / or an https address`)
        // Words the same as the block's own are no change at all.
        else if (readPath(entry.defaults, path) !== value) overrides[path] = value
      }
      if (section.note !== undefined && typeof section.note !== "string") errors.push(`${here}.note: a note is text`)
      if (look) {
        sections.push({
          id: String(section.id),
          blockId: entry.id,
          look: look.key,
          spaceAbove: section.spaceAbove as Spacing,
          contentOverrides: overrides,
          ...noted(section.note),
        })
      }
    }
    pages.push({
      id: String(page.id),
      name: String(page.name).trim(),
      kind: "site",
      pack: String(page.pack),
      ...(page.letter !== undefined ? { letter: page.letter as BoardPage["letter"] } : {}),
      sections,
      ...noted(page.note),
    })
  }

  const frames: BoardFrame[] = []
  const framed = new Set<string>()
  for (const [f, frame] of (Array.isArray(raw.frames) ? raw.frames : []).entries()) {
    const at = `frames[${f}]`
    if (!isObject(frame)) {
      errors.push(`${at}: a frame is { pageId, width, theme }`)
      continue
    }
    known(frame, frameKeys, `${at}.`)
    const same = `${frame.pageId}:${frame.width}:${frame.theme}`
    if (framed.has(same)) errors.push(`${at}: the same frame is listed twice (${frame.pageId}, ${frame.width}, ${frame.theme})`)
    framed.add(same)
    if (!pageIds.has(String(frame.pageId))) errors.push(`${at}.pageId: ${JSON.stringify(frame.pageId)} is not a page of this board (${list([...pageIds])})`)
    if (!frameWidths.includes(frame.width as FrameWidth)) errors.push(`${at}.width: ${JSON.stringify(frame.width)} is not a frame width (${list(frameWidths)})`)
    if (frame.theme !== "day" && frame.theme !== "night") errors.push(`${at}.theme: ${JSON.stringify(frame.theme)} is not a theme (day, night)`)
    frames.push({ pageId: String(frame.pageId), width: frame.width as FrameWidth, theme: frame.theme as Theme })
  }

  for (const id of pageIds) if (frames.length && !frames.some(({ pageId }) => pageId === id)) errors.push(`frames: the page "${id}" has no frame; give it at least one`)

  if (errors.length) return { ok: false, errors }
  return { ok: true, board: { version: 1, antonio: String(raw.antonio).trim(), name: String(raw.name).trim(), pages, frames } }
}

// The board as text, the same text for the same board: keys in one order,
// a section's changes sorted by path, two spaces in.
function serializeBoard(board: Board): string {
  const tidy: Board = {
    version: 1,
    antonio: board.antonio,
    name: board.name,
    pages: board.pages.map((page) => ({
      id: page.id,
      name: page.name,
      kind: page.kind,
      pack: page.pack,
      ...(page.letter ? { letter: page.letter } : {}),
      ...(page.kind === "app" ? { screen: page.screen, state: page.state, ...(page.aside !== undefined ? { aside: page.aside } : {}), ...(page.asideWidth !== undefined && page.asideWidth !== 360 ? { asideWidth: page.asideWidth } : {}) } : {}),
      sections: page.sections.map((section) => ({
        id: section.id,
        blockId: section.blockId,
        look: section.look,
        spaceAbove: section.spaceAbove,
        contentOverrides: Object.fromEntries(Object.keys(section.contentOverrides).sort().map((path) => [path, section.contentOverrides[path]])),
        ...noted(section.note),
      })),
      ...noted(page.note),
    })),
    frames: board.frames.map(({ pageId, width, theme }) => ({ pageId, width, theme })),
  }
  return JSON.stringify(tidy, null, 2)
}

// The next free section id on a page: s1, s2, and so on.
function nextSectionId(page: BoardPage): string {
  const used = new Set(page.sections.map(({ id }) => id))
  let n = page.sections.length + 1
  while (used.has(`s${n}`)) n++
  return `s${n}`
}

// A new section of a block, in its default look and space.
function newSection(page: BoardPage, entry: BlockManifestEntry, look?: string, spaceAbove?: Spacing): BoardSection {
  return { id: nextSectionId(page), blockId: entry.id, look: lookOf(entry, look).key, spaceAbove: spaceAbove ?? entry.spacingSteps[0], contentOverrides: {} }
}

// The frames a page shows, in Day, in Night or in both: a site page at
// 1920, 1440 and a phone, an app page at 1440, 1024 and a phone.
// only keeps the widths named for that kind of page; a page always keeps
// one frame, its widest, where none of its widths is named.
const widthsOf: Record<BoardPage["kind"], FrameWidth[]> = { site: [1920, 1440, 390], app: [1440, 1024, 390] }
function framesFor(pages: Pick<BoardPage, "id" | "kind">[], themes: Theme[], only?: Partial<Record<BoardPage["kind"], FrameWidth[]>>): BoardFrame[] {
  return pages.flatMap(({ id, kind }) => {
    const wanted = widthsOf[kind].filter((width) => only?.[kind]?.includes(width) ?? true)
    return (wanted.length ? wanted : widthsOf[kind].slice(0, 1)).flatMap((width) => themes.map((theme) => ({ pageId: id, width, theme })))
  })
}

// The next free page id: the wanted one, or it with a number after.
function nextPageId(board: Board, wanted: string): string {
  const used = new Set(board.pages.map(({ id }) => id))
  if (!used.has(wanted)) return wanted
  let n = 2
  while (used.has(`${wanted}-${n}`)) n++
  return `${wanted}-${n}`
}

// A page of one app screen, in its first state.
function appPage(id: string, screen: ScreenManifestEntry): BoardPage {
  return { id, name: screen.name, kind: "app", pack: "app", sections: [], screen: screen.id, state: screen.states[0].key }
}

// A board started from an app screen.
function boardFromScreen(screen: ScreenManifestEntry, antonio: string): Board {
  const page = appPage(screen.id, screen)
  return { version: 1, antonio, name: screen.name, pages: [page], frames: framesFor([page], ["day"]) }
}

// A board started from one of a pack's pages.
function boardFromStarter(pack: PackManifest, starterId: string, entries: BlockManifestEntry[], antonio: string): Board {
  const starter = pack.starters.find(({ id }) => id === starterId) ?? pack.starters[0]
  const page: BoardPage = { id: "home", name: "Home", kind: "site", pack: pack.id, sections: [] }
  for (const { blockId, look, spaceAbove } of starter.sections) {
    const entry = entries.find(({ id }) => id === blockId)
    if (entry) page.sections.push(newSection(page, entry, look, spaceAbove))
  }
  return { version: 1, antonio, name: starter.name, pages: [page], frames: framesFor([page], ["day"]) }
}

export { appPage, boardFromScreen, boardFromStarter, framesFor, migrateBoard, nextPageId, widthsOf, newSection, nextSectionId, parseBoard, serializeBoard }
export type { Board, BoardFrame, BoardPage, BoardSection, FrameWidth, Parsed, Theme }

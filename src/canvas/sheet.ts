import type { Board } from "@/canvas/board"
import { boardGuide } from "@/canvas/guide"
import { lookOf, type BlockManifestEntry, type PackManifest, type ScreenManifestEntry } from "@/canvas/manifest"

// The pick sheet: what a board settled, in words a person can read and an
// assistant can build from. One part per page: each section with the look
// that was kept and the words that were changed, or a screen and its state.
function pickSheet(board: Board, entries: BlockManifestEntry[], screens: ScreenManifestEntry[]): string {
  const pages = board.pages.map((page) => {
    const title = `## ${page.letter ? `${page.letter}. ` : ""}${page.name}`
    if (page.kind === "app") {
      const screen = screens.find(({ id }) => id === page.screen)
      const state = screen?.states.find(({ key }) => key === page.state)
      return `${title}\n\nApp screen: ${screen?.name ?? page.screen} (\`${page.screen}\`), state ${state?.label ?? page.state} (\`${page.state}\`).${page.aside === "none" ? " No aside." : page.aside ? ` Aside: ${screen?.asides.find(({ key }) => key === page.aside)?.label ?? page.aside}${page.asideWidth ? `, ${page.asideWidth === "half" ? "half the panel" : `${page.asideWidth}px`} wide` : ""}.` : ""}${page.note ? `\n\nNote: ${page.note}` : ""}`
    }
    const rows = page.sections.map((section, i) => {
      const entry = entries.find(({ id }) => id === section.blockId)
      if (!entry) return `${i + 1}. ${section.blockId}`
      const look = lookOf(entry, section.look)
      const words = Object.keys(section.contentOverrides)
        .sort()
        .map((path) => `   - ${path}: ${section.contentOverrides[path]}`)
      const note = section.note ? [`   - Note: ${section.note}`] : []
      if (entry.id === "gap") {
        const { title: missing, brief } = { ...(entry.defaults as { title: string; brief: string }), ...section.contentOverrides }
        return [`${i + 1}. **Gap: ${missing}**. António has no block for this. ${look.width}px wide. Brief: ${brief}`, ...note].join("\n")
      }
      const joined = section.spaceAbove === "joined" ? ", joined to the section above (64px)" : ""
      return [`${i + 1}. **${entry.name}** (\`${entry.export}\`): ${look.label}, ${look.width}px wide${joined}${entry.looks.length > 1 ? `. look="${look.key}"` : ""}`, ...words, ...note].join("\n")
    })
    return `${title}\n\nSite page, ${page.pack} pack. Sections ${128}px apart unless joined.${page.note ? `\n\nNote: ${page.note}` : ""}\n\n${rows.join("\n")}`
  })
  // Every gap again at the end: the pieces this board asks António for.
  const gaps = board.pages.flatMap((page) =>
    page.sections
      .filter(({ blockId }) => blockId === "gap")
      .map((section) => {
        const entry = entries.find(({ id }) => id === "gap")
        const { title: missing, brief } = { ...(entry?.defaults as { title: string; brief: string }), ...section.contentOverrides }
        const at = page.sections.indexOf(section)
        const name = (other?: { blockId: string }) => entries.find(({ id }) => id === other?.blockId)?.name
        const after = name(page.sections[at - 1])
        const before = name(page.sections[at + 1])
        const place = after && before ? `between ${after} and ${before}` : after ? `after ${after}` : before ? `before ${before}` : "alone on the page"
        return `- **${missing}** (${page.name}, ${place}, ${entry ? lookOf(entry, section.look).width : 440}px wide): ${brief}`
      })
  )
  const asked = gaps.length ? `\n## Gaps: pieces António does not have yet\n\nEach is a brief for a new piece, not something to build from other blocks.\n\n${gaps.join("\n")}\n` : ""
  return `# ${board.name}\n\nPick sheet from António Canvas, written against António ${board.antonio}.\n\n${pages.join("\n\n")}\n${asked}`
}

// Everything an assistant needs to carry on from a board: what was picked,
// the board itself, and how to write one back.
function handover(board: Board, text: string, entries: BlockManifestEntry[], packs: PackManifest[], screens: ScreenManifestEntry[]): string {
  return `This is a board from António Canvas. Build the pages it describes with António's blocks, in the looks and states picked, with the words given. A gap is a piece António does not have: write it up as a brief for a new piece, or name the nearest block and say what it lacks; never fake it. Notes are remarks from whoever made the board. If you propose changes, answer with a full board as JSON that follows the guide at the end, so it can be loaded back into Canvas.

${pickSheet(board, entries, screens)}
## The board

\`\`\`json
${text}
\`\`\`

${boardGuide(entries, packs, board.antonio, screens)}`
}

export { handover, pickSheet }

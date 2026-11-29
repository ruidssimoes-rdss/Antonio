// The .md pages and /llms.txt: every Library, Foundations and Motion page
// as plain text for agents, built from the pages' own entries.
import { blocks } from "@/app/blocks/blocks"
import { blockCode, blockPieces } from "@/app/blocks/prompt"
import { foundations } from "@/app/foundations/foundations"
import { install, pieceItem, siteUrl } from "@/app/get-started/install"
import { splitImports } from "@/app/library/prompt"
import { pieces } from "@/app/library/pieces"
import { behaviours, usedByLinks } from "@/app/motion/motion"

const sections = ["library", "foundations", "motion", "blocks"] as const
type Section = (typeof sections)[number]

const fence = (language: string, code: string) => `\`\`\`${language}\n${code}\n\`\`\``
const languageOf = (code: string) => (/^import |className=|<[A-Z]/m.test(code) ? "tsx" : "css")

function pieceMarkdown(slug: string) {
  const piece = pieces.find((entry) => entry.slug === slug)
  if (!piece) return undefined
  const item = pieceItem(piece)
  const { imports, sample } = splitImports(piece.code)
  return [
    `# ${piece.name}`,
    piece.description,
    `Group: ${piece.group}. Registry item: @antonio/${item}.`,
    `## Install\n\n${fence("sh", `npx shadcn@latest add @antonio/${item}`)}`,
    imports ? `## Import\n\n${fence("tsx", imports)}` : "",
    `## Use\n\n${piece.use.map((line) => `- ${line}`).join("\n")}`,
    sample ? `## Example\n\n${fence("tsx", sample)}` : "",
    `Page: ${siteUrl}/library/${piece.slug}`,
  ]
}

function foundationMarkdown(slug: string) {
  const page = foundations.find((entry) => entry.slug === slug)
  if (!page) return undefined
  return [
    `# ${page.name}`,
    page.why,
    "A foundation of António: it comes with the theme. Registry item: @antonio/antonio-theme.",
    `## Install\n\n${fence("sh", install.theme)}`,
    `## Code\n\n${fence(languageOf(page.code), page.code)}`,
    `Page: ${siteUrl}/foundations/${page.slug}`,
  ]
}

function motionMarkdown(slug: string) {
  const page = behaviours.find((entry) => entry.slug === slug)
  if (!page) return undefined
  const usedBy = usedByLinks(page)
  return [
    `# ${page.name}`,
    page.why,
    "Motion in António: the variables come with the theme, the behaviour with the pieces that use it. Registry item: @antonio/antonio-theme.",
    `## Install\n\n${fence("sh", install.theme)}`,
    `## Code\n\n${fence(languageOf(page.code), page.code)}`,
    usedBy.length > 0 ? `## Used by\n\n${usedBy.map(({ href, name }) => `- [${name}](${siteUrl}${href})`).join("\n")}` : "",
    `Page: ${siteUrl}/motion/${page.slug}`,
  ]
}

function blockMarkdown(slug: string) {
  const block = blocks.find((entry) => entry.slug === slug)
  if (!block) return undefined
  const code = blockCode(block)
  return [
    `# ${block.name}`,
    block.description,
    `A block: one file made only of António pieces and tokens. Registry item: @antonio/${block.slug}.`,
    `## Install\n\n${fence("sh", `npx shadcn@latest add @antonio/${block.slug}`)}`,
    `## Pieces\n\n${blockPieces(code).map((item) => `- @antonio/${item}`).join("\n")}`,
    `## Use\n\n${block.use.map((line) => `- ${line}`).join("\n")}`,
    `## Code\n\n${fence("tsx", code.trim())}`,
    `Page: ${siteUrl}/blocks/${block.slug}`,
  ]
}

function markdown(section: Section, slug: string) {
  const parts =
    section === "library"
      ? pieceMarkdown(slug)
      : section === "foundations"
        ? foundationMarkdown(slug)
        : section === "motion"
          ? motionMarkdown(slug)
          : blockMarkdown(slug)
  return parts && `${parts.filter(Boolean).join("\n\n")}\n`
}

// Every .md page, for generateStaticParams and /llms.txt.
const pages = [
  ...pieces.map(({ slug, name, description }) => ({ section: "library" as const, slug, name, description })),
  ...foundations.map(({ slug, name, why }) => ({ section: "foundations" as const, slug, name, description: why })),
  ...behaviours.map(({ slug, name, why }) => ({ section: "motion" as const, slug, name, description: why })),
  ...blocks.map(({ slug, name, description }) => ({ section: "blocks" as const, slug, name, description })),
]

const mdUrl = ({ section, slug }: { section: Section; slug: string }) => `${siteUrl}/${section}/${slug}.md`

export { sections, markdown, pages, mdUrl }
export type { Section }

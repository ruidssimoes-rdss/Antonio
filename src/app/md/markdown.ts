// The .md pages and /llms.txt: every Library, Foundations, Motion, Blocks
// and Patterns page as plain text for agents, built from the pages' own entries.
import { blocks } from "@/app/blocks/blocks"
import { blockCode, blockFrame, blockPieces } from "@/app/blocks/prompt"
import { foundations } from "@/app/foundations/foundations"
import { add, addCommand, install, pieceItem, siteUrl } from "@/app/get-started/install"
import examplesData from "@/app/library/examples.json"
import { splitImports } from "@/app/library/prompt"
import { pieces } from "@/app/library/pieces"
import { importedComponents } from "@/app/library/props"
import { behaviours, usedByCards } from "@/app/motion/motion"
import { patternMarkdown, patterns } from "@/app/patterns/patterns"
import { items } from "@/catalogue"
import { combinations } from "@/catalogue/combinations"
import { addName } from "../../../packages/cli/bin/resolve.mjs"

const sections = ["library", "foundations", "motion", "blocks", "patterns", "combinations"] as const
type Section = (typeof sections)[number]

const fence = (language: string, code: string) => `\`\`\`${language}\n${code}\n\`\`\``
const languageOf = (code: string) => (/^import |className=|<[A-Z]/m.test(code) ? "tsx" : "css")

// The props tables, as on the page: one per imported component with props
// of its own, read from the source.
function propsMarkdown(code: string) {
  const cell = (text: string) => text.replace(/\|/g, "\\|")
  const tables = importedComponents(code)
    .filter(({ component }) => component.props.length > 0)
    .map(({ component }) =>
      [
        `### ${component.name}`,
        "",
        "| Prop | Type | Default | What it does |",
        "| --- | --- | --- | --- |",
        ...component.props.map(
          (prop) =>
            `| \`${prop.name}\`${prop.required ? " (required)" : ""} | \`${cell(prop.type)}\` | ${prop.default ? `\`${cell(prop.default)}\`` : ""} | ${cell(prop.description)} |`
        ),
        component.also ? `\nAlso takes the props of \`${component.also}\`.` : "",
      ].join("\n")
    )
  return tables.length ? `## Props\n\n${tables.join("\n\n")}` : ""
}

function pieceMarkdown(slug: string) {
  const piece = pieces.find((entry) => entry.slug === slug)
  if (!piece) return undefined
  const item = pieceItem(piece)
  const { imports, sample } = splitImports(piece.code)
  return [
    `# ${piece.name}`,
    piece.description,
    `Group: ${piece.group}. Registry item: @antonio/${item}.`,
    `## Install\n\n${fence("sh", addCommand(piece.code))}`,
    imports ? `## Import\n\n${fence("tsx", imports)}` : "",
    `## Use\n\n${piece.use.map((line) => `- ${line}`).join("\n")}`,
    sample ? `## Example\n\n${fence("tsx", sample)}` : "",
    propsMarkdown(piece.code),
    `Page: ${siteUrl}/library/${piece.slug}`,
  ]
}

function foundationMarkdown(slug: string) {
  const page = foundations.find((entry) => entry.slug === slug)
  if (!page) return undefined
  return [
    `# ${page.name}`,
    page.why,
    "A foundation of António: it comes with the theme, which init adds. Registry item: @antonio/antonio-theme.",
    `## Install\n\n${fence("sh", install.setup.join("\n"))}`,
    `## Code\n\n${fence(languageOf(page.code), page.code)}`,
    `Page: ${siteUrl}/foundations/${page.slug}`,
  ]
}

function motionMarkdown(slug: string) {
  const page = behaviours.find((entry) => entry.slug === slug)
  if (!page) return undefined
  const usedBy = usedByCards(page)
  return [
    `# ${page.name}`,
    page.why,
    "Motion in António: the variables come with the theme, the behaviour with the pieces that use it. Registry item: @antonio/antonio-theme.",
    `## Install\n\n${fence("sh", install.setup.join("\n"))}`,
    `## Code\n\n${fence(languageOf(page.code), page.code)}`,
    page.words ? `## Rules\n\n${page.words.rows.map(({ name, text }) => `- ${name}: ${text}`).join("\n")}` : "",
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
    `## Install\n\n${fence("sh", add([block.slug]))}`,
    `## Pieces\n\n${blockPieces(code).map((item) => `- @antonio/${item}`).join("\n")}`,
    `## Use\n\n${block.use.map((line) => `- ${line}`).join("\n")}`,
    blockFrame(block, code),
    `## Code\n\n${fence("tsx", code.trim())}`,
    `Page: ${siteUrl}/blocks/${block.slug}`,
  ]
}

function combinationMarkdown(slug: string) {
  const combination = combinations.find((entry) => entry.slug === slug)
  if (!combination) return undefined
  const { imports, sample } = splitImports((examplesData as Record<string, { examples: { code: string }[] }>)[slug].examples[0].code)
  return [
    `# ${combination.name}`,
    combination.line,
    `Made of: ${combination.parts.map((part) => `[${part}](${siteUrl}/library/${part}.md)`).join(", ")}.`,
    `## Install\n\n${fence("sh", add(combination.parts.map((part) => addName(items.find((item) => item.kind === "piece" && item.slug === part) ?? { slug: part }))))}`,
    `## Import\n\n${fence("tsx", imports)}`,
    `## Example\n\n${fence("tsx", sample)}`,
    `Page: ${siteUrl}/combinations/${slug}`,
  ]
}

function markdown(section: Section, slug: string) {
  if (section === "patterns") return patternMarkdown(slug, siteUrl, (block) => blocks.find((entry) => entry.slug === block)?.name ?? block)
  const parts =
    section === "library"
      ? pieceMarkdown(slug)
      : section === "foundations"
        ? foundationMarkdown(slug)
        : section === "motion"
          ? motionMarkdown(slug)
          : section === "combinations"
            ? combinationMarkdown(slug)
            : blockMarkdown(slug)
  return parts && `${parts.filter(Boolean).join("\n\n")}\n`
}

// Every .md page, for generateStaticParams and /llms.txt.
const pages = [
  ...pieces.map(({ slug, name, description }) => ({ section: "library" as const, slug, name, description })),
  ...foundations.map(({ slug, name, why }) => ({ section: "foundations" as const, slug, name, description: why })),
  ...behaviours.map(({ slug, name, why }) => ({ section: "motion" as const, slug, name, description: why })),
  ...blocks.map(({ slug, name, description }) => ({ section: "blocks" as const, slug, name, description })),
  { section: "patterns" as const, slug: "rules", name: "Rules", description: "How much a screen can carry and where each piece goes, each rule with a check that passes or fails." },
  ...combinations.map(({ slug, name, line }) => ({ section: "combinations" as const, slug, name, description: line })),
  ...patterns.map(({ slug, name, caption }) => ({ section: "patterns" as const, slug, name, description: caption })),
]

const mdUrl = ({ section, slug }: { section: Section; slug: string }) => `${siteUrl}/${section}/${slug}.md`

export { sections, markdown, pages, mdUrl }
export type { Section }

// The .md copies of the pages that are not one entry of a section: the four
// section overviews (/library.md, /foundations.md, /motion.md,
// /blocks.md), Get started, the install guide, the Changelog and the
// Credits. Each is made from the same source as its page, at build time.
// /patterns.md has its own route beside the Patterns pages.
import { readFileSync } from "node:fs"
import { join } from "node:path"

import { add, install, licence, newApp, npmUrl, repoUrl, requirements, siteUrl } from "@/app/get-started/install"
import { mdUrl, pages, type Section } from "@/app/md/markdown"

const fence = (language: string, code: string) => `\`\`\`${language}\n${code}\n\`\`\``

const intros: Record<Exclude<Section, "patterns">, string> = {
  library: "Every piece, each with its code, the theme's tokens and its motion, in Day and Night. Add one with the installer; it brings what the piece imports.",
  foundations: "The theme every piece reads, one page per part. init adds it as one file, antonio.css.",
  motion: "How António moves: the curves and timings, and each behaviour with the pieces that use it. The variables come with the theme.",
  blocks: "Ready-made screens, each one file made only of António pieces and tokens. App blocks fill their parent; site blocks are sections that size to their content.",
}

const names: Record<Exclude<Section, "patterns">, string> = {
  library: "Library",
  foundations: "Foundations",
  motion: "Motion",
  blocks: "Blocks",
}

function sectionMarkdown(section: Exclude<Section, "patterns">) {
  const list = pages
    .filter((page) => page.section === section)
    .map((page) => `- [${page.name}](${mdUrl(page)}): ${page.description}`)
    .join("\n")
  return `# ${names[section]}\n\n${intros[section]}\n\n${list}\n\nPage: ${siteUrl}/${section}\n`
}

const requirementsMarkdown = () =>
  `## Requirements\n\n${requirements.map(({ name, need }) => `- \`${name}\`: ${need}`).join("\n")}\n\nOther frameworks and bundlers are not supported. init checks every requirement first; if any is missing, it lists them all and writes nothing. A new app with all of them:\n\n${fence("sh", newApp)}`

function getStartedMarkdown() {
  return `# Get started

António is a component library for calm product UI: owned code, shared tokens and motion, in Day and Night. ${licence.name} licence (${licence.url}). Source: ${repoUrl}. Installer: ${npmUrl}.

${requirementsMarkdown()}

## Run it yourself

${fence("sh", [...install.setup, install.example].join("\n"))}

## Prompt for your agent

Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl}/llms.txt and build it from António's pieces.

Full install guide: ${siteUrl}/get-started/install.md

Page: ${siteUrl}/get-started
`
}

function installMarkdown() {
  return `# Full install guide

Add António and its pieces, set a brand, and point agents at it.

${requirementsMarkdown()}

## 1. Add António

Run it in your app's folder, new or existing. It keeps your setup, adds the theme as antonio.css (imported once at the top of your CSS) and removes only the stock theme it replaces. It adds Inter and Geist Mono to the root layout. Clashes are listed, never overwritten. Safe to run again.

${fence("sh", install.setup.join("\n"))}

Night: add the dark class to <html>. Day is the default.

## 2. Add pieces

A piece brings what it imports (other pieces, icons, hooks) and installs their packages with your package manager.

${fence("sh", [install.example, install.all, install.starter].join("\n"))}

Never edit an António file. Wrap or compose the piece in a file of your own. The installer never replaces a file you edited or one that is not António's without being told to:

${fence("sh", install.replace)}

update lists the pieces António changed since you added them, and asks before updating the ones you did not edit:

${fence("sh", [install.update, install.updateCheck].join("\n"))}

## 3. Set the brand

Two tokens for Day and Night, the accent and the text on it, in brand.css, imported after antonio.css:

${fence("sh", install.brand)}

## 4. For agents

- ${siteUrl}/llms.txt: what António is, how to install it, the rules and every page.
- ${siteUrl}/llms-full.txt: every page in one file.
- Any docs page as Markdown: add .md to its address.
- ${siteUrl}/skill.md: the rules as an agent skill. Into an app: \`${add(["skill"])}\`.

Page: ${siteUrl}/get-started/install
`
}

// Fixed paths, so the build traces only these two files.
function changelogMarkdown() {
  return `${readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8").trimEnd()}\n\nPage: ${siteUrl}/changelog\n`
}

function creditsMarkdown() {
  return `${readFileSync(join(process.cwd(), "CREDITS.md"), "utf8").trimEnd()}\n\nPage: ${siteUrl}/credits\n`
}

const markdownResponse = (body: string) => new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } })

export { sectionMarkdown, getStartedMarkdown, installMarkdown, changelogMarkdown, creditsMarkdown, markdownResponse }

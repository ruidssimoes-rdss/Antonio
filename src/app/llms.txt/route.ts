import { install } from "@/app/get-started/install"
import { mdUrl, pages } from "@/app/md/markdown"

// /llms.txt: what António is, how to install it, the rules an agent
// building with it follows, and every page as a link to its .md.
function body() {
  const list = (section: string) =>
    pages
      .filter((page) => page.section === section)
      .map((page) => `- [${page.name}](${mdUrl(page)}): ${page.description}`)
      .join("\n")

  return `# António

> A component library for calm product UI, built on shadcn/ui and Base UI.
> Every piece comes with its code, the theme's tokens and its motion, in Day and Night.

## Install

In a Next.js app with Tailwind CSS 4:

\`\`\`sh
${install.init}
${install.registry}
${install.theme}
\`\`\`

Then add pieces one at a time, or every piece:

\`\`\`sh
${install.example}
${install.all}
\`\`\`

An app's own accent goes in brand.css, the only file an app sets over António:

\`\`\`sh
${install.brand}
\`\`\`

## Rules

- Tokens only: colours, sizes, radii and shadows come from the theme. No new values.
- Icons come from @/components/icons (António's iconmcp set). No other icon library.
- Two font weights: 400 and 500.
- Motion runs on the motion variables only: ease-drum for things arriving, ease-even for things resizing or leaving, duration-overlay (100), duration-quick (150), duration-move (300), duration-theme (400, the Day and Night reveal only). Nothing moves on page load. Reduced motion turns movement off; content only fades.
- Day and Night, always. No pure black. Night ceiling: no Night colour is lighter than #e2e2e1.
- Example content lives in one world: Maré, a Lisbon company whose app books surf lessons. António Ferreira is Head of Product.
- No em or en dashes in copy, comments or docs.
- Blocks follow four habits, so an improved piece flows into every block on its own:
  1. Blocks import pieces and never paste their code in.
  2. No one-off styling inside blocks: only layout classes (flex, grid, gap, padding, margin, sizes, position, alignment). A block that needs something new gets it as a piece change.
  3. Piece APIs stay stable: props are added, never renamed or removed.
  4. Every block has a quick visual check, so a piece change that shifts a block shows up at once.

## Library

${list("library")}

## Foundations

${list("foundations")}

## Motion

${list("motion")}

## Blocks

Ready-made screens, each one file made only of António pieces and tokens. Add one with npx shadcn@latest add @antonio/<name>.

${list("blocks")}
`
}

export function GET() {
  return new Response(body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}

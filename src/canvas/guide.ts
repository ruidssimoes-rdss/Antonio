import type { BlockManifestEntry, PackManifest, ScreenManifestEntry } from "@/canvas/manifest"

// What an assistant needs to write a board by hand: the shape of the file
// and every block, look and field it may name. Built from the manifest, so
// it is never behind the blocks.
function boardGuide(entries: BlockManifestEntry[], packs: PackManifest[], antonio: string, screens: ScreenManifestEntry[] = []) {
  const block = (entry: BlockManifestEntry) => {
    const looks = entry.looks.map(({ key, width }) => `${key} (${width})`).join(", ")
    const fields = entry.editableFields.map(({ path }) => path.replace(/\.\d+\./, ".n."))
    const named = [...new Set(fields)]
    return `- \`${entry.id}\` ${entry.name}. Looks: ${looks}. Space above: ${entry.spacingSteps.join(" or ")}.${named.length ? ` Fields: ${named.join(", ")}.` : ""}`
  }
  return `# A board for António Canvas

A board is one JSON object. Canvas reads it with Load board JSON and says, by place, what is wrong when something is.

\`\`\`json
{
  "version": 1,
  "antonio": "${antonio}",
  "name": "The board's name",
  "pages": [
    {
      "id": "home",
      "name": "Home",
      "kind": "site",
      "pack": "${packs[0]?.id ?? ""}",
      "letter": "A",
      "sections": [
        { "id": "s1", "blockId": "hero", "look": "mark", "spaceAbove": "section", "contentOverrides": { "hero.claim": "Words of your own." } }
      ]
    }
  ],
  "frames": [{ "pageId": "home", "width": 1440, "theme": "day" }]
}
\`\`\`

## Rules

- \`version\` is 1. A page's \`kind\` is "site" or "app". A site page's \`pack\` is one of: ${packs.map(({ id }) => id).join(", ")}.
- \`letter\` (A to D) is optional: set it when the pages are alternatives to pick from.
- A section's \`id\` is unique in its page. \`blockId\` and \`look\` come from the list below. Leave \`width\` out: a look carries its width.
- \`spaceAbove\` is "section" (128px, a new section) or "joined" (64px, one thought with the section above), and only a value the block allows.
- \`contentOverrides\` maps a field to its words, only for fields the block lists, and only where they differ from the block's own. In a field, n counts from 0. A picture is a path that starts with / or an https address, never the picture itself.
- A frame's \`width\` is 1920, 1440, 1024 or 390 and its \`theme\` is "day" or "night". Give every page at least one frame.
- An app page is one whole screen and has no sections: \`{ "id": "list", "name": "List", "kind": "app", "pack": "app", "screen": "starter-list", "state": "long", "sections": [] }\`. \`screen\` and \`state\` come from the list of screens below. Its frames are best at 1440, 1024 and 390. Where a screen lists asides, \`aside\` docks one beside the page ("none" for no aside; left out, the screen shows its own) and \`asideWidth\` sets its width (280, 360, 480, 560 or "half").
- \`note\` is optional on a page and on a section: a remark in plain words for whoever reads the board next. It changes nothing drawn.
- Where a page needs a piece that is not in the list below, never fake it from other blocks: place the block \`gap\` there, in the look of the width the piece would take, with \`title\` naming what is missing and \`brief\` saying what it is for and what it holds. It works in every pack.
- No other keys. No comments.

## Blocks

${packs
  .map((pack) => `### ${pack.name} (pack \`${pack.id}\`)\n\n${entries.filter((entry) => entry.pack === pack.id).map(block).join("\n")}`)
  .join("\n\n")}

### Any pack

${entries.filter((entry) => entry.pack === "any").map(block).join("\n")}

## App screens

${screens.map((screen) => `- \`${screen.id}\` ${screen.name}. States: ${screen.states.map(({ key }) => key).join(", ")}.${screen.asides.length ? ` Asides: none, ${screen.asides.map(({ key }) => key).join(", ")}.` : ""}`).join("\n")}
`
}

export { boardGuide }

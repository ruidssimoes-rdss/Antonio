import { habitsIntro, habitsList, tokensRule } from "@/app/blocks/habits"
import { add, install, licence, newApp, npmUrl, repoUrl, requirements, siteUrl } from "@/app/get-started/install"
import { cutRule, pickRule, textRule } from "@/app/library/pick-rule"
import { markdown, mdUrl, pages } from "@/app/md/markdown"
import { checklist, rules } from "@/app/patterns/patterns"
import { moodsMarkdown } from "@/app/patterns/moods"
import { tasteMarkdown, tasteRules } from "@/app/patterns/taste"
import { built, jobs, packs } from "@/catalogue"

// /llms.txt: what António is, how to install it, the rules an agent
// building with it follows, and every page as a link to its .md.
// /llms-full.txt is the same, followed by every page in full.
function llms() {
  // Pieces or blocks by job, stable first; experimental ones listed apart,
  // as they work but no real screen uses them yet.
  // Each piece and block with its asks, and the pick rules that send a
  // nearby ask elsewhere.
  const byIntent = () =>
    built
      .filter((item) => item.intents?.length)
      .map((item) => {
        const rules = (item.notFor ?? []).map((rule) => `when ${rule.when}, ${built.find((i) => i.kind === item.kind && i.slug === rule.use)?.name ?? rule.use}`)
        return `- ${item.name}: ${item.intents!.join("; ")}.${rules.length ? ` Not for: ${rules.join("; ")}.` : ""}`
      })
      .join("\n")

  const byJob = (kind: "piece" | "block") => {
    const line = (item: (typeof built)[number]) => `- [${item.name}](${siteUrl}${item.path}.md): ${item.line}`
    const stable = jobs
      .map((job) => {
        const list = built.filter((item) => item.kind === kind && item.job === job && item.status === "stable")
        return list.length ? `### ${job}\n\n${list.map(line).join("\n")}` : ""
      })
      .filter(Boolean)
      .join("\n\n")
    const trying = built.filter((item) => item.kind === kind && item.status === "experimental")
    return `${stable}\n\n### Experimental\n\nThey install and work, but no real screen uses them yet: prefer a stable ${kind} when one fits.\n\n${trying.map(line).join("\n")}`
  }
  const list = (section: string) =>
    pages
      .filter((page) => page.section === section)
      .map((page) => `- [${page.name}](${mdUrl(page)}): ${page.description}`)
      .join("\n")

  return `# António

> A component library for calm product UI.
> Every piece comes with its code, the theme's tokens and its motion, in Day and Night.

${licence.name} licence. Source: ${repoUrl}. Installer on npm: ${npmUrl}. Every page below in one file: ${siteUrl}/llms-full.txt. The rules as an agent skill: ${siteUrl}/skill.md (into an app: \`${add(["skill"])}\`, or \`npx skills add ruidssimoes-rdss/antonio\`).

## António first

Before building any UI by hand, look for it in António: ${siteUrl}/r/registry.json lists every piece and block, and the lists below say what each is for. If a piece fits, add it and use it through its props in the app's own files. If a block fits a screen, start from it. If nothing fits, do not build a one-off: a missing piece, prop or icon is an António gap. Add one dated line to ANTONIO-GAPS.md at the app's root (what was needed, where, the closest piece) and name the gap in the reply or pull request.

## Requirements

${requirements.map(({ name, need }) => `- \`${name}\`: ${need}`).join("\n")}

Other frameworks and bundlers are not supported. init checks every requirement first; if any is missing, it lists them all and writes nothing. A new app with all of them:

\`\`\`sh
${newApp}
\`\`\`

Full list: ${siteUrl}/get-started#requirements

## Install

In the app's folder, new or existing, the same command:

\`\`\`sh
${install.setup.join("\n")}
\`\`\`

It looks before it writes. It keeps the app's own setup, adds the theme as its own file, antonio.css, imported once at the top of the app's main CSS file, and takes out only the stock theme António replaces (a starter's own tokens). It lists what of the app's own still clashes with António: a name both set (the app's wins, since it comes after), a variant the app redefines, a \`--color-*: initial\` that would clear António's colours, and the app's old accent, which belongs in brand.css. Safe to run again.

Night: put the dark class on the html element. Day is the default.

Then add pieces one at a time, or every piece. A piece brings the packages it needs, added with the app's own package manager:

\`\`\`sh
${install.example}
${install.all}
\`\`\`

For a new app's first screen, \`app-starter\` brings App Shell, Page Header, the update check and the agent skill (.claude/skills/antonio/SKILL.md), and a starter block brings a first screen to rename and fill: \`starter-list\`, \`starter-detail\`, \`starter-settings\` or \`starter-overview\`. Build the next screens from a starter, not from a blank App Shell:

\`\`\`sh
${install.starter}
\`\`\`

An app never edits an António file: it wraps or composes the piece in a file of its own. The installer records what it writes (antonio-installed.json), so it never replaces a file the app edited, or a file that is not António's (the app's own, or a stock copy), without being told to, and it lists which of the app's imports a replacement would break. Nothing is written until then. To replace them anyway:

\`\`\`sh
${install.replace}
\`\`\`

After every add it type checks the app and shows only the errors the add brought. Pieces take asChild as well as render, so code written the asChild way (\`<DialogTrigger asChild><Button /></DialogTrigger>\`, \`<Button asChild><Link /></Button>\`) works as it is.

To update, run update. It lists the pieces António has changed since the app added them, with what changed, and updates the ones the app did not edit after asking (\`--yes\` skips the question). An edited piece stays as it is and is named, with any piece it holds back. \`--replace\` with a piece's name takes António's file anyway and keeps the app's copy in .antonio-backup first. \`--check\` only looks:

\`\`\`sh
${install.update}
${install.updateCheck}
\`\`\`

To read the app against António's rules, run check. It lists each break with its file, line, rule and fix (colours, sizes, spacing, weights, motion, icons, dashes, tokens set over António's and edited António files) and exits 1 when there is one. What code can only hint at from the composition rules, such as a box inside a box or more than seven columns, is listed as worth a look. \`--json\` gives every finding to an agent:

\`\`\`sh
${install.rules}
\`\`\`

An app's own accent goes in brand.css, the only file an app sets over António; the installer imports it after antonio.css:

\`\`\`sh
${install.brand}
\`\`\`

## Rules

- ${tokensRule}
- Icons come from @/components/icons (António's own set). No other icon library.
- Picking a text field with suggestions. ${pickRule}
- Setting text. ${textRule}
- Cutting long text to one line with TruncateLine. ${cutRule}
- Two font weights: 400 and 500.
- Motion runs on the motion variables only: ease-drum for things arriving, ease-even for things resizing or leaving, duration-overlay (100), duration-quick (150), duration-move (300), duration-theme (400, the Day and Night reveal only). Nothing moves on page load. Reduced motion turns movement off; content only fades.
- Day and Night, always. No pure black. Night ceiling: no Night colour is lighter than #efefef.
- Example content lives in one world: Maré, a Lisbon company whose app books surf lessons. António Ferreira is Head of Product.
- No em or en dashes in copy, comments or docs.
- Never edit an António file (a piece, the icons, a hook); wrap or compose it in the app's own file, so an update never loses work.
- ${habitsIntro}
${habitsList("  ")}

## Composing a screen

Pieces hold on their own; screens break when they carry too many things at the same weight. Before you build a screen:

${checklist.map((step, index) => `${index + 1}. ${step}`).join("\n")}

The ${rules.length} composition rules, each with a check that passes or fails, live in one place: ${siteUrl}/patterns/rules.md. Read them before you build a screen, and check every one before you call it done. Every pattern: ${siteUrl}/patterns.md.

${moodsMarkdown(2)}

## Taste

The rules above keep a screen from carrying too much. These ${tasteRules.length} keep it from looking assembled: how the pieces become one screen, how type, surfaces and space are set on every screen, how a small site is composed, and what a screen says and does when it is used. The pieces already hold the right sizes, colours and surfaces; most of these rules are about not overriding them. Check every one before you call a screen or a page done.

${tasteMarkdown(3)}

## Catalogue

Every piece and block below is in the Catalogue, by job (${jobs.join(", ")}), pack and status: ${siteUrl}/catalogue. As data, with what each is made of, what uses it and what to use instead: ${siteUrl}/catalogue.json. Core pieces are the ones every screen is built from; stable ones are used by a real screen; experimental ones work but are not proven yet.

Packs, each added with one command (\`${add(["pack", "<name>"])}\`): ${packs.filter(({ slug }) => slug !== "base").map(({ slug, line }) => `${slug} (${line.replace(/\.$/, "")})`).join("; ")}.

## Pick by intent

Start from what the screen has to do. Each line is a piece, the asks it answers, and when a nearby ask belongs to another piece. The same answers, one ask at a time, with the reason and the runner-up: ${siteUrl}/resolve?intent=pick%20a%20date%20range (or \`npx antonio-ui resolve "pick a date range"\`).

${byIntent()}

## Library

${byJob("piece")}

## Foundations

${list("foundations")}

## Motion

${list("motion")}

## Blocks

Ready-made screens, each one file made only of António pieces and tokens. Add one:

\`\`\`sh
${add(["<name>"])}
\`\`\`

App blocks fill their parent (App Shell, or a centred screen), so a page renders one in a full-height parent: \`<div className="h-svh"><StarterSettingsBlock /></div>\`. Site blocks are sections and size to their content.

${byJob("block")}

## Combinations

Pieces that are often wanted together and have no single name. Look here before bending one piece into the shape of two.

${list("combinations")}

## Canvas

A board for laying out a site page or an app screen with the blocks above, at ${siteUrl}/canvas: a site page at 1920, 1440 and phone width, an app screen at 1440, 1024 and phone width, in Day and Night, a section's looks or a screen's states (demo, long, empty, error) side by side to pick by letter. A board is plain JSON that Canvas copies out and loads back in, so you can read a person's board and write one for them. A board can carry notes, and a gap where a page needs a piece António does not have: read a gap as a brief for a new piece and never build it from other blocks. Show the math (M) measures a drawn page against the same numbers antonio-ui check reads. In Canvas, Board, then Hand to an assistant, copies the board with the shape of the file and every block, look, screen, state and field it may name.

## Patterns

A block is a screen you install. A pattern is how to arrange one so it holds up: a block, the rules behind it, and a prompt with the data, the states and the checks. Start a screen from the closest one.

${list("patterns")}
`
}

function llmsFull() {
  const all = pages.map((page) => markdown(page.section, page.slug)).filter(Boolean)
  return `${llms()}\n---\n\n${all.join("\n---\n\n")}`
}

const plainText = { headers: { "Content-Type": "text/plain; charset=utf-8" } }

export { llms, llmsFull, plainText }

// António's rules as a check: runs in `npm run lint` and before every
// production build (next.config.ts). It reads every file in src and fails
// when a rule breaks:
//   colour     no colour literals (hex, rgb, hsl, oklch and the like, or
//              Tailwind's own palette) outside src/app/globals.css
//   arbitrary  no arbitrary Tailwind values for colour, radius, font,
//              duration, curve or shadow, unless they only read tokens
//   duration   transition durations on the motion variables
//              (duration-overlay, -quick, -move, -theme), not number steps
//   lucide     no lucide-react imports; icons come from @/components/icons
//   weight     font weights 400 and 500 only
//   dash       no em or en dashes in text or comments
//   blocks     in src/components/blocks, only layout classes (flex, grid,
//              gap, padding and margin on the spacing scale, sizes,
//              position, overflow, display, alignment, order, with their
//              responsive and state prefixes) and only imports from
//              @/components/ui, @/components/icons, react and recharts. A
//              block that needs a look gets it from a piece (docs/blocks.md).
// The allowlist below names the few places a rule is broken on purpose, each
// with its reason. "Look" entries are open questions for Rui (see
// docs/briefs/AUDIT-batch06.md); "Stock" entries are shadcn's own code.

import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const root = join(fileURLToPath(import.meta.url), "..", "..")
const tokensFile = "src/app/globals.css"

// { file, text, rule, why }: a break of `rule` on a line of `file` that
// contains `text` is allowed.
const allow = [
  // colour
  { file: "src/components/ui/chart.tsx", text: "#", rule: "colour", why: "Stock: selectors for the colours the chart library draws with by default, so they can be replaced by tokens." },
  { file: "src/app/library/pieces.tsx", text: "#1F6F8", rule: "colour", why: "Example text: a token value typed into a field, not a colour in use." },
  { file: "src/app/library/demos/input.tsx", text: "#1F6F8", rule: "colour", why: "Example text: a token value typed into a field, not a colour in use." },
  { file: "src/app/library/demos/item.tsx", text: "#1F6F8B", rule: "colour", why: "Example text: a token value in a row's description." },
  { file: "src/app/get-started/page.tsx", text: "#0f766e", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/get-started/page.tsx", text: "#fcfcfb", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/get-started/page.tsx", text: "#5fb8ac", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/get-started/page.tsx", text: "#1f1f1e", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/llms.txt/route.ts", text: "#e2e2e1", rule: "colour", why: "Example text: the Night ceiling stated in the agent rules, not a colour in use." },
  { file: "src/components/ui/bubble.tsx", text: "oklch(from", rule: "colour", why: "Look: the Primary tinted bubble mixes its own lightness from --primary." },
  { file: "src/components/ui/native-select.tsx", text: "Canvas", rule: "arbitrary", why: "Stock: the system colours for the native option list, so it stays readable in every theme." },
  { file: "src/components/ui/alert-dialog.tsx", text: "bg-black", rule: "colour", why: "Look: stock scrim, pure black at 10 percent." },
  { file: "src/components/ui/dialog.tsx", text: "bg-black", rule: "colour", why: "Look: stock scrim, pure black at 10 percent." },
  { file: "src/components/ui/sheet.tsx", text: "bg-black", rule: "colour", why: "Look: stock scrim, pure black at 10 percent." },
  { file: "src/components/ui/drawer.tsx", text: "bg-black", rule: "colour", why: "Look: stock scrim, pure black." },
  { file: "src/app/library/miniatures.tsx", text: "bg-black", rule: "colour", why: "Look: the Lightbox miniature draws the stock scrim." },
  // radius
  { file: "src/components/ui/slider.tsx", text: "rounded-[5px]", rule: "arbitrary", why: "Look: the Slider thumb, between the 4 and 6 steps." },
  { file: "src/components/ui/slide-to-confirm.tsx", text: "rounded-[5px]", rule: "arbitrary", why: "Look: Slide to Confirm's thumb, the Slider thumb's radius." },
  { file: "src/components/ui/image-compare.tsx", text: "rounded-[5px]", rule: "arbitrary", why: "Look: Image Compare's handle, the Slider thumb's radius." },
  { file: "src/app/library/miniatures.tsx", text: "rounded-[5px]", rule: "arbitrary", why: "Look: miniatures drawn with the thumb's radius." },
  { file: "src/components/tile.tsx", text: "rounded-[10px]", rule: "arbitrary", why: "Look: tile icon wells, between the 6 and 12 steps." },
  { file: "src/components/landing/mountain-panel.tsx", text: "rounded-[14px]", rule: "arbitrary", why: "Look: the landing panel, between the 12 and 16 steps." },
  // motion
  { file: "src/components/ui/switch.tsx", text: "duration-[320ms", rule: "arbitrary", why: "Look: the Switch's squish, a physical control." },
  { file: "src/components/ui/drawer.tsx", text: "400ms", rule: "arbitrary", why: "Stock: the drawer's swipe-scaled close." },
  { file: "src/components/ui/drawer.tsx", text: "duration-450", rule: "duration", why: "Look: stock drawer, 450." },
  { file: "src/components/ui/drawer.tsx", text: "duration-200", rule: "duration", why: "Look: stock drawer handle, 200." },
  { file: "src/components/ui/sheet.tsx", text: "duration-200", rule: "duration", why: "Look: stock sheet slide, 200." },
  { file: "src/components/ui/message-scroller.tsx", text: "duration-200", rule: "duration", why: "Look: Message Scroller's jump button, 200 in and 400 out." },
  { file: "src/components/ui/drawer.tsx", text: "ease-[cubic-bezier", rule: "arbitrary", why: "Look: stock drawer curves, not on the motion variables." },
  { file: "src/components/ui/navigation-menu.tsx", text: "0.35s", rule: "arbitrary", why: "Look: stock Navigation Menu, 350ms." },
  { file: "src/components/ui/navigation-menu.tsx", text: "ease-[cubic-bezier", rule: "arbitrary", why: "Look: stock Navigation Menu curve." },
  { file: "src/components/ui/message-scroller.tsx", text: "ease-[cubic-bezier", rule: "arbitrary", why: "Look: Message Scroller's own curves." },
  { file: "src/components/landing/word-drum.tsx", text: "duration-700", rule: "duration", why: "Look: the landing drum, 700 on the drum curve." },
  { file: "src/app/motion/motion.tsx", text: "duration-700", rule: "duration", why: "Look: the landing drum's code sample." },
  { file: "src/components/ui/sidebar.tsx", text: "duration-200", rule: "duration", why: "Look: sidebar folding groups and stock collapse, 200." },
  { file: "src/components/ui/trace.tsx", text: "duration-200", rule: "duration", why: "Look: Trace's fold, 200." },
  { file: "src/components/ui/input-otp.tsx", text: "duration-1000", rule: "duration", why: "Stock: the caret blink." },
  { file: "src/app/library/miniatures.tsx", text: "duration-1000", rule: "duration", why: "Stock: the caret blink, in the Input OTP miniature." },
  // shadow
  { file: "src/components/ui/sidebar.tsx", text: "shadow-[0_0_0_1px_var(", rule: "arbitrary", why: "Stock: the sidebar's outline variant, a 1px ring in token colours." },
]

const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(tsx?|jsx?|mjs|css)$/.test(name)) files.push(path)
  }
}
walk(join(root, "src"))

const palette =
  "black|white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}"
const colourUtility = "bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder"
const checks = [
  { rule: "colour", tokens: false, re: /(?<![\w&#-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g, say: "colour literal; use a token from globals.css" },
  { rule: "colour", tokens: false, re: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/g, say: "colour function; use a token from globals.css" },
  { rule: "colour", tokens: false, re: new RegExp(`(?<![\\w-])(?:${colourUtility}|shadow)-(?:${palette})(?:/\\d+)?(?![\\w-])`, "g"), say: "Tailwind palette colour; use a token" },
  { rule: "arbitrary", re: /(?<![\w-])-?(bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder|shadow|inset-shadow|drop-shadow|rounded(?:-[a-z]+)?|font|duration|delay|ease)-\[((?:[^[\]]|\[[^\]]*\])*)\]/g, test: arbitrary },
  { rule: "duration", re: /(?<![\w-])(?:duration|delay)-(?!0(?![\w.]))\d+(?![\w-])/g, say: "use duration-overlay, -quick, -move or -theme" },
  { rule: "lucide", re: /["']lucide-react["']/g, say: "icons come from @/components/icons" },
  { rule: "weight", re: /(?<![\w-])font-(?:thin|extralight|light|semibold|bold|extrabold|black)(?![\w-])|fontWeight:\s*["']?(?!(?:400|500)\b|["']?normal)[\w"']+|font-weight:\s*(?!(?:400|500|normal|inherit)\b)\w+/g, say: "weights 400 and 500 only" },
  { rule: "dash", re: /[\u2013\u2014]|&[mn]dash;|\\u201[34]/g, say: "no em or en dashes; use a comma, colon, full stop or hyphen" },
]

// An arbitrary value is fine when it only reads tokens (var(--...)), with no
// literal colour, and for radius, curve and duration no literal size or time.
function arbitrary(match) {
  const [, util, value] = match
  if (util === "font") return "arbitrary font value; Inter, weights 400 and 500"
  const readsTokens = value.includes("var(--")
  if (/^(bg|text|border|ring|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder)/.test(util)) {
    // Sizes and widths are not colours: text-[32px], outline-[1.5px], border-[1.5px], ring-[3px].
    if (/^-?[\d.]+(px|rem|em|%)?$/.test(value) || /^(length|number|percentage):/.test(value)) return null
    if (readsTokens && !/#|\b(rgba?|hsla?)\(/.test(value)) return null
    return "arbitrary colour; use a token"
  }
  if (util.startsWith("rounded")) {
    if (value === "inherit" || readsTokens) return null
    return "arbitrary radius; use the radius scale (sm 4, md 6, xl 12, 2xl 16)"
  }
  if (util === "duration" || util === "delay") return /^var\(--duration-[a-z]+\)$/.test(value) ? null : "arbitrary duration; use the motion variables"
  if (util === "ease") return /^var\(--ease-[a-z]+\)$/.test(value) ? null : "arbitrary curve; use ease-drum or ease-even"
  return /^var\(--[\w-]+\)$/.test(value) ? null : "arbitrary shadow; use a shadow token"
}

const used = new Set()
const problems = []
for (const path of files) {
  const file = relative(root, path)
  const lines = readFileSync(path, "utf8").split("\n")
  lines.forEach((line, i) => {
    for (const check of checks) {
      if (check.tokens === false && file === tokensFile) continue
      for (const match of line.matchAll(check.re)) {
        const say = check.test ? check.test(match) : check.say
        if (!say) continue
        const hits = allow.flatMap((a, n) => (a.file === file && a.rule === check.rule && line.includes(a.text) ? [n] : []))
        hits.forEach((n) => used.add(n))
        if (hits.length) continue
        problems.push(`${file}:${i + 1}  ${check.rule}  ${match[0].slice(0, 80)}  (${say})`)
      }
    }
  })
}

// Blocks: classes and imports, read from the syntax tree so only class
// names and import paths are judged, never text.
const blocksDir = "src/components/blocks/"
const scale = String.raw`(?:\d+(?:\.5)?|px|\d+\/\d+)`
const layout = [
  new RegExp(String.raw`^-?(?:m[xytrblse]?|p[xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left|start|end)-(?:${scale}|auto|full)$`),
  new RegExp(String.raw`^(?:w|h|min-w|min-h|max-w|max-h|size)-(?:${scale}|auto|full|screen|svh|dvh|lvh|min|max|fit|3xs|2xs|xs|sm|md|lg|xl|[2-7]xl|prose|none)$`),
  /^(?:flex|inline-flex|grid|inline-grid|block|inline-block|inline|hidden|contents|flow-root)$/,
  /^flex-(?:row|col|row-reverse|col-reverse|wrap|wrap-reverse|nowrap|1|auto|initial|none)$/,
  /^(?:grow|shrink)(?:-0)?$/,
  new RegExp(String.raw`^basis-(?:${scale}|auto|full)$`),
  /^(?:grid-cols|grid-rows)-(?:\d+|none|subgrid)$/,
  /^(?:col|row)-(?:span-(?:\d+|full)|start-\d+|end-\d+|auto)$/,
  /^grid-flow-(?:row|col|dense|row-dense|col-dense)$/,
  /^(?:static|fixed|absolute|relative|sticky|isolate)$/,
  /^z-(?:\d+|auto)$/,
  /^overflow(?:-[xy])?-(?:auto|hidden|clip|visible|scroll)$/,
  /^(?:items|justify|content|self|place-items|place-content|place-self|justify-items|justify-self)-(?:start|end|center|between|around|evenly|stretch|baseline|auto|normal)$/,
  /^text-(?:left|center|right|start|end|justify)$/,
  /^align-(?:top|middle|bottom|baseline)$/,
  /^order-(?:\d+|first|last|none)$/,
  /^aspect-(?:auto|square|video)$/,
  /^(?:truncate|whitespace-(?:normal|nowrap|pre|pre-line|pre-wrap)|sr-only|not-sr-only)$/,
  // Figures of one width, so numbers in a column line up: a layout matter,
  // not a look (no size, weight or colour).
  /^tabular-nums$/,
]
const blockImports = [/^@\/components\/ui\/[a-z0-9-]+$/, /^@\/components\/icons$/, /^react$/, /^recharts$/]

// A class's prefixes and its utility: "md:hover:w-48" is md, hover and w-48.
function splitClass(name) {
  const parts = []
  let depth = 0
  let start = 0
  for (let i = 0; i < name.length; i++) {
    if (name[i] === "[") depth++
    else if (name[i] === "]") depth--
    else if (name[i] === ":" && depth === 0) {
      parts.push(name.slice(start, i))
      start = i + 1
    }
  }
  parts.push(name.slice(start))
  return { prefixes: parts.slice(0, -1), utility: parts.at(-1) }
}

function blockClassProblem(name) {
  const { prefixes, utility } = splitClass(name)
  if (prefixes.some((prefix) => prefix.startsWith("[") || prefix.startsWith("*"))) return "reaches into a piece's children; give the piece a prop"
  if (layout.some((re) => re.test(utility))) return null
  return "not a layout class; the look comes from a piece (a prop or a piece change)"
}

for (const path of files.filter((path) => relative(root, path).startsWith(blocksDir))) {
  const file = relative(root, path)
  const text = readFileSync(path, "utf8")
  const lines = text.split("\n")
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const report = (node, found, say) => {
    const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line
    const hits = allow.flatMap((a, n) => (a.file === file && a.rule === "blocks" && lines[line].includes(a.text) ? [n] : []))
    hits.forEach((n) => used.add(n))
    if (!hits.length) problems.push(`${file}:${line + 1}  blocks  ${found}  (${say})`)
  }
  // Every string inside a className-like attribute, however it is built.
  const classStrings = (node, out = []) => {
    if (ts.isStringLiteralLike(node)) out.push(node)
    else if (ts.isTemplateExpression(node)) out.push(node.head, ...node.templateSpans.map((span) => span.literal))
    ts.forEachChild(node, (child) => void classStrings(child, out))
    return out
  }
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const from = node.moduleSpecifier.text
      if (!blockImports.some((re) => re.test(from))) report(node, `import "${from}"`, "blocks import from @/components/ui, @/components/icons, react and recharts only")
    }
    if (ts.isJsxAttribute(node) && /className$/i.test(node.name.getText(source)) && node.initializer) {
      for (const literal of classStrings(node.initializer)) {
        for (const name of literal.text.split(/\s+/).filter(Boolean)) {
          const say = blockClassProblem(name)
          if (say) report(literal, name, say)
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}

const stale = allow.filter((_, i) => !used.has(i))
for (const a of stale) console.warn(`check-rules: allowlist entry no longer needed: ${a.file} ${a.text}`)
if (problems.length) {
  console.error(`check-rules: ${problems.length} rule break${problems.length === 1 ? "" : "s"}\n` + problems.join("\n"))
  process.exit(1)
}
console.log(`check-rules: ${files.length} files clean (${allow.length} allowlisted, see scripts/check-rules.mjs)`)

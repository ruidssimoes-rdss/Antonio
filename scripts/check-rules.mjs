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
//   size       no pixel or rem sizes in brackets; a size token from
//              globals.css or a spacing step instead
//   blocks     in src/components/blocks, only layout classes (flex, grid,
//              gap, padding and margin on the spacing scale, sizes,
//              position, overflow, display, alignment, order, with their
//              responsive and state prefixes) and only imports from
//              @/components/ui, @/components/icons, react and recharts; no
//              style attributes, no bare text elements (h1 to h6, p,
//              strong, b, em, i, small, label: Text, Page Header and Field
//              carry text), and on chart parts from recharts no look props
//              (fill, stroke, radius and the like) unless they read a token.
//              A block that needs a look gets it from a piece (docs/blocks.md).
//   chrome     no faded text (text-muted-foreground/60) in the site's frame
//   sample     every component and icon a Library, Foundations or Motion
//              code sample uses is imported in that sample
//   locale     no US locale fallbacks ("en-US"): dates read the UK way
//              (en-GB) and weeks start on Monday
//   ladder     type sizes from the ladder (text-xs, text-sm and the named
//              steps: body, lead, section, heading, page title, figure,
//              display), not Tailwind's own text-base to text-9xl
//   display    display type and figures at the display weight (400), never
//              font-medium
//   signal     one signal per box: an edge and a shadow on the same box, or
//              a raised fill (bg-card) with the plain hairline, which in
//              Night would sit on the fill (use border-(--raised-edge))
//   mood       the page's mood sets the look: a piece never takes a fixed
//              book size (text-book-*), and a ready screen stands in a frame
//              that names its mood (App Shell, Course Frame, Reading or
//              Focused Column, Site Column or Grid, or data-register) and
//              takes its page width from it, never mx-auto with a max-w.
//              Archived screens are left as they were
// The allowlist below names the few places a rule is broken on purpose, each
// with its reason. "Look" entries are open design questions; "Stock"
// entries are shadcn's own code.

import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const root = join(fileURLToPath(import.meta.url), "..", "..")
const tokensFile = "src/app/globals.css"

// Pieces that draw an object: its materials are a picture, not interface, so
// they have colours and measures of their own.
const drawn = [
  ["bay-window", ["colour"], "light through glass, drawn on a canvas"],
  ["bending-compare", ["colour"], "the bend's shading, drawn on a canvas"],
  ["book-shelf", ["colour", "arbitrary", "size"], "paper, cloth and gilt of the books"],
  ["coast-walk", ["colour", "arbitrary"], "a printed map and its stamps"],
  ["discount-code", ["size"], "the ticket's bitten edge, a mask"],
  ["drawn-squares", ["size"], "centres inside its own drawing"],
  ["dropped-prints", ["arbitrary"], "the fall of a print, a physical thing"],
  ["five-suns", ["colour"], "the five suns' paint"],
  ["flip-dots", ["colour", "arbitrary"], "the board and its discs"],
  ["lamp-table", ["colour"], "the lamp's light on a canvas"],
  ["mail-envelope", ["size"], "centres inside its own drawing"],
  ["mark-on-chain", ["colour"], "gold, lit and in shadow"],
  ["opening-columns", ["size"], "where its picture opens from"],
  ["page-fold", ["colour"], "the shade of folded paper"],
  ["paper-swallow", ["colour"], "paper, drawn on a canvas"],
  ["radio-dial", ["colour", "arbitrary"], "the radio's body, dial and lamp"],
  ["record-player", ["colour", "arbitrary", "size"], "the record and its arm"],
  ["share-drip", ["colour"], "a mask that lets the drops run together"],
  ["sticker-foot", ["colour"], "the stickers' own print"],
  ["theme-toggle", ["colour"], "the sun and moon in the dusk look"],
].flatMap(([name, rules, why]) => rules.map((rule) => ({ file: `src/components/ui/${name}.tsx`, text: "", rule, why: `The object it draws: ${why}.` })))

// { file, text, rule, why }: a break of `rule` on a line of `file` that
// contains `text` is allowed.
const allow = [
  ...drawn,
  // colour
  { file: "src/components/ui/chart.tsx", text: "#", rule: "colour", why: "Stock: selectors for the colours the chart library draws with by default, so they can be replaced by tokens." },
  { file: "src/app/library/pieces.tsx", text: "#1F6F8", rule: "colour", why: "Example text: a token value typed into a field, not a colour in use." },
  { file: "src/app/library/demos/item.tsx", text: "#1F6F8B", rule: "colour", why: "Example text: a token value in a row's description." },
  { file: "src/components/blocks/editorial-page.tsx", text: "#3d6b45", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/components/blocks/editorial-page.tsx", text: "#2f6f8f", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/app/library/demos/brand-sphere.tsx", text: "#3d6b45", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/app/library/demos/brand-sphere.tsx", text: "#ff8a0d", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/app/library/demos/brand-sphere.tsx", text: "#2f3fa8", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/app/library/demos/peek-card.tsx", text: "#3d6b45", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/app/library/pieces.tsx", text: "#3d6b45", rule: "colour", why: "Example brand colour: a site owner's colour handed to Brand Sphere, which makes its gradient from one colour." },
  { file: "src/app/get-started/page.tsx", text: "#0f766e", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/get-started/page.tsx", text: "#ffffff", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/get-started/page.tsx", text: "#5fb8ac", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/get-started/page.tsx", text: "#111111", rule: "colour", why: "Example text: the starter brand.css shown as a code sample, not a colour in use." },
  { file: "src/app/llms.txt/llms.ts", text: "#efefef", rule: "colour", why: "Example text: the Night ceiling stated in the agent rules, not a colour in use." },
  { file: "src/app/library/demos/showpieces.tsx", text: "#", rule: "colour", why: "Example content: the cloth of a book, the card of a folder and the paint of a quote, handed over as the site's own colours." },
  { file: "src/app/library/demos/narrator.tsx", text: "paints: [", rule: "colour", why: "Example content: the paints an app hands to the Narrator in chalk." },
  { file: "src/app/library/demos/at-work.tsx", text: "colours: [", rule: "colour", why: "Example content: the colours found on a website, shown as swatches." },
  { file: "src/app/library/pieces.tsx", text: 'cloth: "#', rule: "colour", why: "Example text: a site's own colour in a code sample, for the thing it is on." },
  { file: "src/app/library/pieces.tsx", text: 'colour: "#', rule: "colour", why: "Example text: a site's own colour in a code sample, for the thing it is on." },
  { file: "src/app/library/pieces.tsx", text: 'colours: ["#', rule: "colour", why: "Example text: a site's own colour in a code sample, for the thing it is on." },
  // motion
  { file: "src/components/ui/switch.tsx", text: "duration-[320ms", rule: "arbitrary", why: "The Switch's squish, a physical control; 320 is part of its feel." },
  { file: "src/components/ui/drawer.tsx", text: "400ms", rule: "arbitrary", why: "Stock: the drawer's swipe-scaled close." },
  { file: "src/components/ui/drawer.tsx", text: "duration-450", rule: "duration", why: "Stock drawer, 450, tuned to the swipe." },
  { file: "src/components/ui/drawer.tsx", text: "ease-[cubic-bezier", rule: "arbitrary", why: "The drawer's curves are tuned to a finger's swipe, a physical control." },
  { file: "src/components/landing/word-drum.tsx", text: "duration-700", rule: "duration", why: "The landing drum, 700 on the drum curve, the one named exception." },
  { file: "src/app/motion/motion.tsx", text: "duration-700", rule: "duration", why: "The landing drum's code sample." },
  { file: "src/components/ui/input-otp.tsx", text: "duration-1000", rule: "duration", why: "Stock: the caret blink." },
  { file: "src/app/library/miniatures.tsx", text: "duration-1000", rule: "duration", why: "Stock: the caret blink, in the Input OTP miniature." },
  { file: "src/components/ui/picture-questions.tsx", text: "duration-1000", rule: "duration", why: "A picture coming into focus, once per question." },
  { file: "src/components/ui/setup-view.tsx", text: "duration-1000", rule: "duration", why: "The view moving in on the part a step is about, once per step." },
  { file: "src/components/ui/rising-lines.tsx", text: "duration-1000", rule: "duration", why: "A sentence that comes up once on a page." },
  // shadow
  { file: "src/components/ui/sidebar.tsx", text: "shadow-[0_0_0_1px_var(", rule: "arbitrary", why: "Stock: the sidebar's outline variant, a 1px ring in token colours." },
  // faces
  { file: "src/components/faces.tsx", text: "fill-[#", rule: "colour", why: "The drawings' own colours: skin, hair and clothes are a picture, not interface." },
  { file: "src/components/faces.tsx", text: "fill-[#", rule: "arbitrary", why: "The drawings' own colours: skin, hair and clothes are a picture, not interface." },
  { file: "src/components/faces.tsx", text: "stroke-[#", rule: "colour", why: "The drawings' own colours: skin, hair and clothes are a picture, not interface." },
  { file: "src/components/faces.tsx", text: "stroke-[#", rule: "arbitrary", why: "The drawings' own colours: skin, hair and clothes are a picture, not interface." },
  { file: "src/components/faces.tsx", text: "bg-[#", rule: "colour", why: "The drawings' own colours: skin, hair and clothes are a picture, not interface." },
  { file: "src/components/faces.tsx", text: "bg-[#", rule: "arbitrary", why: "The drawings' own colours: skin, hair and clothes are a picture, not interface." },
  // size
  { file: "src/app/library/pieces.tsx", text: "w-[150px]", rule: "size", why: "Example text: Skeleton's code sample as shown on its page; editing it would change the page." },
  { file: "src/app/library/pieces.tsx", text: "w-[100px]", rule: "size", why: "Example text: Skeleton's code sample as shown on its page; editing it would change the page." },
  { file: "src/app/motion/motion.tsx", text: "backdrop-blur-[6px]", rule: "size", why: "Example text: the tooltip's glass in a code sample on the Motion page; editing it would change the page." },
  { file: "src/components/ui/chart.tsx", text: "border-[1.5px]", rule: "size", why: "Stock: the chart tooltip's dashed indicator, used once." },
  { file: "src/components/ui/input-group.tsx", text: "-0.3rem]", rule: "size", why: "Stock: nudges a button or key at a field's edge (4.8 and 2.4, off the scale), used once." },
  { file: "src/components/ui/drawer.tsx", text: "[--drawer-content-", rule: "size", why: "Stock: the drawer's own sizing variables, read by its swipe code." },
  { file: "src/components/ui/drawer.tsx", text: "[--bleed:3rem]", rule: "size", why: "Stock: the drawer's own sizing variables, read by its swipe code." },
  { file: "src/components/ui/drawer.tsx", text: "[--closed-transform:", rule: "size", why: "Stock: the drawer's closed position, 2px past the edge so its shadow hides too." },
  { file: "src/components/ui/animated-icon.tsx", text: "[transform-origin:8px_8px]", rule: "size", why: "The centre of the icon grid, in the icon's own 16 unit drawing, not a page size." },
  // ladder
  { file: "src/components/ui/input.tsx", text: "text-base", rule: "ladder", why: "Stock: a field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md." },
  { file: "src/components/ui/select.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/native-select.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/date-picker.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/number-field.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/combobox.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/command.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/filter-bar.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/inline-edit.tsx", text: "max-md:pointer-coarse:", rule: "ladder", why: "A field under a finger: 16 as Input beside it." },
  { file: "src/components/ui/textarea.tsx", text: "text-base", rule: "ladder", why: "Stock: a field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md." },
  { file: "src/components/ui/invoice-lines.tsx", text: "text-base md:text-sm", rule: "ladder", why: "A line's description is a field: 16 on a phone as Input beside it, so the phone does not zoom in on focus; 13 from md." },
  { file: "src/components/ui/questionnaire.tsx", text: "px-2.5 py-1 text-base", rule: "ladder", why: "Stock: a field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md." },
  { file: "src/components/ui/prose.tsx", text: "[&_h1]:text-base", rule: "ladder", why: "Prose size=\"book\": a size asked for by name; without it Prose takes the page's mood." },
  { file: "src/components/ui/prose.tsx", text: "[&_h3]:text-xl", rule: "ladder", why: "Prose size=\"book\": a size asked for by name; without it Prose takes the page's mood." },
  { file: "src/components/ui/prose.tsx", text: "[&_table]:text-base", rule: "ladder", why: "Prose size=\"book\": a size asked for by name; without it Prose takes the page's mood." },
  { file: "src/components/ui/answer-field.tsx", text: "h-12 rounded-xl px-4 text-base", rule: "ladder", why: "Stock: a field's text is 16 on a phone, so the phone does not zoom in on focus; the page's body step from md." },
  { file: "src/components/landing/word-drum.tsx", text: "text-2xl", rule: "ladder", why: "The landing drum stays as it is." },
  { file: "src/components/ui/discount-code.tsx", text: "text-base", rule: "ladder", why: "A field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md, as Input." },
  { file: "src/components/ui/drop-note.tsx", text: "text-base", rule: "ladder", why: "A field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md, as Input." },
  { file: "src/components/ui/shelf-search.tsx", text: "text-base", rule: "ladder", why: "A field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md, as Input." },
  { file: "src/components/ui/site-fill.tsx", text: "text-base", rule: "ladder", why: "A field's text is 16 on a phone, so the phone does not zoom in on focus; 13 from md, as Input." },
  // mood
  { file: "src/components/ui/prose.tsx", text: "text-book", rule: "mood", why: "Prose size=\"book\": a size asked for by name; without it Prose takes the page's mood." },
  { file: "src/components/blocks/pricing.tsx", text: "max-w-100", rule: "mood", why: "A Price Builder is a card you hold in one look, 400, centred under its title." },
  { file: "src/components/blocks/agent-approval.tsx", text: "max-w-140", rule: "mood", why: "A conversation in an app keeps a line of its own, 560, the width its composer has too." },
  // signal
  { file: "src/app/library/miniatures.tsx", text: "border-tooltip-border/80", rule: "signal", why: "The glass tooltip in its miniature: the bordered tooltip is its look, its shadow only in Day." },
  // sample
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
  { rule: "weight", re: /(?<![\w-])font-(?:thin|extralight|light|semibold|bold|extrabold|black)(?![\w-])|fontWeight:\s*["']?(?!(?:400|500)\b|["']?normal)[\w"']+|font-weight:\s*(?!(?:400|500|normal|inherit)\b|var\(--weight-display\))\w+/g, say: "weights 400 and 500 only" },
  { rule: "locale", re: /["'`]en-US["'`]/g, say: "dates read the UK way: use en-GB" },
  { rule: "dash", re: /[\u2013\u2014]|&[mn]dash;|\\u201[34]/g, say: "no em or en dashes; use a comma, colon, full stop or hyphen" },
  // The site's frame (the sidebar, the top row, Search) reads at 4.5:1: no
  // text faded with an alpha; text-quiet-foreground is the quietest step.
  { rule: "chrome", only: ["src/components/ui/app-shell.tsx", "src/app/site-shell.tsx"], re: /(?<![\w-])text-(?:muted-|quiet-)?foreground\/\d+(?![\w-])/g, say: "faded text in the site's frame; use text-muted-foreground or text-quiet-foreground" },
  // A utility or property in brackets (h-[30px], [--lh:28px]); not a variant (min-[390px]:).
  { rule: "size", re: /(?<![\w-])-?(?:[a-z][a-z0-9-]*-\[((?:[^[\]]|\[[^\]]*\])*)\]|\[(-{0,2}[a-z][\w-]*:(?:[^[\]]|\[[^\]]*\])*)\])(?!:)/g, test: size },
]

// Sizes: a pixel or rem in brackets has a name in globals.css (h-(--size-row))
// or is a step on the spacing scale (h-7.5, or --spacing(7.5) in a calc).
// Not judged: 0px and 1px (the hairline, as in border and h-px), em (it
// follows the type), and radius, shadow, font and motion, which have rules
// of their own.
function size(match) {
  const value = match[1] ?? match[2]
  if (/^-?(?:rounded|shadow|inset-shadow|drop-shadow|font|duration|delay|ease)(?:-|$)/.test(match[0].replace(/^-/, ""))) return null
  const literals = [...value.matchAll(/(?<![a-zA-Z0-9.])-?(\d*\.?\d+)(px|rem)(?![a-zA-Z0-9])/g)].filter(([, n, unit]) => !(unit === "px" && (n === "0" || n === "1")))
  return literals.length ? "bracketed size; use a size token from globals.css (h-(--size-row)) or a spacing step (h-7.5)" : null
}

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
      if (check.only && !check.only.includes(file)) continue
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
  // Tabular figures are not here: a block asks Table, Data Table or
  // Description List for them with numeric.
]
const blockImports = [/^@\/components\/ui\/[a-z0-9-]+$/, /^@\/components\/(icons|school|faces)$/, /^react$/, /^recharts$/]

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

// Text elements with the browser's own look: in a block, text goes in a piece.
const bareText = ["h1", "h2", "h3", "h4", "h5", "h6", "p", "strong", "b", "em", "i", "small", "label"]

// Props through which a chart part takes a look of its own.
const chartLook = ["fill", "stroke", "strokeWidth", "strokeDasharray", "radius", "fontSize", "fontWeight", "opacity", "fillOpacity", "strokeOpacity", "color"]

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
  // The names this block imports from recharts: their look props must read tokens.
  const chartParts = new Set()
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || statement.moduleSpecifier.text !== "recharts") continue
    const bindings = statement.importClause?.namedBindings
    if (bindings && ts.isNamedImports(bindings)) bindings.elements.forEach((element) => chartParts.add(element.name.text))
  }
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const from = node.moduleSpecifier.text
      if (!blockImports.some((re) => re.test(from))) report(node, `import "${from}"`, "blocks import from @/components/ui, @/components/icons, @/components/school, react and recharts only")
    }
    if (ts.isJsxAttribute(node) && node.name.getText(source) === "style") report(node, "style={...}", "inline style; the look comes from a piece")
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && bareText.includes(node.tagName.getText(source)))
      report(node, `<${node.tagName.getText(source)}>`, "bare text element; use Text, Page Header or a Field part")
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && chartParts.has(node.tagName.getText(source))) {
      for (const attribute of node.attributes.properties) {
        if (!ts.isJsxAttribute(attribute) || !chartLook.includes(attribute.name.getText(source))) continue
        const value = attribute.initializer
        const readsToken = value && ts.isStringLiteral(value) && /^var\(--[\w-]+\)$/.test(value.text)
        if (!readsToken) report(attribute, attribute.getText(source), "a chart's look prop that does not read a token")
      }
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

// Samples: every code sample on a Library, Foundations or Motion page
// (the code fields of their entries) imports each component and icon it
// uses, so the sample compiles when pasted, and the Install line and Copy
// prompt, built from its imports, bring every piece it needs. Judged: JSX
// tags and names that António exports (a piece, its parts, an icon), any
// name ending in Icon, and React. A name the sample declares itself counts as imported; the app's
// own components in a sample (BookingsTable) are placeholders and not judged.
const sampleFiles = ["src/app/library/pieces.tsx", "src/app/foundations/foundations.tsx", "src/app/motion/motion.tsx"]
const antonioNames = new Set(["React"])
for (const dir of ["src/components/ui", "src/components"]) {
  for (const name of readdirSync(join(root, dir))) {
    if (!/\.tsx?$/.test(name) || (dir === "src/components" && name !== "icons.tsx")) continue
    const text = readFileSync(join(root, dir, name), "utf8")
    for (const match of text.matchAll(/export\s*(?:type\s*)?\{([^}]*)\}/g)) {
      for (const part of match[1].split(",")) {
        const exported = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop().trim()
        if (exported) antonioNames.add(exported)
      }
    }
    for (const match of text.matchAll(/export\s+(?:default\s+)?(?:async\s+)?(?:function|const|let|class)\s+(\w+)/g)) antonioNames.add(match[1])
  }
}

function sampleProblems(code) {
  const sample = ts.createSourceFile("sample.tsx", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const known = new Set()
  const wanted = new Map()
  const want = (name, node) => wanted.has(name) || wanted.set(name, node)
  const visit = (node) => {
    if (ts.isImportDeclaration(node)) {
      const clause = node.importClause
      if (clause?.name) known.add(clause.name.text)
      const bindings = clause?.namedBindings
      if (bindings && ts.isNamedImports(bindings)) bindings.elements.forEach((element) => known.add(element.name.text))
      if (bindings && ts.isNamespaceImport(bindings)) known.add(bindings.name.text)
      return
    }
    const declared = node.name && ts.isIdentifier(node.name) ? node.name.text : null
    if (declared && (ts.isFunctionDeclaration(node) || ts.isVariableDeclaration(node) || ts.isClassDeclaration(node) || ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node) || ts.isParameter(node) || ts.isBindingElement(node))) known.add(declared)
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const root = node.tagName.getText(sample).split(".")[0]
      if (antonioNames.has(root) || /^[A-Z]\w*Icon$/.test(root)) want(root, node)
    }
    if (ts.isIdentifier(node) && /^[A-Z]/.test(node.text) && (antonioNames.has(node.text) || /Icon$/.test(node.text))) {
      const parent = node.parent
      const isPropertyName = parent && ((ts.isPropertyAccessExpression(parent) && parent.name === node) || (ts.isPropertyAssignment(parent) && parent.name === node) || ts.isJsxAttribute(parent))
      if (!isPropertyName) want(node.text, node)
    }
    ts.forEachChild(node, visit)
  }
  visit(sample)
  return [...wanted].filter(([name]) => !known.has(name)).map(([name, node]) => ({ name, line: sample.getLineAndCharacterOfPosition(node.getStart(sample)).line }))
}

for (const file of sampleFiles) {
  const text = readFileSync(join(root, file), "utf8")
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === "code" && ts.isNoSubstitutionTemplateLiteral(node.initializer)) {
      const start = source.getLineAndCharacterOfPosition(node.initializer.getStart(source)).line
      const sampleLines = node.initializer.text.split("\n")
      for (const { name, line } of sampleProblems(node.initializer.text)) {
        const hits = allow.flatMap((a, n) => (a.file === file && a.rule === "sample" && sampleLines[line].includes(a.text) ? [n] : []))
        hits.forEach((n) => used.add(n))
        if (hits.length) continue
        problems.push(`${file}:${start + line + 1}  sample  ${name}  (used in a code sample but not imported; import it so the sample compiles and Install brings it)`)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}

// Class strings: the ladder, the display weight and one signal per box,
// read from each string of classes as a whole (prefixed classes such as
// hover: or md: are states and sizes of their own and left out).
const ladderSizes = /^text-(?:base|lg|[2-9]?xl)(?:\/[\w.]+)?$/
const displaySizes = /^text-(?:display|display-lg|hero|figure|book-title|book-title-sm|book-task|book-task-sm|book-score)$|^text-\[length:var\(--text-(?:display|display-lg|hero|figure)\)\]$/
const edge = /^(?:border|border-(?:border|input|foreground\/\d+)|ring|ring-1|ring-foreground\/\d+)$/
for (const path of files.filter((path) => /\.(tsx|ts)$/.test(path))) {
  const file = relative(root, path)
  const text = readFileSync(path, "utf8")
  const lines = text.split("\n")
  for (const match of text.matchAll(/"([^"\n]*)"|`([^`]*)`/g)) {
    const value = match[1] ?? match[2]
    if (!/\b(?:text|border|shadow|ring|font)-/.test(value)) continue
    const classes = value.split(/\s+/).filter(Boolean)
    const bare = classes.filter((name) => !name.includes(":"))
    const at = text.slice(0, match.index).split("\n").length - 1
    const say = (rule, found, why) => {
      // A string that spans lines is judged on the line its class is on.
      const offset = value.slice(0, value.indexOf(found)).split("\n").length - 1
      const line = at + offset
      const hits = allow.flatMap((a, n) => (a.file === file && a.rule === rule && lines[line]?.includes(a.text) ? [n] : []))
      hits.forEach((n) => used.add(n))
      if (!hits.length) problems.push(`${file}:${line + 1}  ${rule}  ${found}  (${why})`)
    }
    for (const name of classes) if (ladderSizes.test(name.split(":").pop())) say("ladder", name, "a size off the ladder; use text-xs, text-sm or a named step (body, lead, section, heading, page-title, figure, display)")
    const display = bare.find((name) => displaySizes.test(name))
    if (display && bare.includes("font-medium")) say("display", "font-medium", `${display} is display type or a figure: weight-display (400), not font-medium`)
    const edged = bare.find((name) => edge.test(name)) && !bare.some((name) => /^(?:border-(?:transparent|0|none|popover-border|\(--panel-edge\))|ring-0)$/.test(name))
    const shadowed = bare.find((name) => /^shadow-(?!none$)[\w-]+$/.test(name))
    if (edged && shadowed) say("signal", shadowed, "an edge and a shadow on one box; one signal: the shadow (overlays) or the edge")
    if (bare.includes("bg-card") && bare.some((name) => /^border(?:-border)?$/.test(name)) && !bare.some((name) => /^border-\((?:--raised-edge|--keep-edge,var\(--raised-edge\))\)$/.test(name))) say("signal", "bg-card", "a raised fill with the plain hairline: in Night that is two signals; use border-(--raised-edge)")
  }
}

// Moods: a page says how it reads once, and every part follows. A piece with
// sizes of its own, or a ready screen with a width of its own, stops doing so.
const { cards } = await import(new URL("../src/catalogue/cards.ts", import.meta.url))
const archived = new Set(cards.filter((card) => card.kind === "block" && card.status === "archived").map((card) => `${blocksDir}${card.slug}.tsx`))
const frames = /<(?:AppShell|CourseFrame|ReadingColumn|FocusedColumn|SiteColumn|SiteGrid)\b|data-register=/
for (const path of files) {
  const file = relative(root, path)
  const inBlocks = file.startsWith(blocksDir)
  if (!inBlocks && !file.startsWith("src/components/ui/")) continue
  if (archived.has(file)) continue
  const text = readFileSync(path, "utf8")
  const breaks = (line, i, re, say) => {
    const found = line.match(re)
    if (!found || /^\s*\/\//.test(line)) return
    const hits = allow.flatMap((a, n) => (a.file === file && a.rule === "mood" && line.includes(a.text) ? [n] : []))
    hits.forEach((n) => used.add(n))
    if (!hits.length) problems.push(`${file}:${i + 1}  mood  ${found[0].slice(0, 80)}  (${say})`)
  }
  text.split("\n").forEach((line, i) => {
    breaks(line, i, /(?<![\w-])(?:--)?text-book[\w-]*/, "a fixed book size; read the page's step: text-[length:var(--text-body)], --text-lead, --text-section")
    if (inBlocks) breaks(line, i, /"[^"]*(?<![\w-])mx-auto(?![\w-])[^"]*(?<![\w:-])max-w-(?!full|none)[\w./-]+[^"]*"|"[^"]*(?<![\w:-])max-w-(?!full|none)[\w./-]+[^"]*(?<![\w-])mx-auto(?![\w-])[^"]*"/, "a page width by hand; the frame gives it (Reading Column, Focused Column, Site Column, Course Frame)")
  })
  if (inBlocks && !frames.test(text)) problems.push(`${file}:1  mood  no frame  (a ready screen names its mood: App Shell, Course Frame, Reading or Focused Column, Site Column or Grid, or data-register)`)
}

const stale = allow.filter((_, i) => !used.has(i))
for (const a of stale) console.warn(`check-rules: allowlist entry no longer needed: ${a.file} ${a.text}`)
if (problems.length) {
  console.error(`check-rules: ${problems.length} rule break${problems.length === 1 ? "" : "s"}\n` + problems.join("\n"))
  process.exit(1)
}
console.log(`check-rules: ${files.length} files clean (${allow.length} allowlisted, see scripts/check-rules.mjs)`)

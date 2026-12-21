import { spacingCode } from "./spacing-values"
import { theme } from "./theme"

type FoundationGroup = "Visual" | "Type" | "Geometry" | "Interaction"

// By layer. The page's tiles are its board (boards.tsx).
const foundationGroups: FoundationGroup[] = ["Visual", "Type", "Geometry", "Interaction"]

type Foundation = {
  slug: string
  group: FoundationGroup
  name: string
  why: string
  code: string
}

const { code, day, night, radius } = theme()


const marksCode = `import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

<Checkbox defaultChecked />
<RadioGroup defaultValue="on">
  <RadioGroupItem value="off" />
  <RadioGroupItem value="on" />
</RadioGroup>
<Switch defaultChecked />`

const iconsCode = `import { PaletteIcon } from "@/components/icons"

<PaletteIcon className="size-4" />

${code.icons}`

const elevationCode = `/* Flat */
className="bg-card ring-1 ring-border"

/* Paper */
className="border border-popover-border bg-popover shadow-paper"
Day:   --paper-shadow: ${day["paper-shadow"]};
Night: --paper-shadow: ${night["paper-shadow"]};

/* Overlay, the Dialog, over the scrim */
className="bg-popover ring-1 ring-border"
className="bg-scrim"
Day:   --scrim: ${day.scrim};
Night: --scrim: ${night.scrim};

/* Thumbs: Slider, Image Compare */
className="shadow-thumb"
Day:   --thumb-shadow: ${day["thumb-shadow"]};
Night: --thumb-shadow: ${night["thumb-shadow"]};

/* Glass: Tooltip, Image Compare's labels; grain on Tooltip */
className="backdrop-blur-(--blur-glass) bg-(image:--grain)"`

const dayAndNightCode = `/* Night: .dark on <html>. Day is the default: no class needed.
   The site's own toggle marks Day on <html> as .theme-light, a name that
   sets nothing. To pin one part of a page, a sample or a preview, use
   .light or .dark on that part. */

/* Night ceiling: nothing lighter than 200. */
.dark {
  --foreground: ${night.foreground};
  --primary: ${night.primary};
  --ring: ${night.ring};
  --background: ${night.background};
}`

const foundations: Foundation[] = [
  {
    slug: "colour",
    group: "Visual",
    name: "Colour",
    why: "Neutral grey scale, status colours and cobalt.",
    code: code.colour,
  },
  {
    slug: "day-and-night",
    group: "Visual",
    name: "Day and Night",
    why: "Night never goes lighter than step 200.",
    code: dayAndNightCode,
  },
  {
    slug: "icons",
    group: "Visual",
    name: "Icons",
    why: "One set, 16px grid, 1.4px stroke at every size.",
    code: iconsCode,
  },
  {
    slug: "selection",
    group: "Visual",
    name: "Selection",
    why: "Checkbox, Radio and Switch.",
    code: marksCode,
  },
  {
    slug: "faces",
    group: "Type",
    name: "Faces",
    why: "Inter for text, Geist Mono for code. 400 and 500.",
    code: code.type,
  },
  {
    slug: "text",
    group: "Type",
    name: "Text",
    why: "Body 13px. Secondary text changes colour, never size.",
    code: code.type,
  },
  {
    slug: "headings",
    group: "Type",
    name: "Headings",
    why: "Five steps, all weight 500.",
    code: code.type,
  },
  {
    slug: "figures",
    group: "Type",
    name: "Figures",
    why: "Tabular figures for counted, priced or compared values.",
    code: code.type,
  },
  {
    slug: "code",
    group: "Type",
    name: "Code",
    why: "Geist Mono for code, tokens, keys and counts.",
    code: code.type,
  },
  {
    slug: "size",
    group: "Geometry",
    name: "Size",
    why: "Four control heights. 28px is the default.",
    code: `${code.size}\n\n/* Named sizes */\n${code.sizes}`,
  },
  {
    slug: "spacing",
    group: "Geometry",
    name: "Spacing",
    why: "4px steps. The class number times 4.",
    code: spacingCode(),
  },
  {
    slug: "corners",
    group: "Geometry",
    name: "Corners",
    why: `Three radii: ${radius["radius-sm"]}px, ${radius["radius-md"]}px and ${radius["radius-xl"]}px. Outer is inner plus padding.`,
    code: code.radius,
  },
  {
    slug: "layout",
    group: "Geometry",
    name: "Layout",
    why: "Page width, breakpoints and App Shell regions.",
    code: code.layout,
  },
  {
    slug: "surfaces",
    group: "Geometry",
    name: "Surfaces",
    why: "Four surfaces: Flat, Paper, Overlay and Glass.",
    code: elevationCode,
  },
  {
    slug: "states",
    group: "Interaction",
    name: "States",
    why: "Tone shifts for state. Rings for focus and errors only.",
    code: code.variants,
  },
  {
    slug: "focus",
    group: "Interaction",
    name: "Focus",
    why: "Keyboard gets an outline. Fields get a halo.",
    code: code.focus,
  },
]

function getFoundation(slug: string) {
  return foundations.find((foundation) => foundation.slug === slug)
}

export { foundationGroups, foundations, getFoundation }
export type { FoundationGroup }

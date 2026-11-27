import type { ComponentType } from "react"

import {
  ButtonIcon,
  CheckboxCheckedIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CropRatioIcon,
  GridViewIcon,
  HorizontalRuleIcon,
  LayersIcon,
  MoonIcon,
  PaletteIcon,
  SliderHorizontalIcon,
  TypeIcon,
  type IconComponent,
} from "@/components/icons"

import {
  ColourArt,
  CornersArt,
  DayAndNightArt,
  ElevationArt,
  FocusArt,
  IconsArt,
  MarksArt,
  MotionArt,
  SizeArt,
  SpacingArt,
  StatesArt,
  TypeArt,
} from "./art"
import {
  ColourSpecimen,
  CornersSpecimen,
  DayAndNightSpecimen,
  ElevationSpecimen,
  FocusSpecimen,
  IconsSpecimen,
  MarksSpecimen,
  MotionSpecimen,
  SizeSpecimen,
  SpacingSpecimen,
  StatesSpecimen,
  TypeSpecimen,
} from "./specimens"
import { theme } from "./theme"

type Foundation = {
  slug: string
  name: string
  icon: IconComponent
  why: string
  Art: ComponentType
  Specimen: ComponentType
  code: string
}

const { code, day, night } = theme()

const spacingCode = `/* Tailwind steps of 4px: the class number times 4. */
0.5   2px
1     4px
1.5   6px
2     8px
2.5  10px
3    12px
4    16px
5    20px
6    24px
10   40px
16   64px`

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
className="bg-card ring-1 ring-foreground/10"

/* Paper */
className="border border-popover-border bg-popover shadow-paper"
Day:   --paper-shadow: ${day["paper-shadow"]};
Night: --paper-shadow: ${night["paper-shadow"]};

/* Overlay, the Dialog */
className="bg-popover ring-1 ring-foreground/10"`

const motionCode = `/* Motion variables, in globals.css (Day and Night alike) */
--ease-drum: cubic-bezier(.2,.7,.2,1);   /* arriving: fast start, long settle */
--ease-even: cubic-bezier(.4,0,.2,1);    /* resizing or leaving */
--duration-overlay: 100ms;  /* overlays leaving, tooltip out */
--duration-quick: 150ms;    /* colour, content entering, tooltip in, ticks in */
--duration-move: 300ms;     /* anything that travels or resizes, ticks out */
--duration-theme: 400ms;    /* the Day and Night reveal only */
--grain: url(...);          /* fine noise over glass surfaces */

/* Utilities */
ease-drum  ease-even  duration-overlay  duration-quick  duration-move

/* The rule */
Fades, short transitions and one moving highlight per control.
Springy: only the Slider (thumb spring, swaying tag, rubber stretch)
and the Switch (squish).
Day and Night is a circle reveal from the toggle.
Nothing moves on page load or resize, only on a change the user makes.
Reduced motion: highlights jump, content only fades, the theme swaps at once.

/* The Slider spring, in slider.tsx */
${code.springs}`

const dayAndNightCode = `/* Night ceiling: nothing lighter than 300. */
.dark {
  --foreground: ${night.foreground};
  --primary: ${night.primary};
  --ring: ${night.ring};
  --background: ${night.background};
}`

const foundations: Foundation[] = [
  {
    slug: "colour",
    name: "Colour",
    icon: PaletteIcon,
    why: "One warm grey scale, 50 to 990. Every token is a step on it; red is the only hue.",
    Art: ColourArt,
    Specimen: ColourSpecimen,
    code: code.colour,
  },
  {
    slug: "type",
    name: "Type",
    icon: TypeIcon,
    why: "Inter, two sizes, two weights. Nothing else in app UI.",
    Art: TypeArt,
    Specimen: TypeSpecimen,
    code: code.type,
  },
  {
    slug: "size",
    name: "Size",
    icon: ButtonIcon,
    why: "Four control heights. 28 is the default for buttons, fields and selects.",
    Art: SizeArt,
    Specimen: SizeSpecimen,
    code: code.size,
  },
  {
    slug: "corners",
    name: "Corners",
    icon: CropRatioIcon,
    why: "Three radii. Outer corner equals inner corner plus padding.",
    Art: CornersArt,
    Specimen: CornersSpecimen,
    code: code.radius,
  },
  {
    slug: "spacing",
    name: "Spacing",
    icon: HorizontalRuleIcon,
    why: "A short scale, so gaps repeat and pages line up.",
    Art: SpacingArt,
    Specimen: SpacingSpecimen,
    code: spacingCode,
  },
  {
    slug: "states",
    name: "States",
    icon: CircleDashedIcon,
    why: "Tone shifts only, no edges or rings, except keyboard focus.",
    Art: StatesArt,
    Specimen: StatesSpecimen,
    code: code.variants,
  },
  {
    slug: "focus",
    name: "Focus",
    icon: CircleDotIcon,
    why: "Keyboard only, never after a click.",
    Art: FocusArt,
    Specimen: FocusSpecimen,
    code: code.focus,
  },
  {
    slug: "marks",
    name: "Marks",
    icon: CheckboxCheckedIcon,
    why: "One solid square mark, one ring, one Switch.",
    Art: MarksArt,
    Specimen: MarksSpecimen,
    code: marksCode,
  },
  {
    slug: "icons",
    name: "Icons",
    icon: GridViewIcon,
    why: "iconmcp only, 16 grid, strokes always 1px.",
    Art: IconsArt,
    Specimen: IconsSpecimen,
    code: iconsCode,
  },
  {
    slug: "elevation",
    name: "Elevation",
    icon: LayersIcon,
    why: "Flat by default. Paper for things that float.",
    Art: ElevationArt,
    Specimen: ElevationSpecimen,
    code: elevationCode,
  },
  {
    slug: "motion",
    name: "Motion",
    icon: SliderHorizontalIcon,
    why: "Short fades. Springs on the Slider and Switch.",
    Art: MotionArt,
    Specimen: MotionSpecimen,
    code: motionCode,
  },
  {
    slug: "day-and-night",
    name: "Day and Night",
    icon: MoonIcon,
    why: "Night is never brighter than 300.",
    Art: DayAndNightArt,
    Specimen: DayAndNightSpecimen,
    code: dayAndNightCode,
  },
]

function getFoundation(slug: string) {
  return foundations.find((foundation) => foundation.slug === slug)
}

export { foundations, getFoundation }
export type { Foundation }

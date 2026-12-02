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
  LayoutDashboardIcon,
  MoonIcon,
  PaletteIcon,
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
  LayoutArt,
  MarksArt,
  SizeArt,
  SpacingArt,
  StatesArt,
  TypeArt,
} from "./art"
import { ColourPage } from "./colour-page"
import { CornersPage } from "./corners-page"
import { FocusPage } from "./focus-page"
import { LayoutPage } from "./layout-page"
import { MarksPage } from "./marks-page"
import { SizePage } from "./size-page"
import { SpacingPage } from "./spacing-page"
import { StatesPage } from "./states-page"
import { spacingCode } from "./spacing-values"
import { IconsPage } from "./icons-page"
import { ElevationPage } from "./elevation-page"
import { DayAndNightSpecimen } from "./specimens"
import { theme } from "./theme"
import { TypePage, typeSizeCount } from "./type-page"

type Foundation = {
  slug: string
  name: string
  icon: IconComponent
  why: string
  Art: ComponentType
  // The old stage content, shown under the title until the page is rebuilt.
  Specimen: ComponentType
  // The rebuilt page (Batch 34): head, sections and all, from page-parts.tsx.
  Page?: ComponentType
  code: string
}

const { code, day, night } = theme()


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

/* Overlay, the Dialog, over the scrim */
className="bg-popover ring-1 ring-foreground/10"
className="bg-scrim"
Day:   --scrim: ${day.scrim};
Night: --scrim: ${night.scrim};

/* Thumbs: Slider, Image Compare, Slide to Confirm */
className="shadow-thumb"
Day:   --thumb-shadow: ${day["thumb-shadow"]};
Night: --thumb-shadow: ${night["thumb-shadow"]};

/* Glass: Tooltip, Image Compare's labels; grain on Tooltip */
className="backdrop-blur-(--blur-glass) bg-(image:--grain)"`

const dayAndNightCode = `/* The root carries .dark (Night) or .theme-light (Day); the pick is
   stored in this browser, the system setting until one is made. */

/* Night ceiling: nothing lighter than 300. */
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
    why: "White and one warm grey scale, 50 to 990. Red, the status colours and cobalt are the only hues.",
    Art: ColourArt,
    Specimen: ColourPage,
    Page: ColourPage,
    code: code.colour,
  },
  {
    slug: "type",
    name: "Type",
    icon: TypeIcon,
    why: `Inter for text in ${typeSizeCount()} sizes, Geist Mono for code. Weights 400 and 500.`,
    Art: TypeArt,
    Specimen: TypePage,
    Page: TypePage,
    code: code.type,
  },
  {
    slug: "size",
    name: "Size",
    icon: ButtonIcon,
    why: "Four control heights, 28 the default. Rows, pills, thumbs and the focus outline share named sizes.",
    Art: SizeArt,
    Specimen: SizePage,
    Page: SizePage,
    code: `${code.size}\n\n/* Named sizes */\n${code.sizes}`,
  },
  {
    slug: "corners",
    name: "Corners",
    icon: CropRatioIcon,
    why: "Six steps in use, 2 to 12. Outer corner equals inner corner plus padding.",
    Art: CornersArt,
    Specimen: CornersPage,
    Page: CornersPage,
    code: code.radius,
  },
  {
    slug: "spacing",
    name: "Spacing",
    icon: HorizontalRuleIcon,
    why: "4px a step: the class number times 4. These are the steps pieces use most.",
    Art: SpacingArt,
    Specimen: SpacingPage,
    Page: SpacingPage,
    code: spacingCode(),
  },
  {
    slug: "layout",
    name: "Layout",
    icon: LayoutDashboardIcon,
    why: "One page width with its gutters, the breakpoints pieces use, and App Shell's regions.",
    Art: LayoutArt,
    Specimen: LayoutPage,
    Page: LayoutPage,
    code: code.layout,
  },
  {
    slug: "states",
    name: "States",
    icon: CircleDashedIcon,
    why: "Hover and pressed shift tone, pressed sinks 1px. Rings only for focus and errors.",
    Art: StatesArt,
    Specimen: StatesPage,
    Page: StatesPage,
    code: code.variants,
  },
  {
    slug: "focus",
    name: "Focus",
    icon: CircleDotIcon,
    why: "An outline on keyboard focus only. A field shows its edge and halo on any focus.",
    Art: FocusArt,
    Specimen: FocusPage,
    Page: FocusPage,
    code: code.focus,
  },
  {
    slug: "marks",
    name: "Marks",
    icon: CheckboxCheckedIcon,
    why: "One solid square mark, one ring, one Switch.",
    Art: MarksArt,
    Specimen: MarksPage,
    Page: MarksPage,
    code: marksCode,
  },
  {
    slug: "icons",
    name: "Icons",
    icon: GridViewIcon,
    why: "One icon set, 16 grid, strokes always 1px.",
    Art: IconsArt,
    Specimen: IconsPage,
    Page: IconsPage,
    code: iconsCode,
  },
  {
    slug: "elevation",
    name: "Elevation",
    icon: LayersIcon,
    why: "Flat by default. Paper for things that float, a scrim behind dialogs.",
    Art: ElevationArt,
    Specimen: ElevationPage,
    Page: ElevationPage,
    code: elevationCode,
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

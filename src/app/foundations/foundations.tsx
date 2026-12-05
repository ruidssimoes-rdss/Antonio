import type { ComponentType } from "react"

import {
  CircleDashedIcon,
  CircleDotIcon,
  LayersIcon,
  MoonIcon,
  PaletteIcon,
  TypeIcon,
  type IconComponent,
} from "@/components/icons"
import {
  ButtonIcon,
  CheckboxCheckedIcon,
  CropRatioIcon,
  GridViewIcon,
  HorizontalRuleIcon,
  LayoutDashboardIcon,
} from "@/components/site-icons"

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
import { radiusInUse } from "./corners-values"
import { FocusPage } from "./focus-page"
import { LayoutPage } from "./layout-page"
import { MarksPage } from "./marks-page"
import { SizePage } from "./size-page"
import { SpacingPage } from "./spacing-page"
import { StatesPage } from "./states-page"
import { spacingCode } from "./spacing-values"
import { IconsPage } from "./icons-page"
import { ElevationPage } from "./elevation-page"
import { DayAndNightPage } from "./day-and-night-page"
import { theme } from "./theme"
import { TypePage, typeSizeCount } from "./type-page"

type Foundation = {
  slug: string
  name: string
  icon: IconComponent
  why: string
  Art: ComponentType
  // The page (Batch 34): head, sections and all, from page-parts.tsx.
  Page: ComponentType
  code: string
}

const { code, day, night } = theme()
const corners = radiusInUse()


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

/* Thumbs: Slider, Image Compare */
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
    why: "One warm grey scale, plus red, the status colours and cobalt.",
    Art: ColourArt,
    Page: ColourPage,
    code: code.colour,
  },
  {
    slug: "type",
    name: "Type",
    icon: TypeIcon,
    why: `Inter in ${typeSizeCount()} sizes, Geist Mono for code, weights 400 and 500.`,
    Art: TypeArt,
    Page: TypePage,
    code: code.type,
  },
  {
    slug: "size",
    name: "Size",
    icon: ButtonIcon,
    why: "Four control heights, 28 the default.",
    Art: SizeArt,
    Page: SizePage,
    code: `${code.size}\n\n/* Named sizes */\n${code.sizes}`,
  },
  {
    slug: "corners",
    name: "Corners",
    icon: CropRatioIcon,
    why: `${corners.count} steps, ${corners.min} to ${corners.max}. Outer equals inner plus padding.`,
    Art: CornersArt,
    Page: CornersPage,
    code: code.radius,
  },
  {
    slug: "spacing",
    name: "Spacing",
    icon: HorizontalRuleIcon,
    why: "4px a step: the class number times 4.",
    Art: SpacingArt,
    Page: SpacingPage,
    code: spacingCode(),
  },
  {
    slug: "layout",
    name: "Layout",
    icon: LayoutDashboardIcon,
    why: "The page width, breakpoints and App Shell's regions.",
    Art: LayoutArt,
    Page: LayoutPage,
    code: code.layout,
  },
  {
    slug: "states",
    name: "States",
    icon: CircleDashedIcon,
    why: "Hover and pressed shift tone. Rings only for focus and errors.",
    Art: StatesArt,
    Page: StatesPage,
    code: code.variants,
  },
  {
    slug: "focus",
    name: "Focus",
    icon: CircleDotIcon,
    why: "Keyboard focus gets an outline, fields a halo.",
    Art: FocusArt,
    Page: FocusPage,
    code: code.focus,
  },
  {
    slug: "marks",
    name: "Marks",
    icon: CheckboxCheckedIcon,
    why: "One solid square mark, one ring, one Switch.",
    Art: MarksArt,
    Page: MarksPage,
    code: marksCode,
  },
  {
    slug: "icons",
    name: "Icons",
    icon: GridViewIcon,
    why: "One icon set, 16 grid, strokes always 1px.",
    Art: IconsArt,
    Page: IconsPage,
    code: iconsCode,
  },
  {
    slug: "elevation",
    name: "Elevation",
    icon: LayersIcon,
    why: "Flat, paper when floating, a scrim behind dialogs.",
    Art: ElevationArt,
    Page: ElevationPage,
    code: elevationCode,
  },
  {
    slug: "day-and-night",
    name: "Day and Night",
    icon: MoonIcon,
    why: "Night is never brighter than 300.",
    Art: DayAndNightArt,
    Page: DayAndNightPage,
    code: dayAndNightCode,
  },
]

function getFoundation(slug: string) {
  return foundations.find((foundation) => foundation.slug === slug)
}

export { foundations, getFoundation }

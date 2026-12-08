import type { ComponentType } from "react"

import {
  CircleDashedIcon,
  CircleDotIcon,
  GridViewIcon,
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

type FoundationGroup = "Visual" | "Geometry" | "Interaction"

// The sidebar and overview order, by layer.
const foundationGroups: FoundationGroup[] = ["Visual", "Geometry", "Interaction"]

type Foundation = {
  slug: string
  group: FoundationGroup
  name: string
  icon: IconComponent
  why: string
  Art: ComponentType
  // The page (Batch 34): head, sections and all, from page-parts.tsx.
  Page: ComponentType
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
    icon: PaletteIcon,
    why: "Neutral grey scale, status colours and cobalt.",
    Art: ColourArt,
    Page: ColourPage,
    code: code.colour,
  },
  {
    slug: "day-and-night",
    group: "Visual",
    name: "Day and Night",
    icon: MoonIcon,
    why: "Night never goes lighter than step 200.",
    Art: DayAndNightArt,
    Page: DayAndNightPage,
    code: dayAndNightCode,
  },
  {
    slug: "type",
    group: "Visual",
    name: "Type",
    icon: TypeIcon,
    why: `Inter in ${typeSizeCount()} sizes, Geist Mono for code. 400 and 500.`,
    Art: TypeArt,
    Page: TypePage,
    code: code.type,
  },
  {
    slug: "icons",
    group: "Visual",
    name: "Icons",
    icon: GridViewIcon,
    why: "One set, 16px grid, 1.4px stroke at every size.",
    Art: IconsArt,
    Page: IconsPage,
    code: iconsCode,
  },
  {
    slug: "selection",
    group: "Visual",
    name: "Selection",
    icon: CheckboxCheckedIcon,
    why: "Checkbox, Radio and Switch.",
    Art: MarksArt,
    Page: MarksPage,
    code: marksCode,
  },
  {
    slug: "size",
    group: "Geometry",
    name: "Size",
    icon: ButtonIcon,
    why: "Four control heights. 28px is the default.",
    Art: SizeArt,
    Page: SizePage,
    code: `${code.size}\n\n/* Named sizes */\n${code.sizes}`,
  },
  {
    slug: "spacing",
    group: "Geometry",
    name: "Spacing",
    icon: HorizontalRuleIcon,
    why: "4px steps. The class number times 4.",
    Art: SpacingArt,
    Page: SpacingPage,
    code: spacingCode(),
  },
  {
    slug: "corners",
    group: "Geometry",
    name: "Corners",
    icon: CropRatioIcon,
    why: `Three radii: ${radius["radius-sm"]}px, ${radius["radius-md"]}px and ${radius["radius-xl"]}px. Outer is inner plus padding.`,
    Art: CornersArt,
    Page: CornersPage,
    code: code.radius,
  },
  {
    slug: "layout",
    group: "Geometry",
    name: "Layout",
    icon: LayoutDashboardIcon,
    why: "Page width, breakpoints and App Shell regions.",
    Art: LayoutArt,
    Page: LayoutPage,
    code: code.layout,
  },
  {
    slug: "surfaces",
    group: "Geometry",
    name: "Surfaces",
    icon: LayersIcon,
    why: "Four surfaces: Flat, Paper, Overlay and Glass.",
    Art: ElevationArt,
    Page: ElevationPage,
    code: elevationCode,
  },
  {
    slug: "states",
    group: "Interaction",
    name: "States",
    icon: CircleDashedIcon,
    why: "Tone shifts for state. Rings for focus and errors only.",
    Art: StatesArt,
    Page: StatesPage,
    code: code.variants,
  },
  {
    slug: "focus",
    group: "Interaction",
    name: "Focus",
    icon: CircleDotIcon,
    why: "Keyboard gets an outline. Fields get a halo.",
    Art: FocusArt,
    Page: FocusPage,
    code: code.focus,
  },
]

function getFoundation(slug: string) {
  return foundations.find((foundation) => foundation.slug === slug)
}

export { foundationGroups, foundations, getFoundation }
export type { FoundationGroup }

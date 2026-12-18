import { cn } from "cn"

import { CalendarIcon, DownloadIcon, PlusIcon, SettingsIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Toggle } from "@/components/ui/toggle"

import { shownValue } from "./colour-values"
import { focusValues } from "./focus-values"
import { IconBrowser } from "./icon-browser"
import { iconsValues } from "./icons-values"
import { layout } from "./layout-values"
import { SpecItem, SpecList, SpecPage, SpecRules, SpecSection } from "./spec-list"
import { statesValues } from "./states-values"
import { theme } from "./theme"

// Day and Night, Icons, Selection, Layout, Surfaces, States and Focus on
// the specimen list (8 Dec). Values are read at build time, as before.

const ratio = (value: number) => (Math.floor(value * 100) / 100).toFixed(2)

// Keyboard focus cannot be held on a still page: these draw what the focus
// rules in globals.css draw, as local classes (as the old pages did).
const keyboardOutline = "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"
const rowOutline = "outline-(length:--size-focus) -outline-offset-(--size-focus) outline-ring outline-solid"
const fieldFocus = "border-ring ring-3"

const row = "flex flex-wrap items-center gap-3"

// A role in both themes: the Day half pinned to .light, the Night half to
// .dark, each painted with the role itself.
function Split({ token }: { token: string }) {
  return (
    <span aria-hidden="true" className="flex h-8 w-16 shrink-0 overflow-hidden rounded-md ring-1 ring-border ring-inset">
      {(["light", "dark"] as const).map((mode) => (
        <span key={mode} className={cn(mode, "flex-1")} style={{ background: `var(--${token})` }} />
      ))}
    </span>
  )
}

const roleNames: Record<string, string> = {
  background: "Page",
  card: "Card",
  foreground: "Text",
  "muted-foreground": "Secondary text",
  primary: "Primary",
  border: "Border",
  cobalt: "Cobalt",
}

function DayAndNightPage() {
  const { scale } = theme()
  const roles = ["background", "card", "foreground", "muted-foreground", "primary", "border", "cobalt"]
  const ceiling = scale.find(({ step }) => step === "200")
  return (
    <SpecPage title="Day and Night" intro="Pieces use roles, and roles change per theme.">
      <SpecSection title="Switching">
        <SpecList>
          <SpecItem chips={[{ value: "no class", copy: false }]}>
            <p className="text-sm">Day, the default</p>
          </SpecItem>
          <SpecItem chips={['<html class="dark">']}>
            <p className="text-sm">Night</p>
          </SpecItem>
          <SpecItem chips={[".light", ".dark"]}>
            <p className="text-sm">Pin a sample, a code block or a preview</p>
          </SpecItem>
          <SpecItem chips={["duration-theme", { value: "400ms", copy: false }]}>
            <p className="text-sm">A circle grows from the toggle</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Roles in both" line="Day on the left, Night on the right.">
        <SpecList>
          {roles.map((token) => (
            <SpecItem
              key={token}
              chips={[
                `--${token}`,
                { value: shownValue(token, "day"), copy: false },
                { value: shownValue(token, "night"), copy: false },
              ]}
            >
              <div className="flex items-center gap-4">
                <Split token={token} />
                <span className="truncate text-sm">{roleNames[token] ?? token}</span>
              </div>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecSection title="Ceiling">
        <SpecList>
          <SpecItem chips={["--antonio-200", { value: ceiling?.hex ?? "", copy: false }]}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-8 w-16 shrink-0 rounded-md ring-1 ring-border ring-inset" style={{ background: "var(--antonio-200)" }} />
              <span className="text-sm">The lightest any Night value goes</span>
            </div>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "Never write a Night colour. Use the role.",
          "Nothing in Night is lighter than 200. If text looks dim, darken the surface, not the text.",
          "Check both themes. Every pair needs 4.5:1 for text and 3:1 for edges, in Day and Night.",
          "Samples, code blocks and previews may pin .light or .dark. Pages may not.",
        ]}
      />
    </SpecPage>
  )
}

function IconsPage() {
  const { names, references, grid, stroke, sizes, inButton, inRow } = iconsValues()
  return (
    <SpecPage title="Icons" intro={`One set, ${grid}px grid, ${stroke}px stroke at every size.`}>
      <SpecSection title="Sizes">
        <SpecList>
          {sizes.map(({ className, px, job }) => (
            <SpecItem key={className} chips={[className, { value: `${px}px`, copy: false }]}>
              <div className="flex items-center gap-4">
                <span className="flex w-6 shrink-0 justify-center">
                  <CalendarIcon className={className} />
                </span>
                <span className="truncate text-sm">{job}</span>
              </div>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecSection title="With text">
        <SpecList>
          <SpecItem chips={['data-icon="inline-start"', { value: `${inButton.icon}px, gap ${inButton.gap}px`, copy: false }]}>
            <Button variant="secondary" tabIndex={-1}>
              <DownloadIcon data-icon="inline-start" />
              Export
            </Button>
          </SpecItem>
          <SpecItem chips={[`text-${inRow.colour}`, { value: `${inRow.icon}px, gap ${inRow.gap}px`, copy: false }]}>
            <span className="flex items-center gap-2 text-sm">
              <SettingsIcon className="size-3.5 text-muted-foreground" />
              Settings
            </span>
          </SpecItem>
          <SpecItem chips={['size="icon"', "aria-label"]}>
            <Button variant="ghost" size="icon" aria-label="Add lesson" tabIndex={-1}>
              <PlusIcon />
            </Button>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Every icon" line="Click to copy.">
        <IconBrowser names={names} references={references} note="" />
      </SpecSection>
      <SpecRules
        items={[
          "Import from @/components/icons. If one is missing, add it to the set. Never paste an SVG.",
          `${inButton.icon}px by default, ${inRow.icon}px in rows and small buttons. Other sizes need a reason.`,
          "A lone icon is a button with an aria-label and Tooltip. Beside a word, it is hidden from screen readers.",
          "Icons use currentColor. Colour the text, never the icon alone.",
        ]}
      />
    </SpecPage>
  )
}

function SelectionPage() {
  return (
    <SpecPage title="Selection" intro="Checkbox, Radio and Switch.">
      <SpecSection title="Checkbox">
        <SpecList>
          <SpecItem chips={[{ value: "off", copy: false }]}>
            <Checkbox aria-label="Off" tabIndex={-1} />
          </SpecItem>
          <SpecItem chips={["defaultChecked"]}>
            <Checkbox aria-label="On" defaultChecked tabIndex={-1} />
          </SpecItem>
          <SpecItem chips={["indeterminate"]}>
            <Checkbox aria-label="Some" indeterminate tabIndex={-1} />
          </SpecItem>
          <SpecItem chips={["disabled"]}>
            <Checkbox aria-label="Disabled" disabled defaultChecked />
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Radio">
        <SpecList>
          <SpecItem chips={["RadioGroup", "RadioGroupItem"]}>
            <RadioGroup defaultValue="on" aria-label="Lesson" className="flex gap-3">
              <RadioGroupItem value="off" aria-label="Off" tabIndex={-1} />
              <RadioGroupItem value="on" aria-label="On" tabIndex={-1} />
            </RadioGroup>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Switch">
        <SpecList>
          <SpecItem chips={[{ value: "off", copy: false }]}>
            <Switch aria-label="Off" tabIndex={-1} />
          </SpecItem>
          <SpecItem chips={["defaultChecked"]}>
            <Switch aria-label="On" defaultChecked tabIndex={-1} />
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Which one">
        <SpecList>
          <SpecItem chips={[{ value: "Switch", copy: false }]}>
            <p className="text-sm">It happens now</p>
          </SpecItem>
          <SpecItem chips={[{ value: "Checkbox", copy: false }]}>
            <p className="text-sm">It happens on Save</p>
          </SpecItem>
          <SpecItem chips={[{ value: "Radio", copy: false }]}>
            <p className="text-sm">2 to 5 visible choices</p>
          </SpecItem>
          <SpecItem chips={[{ value: "Select", copy: false }]}>
            <p className="text-sm">More than 5 choices</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "A Switch acts at once. If there is a Save button, use a Checkbox.",
          "Parent Checkbox is indeterminate when some children are on. Clicking it turns all on.",
          "Radios for 2 to 5 visible choices. More than 5 is a Select.",
          "Marks keep their size and hit area. Label on the right, also clickable.",
        ]}
      />
    </SpecPage>
  )
}

function LayoutPage() {
  const l = layout()
  return (
    <SpecPage title="Layout" intro={`One shell, a page capped at ${l.page}px, standard breakpoints.`}>
      <SpecSection title="The shell">
        <SpecList>
          <SpecItem chips={[l.regions.sidebar.split(" ")[0] ?? "", { value: `${l.sidebar}px, ${l.rail}px folded`, copy: false }]}>
            <p className="text-sm">Sidebar</p>
          </SpecItem>
          <SpecItem chips={[{ value: "5% of the window, 24px to 96px", copy: false }]}>
            <p className="text-sm">Panel padding</p>
          </SpecItem>
          <SpecItem chips={["max-w-(--size-page)", { value: `${l.page}px`, copy: false }]}>
            <p className="text-sm">Page column, centred</p>
          </SpecItem>
          <SpecItem chips={[{ value: "max-w-192", copy: true }, { value: "768px", copy: false }]}>
            <p className="text-sm">Reading pages, centred</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Widths">
        <SpecList>
          {l.widths.map(({ surface, width, classes }) => (
            <SpecItem
              key={surface}
              chips={[
                ...(classes.trim() ? [classes] : []),
                ...(width === "fluid" ? [{ value: "fluid", copy: false }] : Number.isNaN(Number(width)) ? [] : [{ value: `${width}px`, copy: false }]),
              ]}
            >
              <p className="text-sm">{surface}</p>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecSection title="Breakpoints">
        <SpecList>
          {l.breakpoints.map(({ name, px }) => (
            <SpecItem key={name} chips={[`${name}:`, { value: `${px}px`, copy: false }]}>
              <div className="flex items-center gap-4">
                <span className="w-8 font-mono text-xs text-muted-foreground">{name}</span>
                <span aria-hidden="true" className="flex h-1 w-40 shrink-0 overflow-hidden rounded-full bg-track">
                  <span className="block h-full rounded-full bg-foreground" style={{ width: `${(px / 1536) * 100}%` }} />
                </span>
              </div>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "Every page uses max-w-(--size-page), from the panel's left edge, so its padding holds when the sidebar folds. Never set a page width by hand.",
          "Padding comes from the shell. Pages add none.",
          "md for shell changes, container queries for pieces. Pieces never read the window size.",
          "Below md the sidebar is a Sheet. Nothing else moves off screen.",
        ]}
      />
    </SpecPage>
  )
}

function SurfacesPage() {
  const sample = "flex h-12 w-40 items-center px-3 text-xs text-muted-foreground"
  return (
    <SpecPage title="Surfaces" intro="Five surfaces: Raised, Panel, Paper, Overlay and Glass. Each step is seen, not drawn.">
      <SpecSection title="Levels">
        <SpecList>
          <SpecItem chips={["bg-card", "ring-(--raised-edge)"]}>
            <div className={cn(sample, "rounded-xl bg-card ring-1 ring-(--raised-edge)")}>Raised</div>
          </SpecItem>
          <SpecItem chips={["bg-sheet", "shadow-(--panel-shadow)", "border-(--panel-edge)"]}>
            <div className="w-40 rounded-xl bg-sidebar p-2">
              <div className={cn(sample, "h-8 w-full rounded-lg border border-(--panel-edge) bg-sheet shadow-(--panel-shadow)")}>Panel</div>
            </div>
          </SpecItem>
          <SpecItem chips={["shadow-paper", "bg-popover"]}>
            <div className={cn(sample, "rounded-xl border border-popover-border bg-popover shadow-paper")}>Paper</div>
          </SpecItem>
          <SpecItem chips={["bg-scrim"]}>
            <div className="relative h-12 w-40 overflow-hidden rounded-xl bg-background ring-1 ring-border">
              <span className="absolute inset-0 bg-scrim" />
              <div className={cn(sample, "absolute inset-x-6 inset-y-2 h-auto w-auto rounded-md bg-popover")}>Overlay</div>
            </div>
          </SpecItem>
          <SpecItem chips={["backdrop-blur-(--blur-glass)", "bg-(image:--grain)"]}>
            <div className="relative h-12 w-40 overflow-hidden rounded-xl bg-background">
              <span aria-hidden="true" className="absolute top-2 left-4 size-6 rounded-full bg-cobalt" />
              <span aria-hidden="true" className="absolute right-6 bottom-1 size-8 rounded-full bg-success" />
              <div className={cn(sample, "absolute inset-0 h-auto w-auto bg-popover/60 bg-(image:--grain) backdrop-blur-(--blur-glass)")}>Glass</div>
            </div>
          </SpecItem>
          <SpecItem chips={["shadow-thumb"]}>
            <div className="flex items-center gap-4">
              <span className="block h-5 w-10 shrink-0 rounded-full bg-track p-0.5">
                <span className="block size-4 rounded-full bg-background shadow-thumb" />
              </span>
              <span className="text-xs text-muted-foreground">Thumbs: Slider, Image Compare</span>
            </div>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "One signal per box: a fill, an edge or a shadow, never two. A raised card is the hairline in Day and a lighter fill in Night.",
          "Every step is at least 0.03 apart in lightness, so a layer reads without a line.",
          "The App Shell panel lifts off the frame: --panel-shadow, with no edge in Day and the hairline and top light in Night.",
          "--paper-shadow for anything that floats. Never a stock shadow utility.",
          "Overlays dim the page with --scrim and trap focus. No second shadow.",
          "Glass for small, short-lived surfaces like tooltips. Never cards or panels.",
        ]}
      />
    </SpecPage>
  )
}

function StatesPage() {
  const v = statesValues()
  const variants = [
    { variant: "default", label: "Save" },
    { variant: "secondary", label: "Export" },
    { variant: "outline", label: "Filter" },
    { variant: "ghost", label: "Share" },
  ] as const
  const buttons = (extra: Record<string, unknown>, className?: string, busy = false) => (
    <div className={row}>
      {variants.map(({ variant, label }) => (
        <Button key={variant} variant={variant} tabIndex={-1} className={className} {...extra}>
          {busy && <Spinner data-icon="inline-start" aria-hidden="true" />}
          {label}
        </Button>
      ))}
    </div>
  )
  return (
    <SpecPage title="States" intro="Tone shifts for state. Rings for focus and errors only.">
      <SpecSection title="Buttons">
        <SpecList>
          <SpecItem chips={[{ value: "rest", copy: false }]}>{buttons({})}</SpecItem>
          <SpecItem chips={["hover:bg-accent", "hover:bg-secondary-hover", `hover:${v.primaryHover}`]}>{buttons({ "data-hover": "" })}</SpecItem>
          <SpecItem chips={[v.pressedClass]}>{buttons({ "data-hover": "" }, "translate-y-px")}</SpecItem>
          <SpecItem chips={["focus-visible:outline-ring"]}>{buttons({}, keyboardOutline)}</SpecItem>
          <SpecItem chips={[v.disabledClass]}>{buttons({ disabled: true })}</SpecItem>
          <SpecItem chips={['aria-busy="true"']}>{buttons({ "aria-busy": "true" }, undefined, true)}</SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Fields">
        <SpecList>
          <SpecItem chips={[{ value: "rest", copy: false }]}>
            <Input aria-label="Student" defaultValue="Tomás Amaro" tabIndex={-1} className="w-48" />
          </SpecItem>
          <SpecItem chips={["focus-visible:ring-3"]}>
            <Input aria-label="Student" defaultValue="Tomás Amaro" tabIndex={-1} className={cn("w-48", fieldFocus)} />
          </SpecItem>
          <SpecItem chips={['aria-invalid="true"']}>
            <Input aria-label="Student" defaultValue="Tomás" aria-invalid tabIndex={-1} className="w-48" />
          </SpecItem>
          <SpecItem chips={["disabled"]}>
            <Input aria-label="Student" defaultValue="Tomás Amaro" disabled className="w-48" />
          </SpecItem>
          <SpecItem chips={["readOnly"]}>
            <Input aria-label="Student" defaultValue="Tomás Amaro" readOnly tabIndex={-1} className="w-48" />
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Selected">
        <SpecList>
          <SpecItem chips={["aria-pressed:bg-selected"]}>
            <div className={row}>
              <Toggle aria-label="Week" tabIndex={-1}>
                Week
              </Toggle>
              <Toggle aria-label="Month" defaultPressed tabIndex={-1}>
                Month
              </Toggle>
            </div>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "A state changes tone, never size, position or weight. Selected may go to 500.",
          "Only keyboard focus and invalid draw an edge. Hover never does.",
          `Disabled is ${v.disabledPercent}% opacity and no pointer. Never grey out text by hand.`,
          "Keep the label when loading. A Spinner takes the icon's place, so the width holds.",
        ]}
      />
    </SpecPage>
  )
}

function FocusPage() {
  const v = focusValues()
  return (
    <SpecPage title="Focus" intro="Keyboard gets an outline. Fields get a halo.">
      <SpecSection title="Indicators">
        <SpecList>
          <SpecItem chips={["focus-visible", { value: `${v.width}px, ${v.offset}px offset`, copy: false }]}>
            <div className={row}>
              <Button variant="secondary" tabIndex={-1} className={keyboardOutline}>
                Export
              </Button>
              <Checkbox aria-label="Selected" defaultChecked tabIndex={-1} className={keyboardOutline} />
            </div>
          </SpecItem>
          <SpecItem chips={[`ring-${v.haloWidth}`, { value: "edge and halo", copy: false }]}>
            <Input aria-label="Student name" defaultValue="Tomás Amaro" tabIndex={-1} className={cn("w-48", fieldFocus)} />
          </SpecItem>
          <SpecItem chips={[{ value: "drawn inside", copy: false }]}>
            <Table className="w-auto">
              <TableBody>
                <TableRow tabIndex={-1} data-hover="" className={cn("border-b-0", rowOutline)}>
                  <TableCell>MR-2041</TableCell>
                  <TableCell>Tomás Amaro</TableCell>
                  <TableCell>€90.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Contrast" line="3:1 against the surroundings. Day, then Night.">
        <SpecList>
          {v.contrast.map(({ name, tokens, values: [day, night], decorative }) => (
            <SpecItem
              key={name}
              chips={[
                { value: tokens, copy: false },
                { value: ratio(day), copy: false },
                { value: ratio(night), copy: false },
                { value: decorative ? "Decorative" : Math.min(day, night) >= 3 ? "3:1" : "Below 3:1", copy: false },
              ]}
            >
              <p className="truncate text-sm">{name}</p>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "Use focus-visible, never focus. A click leaves no ring.",
          "Never remove the outline without a replacement that reaches 3:1.",
          "Tab order is DOM order. Never use a positive tabindex.",
          "Overlays take focus on open, trap it, and return it to the trigger on close. Confirms focus Cancel.",
        ]}
      />
    </SpecPage>
  )
}

export { DayAndNightPage, FocusPage, IconsPage, LayoutPage, SelectionPage, StatesPage, SurfacesPage }

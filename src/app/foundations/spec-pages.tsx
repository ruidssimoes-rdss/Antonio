import { Button } from "@/components/ui/button"

import { contrast, type Mode } from "./colour-values"
import { SpecItem, SpecList, SpecPage, SpecRules, SpecSection, Swatch, SwatchGrid } from "./spec-list"
import { controlHeights, namedSizes } from "./size-values"
import { theme } from "./theme"

// Colour, Spacing, Corners and Size on the specimen list (8 Dec). Every
// value is read from globals.css and the pieces at build time.

const words = (token: string) => {
  const text = token.replace(/-/g, " ")
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const colourGroups: { group: string; tokens: string[] }[] = [
  { group: "Surfaces", tokens: ["sidebar", "background", "sheet", "card", "popover", "scrim"] },
  { group: "Text", tokens: ["foreground", "muted-foreground", "primary-foreground"] },
  {
    group: "Fills",
    tokens: ["primary", "secondary", "muted", "selected", "popover-accent", "popover-selected", "track", "range"],
  },
  {
    group: "Edges and focus",
    tokens: ["border", "input", "control-edge", "mark-edge", "quiet-foreground", "popover-border", "ring", "field-focus", "halo"],
  },
  {
    group: "Status",
    tokens: ["destructive", "destructive-ink", "success", "success-ink", "warning", "warning-ink", "info", "cobalt"],
  },
  { group: "Charts", tokens: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6", "chart-7"] },
]

const names: Record<string, string> = {
  sidebar: "Frame",
  background: "Page",
  sheet: "Panel",
  foreground: "Text",
  "muted-foreground": "Secondary text",
  "quiet-foreground": "Marks",
  "primary-foreground": "On primary",
  "popover-accent": "Menu hover",
  "popover-selected": "Menu chosen",
  "popover-border": "Paper edge",
}

type Kind = "text" | "edge"

// The pairs António puts together, and the contrast each reaches.
const pairs: { name: string; text: string; on: string; tint?: number; kind: Kind }[] = [
  { name: "Body text", text: "foreground", on: "background", kind: "text" },
  { name: "Hint on the page", text: "muted-foreground", on: "background", kind: "text" },
  { name: "Hint on a hover fill", text: "muted-foreground", on: "muted", kind: "text" },
  { name: "Primary button", text: "primary-foreground", on: "primary", kind: "text" },
  { name: "Menu row", text: "foreground", on: "popover", kind: "text" },
  { name: "Error message", text: "destructive-ink", on: "background", kind: "text" },
  { name: "New, today", text: "cobalt", on: "background", kind: "text" },
  { name: "Success badge", text: "success-ink", on: "success", tint: 0.1, kind: "text" },
  { name: "Warning badge", text: "warning-ink", on: "warning", tint: 0.1, kind: "text" },
  { name: "Destructive badge", text: "destructive-ink", on: "destructive", tint: 0.1, kind: "text" },
  { name: "Checkbox edge", text: "mark-edge", on: "background", kind: "edge" },
  { name: "Focused field edge", text: "field-focus", on: "background", kind: "edge" },
  { name: "Keyboard outline", text: "ring", on: "background", kind: "edge" },
]

const modes: Mode[] = ["day", "night"]

// Two decimals, rounded down, so a ratio under a threshold never reads as it.
const ratio = (value: number) => (Math.floor(value * 100) / 100).toFixed(2)

function levelOf(kind: Kind, lower: number) {
  if (kind === "edge") return lower >= 3 ? "3:1" : "Below 3:1"
  return lower >= 7 ? "AAA" : lower >= 4.5 ? "AA" : "Below AA"
}

// "Aa" in the text role on its surface (a 10% tint of it for badges).
function Pair({ text, on, tint, kind }: { text: string; on: string; tint?: number; kind: Kind }) {
  const surface = tint ? `color-mix(in oklab, var(--${on}) ${tint * 100}%, var(--background))` : `var(--${on})`
  return (
    <span
      aria-hidden="true"
      className="grid size-8 shrink-0 place-items-center rounded-md text-sm font-medium ring-1 ring-border ring-inset"
      style={{ background: surface, color: `var(--${text})` }}
    >
      {kind === "edge" ? <span className="size-3.5 rounded-xs border-2" style={{ borderColor: `var(--${text})` }} /> : "Aa"}
    </span>
  )
}

function ColourPage() {
  return (
    <SpecPage title="Colour" intro="Every colour is a role. Use the role, never the hex.">
      {colourGroups.map(({ group, tokens }) => (
        <SpecSection key={group} title={group}>
          <SwatchGrid>
            {tokens.map((token) => (
              <Swatch key={token} name={names[token] ?? words(token)} token={token} />
            ))}
          </SwatchGrid>
        </SpecSection>
      ))}
      <SpecSection title="Contrast" line="4.5:1 for text, 3:1 for edges. Day, then Night.">
        <SpecList>
          {pairs.map(({ name, text, on, tint, kind }) => {
            const [day, night] = modes.map((mode) => contrast(text, on, mode, tint))
            return (
              <SpecItem
                key={name}
                chips={[
                  { value: `${text} on ${on}${tint ? ` ${tint * 100}%` : ""}`, copy: false },
                  { value: ratio(day), copy: false },
                  { value: ratio(night), copy: false },
                  { value: levelOf(kind, Math.min(day, night)), copy: false },
                ]}
              >
                <div className="flex items-center gap-4">
                  <Pair text={text} on={on} tint={tint} kind={kind} />
                  <span className="truncate text-sm">{name}</span>
                </div>
              </SpecItem>
            )
          })}
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "Use role tokens, never scale steps or hex values. Roles are what change in Night.",
          "One Primary action per view. Everything else is Secondary, Ghost or Outline.",
          "Status text uses its -ink token on a 10% tint. No solid status fills.",
          "Cobalt marks today and new items only. Never buttons or errors.",
        ]}
      />
    </SpecPage>
  )
}

const spacing: { step: string; job: string }[] = [
  { step: "0.5", job: "Label to hint" },
  { step: "1", job: "Title to text" },
  { step: "1.5", job: "Icon to label" },
  { step: "2", job: "Label to control" },
  { step: "2.5", job: "Inside controls" },
  { step: "3", job: "Field to field" },
  { step: "4", job: "Inside a set" },
  { step: "5", job: "Card padding" },
  { step: "6", job: "Group to group" },
  { step: "8", job: "Form part to part" },
  { step: "10", job: "Section to section" },
  { step: "12", job: "Column to column" },
  { step: "16", job: "Around sections" },
]

// Intervals: the steps by job, app then site (bars at a quarter scale).
const intervals = [
  { name: "tight", app: 4, site: 8, job: "Label to value, picture to caption" },
  { name: "near", app: 8, site: 16, job: "Heading to its line" },
  { name: "block", app: 16, site: 24, job: "Heading to content, a row of buttons" },
  { name: "part", app: 24, site: 40, job: "Parts of one section" },
  { name: "section", app: 40, site: 96, job: "Section to section" },
  { name: "act", app: 40, site: 160, job: "Act to act on a site page" },
]

function SpacingPage() {
  return (
    <SpecPage title="Spacing" intro="4px steps. The class number times 4.">
      <SpecSection title="Steps">
        <SpecList>
          {spacing.map(({ step, job }) => (
            <SpecItem key={step} chips={[`gap-${step}`, { value: `${Number(step) * 4}px`, copy: false }]}>
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="flex w-16 shrink-0">
                  <span
                    className="h-4 rounded-xs bg-cobalt-subtle ring-1 ring-cobalt-border ring-inset"
                    style={{ width: `${Number(step) * 4}px` }}
                  />
                </span>
                <span className="truncate text-sm">{job}</span>
              </div>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecSection title="Intervals">
        <SpecList>
          {intervals.map(({ name, app, site, job }) => (
            <SpecItem key={name} chips={[`gap-(--space-${name})`, { value: `${app} / ${site}px`, copy: false }]}>
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="flex w-40 shrink-0 items-center gap-1">
                  <span className="h-4 rounded-xs bg-cobalt-subtle ring-1 ring-cobalt-border ring-inset" style={{ width: `${app / 4}px` }} />
                  <span className="h-4 rounded-xs bg-cobalt-subtle ring-1 ring-cobalt-border ring-inset" style={{ width: `${site / 4}px` }} />
                </span>
                <span className="truncate text-sm">{job}</span>
              </div>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "Use a scale step, never a value between. If nothing fits, pick a different step, not a new one.",
          "Name the gap by its job. An interval holds the step for an app and for a site, so one class reads right in both.",
          "A site page moves in three acts, its promise, its proof and its ask: sections 96 apart, acts 160 apart.",
          "Space comes from the parent. gap on the container, no margins on children.",
          "Pad once. Content inside a card adds no padding.",
          "Related items sit closer. When in doubt, one step down inside, one step up outside.",
        ]}
      />
    </SpecPage>
  )
}

const corners: { name: string; job: string }[] = [
  { name: "xs", job: "Chart bars, addons" },
  { name: "sm", job: "Checkbox, Kbd, chips" },
  { name: "md", job: "Rows, menu items, tabs" },
  { name: "lg", job: "Buttons and fields" },
  { name: "xl", job: "Cards, dialogs, menus" },
  { name: "2xl", job: "Library miniatures" },
]

function CornersPage() {
  const { radius } = theme()
  return (
    <SpecPage title="Corners" intro="Outer corner is the inner corner plus the padding.">
      <SpecSection title="Radii">
        <SpecList>
          {corners.map(({ name, job }) => (
            <SpecItem key={name} chips={[`rounded-${name}`, { value: `${radius[`radius-${name}`]}px`, copy: false }]}>
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="size-10 shrink-0 bg-muted ring-1 ring-foreground/15 ring-inset"
                  style={{ borderRadius: `var(--radius-${name})` }}
                />
                <span className="truncate text-sm">{job}</span>
              </div>
            </SpecItem>
          ))}
          <SpecItem chips={["rounded-full"]}>
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="size-10 shrink-0 rounded-full bg-muted ring-1 ring-foreground/15 ring-inset" />
              <span className="truncate text-sm">Avatars, dots, Switch</span>
            </div>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          `Pick by job: ${radius["radius-sm"]}px for marks, ${radius["radius-md"]}px for controls and rows, ${radius["radius-xl"]}px for containers.`,
          "Nested: outer equals inner plus padding.",
          "Full radius for avatars, radios, dots and tracks only. Never a button.",
          "Never add a radius. If the three steps do not fit, the piece is in the wrong family.",
        ]}
      />
    </SpecPage>
  )
}

function SizePage() {
  const heights = controlHeights()
  const pieces = namedSizes()[0]?.rows ?? []
  return (
    <SpecPage title="Size" intro="Four control heights. 28px is the default.">
      <SpecSection title="Controls">
        <SpecList>
          {heights.map(({ step, px }) => (
            <SpecItem key={step} chips={[`size="${step}"`, { value: `${px}px`, copy: false }]}>
              <Button size={step as "xs" | "sm" | "default" | "lg"} variant="secondary">
                Book lesson
              </Button>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecSection title="Named sizes">
        <SpecList>
          {pieces.map(({ name, px, job }) => (
            <SpecItem key={name} chips={[`--${name}`, { value: `${px}px`, copy: false }]}>
              <span className="text-sm">{job}</span>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "Default to 28px. 24px or 20px only in dense panels, 32px only for the main action.",
          "Everything in one row is one height.",
          "Other fixed sizes get a named --size token, never a raw number in a class.",
          "Never remove a small mark's hit area to fix a layout.",
        ]}
      />
    </SpecPage>
  )
}

export { ColourPage, CornersPage, SizePage, SpacingPage }

import type { ReactNode } from "react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemGroup } from "@/components/ui/item"

import { ScaleStrip } from "./colour-scale"
import { contrast, lightest, shownValue, stepOfRole, type Mode } from "./colour-values"
import { MarkScope, Marked, SideRow } from "./page-marks"
import {
  DoDont,
  FoundationPage,
  ListAndStage,
  PageHead,
  Rules,
  Section,
  SideList,
  SpecCell,
  SpecGroup,
  SpecRow,
  SpecTable,
  Stage,
} from "./page-parts"
import { theme } from "./theme"
import { tokenUses } from "./uses"

// The Colour page (Batch 34, from Rui's frame): a booking card whose roles
// light up from the list, the scale, every role with its Day and Night value
// and its uses, the contrast of the pairs António puts together, do and
// don't, rules. Every value is read from globals.css at build time.

const modes: Mode[] = ["day", "night"]

const roleGroups: { group: string; roles: [token: string, job: string][] }[] = [
  {
    group: "Surfaces",
    roles: [
      ["background", "The page, and text on a dark fill"],
      ["card", "Cards, the same as the page"],
      ["popover", "Menus, selects, tooltips: paper"],
      ["sheet", "The app panel inside App Shell"],
      ["sidebar", "Sidebars, set apart by a border only"],
    ],
  },
  {
    group: "Text",
    roles: [
      ["foreground", "Body text, titles, icons"],
      ["muted-foreground", "Hints, descriptions, secondary data"],
      ["primary-foreground", "Text on Primary"],
    ],
  },
  {
    group: "Fills",
    roles: [
      ["primary", "The one strong button per view"],
      ["secondary", "Secondary buttons, quiet badges"],
      ["muted", "Hover, tab lists, read-only fields"],
      ["selected", "Selected and pressed, a step above hover"],
      ["popover-accent", "Hover inside a menu"],
      ["popover-selected", "Chosen row inside a menu"],
      ["track", "Empty part of Progress and Slider, Skeleton"],
      ["range", "Filled part of the Slider"],
    ],
  },
  {
    group: "Edges and focus",
    roles: [
      ["border", "Dividers, card and table edges"],
      ["input", "Field edges"],
      ["control-edge", "Quiet edges on controls"],
      ["mark-edge", "Checkbox, Radio, off Switch: 3:1"],
      ["popover-border", "The paper edge"],
      ["ring", "Keyboard outline"],
      ["field-focus", "A focused field's edge"],
      ["halo", "The soft ring outside a focused field"],
    ],
  },
  {
    group: "Status",
    roles: [
      ["destructive", "Danger: tints, edges, invalid rings"],
      ["destructive-ink", "Red text on a red tint"],
      ["success", "Success: dots, tints"],
      ["success-ink", "Green text on a green tint"],
      ["warning", "Warning: dots, tints"],
      ["warning-ink", "Amber text on an amber tint"],
      ["info", "Info: dots, tints, text"],
      ["cobalt", "Look here, nothing is wrong: today, New"],
    ],
  },
  {
    group: "Charts and overlay",
    roles: [
      ["chart-1", "Series 1, lightest"],
      ["chart-2", "Series 2"],
      ["chart-3", "Series 3"],
      ["chart-4", "Series 4"],
      ["chart-5", "Series 5, strongest"],
      ["chart-6", "Series 6, quieter"],
      ["chart-7", "Series 7, the quietest step"],
      ["scrim", "Dims the page behind Dialog and Sheet"],
    ],
  },
  {
    group: "Swatches",
    roles: [
      ["swatch-1", "Swatch Picker ink 1, the strongest"],
      ["swatch-2", "Swatch Picker ink 2"],
      ["swatch-3", "Swatch Picker ink 3"],
      ["swatch-4", "Swatch Picker ink 4"],
      ["swatch-5", "Swatch Picker ink 5, nearest the paper"],
    ],
  },
]

const allRoles = roleGroups.flatMap(({ roles }) => roles.map(([token]) => token))

// The roles the booking card shows, in the frame's order.
const cardRoles = [
  "background",
  "card",
  "foreground",
  "muted-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "muted",
  "selected",
  "border",
  "input",
  "success-ink",
  "warning-ink",
  "destructive-ink",
  "cobalt",
]

const statusInks = ["success-ink", "warning-ink", "destructive-ink"]

type Kind = "text" | "edge" | "decorative"

const pairs: { name: string; text: string; on: string; tint?: number; kind: Kind }[] = [
  { name: "Body text", text: "foreground", on: "background", kind: "text" },
  { name: "Hint on the page", text: "muted-foreground", on: "background", kind: "text" },
  { name: "Hint on a hover fill", text: "muted-foreground", on: "muted", kind: "text" },
  { name: "Primary button", text: "primary-foreground", on: "primary", kind: "text" },
  { name: "Secondary button", text: "foreground", on: "secondary", kind: "text" },
  { name: "Menu row", text: "foreground", on: "popover", kind: "text" },
  { name: "Error message", text: "destructive-ink", on: "background", kind: "text" },
  { name: "New tag, today", text: "cobalt", on: "background", kind: "text" },
  { name: "Info text", text: "info", on: "background", kind: "text" },
  { name: "Checkbox edge", text: "mark-edge", on: "background", kind: "edge" },
  { name: "Focused field edge", text: "field-focus", on: "background", kind: "edge" },
  { name: "Keyboard outline", text: "ring", on: "background", kind: "edge" },
  { name: "Divider", text: "border", on: "background", kind: "decorative" },
  { name: "Destructive badge", text: "destructive-ink", on: "destructive", tint: 0.1, kind: "text" },
  { name: "Success badge", text: "success-ink", on: "success", tint: 0.1, kind: "text" },
  { name: "Warning badge", text: "warning-ink", on: "warning", tint: 0.1, kind: "text" },
]

// Two decimals, rounded down, so a ratio under a threshold never reads as it.
const ratio = (value: number) => (Math.floor(value * 100) / 100).toFixed(2)

function levelOf(kind: Kind, lower: number) {
  if (kind === "decorative") return "Decorative"
  if (kind === "edge") return lower >= 3 ? "3:1 for edges" : "Below 3:1"
  return lower >= 7 ? "AAA" : lower >= 4.5 ? "AA" : "Below 4.5"
}

// A role's Day and Night side by side: the Day half pinned to .light, the
// Night half to .dark, each painted with the role itself.
function Swatch({ token }: { token: string }) {
  return (
    <span aria-hidden="true" className="flex shrink-0">
      {(["light", "dark"] as const).map((mode) => (
        <span key={mode} className={cn(mode, "-ml-1 block rounded-sm bg-background first:ml-0")}>
          <span
            className="block size-5 rounded-sm ring-1 ring-foreground/10 ring-inset"
            style={{ background: `var(--${token})` }}
          />
        </span>
      ))}
    </span>
  )
}

// The value in the current mode: Day's hidden in Night and the other way.
function ModeValue({ token }: { token: string }) {
  return (
    <>
      <span className="dark:hidden">{shownValue(token, "day")}</span>
      <span className="hidden dark:inline">{shownValue(token, "night")}</span>
    </>
  )
}

// The booking card, with each part marked by the roles it is painted with.
function BookingCard() {
  const rows: { name: string; tone: "success" | "warning" | "destructive"; status: string; price: string; state?: string }[] = [
    { name: "Beginner, 9:00", tone: "success", status: "Confirmed", price: "€45.00", state: "selected" },
    { name: "Improver, 11:00", tone: "warning", status: "Pending", price: "€45.00", state: "muted" },
    { name: "Private, 15:00", tone: "destructive", status: "Cancelled", price: "€90.00" },
  ]
  return (
    <Marked mark="card" className="w-95 max-w-full rounded-xl">
      <Card>
        <CardHeader>
          <CardTitle>
            <Marked mark="foreground" inline>
              Ericeira, Saturday lessons
            </Marked>
          </CardTitle>
          <CardDescription>
            <Marked mark="muted-foreground" inline>
              Sat 5 December, 2 students
            </Marked>
          </CardDescription>
          <CardAction>
            <Marked mark="cobalt" inline className="flex">
              <Badge variant="secondary" className="bg-cobalt/10 text-cobalt">
                New
              </Badge>
            </Marked>
          </CardAction>
        </CardHeader>
        <ItemGroup className="-mx-2 w-auto has-data-[size=xs]:gap-0">
          {rows.map(({ name, tone, status, price, state }) => (
            <Marked key={name} mark={state ? [state] : []}>
              <Item
                size="xs"
                className={cn("px-2 py-1", state === "selected" && "bg-selected", state === "muted" && "bg-muted")}
              >
                <Marked mark="foreground" inline className="flex-1 truncate">
                  {name}
                </Marked>
                <Marked mark={`${tone}-ink`} inline className="flex">
                  <Badge look="status" tone={tone}>
                    {status}
                  </Badge>
                </Marked>
                <Marked mark="muted-foreground" inline className="w-12 text-right text-muted-foreground tabular-nums">
                  {price}
                </Marked>
              </Item>
            </Marked>
          ))}
        </ItemGroup>
        <Field>
          <FieldLabel htmlFor="colour-note">Note for the instructor</FieldLabel>
          <Marked mark={["input", "muted-foreground"]} className="rounded-md">
            <Input id="colour-note" placeholder="First time on a board" />
          </Marked>
        </Field>
        <CardFooter>
          <Marked mark="secondary" className="flex flex-1 rounded-md">
            <Button variant="secondary" className="flex-1">
              Change time
            </Button>
          </Marked>
          <Marked mark={["primary", "primary-foreground"]} className="flex flex-1 rounded-md">
            <Button className="flex-1">Pay €90.00</Button>
          </Marked>
        </CardFooter>
      </Card>
    </Marked>
  )
}

function PaymentCard({ dont = false }: { dont?: boolean }) {
  return (
    <Card className="w-70 max-w-full">
      <CardHeader>
        <CardTitle className={cn(dont && "text-destructive")}>Payment failed</CardTitle>
        <CardDescription className={cn(dont && "text-info")}>
          Your card was declined. Nothing was charged.
        </CardDescription>
      </CardHeader>
      <div className="flex gap-2">
        {dont ? (
          <>
            <Badge className="bg-destructive text-primary-foreground">Declined</Badge>
            <Badge className="bg-info text-primary-foreground">Card ending 4242</Badge>
          </>
        ) : (
          <>
            <Badge look="status" tone="destructive">
              Declined
            </Badge>
            <Badge variant="secondary">Card ending 4242</Badge>
          </>
        )}
      </div>
      <CardFooter>
        <Button variant={dont ? "outline" : "secondary"} className={cn(dont && "border-destructive text-destructive")}>
          Cancel
        </Button>
        <Button className={cn(dont && "bg-cobalt text-primary-foreground hover:bg-cobalt")}>Try again</Button>
      </CardFooter>
    </Card>
  )
}

function Sample({ text, on, tint, kind }: { text: string; on: string; tint?: number; kind: Kind }) {
  if (kind !== "text")
    return (
      <span aria-hidden="true" className="flex h-6 w-8 items-center justify-center rounded-md border border-border">
        <span className="size-3.5 rounded-xs border" style={{ borderColor: `var(--${text})` }} />
      </span>
    )
  return (
    <span
      aria-hidden="true"
      className="flex h-6 w-8 items-center justify-center rounded-md border border-border text-sm"
      style={{
        color: `var(--${text})`,
        background: tint ? `color-mix(in oklab, var(--${on}) ${tint * 100}%, transparent)` : `var(--${on})`,
      }}
    >
      Aa
    </span>
  )
}

function ColourPage() {
  const { scale } = theme()
  const ceiling = lightest(allRoles, "night")
  const accents = cardRoles.filter((token) => token === "cobalt").length
  const inks = cardRoles.filter((token) => statusInks.includes(token)).length

  const steps = scale.map(({ step, hex }) => ({
    step,
    hex,
    day: allRoles.filter((token) => stepOfRole(token, "day") === step),
    night: allRoles.filter((token) => stepOfRole(token, "night") === step),
  }))

  return (
    <FoundationPage>
      <PageHead
        title="Colour"
        intro="One warm grey scale, 50 to 990, and roles that point into it. Colour only ever means something: red is danger, green, amber and blue are status, cobalt says look here."
        facts={[
          { label: "Scale", value: `${scale.length} steps` },
          { label: "Roles", value: allRoles.length },
          { label: "Night ceiling", value: ceiling ? `${ceiling.step ?? ""} ${ceiling.hex}`.trim() : "" },
        ]}
      />

      <MarkScope>
        <Section title="In a real piece" caption="A booking card, as shipped. Hover a role to find it in the card.">
          <ListAndStage
            list={
              <SideList lead={`${cardRoles.length} roles, ${accents} accent, ${inks} status inks. Everything else is grey.`}>
                {cardRoles.map((token) => (
                  <SideRow key={token} mark={token} className="flex items-center gap-4 py-2">
                    <Swatch token={token} />
                    <span className="min-w-0 flex-1 truncate font-mono text-xs">{token}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      <ModeValue token={token} />
                    </span>
                  </SideRow>
                ))}
              </SideList>
            }
          >
            <Marked mark={["background", "border"]} className="flex rounded-md">
              <Stage className="flex-1">
                <BookingCard />
              </Stage>
            </Marked>
          </ListAndStage>
        </Section>
      </MarkScope>

      <Section
        title="Scale"
        caption={`The same ${scale.length} steps in Day and Night. A dot marks a step a role points to in the current mode. Click to copy.`}
      >
        <ScaleStrip steps={steps} lead="Roles point into the scale. Hover a step to see which roles use it, in Day and in Night." />
      </Section>

      <Section
        title="Roles"
        caption="Use the role, never the step. Day and Night values are computed from globals.css; uses are class and var() references in src/components and src/app."
      >
        <SpecTable
          columns={[{ label: "" }, { label: "Token" }, { label: "Job", wide: true }, { label: "Day" }, { label: "Night" }, { label: "Uses", align: "end" }]}
          className="min-w-200"
        >
          {roleGroups.map(({ group, roles }) => (
            <RoleGroup key={group} group={group} roles={roles} />
          ))}
        </SpecTable>
      </Section>

      <Section
        title="Contrast"
        caption="Computed from the shipped values for the pairs António actually puts together. Text needs 4.5:1, edges that carry meaning need 3:1."
      >
        <SpecTable
          columns={[{ label: "" }, { label: "Pair" }, { label: "Tokens", wide: true }, { label: "Day" }, { label: "Night" }, { label: "Level", align: "end" }]}
        >
          {pairs.map(({ name, text, on, tint, kind }) => {
            const [day, night] = modes.map((mode) => contrast(text, on, mode, tint))
            return (
              <SpecRow key={name}>
                <SpecCell className="w-14 py-2">
                  <Sample text={text} on={on} tint={tint} kind={kind} />
                </SpecCell>
                <SpecCell>
                  <span className="block w-40">{name}</span>
                </SpecCell>
                <SpecCell mono wide>
                  {text} on {on}
                  {tint ? ` ${tint * 100}%` : ""}
                </SpecCell>
                <SpecCell mono className="tabular-nums">
                  <span className="block w-16">{ratio(day)}</span>
                </SpecCell>
                <SpecCell mono className="tabular-nums">
                  <span className="block w-16">{ratio(night)}</span>
                </SpecCell>
                <SpecCell align="end" className="text-muted-foreground">
                  {levelOf(kind, Math.min(day, night))}
                </SpecCell>
              </SpecRow>
            )
          })}
        </SpecTable>
      </Section>

      <Section title="Do and don't" caption="Colour is a signal. Spend it on the one thing that needs it.">
        <DoDont
          stageClassName="h-auto"
          doDemo={<PaymentCard />}
          doText="Grey does the layout. Red appears once, as ink on a tint, where the problem is."
          dontDemo={<PaymentCard dont />}
          dontText="Red title, blue text, solid status fills and a cobalt button: four signals, none of them wins, and white on cobalt is not a role."
        />
      </Section>

      <Rules
        items={[
          "Use the role token, never a scale step or a hex. Roles are what change in Night.",
          "One Primary per view. Everything else is Secondary, Ghost or Outline.",
          "Status text uses its -ink token on a 10 percent tint of its colour. Solid status fills are not part of the system.",
          "Cobalt is never a button and never an error. It marks today and new things, nothing else.",
        ]}
      />
    </FoundationPage>
  )
}

function RoleGroup({ group, roles }: { group: string; roles: [string, string][] }): ReactNode {
  return (
    <>
      <SpecGroup label={group} span={6} />
      {roles.map(([token, job]) => (
        <SpecRow key={token}>
          <SpecCell className="w-16 py-2.5">
            <Swatch token={token} />
          </SpecCell>
          <SpecCell mono>
            <span className="block w-42">--{token}</span>
          </SpecCell>
          <SpecCell wide className="text-muted-foreground">
            {job}
          </SpecCell>
          {modes.map((mode) => (
            <SpecCell key={mode} mono className="whitespace-normal">
              <span className="block w-32">{shownValue(token, mode)}</span>
            </SpecCell>
          ))}
          <SpecCell mono align="end" className="text-muted-foreground">
            {tokenUses(token)}
          </SpecCell>
        </SpecRow>
      ))}
    </>
  )
}

export { ColourPage, allRoles, pairs, ratio, roleGroups }

import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Metadata } from "next"
import type { ReactNode } from "react"

import { EyeIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const metadata: Metadata = {
  title: "António: foundations",
  description: "Colour, type, sizes and button states in António.",
}

// Read the theme straight from globals.css, so this page always shows what the theme says.
function readTheme() {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")
  const block = (selector: string) => {
    const start = css.indexOf(`${selector} {`)
    const body = css.slice(start, css.indexOf("}", start))
    const values: Record<string, string> = {}
    for (const match of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
      values[match[1]] = match[2].trim()
    }
    return values
  }
  return { day: block(":root"), night: block(".dark") }
}

function formatValue(value: string | undefined) {
  if (!value) return ""
  const rgba = value.match(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+%)\)/)
  if (rgba) {
    const hex = rgba
      .slice(1, 4)
      .map((n) => Number(n).toString(16).padStart(2, "0"))
      .join("")
    return `#${hex.toUpperCase()} at ${rgba[4]}`
  }
  return value.toUpperCase()
}

const colourGroups: {
  group: string
  rows: { token: string; name: string; use: string }[]
}[] = [
  {
    group: "Text",
    rows: [
      { token: "foreground", name: "Text", use: "Headings, values, everything that must be read first. The one black." },
      { token: "muted-foreground", name: "Body grey", use: "Body copy, descriptions, secondary lines." },
      { token: "label", name: "Label grey", use: "Field labels and small captions." },
    ],
  },
  {
    group: "Surfaces",
    rows: [
      { token: "background", name: "Ground", use: "Page, cards, dialogs and menus. One surface colour." },
      { token: "muted", name: "Pill", use: "Title pill in cards and dialogs, quiet fills." },
      { token: "accent", name: "Hover", use: "Hover on Ghost and Outline buttons, menu rows, nav items." },
    ],
  },
  {
    group: "Primary",
    rows: [
      { token: "primary", name: "Primary", use: "Primary button, checked Checkbox, on Switch, chosen marks." },
      { token: "primary-hover", name: "Primary hover", use: "Primary button under the pointer." },
      { token: "primary-pressed", name: "Primary pressed", use: "Primary button while held down." },
      { token: "primary-foreground", name: "On primary", use: "Text and icons on a Primary fill." },
    ],
  },
  {
    group: "Secondary",
    rows: [
      { token: "secondary", name: "Secondary", use: "Secondary button at rest, including Cancel." },
      { token: "secondary-hover", name: "Secondary hover", use: "Secondary button under the pointer." },
      { token: "secondary-pressed", name: "Secondary pressed", use: "Secondary button while held down." },
    ],
  },
  {
    group: "Edges",
    rows: [
      { token: "border", name: "Edge", use: "Card edge, menu edge, table lines, dividers." },
      { token: "input", name: "Field edge", use: "The box around a field at rest." },
      { token: "control-edge", name: "Control edge", use: "Unchecked Checkbox and off Switch track." },
    ],
  },
  {
    group: "Focus",
    rows: [
      { token: "ring", name: "Focus ring", use: "Keyboard focus on buttons, checkboxes, switches, tabs, links." },
      { token: "field-focus", name: "Field focus", use: "Field edge while typing in it." },
      { token: "halo", name: "Halo", use: "Soft glow around a focused field." },
    ],
  },
  {
    group: "Danger",
    rows: [
      { token: "destructive", name: "Danger", use: "Danger text, error edges and error messages." },
      { token: "destructive-soft", name: "Danger fill", use: "Destructive button and danger badges." },
    ],
  },
  {
    group: "Overlay",
    rows: [{ token: "scrim", name: "Scrim", use: "Dims the page behind an open dialog." }],
  },
]

const typeStyles = [
  { name: "Title", spec: "24 / 32, weight 500", className: "text-2xl font-medium tracking-tight", sample: "Foundations", use: "Page titles. One per page." },
  { name: "Strong", spec: "13 / 16, weight 500", className: "text-sm font-medium", sample: "Section headings and titles in pills", use: "Section headings, card and dialog titles, table headers." },
  { name: "Body", spec: "13 / 16, weight 400", className: "text-sm", sample: "Every control, value and line of copy sits at 13.", use: "Buttons, fields, menus, table cells, body copy." },
  { name: "Body grey", spec: "13 / 16, weight 400, body grey", className: "text-sm text-muted-foreground", sample: "Descriptions and supporting lines.", use: "Descriptions under titles, card and dialog body." },
  { name: "Label", spec: "12 / 16, weight 400, label grey", className: "text-xs text-label", sample: "Name", use: "Field labels and small captions." },
]

const heights = [
  { px: 24, name: "Small", use: "Small buttons, tight rows." },
  { px: 28, name: "Default", use: "Buttons, plain fields, title pills, menu rows." },
  { px: 32, name: "Large", use: "Large buttons." },
]

const radii = [
  { px: 4, use: "Badges, checkbox, swatches." },
  { px: 6, use: "Buttons, fields, title pills, menu rows." },
  { px: 8, use: "Menus and select lists." },
  { px: 12, use: "Cards and dialogs." },
]

const spacing = [
  { px: 4, use: "Menu and select list gap below their trigger." },
  { px: 6, use: "Between buttons and between icon and label." },
  { px: 10, use: "Inside a button or pill, left and right." },
  { px: 12, use: "Between pieces in a row." },
  { px: 16, use: "Between the parts of a card or dialog." },
  { px: 20, use: "Inside a card or dialog." },
  { px: 24, use: "Between groups in a section." },
  { px: 40, use: "Between sections of a page." },
]

const buttons = [
  { variant: "default", name: "Primary", hover: "bg-primary-hover", pressed: "bg-primary-pressed" },
  { variant: "secondary", name: "Secondary", hover: "bg-secondary-hover", pressed: "bg-secondary-pressed" },
  { variant: "ghost", name: "Ghost", hover: "bg-accent", pressed: "bg-accent" },
  { variant: "outline", name: "Outline", hover: "bg-accent", pressed: "bg-accent" },
  {
    variant: "destructive",
    name: "Destructive",
    hover: "bg-[color-mix(in_oklch,var(--destructive-soft),var(--destructive)_8%)]",
    pressed: "bg-[color-mix(in_oklch,var(--destructive-soft),var(--destructive)_16%)]",
  },
] as const

const states = ["Rest", "Hover", "Pressed", "Focus", "Disabled"] as const

const focusRing = "outline-solid outline-[1.5px] outline-ring outline-offset-1"

function Section({
  number,
  title,
  intro,
  children,
}: {
  number: number
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-border py-10 md:grid-cols-[240px_1fr]">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-sm font-medium">
          {number}. {title}
        </h2>
        <p className="max-w-[200px] text-sm text-muted-foreground">{intro}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-xs text-label">{label}</p>
      {children}
    </div>
  )
}

function Swatch({ token, night }: { token: string; night?: boolean }) {
  return (
    <div className={night ? "dark rounded-[4px]" : "rounded-[4px]"}>
      <div
        className="size-5 rounded-[4px] border border-control-edge"
        style={{ background: `var(--${token})` }}
      />
    </div>
  )
}

function ModePanels({
  stacked,
  children,
}: {
  stacked?: boolean
  children: (mode: "Day" | "Night") => ReactNode
}) {
  return (
    <div className={stacked ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 gap-3 xl:grid-cols-2"}>
      {(["Day", "Night"] as const).map((mode) => (
        <div key={mode} className={mode === "Night" ? "dark" : undefined}>
          <Card className="bg-background text-foreground">
            <CardHeader>
              <CardTitle>{mode}</CardTitle>
            </CardHeader>
            <CardContent className="text-foreground">{children(mode)}</CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}

export default function Foundations() {
  const theme = readTheme()

  return (
    <main className="mx-auto w-full max-w-[calc(1240px+3rem)] px-6 pb-24">
      <header className="flex items-center justify-between py-10">
        <h1 className="text-2xl font-medium tracking-tight">Foundations</h1>
        <ThemeToggle />
      </header>

      <Section
        number={1}
        title="Colour"
        intro="Every colour in the theme, what it is called and what it is for. Values come straight from the theme file."
      >
        <Table className="table-fixed">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[88px]">Day, Night</TableHead>
              <TableHead className="w-[150px]">Name</TableHead>
              <TableHead className="w-[170px]">Token</TableHead>
              <TableHead className="w-[150px]">Day</TableHead>
              <TableHead className="w-[150px]">Night</TableHead>
              <TableHead>Used for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {colourGroups.map(({ group, rows }) => [
              <TableRow key={group} className="hover:bg-transparent">
                <TableCell colSpan={6} className="pt-6 pb-2 text-xs text-label">
                  {group}
                </TableCell>
              </TableRow>,
              ...rows.map(({ token, name, use }) => (
                <TableRow key={token} className="hover:bg-transparent">
                  <TableCell>
                    <div className="flex gap-1.5">
                      <Swatch token={token} />
                      <Swatch token={token} night />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{name}</TableCell>
                  <TableCell className="text-muted-foreground">--{token}</TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {formatValue(theme.day[token])}
                  </TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {formatValue(theme.night[token])}
                  </TableCell>
                  <TableCell className="whitespace-normal text-muted-foreground">{use}</TableCell>
                </TableRow>
              )),
            ])}
          </TableBody>
        </Table>
      </Section>

      <Section
        number={2}
        title="Type"
        intro="One family, Inter. Two weights, 400 and 500. Everything stays close to 13."
      >
        <Table className="table-fixed">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[120px]">Style</TableHead>
              <TableHead className="w-[220px]">Size, line, weight</TableHead>
              <TableHead>Sample</TableHead>
              <TableHead className="w-[300px]">Used for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {typeStyles.map(({ name, spec, className, sample, use }) => (
              <TableRow key={name} className="hover:bg-transparent">
                <TableCell className="font-medium">{name}</TableCell>
                <TableCell className="text-muted-foreground">{spec}</TableCell>
                <TableCell className="py-4">
                  <span className={className}>{sample}</span>
                </TableCell>
                <TableCell className="whitespace-normal text-muted-foreground">{use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section
        number={3}
        title="Sizes"
        intro="Three control heights, four corner sizes and one spacing scale. Nothing outside these."
      >
        <Row label="Control heights">
          <div className="flex flex-wrap items-start gap-3">
            {heights.map(({ px, name, use }) => (
              <div key={px} className="flex w-56 flex-col gap-2.5">
                <div className="flex h-8 items-end">
                  <div className="w-full rounded-md border border-control-edge bg-muted" style={{ height: px }} />
                </div>
                <p className="text-sm font-medium">
                  {name}, {px}
                </p>
                <p className="text-sm text-muted-foreground">{use}</p>
              </div>
            ))}
          </div>
        </Row>
        <Row label="Corners">
          <div className="flex flex-wrap items-start gap-3">
            {radii.map(({ px, use }) => (
              <div key={px} className="flex w-56 flex-col gap-2.5">
                <div className="h-16 border border-control-edge bg-muted" style={{ borderRadius: px }} />
                <p className="text-sm font-medium">{px}</p>
                <p className="text-sm text-muted-foreground">{use}</p>
              </div>
            ))}
          </div>
        </Row>
        <Row label="Spacing">
          <Table className="table-fixed">
            <TableBody>
              {spacing.map(({ px, use }) => (
                <TableRow key={px} className="hover:bg-transparent">
                  <TableCell className="w-[60px] font-medium tabular-nums">{px}</TableCell>
                  <TableCell className="w-[80px]">
                    <div className="h-4 rounded-[2px] bg-primary" style={{ width: px }} />
                  </TableCell>
                  <TableCell className="whitespace-normal text-muted-foreground">{use}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Row>
      </Section>

      <Section
        number={4}
        title="Button states"
        intro="Every button in every state, Day above Night. States change tone only. Focus shows for the keyboard only."
      >
        <ModePanels stacked>
          {() => (
            <div className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))] items-center gap-x-3 gap-y-3">
              <span />
              {states.map((state) => (
                <span key={state} className="text-xs text-label">
                  {state}
                </span>
              ))}
              {buttons.map(({ variant, name, hover, pressed }) => (
                <div key={variant} className="contents">
                  <span className="text-xs text-label">{name}</span>
                  <div>
                    <Button variant={variant} tabIndex={-1}>
                      {name}
                    </Button>
                  </div>
                  <div>
                    <Button variant={variant} tabIndex={-1} className={hover}>
                      {name}
                    </Button>
                  </div>
                  <div>
                    <Button variant={variant} tabIndex={-1} className={pressed}>
                      {name}
                    </Button>
                  </div>
                  <div>
                    <Button variant={variant} tabIndex={-1} className={focusRing}>
                      {name}
                    </Button>
                  </div>
                  <div>
                    <Button variant={variant} disabled>
                      {name}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ModePanels>
        <Row label="Sizes and icon only">
          <ModePanels>
            {() => (
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm" tabIndex={-1}>Small, 24</Button>
                <Button tabIndex={-1}>Default, 28</Button>
                <Button size="lg" tabIndex={-1}>Large, 32</Button>
                <Button variant="secondary" size="icon" aria-label="View" tabIndex={-1}>
                  <EyeIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label="View" tabIndex={-1}>
                  <EyeIcon />
                </Button>
              </div>
            )}
          </ModePanels>
        </Row>
      </Section>
    </main>
  )
}

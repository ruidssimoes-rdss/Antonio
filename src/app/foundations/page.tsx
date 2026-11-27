import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Metadata } from "next"
import type { ReactNode } from "react"
import { cn } from "cn"

import { EyeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageScrollProgress } from "@/components/ui/scroll-progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const metadata: Metadata = {
  title: "Foundations",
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
  return { day: block(":root,\n.light"), night: block(".dark") }
}

function formatValue(value: string | undefined) {
  return value ?? ""
}

const colourGroups: {
  group: string
  rows: { token: string; name: string; use: string }[]
}[] = [
  {
    group: "Text",
    rows: [
      { token: "foreground", name: "Text", use: "Headings, values and body copy." },
      { token: "muted-foreground", name: "Muted text", use: "Descriptions, labels, placeholders, secondary lines." },
    ],
  },
  {
    group: "Surfaces",
    rows: [
      { token: "background", name: "Background", use: "The page." },
      { token: "card", name: "Card", use: "Cards. Same as the page in Day, a step lighter in Night." },
      { token: "popover", name: "Popover", use: "Menus, select lists, popovers, dialogs." },
      { token: "muted", name: "Muted", use: "Quiet fills, Ghost and Outline hover." },
      { token: "accent", name: "Accent", use: "Highlighted rows in menus and lists." },
    ],
  },
  {
    group: "Actions",
    rows: [
      { token: "primary", name: "Primary", use: "Primary button, checked Checkbox, on Switch." },
      { token: "primary-foreground", name: "On primary", use: "Text and icons on Primary." },
      { token: "secondary", name: "Secondary", use: "Secondary button." },
      { token: "secondary-foreground", name: "On secondary", use: "Text on Secondary." },
      { token: "accent-foreground", name: "On accent", use: "Text on Accent rows." },
    ],
  },
  {
    group: "Edges and focus",
    rows: [
      { token: "border", name: "Border", use: "Dividers, table lines, outline buttons." },
      { token: "input", name: "Input", use: "The edge of fields and selects." },
      { token: "ring", name: "Ring", use: "Keyboard focus ring, drawn at 50 percent." },
    ],
  },
  {
    group: "Danger",
    rows: [{ token: "destructive", name: "Destructive", use: "Destructive button at 10 percent, error text and edges." }],
  },
  {
    group: "Charts",
    rows: [1, 2, 3, 4, 5].map((n) => ({
      token: `chart-${n}`,
      name: `Chart ${n}`,
      use: n === 1 ? "Series colours for charts, in order." : "",
    })),
  },
  {
    group: "Sidebar",
    rows: [
      { token: "sidebar", name: "Sidebar", use: "The app sidebar's ground." },
      { token: "sidebar-foreground", name: "Sidebar text", use: "Text in the sidebar." },
      { token: "sidebar-primary", name: "Sidebar primary", use: "Active or main item in the sidebar." },
      { token: "sidebar-accent", name: "Sidebar accent", use: "Hover and selected rows in the sidebar." },
      { token: "sidebar-border", name: "Sidebar border", use: "Edges in the sidebar." },
    ],
  },
]

const typeStyles = [
  { name: "Title", spec: "24 / 32, weight 500", className: "text-2xl font-medium tracking-tight", sample: "Foundations", use: "Page titles." },
  { name: "Medium", spec: "14 / 20, weight 500", className: "text-sm font-medium", sample: "Buttons, card titles, labels", use: "Buttons, card and dialog titles, field labels, table headers." },
  { name: "Body", spec: "14 / 20, weight 400", className: "text-sm", sample: "Fields, menus, cells and copy sit at 14.", use: "Fields, menus, table cells, body copy." },
  { name: "Muted", spec: "14 / 20, weight 400, muted", className: "text-sm text-muted-foreground", sample: "Descriptions and supporting lines.", use: "Descriptions, helper text." },
  { name: "Small", spec: "12 / 16, weight 500", className: "text-xs font-medium", sample: "Badge", use: "Badges and extra small buttons." },
]

const heights = [
  { px: 24, name: "Extra small", use: "xs buttons, small inputs." },
  { px: 28, name: "Small", use: "sm buttons." },
  { px: 32, name: "Default", use: "Buttons, inputs, selects." },
  { px: 36, name: "Large", use: "lg buttons." },
]

const radii = [
  { px: 6, use: "radius-sm." },
  { px: 8, use: "radius-md: menu rows, small buttons." },
  { px: 10, use: "radius-lg: buttons, inputs, selects." },
  { px: 14, use: "radius-xl: cards, dialogs." },
]

const spacing = [
  { px: 4, use: "Tightest gaps inside menus." },
  { px: 6, use: "Icon to label inside a button." },
  { px: 8, use: "Between small parts, menu padding." },
  { px: 12, use: "Small cards inside." },
  { px: 16, use: "Inside cards and dialogs, between their parts." },
  { px: 24, use: "Between groups." },
  { px: 40, use: "Between sections of a page." },
]

const buttons = [
  { variant: "default", name: "Primary", hover: "bg-primary/80", pressed: "bg-primary/80 translate-y-px" },
  { variant: "secondary", name: "Secondary", hover: "bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]", pressed: "bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] translate-y-px" },
  { variant: "ghost", name: "Ghost", hover: "bg-muted dark:bg-muted/50", pressed: "bg-muted dark:bg-muted/50 translate-y-px" },
  { variant: "outline", name: "Outline", hover: "bg-muted dark:bg-input/50", pressed: "bg-muted dark:bg-input/50 translate-y-px" },
  { variant: "destructive", name: "Destructive", hover: "bg-destructive/20 dark:bg-destructive/30", pressed: "bg-destructive/20 dark:bg-destructive/30 translate-y-px" },
] as const

const states = ["Rest", "Hover", "Pressed", "Focus", "Disabled"] as const

const focusRing = "border-ring ring-3 ring-ring/50"

function Section({
  number,
  title,
  intro,
  wide,
  children,
}: {
  number: number
  title: string
  intro: string
  wide?: boolean
  children: ReactNode
}) {
  // A wide section puts its content under the intro, across the full width.
  return (
    <section className={cn("grid grid-cols-1 gap-6 border-t border-border py-10", !wide && "md:grid-cols-[240px_1fr]")}>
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
      <p className="text-xs text-muted-foreground">{label}</p>
      {children}
    </div>
  )
}

function Swatch({ token, night }: { token: string; night?: boolean }) {
  return (
    <div className={night ? "dark rounded-[4px]" : "light rounded-[4px]"}>
      <div
        className="size-5 rounded-[4px] border border-border"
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
        <div key={mode} className={mode === "Night" ? "dark" : "light"}>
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
    <main className="mx-auto w-full max-w-[calc(1000px+3rem)] px-6 pb-24">
      <header className="py-10">
        <h1 className="text-2xl font-medium tracking-tight">Foundations</h1>
      </header>

      <Section
        number={1}
        title="Colour"
        wide
        intro="Every colour in the theme, what it is called and what it is for. Values come straight from the theme file."
      >
        <Table className="table-fixed">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[72px]">Day, Night</TableHead>
              <TableHead className="w-[140px]">Name</TableHead>
              <TableHead className="w-[170px]">Token</TableHead>
              <TableHead className="w-[150px]">Day</TableHead>
              <TableHead className="w-[150px]">Night</TableHead>
              <TableHead className="min-w-[280px]">Used for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {colourGroups.map(({ group, rows }) => [
              <TableRow key={group} className="hover:bg-transparent">
                <TableCell colSpan={6} className="pt-6 pb-2 text-xs text-muted-foreground">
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
        intro="Geist, stock. Two weights, 400 and 500. Most text sits at 14."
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
        intro="Four control heights, four corner sizes, and the common steps of Tailwind's 4px spacing scale."
      >
        <Row label="Control heights">
          <div className="flex flex-wrap items-start gap-3">
            {heights.map(({ px, name, use }) => (
              <div key={px} className="flex w-56 flex-col gap-2.5">
                <div className="flex h-9 items-end">
                  <div className="w-full rounded-md border border-border bg-muted" style={{ height: px }} />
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
                <div className="h-16 border border-border bg-muted" style={{ borderRadius: px }} />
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
        intro="Every button in every state, Day above Night. Pressed nudges the button down 1px. Focus shows a soft ring for the keyboard."
      >
        <ModePanels stacked>
          {() => (
            <div className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))] items-center gap-x-3 gap-y-3">
              <span />
              {states.map((state) => (
                <span key={state} className="text-xs text-muted-foreground">
                  {state}
                </span>
              ))}
              {buttons.map(({ variant, name, hover, pressed }) => (
                <div key={variant} className="contents">
                  <span className="text-xs text-muted-foreground">{name}</span>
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
                <Button size="xs" tabIndex={-1}>Extra small, 24</Button>
                <Button size="sm" tabIndex={-1}>Small, 28</Button>
                <Button tabIndex={-1}>Default, 32</Button>
                <Button size="lg" tabIndex={-1}>Large, 36</Button>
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
      <PageScrollProgress />
    </main>
  )
}

import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderRow, PageHeaderTitle } from "@/components/ui/page-header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Text } from "@/components/ui/text"
import { Truncate, TruncateLine } from "@/components/ui/truncate"

import { MarkScope, Marked, SideRow } from "./page-marks"
import { DoDont, FoundationPage, ListAndStage, PageHead, Rules, Section, SideList, SpecCell, SpecRow, SpecTable, Stage } from "./page-parts"
import { theme } from "./theme"
import { CopyClass } from "./type-copy"
import { classUses, faces, styleRows, subsetNames, weights } from "./type-values"

// The Type page (Batch 34, from Rui's frame): a bookings header, two stat
// cards and a table whose styles light up from the list, every style with
// its size, weight, class and uses, the two faces, tabular figures,
// truncation, do and don't, rules. Sizes come from globals.css and
// Tailwind's theme, faces from layout.tsx, uses from src, at build time.

const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"]

// The styles the bookings piece is built from, in the frame's order.
const pieceStyles = ["small", "small-medium", "body", "medium", "page-title", "figure"]

const spec = (row: { px: number; line: number }) => `${row.px}/${row.line}`

function BookingsPiece() {
  const students: { name: string; tone?: "success" | "warning"; status: string; lessons: number; total: string }[] = [
    { name: "Inês Carvalho", tone: "success", status: "Paid", lessons: 3, total: "€135.00" },
    { name: "Margarida Sousa Albuquerque de Vasconcelos", status: "Draft", lessons: 11, total: "€495.00" },
    { name: "Tom Hughes", tone: "warning", status: "Due", lessons: 2, total: "€90.00" },
  ]
  const stats = [
    { label: "Revenue", value: "€12,480", caption: "Up 8% on November" },
    { label: "Lessons", value: "214", caption: "31 still to confirm" },
  ]
  const head = "h-auto py-2 text-xs font-normal text-muted-foreground"
  return (
    <Card className="w-130 max-w-full gap-6 p-6">
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderContent>
            <PageHeaderTitle level={2}>
              <Marked mark="page-title" inline>
                Bookings
              </Marked>
            </PageHeaderTitle>
            <PageHeaderDescription>
              <Marked mark="body" inline>
                December, all schools
              </Marked>
            </PageHeaderDescription>
          </PageHeaderContent>
        </PageHeaderRow>
      </PageHeader>
      <div className="grid gap-3 sm:grid-cols-2">
        {stats.map(({ label, value, caption }) => (
          <Card key={label} size="sm" className="gap-1">
            <CardTitle>
              <Marked mark="medium" inline>
                {label}
              </Marked>
            </CardTitle>
            <Text variant="figure" className="mt-1">
              <Marked mark="figure" inline>
                {value}
              </Marked>
            </Text>
            <Text>
              <Marked mark="body" inline>
                {caption}
              </Marked>
            </Text>
          </Card>
        ))}
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={head}>
              <Marked mark="small" inline>
                Student
              </Marked>
            </TableHead>
            <TableHead className={head}>
              <span className="sr-only">Status</span>
            </TableHead>
            <TableHead className={`${head} text-right`}>
              <Marked mark="small" inline>
                Lessons
              </Marked>
            </TableHead>
            <TableHead className={`${head} text-right`}>
              <Marked mark="small" inline>
                Total
              </Marked>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map(({ name, tone, status, lessons, total }) => (
            <TableRow key={name} className="hover:bg-transparent">
              <TableCell emphasis="strong" className="w-full max-w-0">
                <Marked mark="medium" className="flex min-w-0">
                  <TruncateLine>{name}</TruncateLine>
                </Marked>
              </TableCell>
              <TableCell>
                <Marked mark="small-medium" inline className="flex">
                  {tone ? (
                    <Badge look="status" tone={tone} className="w-14 justify-start">
                      {status}
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="w-14 justify-start">
                      {status}
                    </Badge>
                  )}
                </Marked>
              </TableCell>
              <TableCell numeric className="text-right">
                <Marked mark="body" inline>
                  {lessons}
                </Marked>
              </TableCell>
              <TableCell numeric className="text-right">
                <Marked mark="body" inline>
                  {total}
                </Marked>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

// The card Do and don't share: Do as the pieces make it, Don't with three
// sizes, four weights, caps and italics laid on locally. The Don't weights
// break the 400 and 500 rule on purpose (allowlisted in check-rules.mjs).
// prettier-ignore
const dontLooks = { title: "text-xl font-bold tracking-widest uppercase", text: "text-base leading-6 font-semibold", strong: "font-extrabold", figure: "font-bold italic", button: "font-bold" }

function CancelCard({ dont = false }: { dont?: boolean }) {
  if (!dont)
    return (
      <Card className="w-86 max-w-full">
        <CardHeader>
          <CardTitle>Cancel booking</CardTitle>
          <CardDescription>Tomás will get a full refund of €90.00 within 5 days.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="secondary">Keep it</Button>
          <Button variant="destructive">Cancel booking</Button>
        </CardFooter>
      </Card>
    )
  return (
    <Card className="w-86 max-w-full">
      <div className="flex flex-col gap-1">
        <p className={dontLooks.title}>Cancel booking</p>
        <p className={dontLooks.text}>
          Tomás will get a <span className={dontLooks.strong}>full refund</span> of{" "}
          <span className={dontLooks.figure}>€90.00</span> within 5 days.
        </p>
      </div>
      <CardFooter>
        <Button variant="secondary">Keep it</Button>
        <Button variant="destructive" className={dontLooks.button}>
          Cancel booking
        </Button>
      </CardFooter>
    </Card>
  )
}

// A box in the Faces, Numbers and Truncation rows: the stage's edge and
// corner, the content from the top left.
function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <Stage className={`flex-col items-stretch justify-start p-5 max-md:px-5 ${className ?? ""}`}>{children}</Stage>
}

function Figures({ tabular }: { tabular: boolean }) {
  return (
    <Panel className="items-center py-6">
      <div className="flex flex-col items-end">
        {["€1,111.11", "€888.80", "€11,171.10", "€40.00"].map((figure) => (
          <Text key={figure} variant="figure" className={tabular ? undefined : "proportional-nums"}>
            {figure}
          </Text>
        ))}
      </div>
    </Panel>
  )
}

function TypePage() {
  const { type, size } = theme()
  const rows = styleRows()
  const [inter, mono] = faces()
  const weightList = weights()
  const body = rows.find(({ key }) => key === "body")
  const small = rows.find(({ key }) => key === "small")
  const reading = rows.find(({ key }) => key === "reading")
  const shown = pieceStyles.flatMap((key) => rows.filter((row) => row.key === key))
  const shownWeights = new Set(shown.map(({ weight }) => weight))
  const appSizes = [...new Set([body?.px, small?.px])].join(" and ")
  const weightWords = weightList.join(" and ")
  const subsets = (inter?.subsets ?? []).map((name) => subsetNames[name] ?? name).join(" and ")

  return (
    <FoundationPage>
      <PageHead
        title="Type"
        intro={`Inter for words, Geist Mono for code. Two weights, ${weightWords}. ${words[rows.length] ?? rows.length} styles exist, but app screens are built from two sizes, ${appSizes}; the rest are for titles, figures and heroes.`}
        facts={[
          { label: "Faces", value: faces().map(({ name }) => name).join(", ") },
          { label: "Weights", value: weightList.join(", ") },
          { label: "Body", value: body ? spec(body) : "" },
        ]}
      />

      <MarkScope>
        <Section title="In a real piece" caption="A bookings page header, two stat cards and a table. Hover a style to find it.">
          <ListAndStage
            list={
              <SideList
                lead={`${shown.length} styles, ${shownWeights.size} weights, 1 colour step for secondary text.`}
              >
                {shown.map((row) => (
                  <SideRow key={row.key} mark={row.key} className="flex items-baseline gap-4">
                    <span className="w-7 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{row.px}</span>
                    <span className="min-w-0 flex-1 truncate font-medium">{row.name}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {spec(row)}, {row.weight}
                    </span>
                  </SideRow>
                ))}
              </SideList>
            }
          >
            <Stage className="py-12">
              <BookingsPiece />
            </Stage>
          </ListAndStage>
        </Section>
      </MarkScope>

      <Section
        title="Styles"
        caption="Every style in globals.css and the classes that make the rest. Uses count class strings in src. Click a class to copy it."
      >
        <SpecTable
          columns={[
            { label: "Style" },
            { label: "Size" },
            { label: "Weight" },
            { label: "Class" },
            { label: "Job", wide: true },
            { label: "Uses", align: "end" },
          ]}
          className="min-w-200"
        >
          {rows.map((row) => (
            <SpecRow key={row.key}>
              <SpecCell className="py-2">
                <span className={`block w-62 truncate ${row.className}`}>{row.name}</span>
              </SpecCell>
              <SpecCell mono className="tabular-nums">
                <span className="block w-16">{spec(row)}</span>
              </SpecCell>
              <SpecCell mono>
                <span className="block w-12">{row.weight}</span>
              </SpecCell>
              <SpecCell>
                <span className="block w-60">
                  <CopyClass value={row.className} />
                </span>
              </SpecCell>
              <SpecCell wide className="text-muted-foreground">
                {row.key === "display" && type["text-display--letter-spacing"]
                  ? `${row.job}, ${type["text-display--letter-spacing"]}`
                  : row.job}
              </SpecCell>
              <SpecCell mono align="end" className="text-muted-foreground">
                {row.uses}
              </SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Faces">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              face: inter,
              className: "font-sans",
              lines: ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz", "0123456789 € £ % & ( ) ? !", "ã ç é õ ü ß ø"],
              text: `Words: every label, title and paragraph. ${subsets}, ${weightWords} only.`,
            },
            {
              face: mono,
              className: "font-mono",
              lines: [
                "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                "abcdefghijklmnopqrstuvwxyz",
                "0123456789 { } [ ] < > = /",
                `--size-row: ${size["size-row"]}px;`,
              ],
              text: `Code and tokens. ${classUses("font-mono")} uses of font-mono: code blocks, the copy field, chart values, key hints, the licences, the clock and a booking reference.`,
            },
          ].map(({ face, className, lines, text }) => (
            <Panel key={face?.name} className="gap-5 pb-10">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium">{face?.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{face?.token}</span>
              </div>
              <p aria-hidden="true" className={`text-display-lg ${className}`}>
                Aa
              </p>
              <p className={`text-sm leading-5 text-muted-foreground ${className}`}>
                {lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="Numbers" caption="Anything that is counted, priced or compared uses tabular figures.">
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="flex min-w-0 flex-col gap-3">
            <Figures tabular={false} />
            <figcaption className="text-sm leading-5 text-muted-foreground">
              Proportional, the Inter default. The ones are narrow, so columns wobble.
            </figcaption>
          </figure>
          <figure className="flex min-w-0 flex-col gap-3">
            <Figures tabular />
            <figcaption className="flex items-baseline gap-4 text-sm leading-5 text-muted-foreground">
              <code className="shrink-0 font-mono text-xs">tabular-nums</code>
              <span>
                Every figure is one width, so columns line up and live values do not jitter. {classUses("tabular-nums")} uses.
              </span>
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section title="Truncation" caption="Long text gives way, the layout does not. Cut where lines repeat: the end of a title, the middle of a file name, the start of a path. Never wrap a button or a tab.">
        <div className="grid gap-6 md:grid-cols-3">
          <Panel className="gap-4">
            <p className="text-xs text-muted-foreground">One line, full text on hover</p>
            <div className="flex h-7 w-65 max-w-full items-center gap-2 rounded-md bg-muted px-2 text-sm">
              <TruncateLine className="flex-1">Margarida Sousa Albuquerque de Vasconcelos</TruncateLine>
              <span className="text-muted-foreground tabular-nums">€495</span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="font-mono text-xs text-muted-foreground">TruncateLine</code>
              <p className="text-xs text-muted-foreground">When cut, a Tooltip shows the rest and the line joins the Tab order.</p>
            </div>
          </Panel>
          <Panel className="gap-4">
            <p className="text-xs text-muted-foreground">A few lines, then Show more</p>
            <Truncate lines={2}>
              Meet at the blue lifeguard tower at 8:45. Parking is on the street above the beach, free before 10:00, and the
              boards wait at the school van.
            </Truncate>
            <div className="flex flex-col gap-1">
              <code className="font-mono text-xs text-muted-foreground">Truncate lines={"{2}"}</code>
              <p className="text-xs text-muted-foreground">Show more appears only when the text is longer.</p>
            </div>
          </Panel>
          <Panel className="gap-4">
            <p className="text-xs text-muted-foreground">Never inside a control</p>
            <Tabs defaultValue="upcoming">
              <TabsList>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="checked-in">Checked in</TabsTrigger>
                <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex flex-col gap-1">
              <code className="font-mono text-xs text-muted-foreground">truncate</code>
              <p className="text-xs text-muted-foreground">
                {classUses("truncate")} uses, on rows, names, titles and field values. Button and Tabs never cut their label.
              </p>
            </div>
          </Panel>
        </div>
      </Section>

      <Section title="Do and don't" caption="Hierarchy comes from weight and colour, not from size, case or more weights.">
        <DoDont
          stageClassName="h-64"
          doDemo={<CancelCard />}
          doText="Title at 13 medium, the description in muted 13, buttons at 13 medium. One size does it."
          dontDemo={<CancelCard dont />}
          dontText="Three sizes, four weights, caps with tracking and italics inside a card. The eye has nowhere to land, and 600, 700 and 800 are not part of the system."
        />
      </Section>

      <Rules
        items={[
          `Use ${body?.px} for reading and ${small?.px} for meta. Reach for a bigger style only for a figure or a hero.`,
          `Reading, ${reading?.px} on ${reading?.line}, for text of two lines or more.`,
          "Two weights. 500 marks what you act on or scan for; 400 is everything else.",
          "Secondary text is muted-foreground, never a smaller size of the same thing.",
          "Tabular figures for anything in a column or anything that changes live.",
        ]}
      />
    </FoundationPage>
  )
}

// The number of Inter sizes the Type page shows, for its line on the index.
function typeSizeCount() {
  return new Set(styleRows().map(({ px }) => px)).size
}

export { TypePage, typeSizeCount }

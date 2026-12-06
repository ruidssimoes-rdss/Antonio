import { Text } from "@/components/ui/text"

import { ShellMap } from "./layout-shell"
import { layout } from "./layout-values"
import { MarkScope, SideRow } from "./page-marks"
import {
  DoDont,
  FoundationPage,
  ListAndStage,
  PageHead,
  Rules,
  Section,
  SideList,
  SpecCell,
  SpecRow,
  SpecTable,
  Stage,
} from "./page-parts"
import { CopyClass } from "./type-copy"

// The Layout page (Batch 34, from Rui's frame): this page's shell drawn to
// scale from the page, the shell's regions with their classes, the
// breakpoints with their uses, the other widths in the code, do and don't,
// notes and rules. Every number and class string is read at build time
// (layout-values.ts); the map measures the page as laid out.

const meetingNotes = (
  <>
    <Text variant="strong">Meeting point</Text>
    <Text>
      Meet at the blue lifeguard tower at 8:45. Parking is on the street above the beach, free before 10:00. Boards
      and wetsuits wait at the school van by the steps, and the instructor has the list of names for the morning group.
    </Text>
  </>
)

function LayoutPage() {
  const l = layout()
  const shellRows = [
    { mark: "shell", name: "Shell", value: `p ${l.shellPad}, gap ${l.shellGap}` },
    { mark: "sidebar", name: "Sidebar", value: String(l.sidebar) },
    { mark: "panel", name: "Panel", value: `${l.panelAt}, r ${l.panelCorner}` },
    { mark: "header", name: "Header", value: `pt ${l.headerTop}, pb ${l.headerBottom}` },
    { mark: "content", name: "Content", value: `pt ${l.contentTop}, pb ${l.contentBottom}` },
    { mark: "gutters", name: "Gutters", value: `${l.gutter} a side, ${l.gutterWide} from ${l.wideFrom}` },
    { mark: "page", name: "Page", value: `max ${l.page}` },
  ]
  const regions = [
    { name: "Shell", classes: l.regions.shell, job: `${l.shellPad}px around, ${l.shellGap}px between the top strip, sidebar and panel` },
    { name: "Sidebar", classes: l.regions.sidebar, job: `Hidden below md. Starts folded (${l.rail}px) when open would leave the content under ${l.foldRoom}px` },
    { name: "Panel", classes: l.regions.panel, job: `The one surface: ${l.panelCorner}px corner and a border, at every width` },
    { name: "Header", classes: l.regions.header, job: "Breadcrumb and search. Its border shows only once the page scrolls" },
    { name: "Content", classes: l.regions.content, job: `${l.gutterPhone}px gutters on phones, ${l.gutter}px from md, ${l.gutterWide}px from a ${l.wideFrom}px window` },
    { name: "Page", classes: l.regions.page, job: `${l.page}px at most, centred. Capped from a ${l.capFrom}px window` },
    { name: "Gutter", classes: l.regions.gutter, job: `${l.gutterPhone}px a side on phones, ${l.gutter}px from md, ${l.gutterWide}px from ${l.wideFrom}px` },
  ]
  // The ruler runs from 0 to a little past the cap, so its label fits.
  const ticks = [...l.breakpoints.map(({ name, px }) => ({ name, px })), { name: "cap", px: l.capFrom }]
  const end = l.capFrom + 64
  const most = [...l.rows].sort((a, b) => b.uses - a.uses)[0]

  return (
    <FoundationPage>
      <PageHead
        title="Layout"
        intro={`One shell: sidebar, panel, and a page capped at ${l.page}px. Standard breakpoints. md changes the shell.`}
        facts={[
          { label: "Page", value: String(l.page) },
          { label: "Gutters", value: `${l.gutterPhone}, ${l.gutter}, ${l.gutterWide}` },
          { label: "Sidebar", value: `${l.sidebar}, ${l.rail} folded` },
        ]}
      />

      <MarkScope>
        <Section title="The shell">
          <ListAndStage
            list={
              <SideList
                lead={`At ${l.reference}px the panel is ${l.panelAt}px wide${l.pageAt === l.panelAt - 2 * l.border - 2 * l.gutter ? "" : ` and the page ${l.pageAt}px`}. The ${l.page}px cap applies from a ${l.capFrom}px window.`}
              >
                {shellRows.map(({ mark, name, value }) => (
                  <SideRow key={mark} mark={mark} className="grid grid-cols-[--spacing(26)_minmax(0,1fr)] items-baseline">
                    <span>{name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{value}</span>
                  </SideRow>
                ))}
              </SideList>
            }
          >
            <Stage className="px-8 max-md:px-4">
              <ShellMap cap={l.page} />
            </Stage>
          </ListAndStage>
        </Section>
      </MarkScope>

      <Section title="Regions" caption="Click to copy.">
        <SpecTable columns={[{ label: "Region" }, { label: "Classes" }, { label: "Job", wide: true }]}>
          {regions.map(({ name, classes, job }) => (
            <SpecRow key={name}>
              <SpecCell className="w-34 font-medium">{name}</SpecCell>
              <SpecCell className="w-94 min-w-94 whitespace-normal">
                <CopyClass value={classes} />
              </SpecCell>
              <SpecCell wide className="text-muted-foreground">
                {job}
              </SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section
        title="Breakpoints"
        caption={`Standard breakpoints.${most.prefix === "md:" ? " md does most of the work." : ""}`}
      >
        <div className="flex flex-col gap-6">
          <div className="overflow-x-auto">
            <div className="relative h-14 min-w-160">
              <span aria-hidden="true" className="absolute inset-x-0 top-5 h-px bg-border" />
              {ticks.map(({ name, px }) => (
                <span
                  key={name}
                  className="absolute top-2 flex -translate-x-1/2 flex-col items-center gap-2"
                  style={{ left: `${(px / end) * 100}%` }}
                >
                  <span aria-hidden="true" className="h-6 w-px bg-foreground" />
                  <span className="text-xs whitespace-nowrap tabular-nums">
                    {name} {px}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <SpecTable columns={[{ label: "Prefix" }, { label: "From" }, { label: "What changes", wide: true }, { label: "Uses", align: "end" }]}>
            {l.rows.map(({ prefix, from, changes, uses }) => (
              <SpecRow key={prefix}>
                <SpecCell mono>{prefix}</SpecCell>
                <SpecCell mono>{from}</SpecCell>
                <SpecCell wide className="text-muted-foreground">
                  {changes}
                </SpecCell>
                <SpecCell align="end" className="text-muted-foreground">
                  {uses}
                </SpecCell>
              </SpecRow>
            ))}
            <SpecRow>
              <SpecCell mono>{l.query.prefix}</SpecCell>
              <SpecCell mono>{l.query.from}</SpecCell>
              <SpecCell wide className="text-muted-foreground">
                Container queries on named containers: {l.query.containers.join(", ")}
              </SpecCell>
              <SpecCell align="end" className="text-muted-foreground">
                {l.query.uses}
              </SpecCell>
            </SpecRow>
          </SpecTable>
        </div>
      </Section>

      <Section title="Other widths">
        <SpecTable columns={[{ label: "Surface" }, { label: "Width" }, { label: "Classes", wide: true }, { label: "Uses", align: "end" }]}>
          {l.widths.map(({ surface, width, classes, uses }) => (
            <SpecRow key={surface}>
              <SpecCell className="w-48 min-w-48 font-medium">{surface}</SpecCell>
              <SpecCell mono className="w-34 min-w-34">
                {width}
              </SpecCell>
              <SpecCell mono wide className="text-muted-foreground">
                {classes}
              </SpecCell>
              <SpecCell align="end" className="text-muted-foreground">
                {uses}
              </SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto justify-start"
          doDemo={<div className="flex max-w-sm flex-col gap-1">{meetingNotes}</div>}
          doText="Long text in a 60 to 75 character column, even on wide pages."
          dontDemo={<div className="flex flex-col gap-1">{meetingNotes}</div>}
          dontText="A paragraph across the full panel. Lines too long to read."
        />
      </Section>

      <Rules
        items={[
          "Every page uses max-w-(--size-page), centred. Never set a page width by hand.",
          `Gutters come from the shell: ${l.gutterPhone}px on phones, ${l.gutter}px from md, ${l.gutterWide}px from a ${l.wideFrom}px window. Pages add none.`,
          "md for shell changes, container queries for pieces. Pieces never read the window size.",
          "Below md the sidebar is a Sheet. Nothing else moves off screen.",
        ]}
      />
    </FoundationPage>
  )
}

export { LayoutPage }

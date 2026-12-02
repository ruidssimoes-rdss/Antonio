import type { ReactNode } from "react"
import { cn } from "cn"

import { FolderIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { FieldDescription, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link } from "@/components/ui/link"
import { NavItem } from "@/components/ui/nav-item"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { MarkScope } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable } from "./page-parts"
import { StateGrid, type StateColumn, type StateRow } from "./states-grid"
import { statesValues } from "./states-values"
import { CopyClass } from "./type-copy"

// The States page (Batch 34, from Rui's frame): every Button variant in
// every state, fields with invalid and read-only, tabs, links, rows and
// switches, then how each state is made, with uses counted in src at build
// time. Each cell is the real piece. Hover and pressed set data-hover, which
// the theme's hover variant also matches, so the cell shows the piece's own
// hover. Keyboard focus cannot be held on a still page: the Focus cells carry
// the outline the unlayered Focus E rule in globals.css draws (buttons,
// tabs, links, rows, switches) or a field's focus edge and halo, as local
// classes.

const keyboardOutline = "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"
const fieldFocus = "border-ring ring-3"
// Read-only has no style in Input: this is the frame's proposal.
const readOnlyProposal = "border-transparent bg-muted"

type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive"

const buttons: { variant: ButtonVariant; name: string; label: string }[] = [
  { variant: "default", name: "Primary", label: "Save" },
  { variant: "secondary", name: "Secondary", label: "Export" },
  { variant: "outline", name: "Outline", label: "Filter" },
  { variant: "ghost", name: "Ghost", label: "Share" },
  { variant: "destructive", name: "Destructive", label: "Delete" },
]

const buttonColumns: StateColumn[] = [
  { key: "rest", label: "Rest" },
  { key: "hover", label: "Hover" },
  { key: "pressed", label: "Pressed" },
  { key: "focus", label: "Focus, keyboard" },
  { key: "disabled", label: "Disabled" },
  { key: "loading", label: "Loading" },
]

const fieldColumns: StateColumn[] = [
  { key: "rest", label: "Rest" },
  { key: "focus", label: "Focus" },
  { key: "invalid", label: "Invalid" },
  { key: "disabled", label: "Disabled" },
  { key: "read-only", label: "Read-only" },
]

const controlColumns: StateColumn[] = [
  { key: "rest", label: "Rest" },
  { key: "hover", label: "Hover" },
  { key: "selected", label: "Selected" },
  { key: "focus", label: "Focus, keyboard" },
  { key: "disabled", label: "Disabled" },
]

function buttonRow({ variant, name, label }: (typeof buttons)[number]): StateRow {
  return {
    name,
    cells: [
      <Button key="rest" variant={variant} tabIndex={-1}>
        {label}
      </Button>,
      <Button key="hover" variant={variant} tabIndex={-1} data-hover="">
        {label}
      </Button>,
      <Button key="pressed" variant={variant} tabIndex={-1} data-hover="" className="translate-y-px">
        {label}
      </Button>,
      <Button key="focus" variant={variant} tabIndex={-1} className={keyboardOutline}>
        {label}
      </Button>,
      <Button key="disabled" variant={variant} disabled>
        {label}
      </Button>,
      <Button key="loading" variant={variant} tabIndex={-1} aria-busy="true">
        <Spinner data-icon="inline-start" aria-hidden="true" />
        {label}
      </Button>,
    ],
  }
}

const months = ["November", "December", "January"]

function MonthSelect({
  value = "December",
  invalid = false,
  disabled = false,
  readOnly = false,
  className,
}: {
  value?: string | null
  invalid?: boolean
  disabled?: boolean
  readOnly?: boolean
  className?: string
}) {
  return (
    <Select defaultValue={value} disabled={disabled} readOnly={readOnly}>
      <SelectTrigger aria-label="Month" aria-invalid={invalid || undefined} tabIndex={-1} className={cn("w-38", className)}>
        <SelectValue placeholder="Pick a month" />
      </SelectTrigger>
      <SelectContent>
        {months.map((month) => (
          <SelectItem key={month} value={month}>
            {month}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function fieldRows(): StateRow[] {
  return [
    {
      name: "Input",
      cells: [
        <Input key="rest" aria-label="Guest name" placeholder="Guest name" tabIndex={-1} className="w-38" />,
        <Input key="focus" aria-label="Guest name" defaultValue="Inês" tabIndex={-1} className={cn("w-38", fieldFocus)} />,
        <Input key="invalid" aria-label="Email" aria-invalid="true" defaultValue="ines@" tabIndex={-1} className="w-38" />,
        <Input key="disabled" aria-label="Guest name" defaultValue="Inês Carvalho" disabled className="w-38" />,
        <Input key="read-only" aria-label="Booking reference" defaultValue="BK-20931" readOnly tabIndex={-1} className={cn("w-38", readOnlyProposal)} />,
      ],
    },
    {
      name: "Select",
      cells: [
        <MonthSelect key="rest" />,
        <MonthSelect key="focus" className={fieldFocus} />,
        <MonthSelect key="invalid" value={null} invalid />,
        <MonthSelect key="disabled" disabled />,
        <MonthSelect key="read-only" readOnly className={readOnlyProposal} />,
      ],
    },
    {
      name: "Message",
      cells: [
        <FieldDescription key="rest">Shown under the field</FieldDescription>,
        <FieldDescription key="focus">No message on focus</FieldDescription>,
        <FieldError key="invalid" role={undefined}>
          Enter a full email address
        </FieldError>,
        <FieldDescription key="disabled">Hint stays muted</FieldDescription>,
        <FieldDescription key="read-only">No edge, still selectable</FieldDescription>,
      ],
    },
  ]
}

type ControlState = "rest" | "hover" | "selected" | "focus" | "disabled"
const controlStates: ControlState[] = ["rest", "hover", "selected", "focus", "disabled"]

function TabCell({ state }: { state: ControlState }) {
  return (
    <Tabs defaultValue={state === "selected" ? "week" : null}>
      <TabsList aria-label="View">
        <TabsTrigger
          value="week"
          tabIndex={-1}
          disabled={state === "disabled"}
          data-hover={state === "hover" ? "" : undefined}
          className={state === "focus" ? keyboardOutline : undefined}
        >
          Week
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

// Link has no selected or disabled look of its own: selected is the frame's
// medium with no underline, disabled the half opacity every piece uses.
function LinkCell({ state }: { state: ControlState }) {
  return (
    <Link
      render={<span />}
      aria-current={state === "selected" ? "page" : undefined}
      aria-disabled={state === "disabled" || undefined}
      data-hover={state === "hover" ? "" : undefined}
      className={cn(
        state === "selected" && "font-medium no-underline",
        state === "focus" && keyboardOutline,
        state === "disabled" && "opacity-50"
      )}
    >
      House rules
    </Link>
  )
}

// Nav Item takes its hover from the list it sits in (the fluid hover, the
// muted fill), so the Hover cell shows that fill; it has no disabled look.
function RowCell({ state }: { state: ControlState }) {
  return (
    <NavItem
      render={<span />}
      active={state === "selected"}
      aria-disabled={state === "disabled" || undefined}
      className={cn(
        "w-30",
        state === "hover" && "bg-muted",
        state === "focus" && keyboardOutline,
        state === "disabled" && "opacity-50"
      )}
    >
      <FolderIcon />
      Lisbon
    </NavItem>
  )
}

function SwitchCell({ state }: { state: ControlState }) {
  return (
    <Switch
      aria-label="Reminders"
      checked={state !== "rest" && state !== "hover"}
      readOnly
      tabIndex={-1}
      disabled={state === "disabled"}
      data-hover={state === "hover" ? "" : undefined}
      className={state === "focus" ? keyboardOutline : undefined}
    />
  )
}

const controlRows: StateRow[] = [
  { name: "Tab", cells: controlStates.map((state) => <TabCell key={state} state={state} />) },
  { name: "Link", cells: controlStates.map((state) => <LinkCell key={state} state={state} />) },
  { name: "Row", cells: controlStates.map((state) => <RowCell key={state} state={state} />) },
  { name: "Switch", cells: controlStates.map((state) => <SwitchCell key={state} state={state} />) },
]

function Cities({ rows }: { rows: { name: string; className?: string; active?: boolean }[] }) {
  return (
    <div className="flex w-60 flex-col gap-0.5">
      {rows.map(({ name, className, active }) => (
        <NavItem key={name} render={<span />} active={active} className={className}>
          <FolderIcon />
          {name}
        </NavItem>
      ))}
    </div>
  )
}

function StatesPage() {
  const values = statesValues()
  const { uses } = values

  const made: { state: string; classes: ReactNode; does: string; uses: number }[] = [
    {
      state: "Hover",
      classes: (
        <span className="flex flex-wrap items-baseline font-mono text-xs">
          <CopyClass value="hover:bg-muted" />
          <span className="mr-1">,</span>
          <CopyClass value="hover:bg-tint-*" />
        </span>
      ),
      does: `One step of tone. Filled pieces mix ${values.tintMix} toward foreground with bg-tint-*; Primary fades to ${values.primaryFade}.`,
      uses: uses.hover,
    },
    {
      state: "Pressed",
      classes: <CopyClass value={values.pressedClass} />,
      does: values.toggleUsesSelected
        ? "Buttons drop 1px. Toggles that stay pressed use --selected."
        : "Buttons drop 1px.",
      uses: uses.pressed,
    },
    {
      state: "Selected",
      classes: <CopyClass value="bg-selected" />,
      does: "A step stronger than hover, so hover on a selected row still reads.",
      uses: uses.selected,
    },
    {
      state: "Focus",
      classes: <CopyClass value="focus-visible:" />,
      does: "The only edge a state adds. Keyboard only; see Focus.",
      uses: uses.focus,
    },
    {
      state: "Disabled",
      classes: <CopyClass value={values.disabledClass} />,
      does: `Half opacity and no pointer. Fields also take a faint fill, ${values.inputDisabledFill}.`,
      uses: uses.disabled,
    },
    {
      state: "Invalid",
      classes: <CopyClass value="aria-invalid:border-destructive" />,
      does: `Red edge plus a ${values.ringWidth}px red ring at ${values.ringDay}%, ${values.ringNight}% in Night, and a message in ${values.errorColour} (Field Error).`,
      uses: uses.invalid,
    },
    {
      state: "Loading",
      classes: (
        <span className="flex flex-wrap items-baseline font-mono text-xs">
          <CopyClass value="aria-busy" />
          <span className="ml-1">+ Spinner</span>
        </span>
      ),
      does: `Only ${values.busyPieces} have it.${values.buttonHasLoading ? "" : " Button has no loading state."}`,
      uses: uses.loading,
    },
    {
      state: "Read-only",
      classes: <CopyClass value="read-only:" />,
      does: values.inputHasReadOnly
        ? "Input has a read-only style."
        : "No style in Input. Shown here as a proposal: muted fill, no edge.",
      uses: uses.readOnly,
    },
  ]

  return (
    <FoundationPage>
      <PageHead
        title="States"
        intro="Tone shifts only: hover is one step, selected is two. No edges or rings, except keyboard focus and an invalid field."
        facts={[
          { label: "Hover", value: "one tone step" },
          { label: "Selected", value: "--selected" },
          { label: "Disabled", value: `${values.disabledPercent}%` },
        ]}
      />

      <MarkScope className="flex flex-col gap-10">
        <Section title="Buttons" caption="Every variant, every state. Hover a column to compare it down the page.">
          <StateGrid columns={buttonColumns} rows={buttons.map(buttonRow)} />
        </Section>
        <Section title="Fields" caption="Fields add the two states buttons do not have: invalid and read-only.">
          <StateGrid columns={fieldColumns} rows={fieldRows()} />
        </Section>
        <Section title="Tabs, links, rows and switches">
          <StateGrid columns={controlColumns} rows={controlRows} />
        </Section>
      </MarkScope>

      <Section title="How each state is made" caption="Uses count the variant in src. Click to copy.">
        <SpecTable
          columns={[{ label: "State" }, { label: "Class" }, { label: "What it does", wide: true }, { label: "Uses", align: "end" }]}
        >
          {made.map((row) => (
            <SpecRow key={row.state}>
              <SpecCell className="font-medium">{row.state}</SpecCell>
              <SpecCell>{row.classes}</SpecCell>
              <SpecCell wide>{row.does}</SpecCell>
              <SpecCell align="end">{row.uses}</SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto"
          doDemo={<Cities rows={[{ name: "Lisbon", active: true }, { name: "Porto", className: "bg-muted" }, { name: "Faro" }]} />}
          doText="Selected is a tone and a weight, hover one step lighter. The row never moves."
          dontDemo={
            <Cities
              rows={[
                { name: "Lisbon", className: "bg-primary text-primary-foreground [&_svg]:text-primary-foreground" },
                { name: "Porto", className: "border border-foreground font-medium" },
                { name: "Faro" },
              ]}
            />
          }
          dontText="A solid fill for selected and a 1px edge for hover. Both shout, and the edge looks like focus."
        />
      </Section>

      <Rules
        items={[
          "A state changes tone, never size, position or weight, except selected, which may go to 500.",
          "Only keyboard focus and invalid draw an edge. Hover never does.",
          `Disabled is opacity ${values.disabledPercent} and no pointer. Do not grey out text by hand.`,
          "Keep the label when loading. The spinner takes the icon's place, so the button keeps its width.",
        ]}
      />
    </FoundationPage>
  )
}

export { StatesPage }

"use client"

import * as React from "react"
import { BarChart, XAxis } from "recharts"

import {
  ArrowUpRightIcon,
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  CircleUserIcon,
  CloseIcon,
  CopyIcon,
  CreditCardIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileTextIcon,
  HistoryIcon,
  HomeIcon,
  InboxIcon,
  InfoIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  MessageIcon,
  MessagesIcon,
  MoreHorizontalIcon,
  PaperclipIcon,
  PencilIcon,
  RefreshCwIcon,
  SchoolIcon,
  SettingsIcon,
  StarIcon,
  SurfboardIcon,
  TagIcon,
  TerminalIcon,
  TrashIcon,
  TriangleAlertIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AppShell, type AppShellAside, type AppShellAsideWidth } from "@/components/ui/app-shell"
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartBar, ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
import { CopyButton } from "@/components/ui/copy-button"
import { DatePicker } from "@/components/ui/date-picker"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Inspector, InspectorItem, InspectorSelect, InspectorText, InspectorValue, type InspectorOption } from "@/components/ui/inspector"
import { Empty, EmptyBox, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import {
  ErrorState,
  ErrorStateBox,
  ErrorStateCode,
  ErrorStateContent,
  ErrorStateDescription,
  ErrorStateMedia,
  ErrorStateTitle,
} from "@/components/ui/error-state"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { HoldToConfirm } from "@/components/ui/hold-to-confirm"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Link } from "@/components/ui/link"
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/ui/message"
import { Meter } from "@/components/ui/meter"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { PromptBox } from "@/components/ui/prompt-box"
import { RadioGroup, RadioGroupCard } from "@/components/ui/radio-group"
import { RatingDisplay } from "@/components/ui/rating"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { StatCard } from "@/components/ui/stat-card"
import { StatusDot } from "@/components/ui/status-dot"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { Timeline, TimelineContent, TimelineGroup, TimelineItem, TimelineMark, TimelineTime, TimelineTitle } from "@/components/ui/timeline"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// Right panels: App Shell's docked aside (Strip) beside the Maré bookings
// table, with Marta Silva's row selected. Two controls above the shell pick
// what the aside shows: fourteen kinds of content (A Record details to N
// Cancel with hold) in seven states (Default, Loading, Empty, Error,
// Scrolled, Saved, Read only). Every panel is data plus pieces, as App
// Shell's aside takes it: { title, control, children, foot }, with the
// kind's width, its stepper ("1 of 12") and Close. Scrolled is the long
// content, scrolled down by a set offset, so the head shows its rule. ↑ and
// ↓ move the table's selected row, and Record details' stepper with it; the
// other kinds step through their own records. Esc closes the aside. The review page (/blocks/right-panels/all) shows all 98 side by side.

type PanelState = "default" | "loading" | "empty" | "error" | "scrolled" | "saved" | "readonly"

type Panel = AppShellAside

// What a kind's panel can reach outside itself: the stepper's place (moved
// from the kind's first one), and M's breadcrumb goes back to A.
type PanelContext = { step: number; move: (by: number) => void; open: (kind: string) => void }

type PanelKind = {
  value: string
  letter: string
  name: string
  width?: AppShellAsideWidth
  // The stepper's first place, its total and what it steps through:
  // "1 of 12", Previous booking and Next booking.
  step?: { at: number; of: number; noun: string }
  saved?: boolean
  readonly?: boolean
  panel: (state: PanelState, context: PanelContext) => Panel
}

const panelStates: { value: PanelState; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
  { value: "error", label: "Error" },
  { value: "scrolled", label: "Scrolled" },
  { value: "saved", label: "Saved" },
  { value: "readonly", label: "Read only" },
]

// How far Scrolled moves the aside's body down (the browser stops at the end).
const scrolledOffset = 360

const resting: PanelContext = { step: 0, move: () => {}, open: () => {} }

// Shared parts, all pieces.

function Body({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-6">{children}</div>
}

function Section({ title, end, children }: { title: string; end?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card look="section">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {end && <CardAction>{end}</CardAction>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

function Pair({ term, numeric, children }: { term: string; numeric?: boolean; children: React.ReactNode }) {
  return (
    <DescriptionItem>
      <DescriptionTerm>{term}</DescriptionTerm>
      <DescriptionDetails numeric={numeric} className="flex-wrap">
        {children}
      </DescriptionDetails>
    </DescriptionItem>
  )
}

function Person({ initials, name }: { initials: string; name: string }) {
  return (
    <>
      <Avatar size="sm">
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      {name}
    </>
  )
}

function Count({ children }: { children: React.ReactNode }) {
  return (
    <Text variant="small">
      {children}
    </Text>
  )
}

// A changed value's old one, after the new: "was 09:00", struck through.
function Was({ children }: { children: React.ReactNode }) {
  return (
    <Text variant="quiet" inline>
      was <del>{children}</del>
    </Text>
  )
}

function Nothing({ icon, title, line, action }: { icon: React.ReactNode; title: string; line: string; action?: React.ReactNode }) {
  return (
    <Empty look="box">
      <EmptyMedia>{icon}</EmptyMedia>
      <EmptyBox>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{line}</EmptyDescription>
      </EmptyBox>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  )
}

function TryAgain({ label = "Try again" }: { label?: string }) {
  return (
    <Button variant="secondary">
      <RefreshCwIcon data-icon="inline-start" />
      {label}
    </Button>
  )
}

function Failed({ title, line, code, action = <TryAgain /> }: { title: string; line: string; code: string; action?: React.ReactNode }) {
  return (
    <ErrorState look="box">
      <ErrorStateMedia variant="plain">
        <TriangleAlertIcon />
      </ErrorStateMedia>
      <ErrorStateBox>
        <ErrorStateTitle>{title}</ErrorStateTitle>
        <ErrorStateDescription>{line}</ErrorStateDescription>
        <ErrorStateCode>{code}</ErrorStateCode>
      </ErrorStateBox>
      <ErrorStateContent>{action}</ErrorStateContent>
    </ErrorState>
  )
}

function Pick({ label, values, value }: { label: string; values: string[]; value: string }) {
  return (
    <SegmentedControl size="sm" aria-label={label} defaultValue={value}>
      {values.map((each) => (
        <SegmentedControlItem key={each} value={each}>
          {each}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

// The same choice as Pick, in a Select, where the head has less room.
function PickOne({ label, values, value }: { label: string; values: string[]; value: string }) {
  const items = values.map((each) => ({ value: each, label: each }))
  return (
    <Select items={items} defaultValue={value}>
      <SelectTrigger size="sm" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((each) => (
          <SelectItem key={each.value} value={each.value}>
            {each.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function IconAction({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <Button variant="ghost" size="icon" aria-label={label}>
      {icon}
    </Button>
  )
}

function Pair2({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-2">{children}</div>
}

// The key hints under a record's foot: the Kbd piece and a quiet word.
function Hints({ hints }: { hints: { keys: string[]; label: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {hints.map((hint) => (
        <div key={hint.label} className="flex items-center gap-1.5">
          <KbdGroup>
            {hint.keys.map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </KbdGroup>
          <Text variant="quiet">{hint.label}</Text>
        </div>
      ))}
    </div>
  )
}

const recordHints = [
  { keys: ["↑", "↓"], label: "Next booking" },
  { keys: ["Esc"], label: "Close" },
]

function WithHints({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      {children}
      <Hints hints={recordHints} />
    </div>
  )
}

// Saved: the line at the top of the body, and the foot after a save.
function SavedLine({ line }: { line: string }) {
  return (
    <div className="flex items-start gap-2">
      <Text tone="success" className="flex">
        <CircleCheckIcon />
      </Text>
      <div className="flex min-w-0 flex-col gap-1">
        <Text variant="strong">Saved</Text>
        <Text variant="quiet">{line}</Text>
      </div>
    </div>
  )
}

function SavedFoot({ by = "Saved by you at 06:21", undo = true, action = "Edit" }: { by?: string; undo?: boolean; action?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Text variant="quiet">{by}</Text>
      <div className="flex items-center gap-2">
        {undo && <Button variant="ghost">Undo</Button>}
        <Button variant="secondary">{action}</Button>
      </div>
    </div>
  )
}

// Read only: the note at the top of the body, and the head's mark in place of the control.
function ReadOnlyNote({ line }: { line: string }) {
  return (
    <Alert>
      <InfoIcon />
      <AlertDescription>{line}</AlertDescription>
    </Alert>
  )
}

const done = (
  <Text variant="quiet" className="flex items-center gap-1">
    <LockIcon />
    Done
  </Text>
)

// Loading shapes, Skeleton only.

function SkName() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-3 w-24" />
    </div>
  )
}

function SkPairs({ rows }: { rows: number }) {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="grid grid-cols-2 gap-6">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-full" />
        </div>
      ))}
    </div>
  )
}

function SkSection({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-3 w-24" />
      {children}
    </div>
  )
}

function SkRows({ rows }: { rows: number }) {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton shape="circle" className="size-8 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-5 w-16 shrink-0" />
        </div>
      ))}
    </div>
  )
}

function SkFields({ rows }: { rows: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-7 w-full" />
        </div>
      ))}
    </div>
  )
}

function SkLines({ rows }: { rows: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className={index % 3 === 2 ? "h-3 w-2/3" : "h-3 w-full"} />
      ))}
    </div>
  )
}

function SkPerson() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton shape="circle" className="size-10 shrink-0" />
      <SkName />
    </div>
  )
}

const quote = "“Miguel read the sea for us before we went in. By the third wave I was standing.”"

function Quote({ line, by }: { line: string; by: string }) {
  return (
    <div className="flex flex-col gap-1">
      <Text variant="reading">{line}</Text>
      <Text variant="quiet">{by}</Text>
    </div>
  )
}

// A Record details: one booking.
function recordDetails(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <WithHints>
      <Pair2>
        <Button variant="secondary" disabled={disabled}>
          Message
        </Button>
        <Button disabled={disabled}>Check in</Button>
      </Pair2>
    </WithHints>
  )
  const panel = { title: "Booking", control: <IconAction label="More" icon={<MoreHorizontalIcon />} /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkName />
          <SkPairs rows={6} />
          <SkSection>
            <div className="grid grid-cols-3 gap-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </SkSection>
          <SkSection>
            <SkPairs rows={3} />
          </SkSection>
        </Body>
      ),
    }
  if (state === "empty")
    return { ...panel, children: <Nothing icon={<InboxIcon />} title="No booking selected" line="Pick a row in the table to see the booking here." /> }
  if (state === "error")
    return {
      ...panel,
      children: (
        <Failed title="Could not load MR-2041" line="The booking service did not answer in time. Nothing was changed." code="Request 7f3a92c1" />
      ),
    }
  const long = state === "scrolled"
  const saved = state === "saved"
  const past = state === "readonly"
  return {
    ...panel,
    control: past ? done : panel.control,
    foot: saved ? (
      <SavedFoot />
    ) : past ? (
      <Button variant="secondary" className="w-full">
        Book Marta again
      </Button>
    ) : (
      foot(false)
    ),
    children: (
      <Body>
        {saved && <SavedLine line="Marta has the new time by email." />}
        {past && <ReadOnlyNote line="Past lessons are read only." />}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Text variant="title">Marta Silva</Text>
            {past ? (
              <Badge variant="secondary">Done</Badge>
            ) : (
              <Badge look="status" tone="success">
                Confirmed
              </Badge>
            )}
          </div>
          <Count>MR-2041</Count>
        </div>
        <DescriptionList layout="half">
          <Pair term="Lesson">Group, Beginner</Pair>
          <Pair term="Duration">2 hours</Pair>
          <Pair term="Instructor">
            <Person initials="MC" name="Miguel Costa" />
          </Pair>
          <Pair term="Beach">Ribeira d&apos;Ilhas</Pair>
          <Pair term="Board">8&apos;0 foam, number 14</Pair>
          <Pair term="Date" numeric>
            {saved ? (
              <>
                Mon 30 Nov, 09:30 <Was>09:00</Was>
              </>
            ) : (
              "Mon 30 Nov, 09:00"
            )}
          </Pair>
        </DescriptionList>
        <Section title="Sea at 09:00">
          <DescriptionList className="grid grid-cols-3 gap-4">
            <Sea term="Swell" value="1.2 m" line="9 s period" />
            <Sea term="Wind" value="8 km/h E" line="Offshore" />
            <Sea term="Water" value="16 °C" line="4/3 wetsuit" />
          </DescriptionList>
        </Section>
        {past && (
          <Section title="How it went" end={<RatingDisplay value={5} />}>
            <Quote line={quote} by="Marta Silva, Mon 30 Nov, 14:02" />
          </Section>
        )}
        <Section
          title="Payment"
          end={
            <Badge look="status" tone="success">
              Paid
            </Badge>
          }
        >
          <DescriptionList layout="half">
            <Pair term="Price" numeric>
              €45.00
            </Pair>
            <Pair term="Method">
              <CreditCardIcon />
              Card ending 4242
            </Pair>
            <Pair term="Receipt">
              <Text inline>
                <Link href="#" external>
                  RC-4421
                </Link>
              </Text>
            </Pair>
          </DescriptionList>
        </Section>
        <Section title="Note from Marta">
          <Text>First lesson. Can swim, gets nervous in big waves, would like the inside group.</Text>
        </Section>
        {long && (
          <>
            <Section title="History" end={<Text variant="small">3 events</Text>}>
              <DescriptionList layout="half">
                <Pair term="30 Nov">Checked in by Inês Carvalho</Pair>
                <Pair term="28 Nov">Paid by card, €45.00</Pair>
                <Pair term="27 Nov">Booked online</Pair>
              </DescriptionList>
            </Section>
            <Section title="Waiver">
              <div className="flex flex-col gap-3">
                <DescriptionList layout="half">
                  <Pair term="Signed" numeric>
                    28 Nov, 14:02
                  </Pair>
                </DescriptionList>
                <DescriptionList>
                  <Pair term="File">
                    <Waiver />
                  </Pair>
                </DescriptionList>
              </div>
            </Section>
          </>
        )}
      </Body>
    ),
  }
}

// One reading of the sea: a label, a value and a quiet line.
function Sea({ term, value, line }: { term: string; value: string; line: string }) {
  return (
    <DescriptionItem>
      <DescriptionTerm>{term}</DescriptionTerm>
      <DescriptionDetails numeric>{value}</DescriptionDetails>
      <DescriptionDetails>
        <Text variant="quiet">{line}</Text>
      </DescriptionDetails>
    </DescriptionItem>
  )
}

function Waiver({ line = "184 KB" }: { line?: string }) {
  return (
    <Attachment size="sm" className="w-full min-w-0">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>waiver-marta-silva.pdf</AttachmentTitle>
        <AttachmentDescription>{line}</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  )
}

function Lesson({ title, line, end }: { title: string; line: string; end: React.ReactNode }) {
  return (
    <Item size="sm">
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        <ItemDescription>{line}</ItemDescription>
      </ItemContent>
      <ItemActions>{end}</ItemActions>
    </Item>
  )
}

// B Person: one student.
function person(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <WithHints>
      <Pair2>
        <Button variant="secondary" disabled={disabled}>
          <MessageIcon data-icon="inline-start" />
          Message
        </Button>
        <Button disabled={disabled}>New booking</Button>
      </Pair2>
    </WithHints>
  )
  const panel = { title: "Student", control: <Pick label="Student view" values={["Overview", "Lessons", "Notes"]} value="Overview" /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkPerson />
          <div className="grid grid-cols-3 gap-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
          <SkSection>
            <SkPairs rows={4} />
          </SkSection>
          <SkSection>
            <SkRows rows={2} />
          </SkSection>
        </Body>
      ),
    }
  if (state === "empty")
    return { ...panel, children: <Nothing icon={<UserIcon />} title="No student selected" line="Pick a student to see their lessons and how to reach them." /> }
  if (state === "error")
    return {
      ...panel,
      children: <Failed title="Could not load Marta Silva" line="The student list is offline for a moment. The table still works." code="Request 2c81e0f4" />,
    }
  const long = state === "scrolled"
  const saved = state === "saved"
  const left = state === "readonly"
  return {
    ...panel,
    control: left ? done : panel.control,
    foot: saved ? <SavedFoot /> : left ? <Button variant="secondary">Restore Marta</Button> : foot(false),
    children: (
      <Body>
        {saved && <SavedLine line="The new phone number is on Marta's profile." />}
        {left && <ReadOnlyNote line="Marta left Maré in October. Her history stays, read only." />}
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>MS</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <Text variant="title">Marta Silva</Text>
            <Text>marta.silva@mail.pt</Text>
          </div>
        </div>
        <DescriptionList className="grid grid-cols-3 gap-4">
          <Pair term="Lessons" numeric>
            12
          </Pair>
          <Pair term="Level">Improver</Pair>
          <Pair term="Since">Mar 2025</Pair>
        </DescriptionList>
        <Section title="Contact">
          <DescriptionList layout="half">
            <Pair term="Phone">
              <Text inline>
                {saved ? "+351 912 448 099" : "+351 912 448 031"}
              </Text>
              {saved && <Was>+351 912 448 031</Was>}
            </Pair>
            <Pair term="Lives in">
              <MapPinIcon />
              Ericeira
            </Pair>
            <Pair term="Group">Saturday mornings</Pair>
            <Pair term="Emergency">João Silva, +351 913 220 114</Pair>
          </DescriptionList>
        </Section>
        <Section title="Upcoming" end={<Text variant="small">2 lessons</Text>}>
          <ItemGroup className="-mx-3">
            <Lesson
              title="Sat 5 Dec, 10:30"
              line="Group, Improver, with Ana Vieira"
              end={
                <Badge look="status" tone="success">
                  Confirmed
                </Badge>
              }
            />
            <Lesson
              title="Sat 12 Dec, 10:30"
              line="Group, Improver, with Ana Vieira"
              end={
                <Badge look="status" tone="warning">
                  Pending
                </Badge>
              }
            />
          </ItemGroup>
        </Section>
        {long && (
          <Section title="Past" end={<Text variant="small">10 lessons</Text>}>
            <ItemGroup className="-mx-3">
              {[
                { day: "Sat 28 Nov", with: "Miguel Costa", shown: true },
                { day: "Sat 21 Nov", with: "Miguel Costa", shown: true },
                { day: "Sat 14 Nov", with: "Vasco Reis", shown: false },
                { day: "Sat 7 Nov", with: "Miguel Costa", shown: true },
              ].map((lesson) => (
                <Lesson
                  key={lesson.day}
                  title={lesson.day}
                  line={`Group, Beginner, with ${lesson.with}`}
                  end={
                    lesson.shown ? (
                      <Badge variant="secondary">Attended</Badge>
                    ) : (
                      <Badge look="status" tone="destructive">
                        No show
                      </Badge>
                    )
                  }
                />
              ))}
            </ItemGroup>
          </Section>
        )}
      </Body>
    ),
  }
}

function Entry({
  mark,
  title,
  time,
  dateTime,
  children,
}: {
  mark: React.ReactNode
  title: React.ReactNode
  time: string
  dateTime: string
  children?: React.ReactNode
}) {
  return (
    <TimelineItem>
      <TimelineMark>{mark}</TimelineMark>
      <TimelineContent>
        <div className="flex min-w-0 flex-col gap-2">
          <TimelineTitle>{title}</TimelineTitle>
          {children}
        </div>
        <TimelineTime dateTime={dateTime}>{time}</TimelineTime>
      </TimelineContent>
    </TimelineItem>
  )
}

function Face({ initials }: { initials: string }) {
  return (
    <Avatar size="sm">
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )
}

// C Activity timeline: what happened to the booking.
function activity(state: PanelState): Panel {
  // A Select, not a Segmented Control: three segments leave the title no room at 360.
  const panel = { title: "Activity", control: <PickOne label="Activity shown" values={["All", "Changes", "Payments"]} value="All" /> }
  if (state === "loading")
    return {
      ...panel,
      children: (
        <Body>
          <Skeleton className="h-3 w-16" />
          <SkRows rows={3} />
          <Skeleton className="h-3 w-20" />
          <SkRows rows={2} />
        </Body>
      ),
    }
  if (state === "empty")
    return {
      ...panel,
      children: (
        <Nothing icon={<HistoryIcon />} title="No activity yet" line="Changes, payments and check ins on this booking show here as they happen." />
      ),
    }
  if (state === "error")
    return {
      ...panel,
      children: <Failed title="Could not load activity" line="The rest of the booking is fine. Activity loads on its own." code="Request 91b07d3e" />,
    }
  const long = state === "scrolled"
  return {
    ...panel,
    children: (
      <Timeline>
        <TimelineGroup label="Today">
          <Entry mark={<Face initials="AV" />} time="10:12" dateTime="2026-11-30T10:12" title={<><Text inline variant="strong">Ana Vieira</Text> changed the instructor</>}>
            <Item variant="muted" size="xs">
              <ItemContent>
                <ItemTitle>
                  Miguel Costa
                  <ChevronRightIcon />
                  Ana Vieira
                </ItemTitle>
              </ItemContent>
            </Item>
          </Entry>
          <Entry mark={<StatusDot tone="success" />} time="09:58" dateTime="2026-11-30T09:58" title={<><Text inline variant="strong">Marta Silva</Text> paid €45.00 by card</>} />
          <Entry mark={<Face initials="IC" />} time="09:41" dateTime="2026-11-30T09:41" title={<><Text inline variant="strong">Inês Carvalho</Text> checked Marta in at the beach</>} />
        </TimelineGroup>
        <TimelineGroup label="Yesterday">
          {long && (
            <Entry mark={<Face initials="TA" />} time="18:30" dateTime="2026-11-29T18:30" title={<><Text inline variant="strong">Tomás Amaro</Text> added a note for the instructor</>}>
              <Text>&ldquo;Nervous in big waves, keep her on the inside.&rdquo;</Text>
            </Entry>
          )}
          <Entry mark={<StatusDot tone="neutral" />} time="18:23" dateTime="2026-11-29T18:23" title="Reminder sent by email to Marta" />
          <Entry mark={<Face initials="MS" />} time="18:22" dateTime="2026-11-29T18:22" title={<><Text inline variant="strong">Marta Silva</Text> booked Group, Beginner</>}>
            <Text variant="small">From the website, on a phone</Text>
          </Entry>
          {long && (
            <Entry mark={<Face initials="MS" />} time="14:02" dateTime="2026-11-29T14:02" title={<>Waiver signed by <Text inline variant="strong">Marta Silva</Text></>}>
              <Waiver />
            </Entry>
          )}
        </TimelineGroup>
        {long && (
          <TimelineGroup label="Fri 27 Nov">
            <Entry mark={<Face initials="MS" />} time="21:10" dateTime="2026-11-27T21:10" title={<><Text inline variant="strong">Marta Silva</Text> created an account</>} />
            <Entry mark={<Face initials="MS" />} time="20:54" dateTime="2026-11-27T20:54" title={<><Text inline variant="strong">Marta Silva</Text> asked about a beginner lesson</>}>
              <Text variant="small">By message</Text>
            </Entry>
          </TimelineGroup>
        )}
      </Timeline>
    ),
  }
}

function Comment({ initials, name, time, children, file }: { initials: string; name: string; time: string; children: React.ReactNode; file?: boolean }) {
  return (
    <Message>
      <MessageAvatar align="top">
        <Avatar>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>
          {name}, {time}
        </MessageHeader>
        <Bubble variant="ghost">
          <BubbleContent>{children}</BubbleContent>
        </Bubble>
        {file && <Waiver />}
      </MessageContent>
    </Message>
  )
}

function NoteBox({ placeholder }: { placeholder: string }) {
  return (
    <PromptBox
      aria-label="Note for the team"
      placeholder={placeholder}
      onSend={() => {}}
      attach={
        <Button variant="ghost" size="icon" aria-label="Attach a file">
          <PaperclipIcon />
        </Button>
      }
    />
  )
}

// D Comments: notes for the team on the booking.
function comments(state: PanelState): Panel {
  const panel = { title: "Comments", control: <Pick label="Comments shown" values={["Open", "Resolved"]} value="Open" /> }
  if (state === "loading")
    return {
      ...panel,
      foot: (
        <FieldSet disabled>
          <NoteBox placeholder="Write a note for the team" />
        </FieldSet>
      ),
      children: <SkRows rows={4} />,
    }
  if (state === "empty")
    return {
      ...panel,
      foot: <NoteBox placeholder="Write the first note" />,
      children: <Nothing icon={<MessageIcon />} title="No comments yet" line="Notes for the team stay here. Students never see them." />,
    }
  if (state === "error")
    return {
      ...panel,
      children: (
        <Failed title="Could not load comments" line="Nothing was lost. Comments load again once the connection is back." code="Request 44de1a70" />
      ),
    }
  const long = state === "scrolled"
  return {
    ...panel,
    foot: <NoteBox placeholder="Write a note for the team" />,
    children: (
      <MessageGroup className="gap-6">
        {long && (
          <>
            <Comment initials="AV" name="Ana Vieira" time="Fri 18:40">
              Second booking from this family this month. Worth offering the five lesson pack.
            </Comment>
            <Comment initials="TA" name="Tomás Amaro" time="Fri 19:02">
              Sent her the pack price by email.
            </Comment>
            <Separator label="Resolved by Ana Vieira, Fri 19:10" />
          </>
        )}
        <Comment initials="IC" name="Inês Carvalho" time="09:12">
          Marta asked for the inside group.{" "}
          <Text inline tone="cobalt">
            @Miguel
          </Text>{" "}
          can she stay near the channel for the first hour?
        </Comment>
        <Comment initials="MC" name="Miguel Costa" time="09:20">
          Yes. She starts in the white water with the beginners, then we see.
        </Comment>
        <Comment initials="TA" name="Tomás Amaro" time="10:02" file>
          Waiver is signed, attached for the file.
        </Comment>
      </MessageGroup>
    ),
  }
}

function SelectField({
  label,
  value,
  values,
  error,
  was,
  readOnly,
}: {
  label: string
  value: string
  values: string[]
  error?: string
  was?: string
  readOnly?: boolean
}) {
  const id = React.useId()
  const items = values.map((each) => ({ value: each, label: each }))
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select items={items} defaultValue={value} readOnly={readOnly}>
        <SelectTrigger id={id} className="w-full" aria-invalid={error ? true : undefined}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((each) => (
            <SelectItem key={each.value} value={each.value}>
              {each.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {was && <Was>{was}</Was>}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  )
}

function InputField({ label, value, readOnly }: { label: string; value: string; readOnly?: boolean }) {
  const id = React.useId()
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} defaultValue={value} readOnly={readOnly} />
    </Field>
  )
}

function DateField({ label, value }: { label: string; value: Date }) {
  const id = React.useId()
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <DatePicker id={id} defaultValue={value} />
    </Field>
  )
}

function TextField({ label, value, line, readOnly }: { label: string; value: string; line?: string; readOnly?: boolean }) {
  const id = React.useId()
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea id={id} defaultValue={value} readOnly={readOnly} />
      {line && <FieldDescription>{line}</FieldDescription>}
    </Field>
  )
}

function SwitchField({ label, line, on, readOnly }: { label: string; line?: string; on: boolean; readOnly?: boolean }) {
  const id = React.useId()
  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        {line && <FieldDescription>{line}</FieldDescription>}
      </FieldContent>
      <Switch id={id} defaultChecked={on} readOnly={readOnly} />
    </Field>
  )
}

const instructors = ["Miguel Costa", "Ana Vieira", "Vasco Reis", "João Freitas", "Pedro Matos", "Luísa Brito"]

// E Edit form: the booking's fields.
function editForm(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <div className="flex justify-end gap-2">
      <Button variant="ghost" disabled={disabled}>
        Cancel
      </Button>
      <Button disabled={disabled}>Save</Button>
    </div>
  )
  const panel = { title: "Edit booking" }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkFields rows={2} />
          <SkFields rows={2} />
          <SkFields rows={2} />
        </Body>
      ),
    }
  if (state === "empty")
    return { ...panel, children: <Nothing icon={<PencilIcon />} title="Nothing to edit" line="Pick a booking in the table, then press Edit." /> }
  const failed = state === "error"
  const long = state === "scrolled"
  const saved = state === "saved"
  const locked = state === "readonly"
  return {
    ...panel,
    control: locked ? done : undefined,
    foot: saved ? <SavedFoot /> : locked ? undefined : foot(false),
    children: (
      <Body>
        {failed && (
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertTitle>Not saved.</AlertTitle>
            <AlertDescription>Ana Vieira already teaches at 09:00 on Mon 30 Nov. Pick another time or instructor.</AlertDescription>
          </Alert>
        )}
        {saved && <SavedLine line="Marta has the new time by email." />}
        {locked && <ReadOnlyNote line="This lesson has started. Bookings lock at the start time." />}
        <FieldGroup className="gap-3">
          <InputField label="Student" value="Marta Silva" readOnly={locked} />
          <SelectField label="Lesson" value="Group, Beginner" values={["Group, Beginner", "Group, Improver", "Private"]} readOnly={locked} />
        </FieldGroup>
        <FieldGroup className="gap-3">
          {locked ? <InputField label="Date" value="Mon 30 Nov 2026" readOnly /> : <DateField label="Date" value={new Date(2026, 10, 30)} />}
          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Time"
              value={saved ? "09:30" : "09:00"}
              values={["09:00", "09:30", "10:30", "12:30"]}
              error={failed ? "Taken at 09:00" : undefined}
              was={saved ? "09:00" : undefined}
              readOnly={locked}
            />
            <SelectField label="Length" value="2 hours" values={["2 hours"]} readOnly={locked} />
          </div>
        </FieldGroup>
        <FieldGroup className="gap-3">
          <SelectField
            label="Instructor"
            value="Ana Vieira"
            values={instructors}
            error={failed ? "Teaches Group, Improver at 09:00." : undefined}
            readOnly={locked}
          />
          <SelectField label="Board" value="8'0 foam" values={["8'0 foam"]} readOnly={locked} />
        </FieldGroup>
        <FieldGroup className="gap-3">
          <TextField
            label="Note for the instructor"
            value="First lesson. Can swim, gets nervous in big waves."
            line="Shown to the instructor on the day."
            readOnly={locked}
          />
        </FieldGroup>
        {long && (
          <FieldGroup className="gap-3">
            <InputField label="Price" value="€45.00" />
            <SelectField label="Paid by" value="Card" values={["Card"]} />
          </FieldGroup>
        )}
        <FieldGroup className="gap-3">
          <SwitchField label="Send a confirmation" line="By email, once saved" on readOnly={locked} />
        </FieldGroup>
      </Body>
    ),
  }
}

function CheckRow({ label, count, on }: { label: string; count?: string; on: boolean }) {
  const id = React.useId()
  return (
    <Field orientation="horizontal">
      <Checkbox id={id} defaultChecked={on} />
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {count && <Count>{count}</Count>}
    </Field>
  )
}

// F Filters: narrowing the bookings table.
function filters(state: PanelState): Panel {
  const counted = state !== "error"
  const foot = (disabled: boolean) => (
    <Button className="w-full" disabled={disabled}>
      {counted ? "Show 96 bookings" : "Show bookings"}
    </Button>
  )
  const panel = {
    title: "Filters",
    control: <Button variant="ghost">Reset</Button>,
  }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkSection>
            <SkLines rows={3} />
          </SkSection>
          <SkSection>
            <Skeleton className="h-7 w-full" />
          </SkSection>
          <SkSection>
            <Skeleton className="h-7 w-full" />
            <SkLines rows={5} />
          </SkSection>
          <SkSection>
            <Skeleton className="h-7 w-full" />
          </SkSection>
        </Body>
      ),
    }
  const long = state === "scrolled"
  const searching = state === "empty"
  const shown = long ? instructors : instructors.slice(0, 5)
  const instructorCounts: Record<string, string> = {
    "Miguel Costa": "31",
    "Ana Vieira": "27",
    "Vasco Reis": "18",
    "João Freitas": "12",
    "Pedro Matos": "9",
    "Luísa Brito": "7",
  }
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        {state === "error" && (
          <Alert variant="warning">
            <TriangleAlertIcon />
            <AlertDescription>Counts did not load. Filters still work; the number shows once you apply them.</AlertDescription>
          </Alert>
        )}
        <Section title="Status">
          <div className="flex flex-col gap-3">
            <CheckRow label="Confirmed" count={counted ? "82" : undefined} on />
            <CheckRow label="Pending" count={counted ? "14" : undefined} on />
            <CheckRow label="Cancelled" count={counted ? "8" : undefined} on={false} />
          </div>
        </Section>
        <Section title="Level">
          <ToggleGroup multiple variant="outline" size="sm" aria-label="Level" defaultValue={["beginner"]} className="flex-wrap">
            <ToggleGroupItem value="beginner">Beginner</ToggleGroupItem>
            <ToggleGroupItem value="improver">Improver</ToggleGroupItem>
            <ToggleGroupItem value="private">Private</ToggleGroupItem>
            <ToggleGroupItem value="kids">Kids</ToggleGroupItem>
          </ToggleGroup>
        </Section>
        <Section title="Instructor" end={<Text variant="small">2 of 6</Text>}>
          <div className="flex flex-col gap-3">
            <SearchInput aria-label="Search instructors" placeholder="Search instructors" className="w-full" defaultValue={searching ? "Rita" : undefined} />
            {searching ? (
              <div className="flex flex-col items-start gap-2">
                <Text>No instructor called Rita. Check the spelling, or clear the search to see all six.</Text>
                <Button variant="ghost">Clear search</Button>
              </div>
            ) : (
              shown.map((name, index) => (
                <CheckRow key={name} label={name} count={counted ? instructorCounts[name] : undefined} on={index < 2} />
              ))
            )}
          </div>
        </Section>
        <Section title="Date">
          <div className="grid grid-cols-2 gap-2">
            <DatePicker aria-label="From" defaultValue={new Date(2026, 11, 1)} />
            <DatePicker aria-label="To" defaultValue={new Date(2026, 11, 31)} />
          </div>
        </Section>
        <Section title="Price" end={<Text variant="small">€30 to €90</Text>}>
          <Slider aria-label="Price" min={0} max={150} defaultValue={[30, 90]} format={(value) => `€${value}`} showValue={false} />
        </Section>
        {long && (
          <Section title="Payment">
            <SwitchField label="Only unpaid bookings" on={false} />
          </Section>
        )}
      </Body>
    ),
  }
}

const slotRecord = `{
  "id": "slot_7f3a92",
  "starts": "2026-12-05T10:30",
  "length": 120,
  "level": "improver",
  "capacity": 8,
  "taken": 6,
  "waitlist": 1,
  "instructor": "ana.vieira",
  "beach": "ribeira-dilhas"
}`

// G Inspector: everything about one calendar slot.
const slotPerson = (initials: string) => (
  <Avatar size="sm">
    <AvatarFallback>{initials}</AvatarFallback>
  </Avatar>
)

const slotInstructors: InspectorOption[] = [
  { value: "ana", label: "Ana Vieira", icon: slotPerson("AV") },
  { value: "rita", label: "Rita Gomes", icon: slotPerson("RG") },
  { value: "tiago", label: "Tiago Neves", icon: slotPerson("TN") },
]

function inspector(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <WithHints>
      <Pair2>
        <Button variant="secondary" disabled={disabled}>
          <CopyIcon data-icon="inline-start" />
          Duplicate
        </Button>
        <Button disabled={disabled}>Edit slot</Button>
      </Pair2>
    </WithHints>
  )
  const panel = { title: "Slot", control: <IconAction label="More" icon={<MoreHorizontalIcon />} /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkName />
          <SkSection>
            <Skeleton className="h-2 w-full" />
          </SkSection>
          <SkSection>
            <SkPairs rows={6} />
          </SkSection>
        </Body>
      ),
    }
  if (state === "empty")
    return { ...panel, children: <Nothing icon={<EyeIcon />} title="Nothing selected" line="Select a slot in the calendar to see everything about it here." /> }
  if (state === "error")
    return {
      ...panel,
      children: (
        <Failed title="Could not load slot_7f3a92" line="The slot may have been deleted a moment ago. Refresh the calendar to check." code="Request 0d5c3b19" />
      ),
    }
  const long = state === "scrolled"
  const saved = state === "saved"
  const past = state === "readonly"
  const capacity = saved ? 10 : 8
  return {
    ...panel,
    control: past ? done : panel.control,
    foot: saved ? (
      <SavedFoot />
    ) : past ? (
      <Button variant="secondary">
        <CopyIcon data-icon="inline-start" />
        Duplicate
      </Button>
    ) : (
      foot(false)
    ),
    children: (
      <Body>
        {saved && <SavedLine line="Capacity is now 10." />}
        {past && <ReadOnlyNote line="Slots in the past are read only." />}
        <div className="flex flex-col gap-1">
          <Text variant="title">Sat 5 Dec, 10:30</Text>
          <Text>Group lesson, Improver, 2 hours</Text>
        </div>
        <Section
          title="Capacity"
          end={
            <div className="flex items-center gap-1.5">
              <Count>6 of {capacity}</Count>
              {saved && <Was>8</Was>}
            </div>
          }
        >
          <div className="flex flex-col gap-2">
            <Meter aria-label="Places taken" value={6} max={capacity} valueText={`6 of ${capacity}`} />
            <Text variant="small">{saved ? "4 places left, 1 on the wait list" : "2 places left, 1 on the wait list"}</Text>
          </div>
        </Section>
        <Section title="Properties">
          {/* Inspector: the values that can change edit where they sit; in
              the past the slot is read only, so they stay plain values. */}
          <Inspector>
            <InspectorItem label="Beach">
              {past ? <InspectorValue>Ribeira d&apos;Ilhas</InspectorValue> : <InspectorText defaultValue="Ribeira d'Ilhas" />}
            </InspectorItem>
            <InspectorItem label="Instructor">
              {past ? (
                <InspectorValue>Ana Vieira</InspectorValue>
              ) : (
                <InspectorSelect options={slotInstructors} defaultValue="ana" />
              )}
            </InspectorItem>
            <InspectorItem label="Source">
              <InspectorValue>Calendar sync</InspectorValue>
            </InspectorItem>
            <InspectorItem label="ID">
              <InspectorValue>
                <Text inline mono>
                  slot_7f3a92
                </Text>
                <CopyButton value="slot_7f3a92" label="Copy ID" size="icon-xs" />
              </InspectorValue>
            </InspectorItem>
            <InspectorItem label="Created">
              <InspectorValue>28 Nov 2026, 14:02</InspectorValue>
            </InspectorItem>
            <InspectorItem label="Updated">
              <InspectorValue>2 Dec 2026, 06:10</InspectorValue>
            </InspectorItem>
          </Inspector>
        </Section>
        <Section title="Tags">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline">Improver</Badge>
            <Badge variant="outline">Morning</Badge>
            <Badge variant="outline">Board included</Badge>
            <Badge>New</Badge>
          </div>
        </Section>
        {long && (
          <Section title="Raw record">
            <CodeBlock size="sm">
              <CodeBlockContent wrap>{slotRecord}</CodeBlockContent>
            </CodeBlock>
          </Section>
        )}
      </Body>
    ),
  }
}

// H File preview: the signed waiver, wide, on a sheet of paper.
function filePreview(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Hints
        hints={[
          { keys: ["←", "→"], label: "Page" },
          { keys: ["↑", "↓"], label: "Document" },
        ]}
      />
      <div className="flex items-center gap-2">
        <Button variant="secondary" disabled={disabled}>
          Ask to sign again
        </Button>
        <Button disabled={disabled}>
          <DownloadIcon data-icon="inline-start" />
          Download
        </Button>
      </div>
    </div>
  )
  const panel = { title: "Waiver", control: <IconAction label="Open in a new tab" icon={<ExternalLinkIcon />} /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <Card look="paper">
            <SkLines rows={12} />
          </Card>
          <div className="grid grid-cols-2 gap-6">
            <SkPairs rows={3} />
            <SkRows rows={3} />
          </div>
        </Body>
      ),
    }
  if (state === "empty")
    return {
      ...panel,
      children: (
        <Nothing
          icon={<FileTextIcon />}
          title="No waiver yet"
          line="Marta has not signed the waiver. Lessons need one before the first session."
          action={
            <Button>
              <MailIcon data-icon="inline-start" />
              Send the waiver
            </Button>
          }
        />
      ),
    }
  if (state === "error")
    return {
      ...panel,
      children: (
        <Failed
          title="Could not show the preview"
          line="The file is fine. Download it to open it in another app."
          code="waiver-marta-silva.pdf, 184 KB"
          action={
            <Button variant="secondary">
              <DownloadIcon data-icon="inline-start" />
              Download
            </Button>
          }
        />
      ),
    }
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <Card look="paper">
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-3">
              <Text variant="strong">Maré Surf Schools, liability waiver</Text>
              <Text variant="small" className="whitespace-nowrap">
                Page 1 of 2
              </Text>
            </div>
            <Text variant="reading">
              I, Marta Silva, take part in surf lessons with Maré at any of its seven schools. I know surfing is a sport in the sea, with
              waves, currents, rocks and other surfers, and that it can hurt me.
            </Text>
            <Text variant="reading">
              I can swim 50 metres without help. I will follow the instructor, stay inside the area they set, and leave the water when
              they say. Maré may stop or move a lesson for the weather.
            </Text>
            <Text variant="reading">I have told Maré about anything that affects my health in the water: none.</Text>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <Signature name="Marta Silva" line="Signed, Sat 28 Nov 2026, 14:02" />
              <Signature name="Ribeira d'Ilhas" line="School" />
            </div>
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-6">
          <DescriptionList>
            <Pair term="File">
              <Waiver line="PDF, 2 pages, 184 KB" />
            </Pair>
            <Pair term="Valid to" numeric>
              31 Dec 2026
            </Pair>
            <Pair term="Signed from">Phone, Lisbon</Pair>
          </DescriptionList>
          <Timeline>
            <TimelineGroup label="Versions">
              <Entry mark={<StatusDot tone="success" />} time="28 Nov" dateTime="2026-11-28" title="2026 signed" />
              <Entry mark={<StatusDot tone="neutral" />} time="27 Nov" dateTime="2026-11-27" title="2026 sent" />
              <Entry mark={<StatusDot tone="neutral" />} time="31 Dec" dateTime="2025-12-31" title="2025 ended" />
            </TimelineGroup>
          </Timeline>
        </div>
      </Body>
    ),
  }
}

function Signature({ name, line }: { name: string; line: string }) {
  return (
    <div className="flex flex-col gap-1">
      <Text variant="strong">{name}</Text>
      <Separator />
      <Text variant="small">{line}</Text>
    </div>
  )
}

function Picked({ name, line, end }: { name: string; line: string; end: React.ReactNode }) {
  return (
    <Item size="sm">
      <ItemMedia>
        <Checkbox defaultChecked aria-label={`Select ${name}`} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription>{line}</ItemDescription>
      </ItemContent>
      <ItemActions>{end}</ItemActions>
    </Item>
  )
}

function Act({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Item size="sm" render={<button type="button" />}>
      <ItemMedia variant="icon">{icon}</ItemMedia>
      <ItemContent>
        <ItemTitle>{label}</ItemTitle>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon />
      </ItemActions>
    </Item>
  )
}

// I Multi-select: three bookings picked in the table.
function multiSelect(state: PanelState): Panel {
  const panel = { title: "3 selected", control: <Button variant="ghost">Clear</Button> }
  const foot = (disabled: boolean) => (
    <Button className="w-full" disabled={disabled}>
      Check in 3
    </Button>
  )
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkRows rows={3} />
          <SkSection>
            <SkPairs rows={4} />
          </SkSection>
          <SkSection>
            <SkLines rows={4} />
          </SkSection>
        </Body>
      ),
    }
  if (state === "empty")
    return {
      title: "0 selected",
      children: <Nothing icon={<CheckIcon />} title="No rows selected" line="Tick rows in the table to act on several at once." />,
    }
  if (state === "error")
    return {
      ...panel,
      foot: (
        <Pair2>
          <Button variant="secondary">Send by text</Button>
          <Button>Done</Button>
        </Pair2>
      ),
      children: (
        <Body>
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertDescription>2 of 3 reminders sent. Leonor Santos has no email on file.</AlertDescription>
          </Alert>
          <ItemGroup className="-mx-3">
            <Picked
              name="Marta Silva"
              line="Reminder sent, 06:31"
              end={
                <Badge look="status" tone="success">
                  Sent
                </Badge>
              }
            />
            <Picked
              name="Leonor Santos"
              line="No email on file"
              end={
                <Badge look="status" tone="destructive">
                  Failed
                </Badge>
              }
            />
            <Picked
              name="Duarte Nunes"
              line="Reminder sent, 06:31"
              end={
                <Badge look="status" tone="success">
                  Sent
                </Badge>
              }
            />
          </ItemGroup>
          <Section title="Next">
            <Text>Add an email to Leonor&apos;s profile, or send the reminder by text instead.</Text>
          </Section>
        </Body>
      ),
    }
  const long = state === "scrolled"
  const saved = state === "saved"
  const moved = "Sun 6 Dec"
  return {
    ...panel,
    foot: saved ? <SavedFoot /> : foot(false),
    children: (
      <Body>
        {saved && <SavedLine line="3 bookings moved to Sun 6 Dec. Each student has an email." />}
        <ItemGroup className="-mx-3">
          <Picked
            name="Marta Silva"
            line={saved ? `${moved}, 10:30, Group` : "Sat 5 Dec, 10:30, Group"}
            end={
              <Badge look="status" tone="success">
                Confirmed
              </Badge>
            }
          />
          <Picked
            name="Leonor Santos"
            line={saved ? `${moved}, 10:30, Group` : "Sat 5 Dec, 10:30, Group"}
            end={
              <Badge look="status" tone="warning">
                Pending
              </Badge>
            }
          />
          <Picked
            name="Duarte Nunes"
            line={saved ? `${moved}, 12:30, Private` : "Sat 5 Dec, 12:30, Private"}
            end={
              <Badge look="status" tone="success">
                Confirmed
              </Badge>
            }
          />
        </ItemGroup>
        <Section title="Together">
          <DescriptionList layout="half">
            <Pair term="Total" numeric>
              €135.00
            </Pair>
            <Pair term="Paid">2 of 3</Pair>
            <Pair term="Instructors">Ana Vieira, Miguel Costa</Pair>
            <Pair term="Day">
              {saved ? (
                <>
                  {moved} <Was>Sat 5 Dec</Was>
                </>
              ) : (
                "Sat 5 Dec"
              )}
            </Pair>
          </DescriptionList>
        </Section>
        <Section title="Actions">
          <ItemGroup className="-mx-3">
            <Act icon={<UserIcon />} label="Change instructor" />
            <Act icon={<CalendarIcon />} label="Move to another day" />
            <Act icon={<MailIcon />} label="Send a reminder" />
            <Act icon={<DownloadIcon />} label="Export as CSV" />
            {long && (
              <>
                <Act icon={<TagIcon />} label="Add a tag" />
                <Act icon={<MessageIcon />} label="Leave the same comment on all" />
              </>
            )}
            <Separator className="my-2" />
            <Item size="sm" variant="destructive" render={<button type="button" />}>
              <ItemMedia variant="icon">
                <TrashIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Cancel 3 bookings</ItemTitle>
              </ItemContent>
            </Item>
          </ItemGroup>
        </Section>
      </Body>
    ),
  }
}

// November's takings by day, €12,480 in all; Sat 28 Nov is the highlighted day.
const november = [640, 330, 260, 300, 280, 320, 760, 640, 270, 290, 305, 275, 315, 760, 640, 265, 295, 285, 300, 280, 760, 640, 290, 310, 270, 290, 290, 890, 640, 290]
const highlighted = 28
const revenueData = november.map((revenue, index) => ({ day: index + 1, revenue }))
const revenueConfig = { revenue: { label: "Revenue" } } satisfies ChartConfig

// J Analytics: November's revenue.
function analytics(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <Button variant="secondary" className="w-full" disabled={disabled}>
      Open the report
      <ArrowUpRightIcon data-icon="inline-end" />
    </Button>
  )
  const panel = { title: "Revenue", control: <Pick label="Period" values={["Month", "Week"]} value="Month" /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkName />
          <Skeleton className="h-32 w-full" />
          <SkSection>
            <SkLines rows={3} />
          </SkSection>
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        </Body>
      ),
    }
  if (state === "empty")
    return {
      ...panel,
      children: (
        <Nothing
          icon={<BarChartIcon />}
          title="No paid bookings in November"
          line="Pick another month, or check that card payments are connected."
          action={
            <Button>
              <CalendarIcon data-icon="inline-start" />
              Pick a month
            </Button>
          }
        />
      ),
    }
  if (state === "error")
    return {
      ...panel,
      children: <Failed title="Could not load revenue" line="Payments are still syncing. Figures come back in a minute." code="Request 6e2fa011" />,
    }
  const long = state === "scrolled"
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <div className="flex flex-col gap-1">
          <Text variant="small">November</Text>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <Text variant="figure">€12,480</Text>
            <Text tone="success">+8% on October</Text>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Text variant="small">Sat 28 Nov, €890</Text>
          <ChartContainer config={revenueConfig} className="h-32 w-full">
            <BarChart accessibilityLayer data={revenueData} margin={{ left: 20, right: 20 }}>
              <XAxis dataKey="day" ticks={[1, 15, 30]} interval={0} tickLine={false} axisLine={false} tickFormatter={(day: number) => `${day} Nov`} />
              <ChartBar dataKey="revenue" highlight={highlighted - 1} />
            </BarChart>
          </ChartContainer>
        </div>
        <Section title="By lesson">
          <div className="flex flex-col gap-4">
            <Meter label="Group" value={55} valueText="€6,840, 55%" />
            <Meter label="Private" value={32} valueText="€3,960, 32%" />
            <Meter label="Rental" value={13} valueText="€1,680, 13%" />
          </div>
        </Section>
        <div className="grid grid-cols-2 gap-3">
          <StatCard size="sm" className="w-full" label="Lessons" value="214" change={{ value: "12", direction: "up" }} />
          <StatCard size="sm" className="w-full" label="Fill rate" value="82%" change={{ value: "4", direction: "up" }} />
          <StatCard size="sm" className="w-full" label="Average group" value="5.4" />
          <StatCard size="sm" className="w-full" label="Cancelled" value="3%" change={{ value: "1", direction: "down", good: "down" }} />
        </div>
        {long && (
          <Section title="By instructor" end={<Text variant="small">November</Text>}>
            <ItemGroup className="-mx-3">
              {[
                { initials: "AV", name: "Ana Vieira", amount: "€3,120" },
                { initials: "MC", name: "Miguel Costa", amount: "€2,960" },
                { initials: "VR", name: "Vasco Reis", amount: "€2,180" },
                { initials: "JF", name: "João Freitas", amount: "€1,540" },
              ].map((each) => (
                <Item key={each.name} size="sm">
                  <ItemMedia>
                    <Face initials={each.initials} />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{each.name}</ItemTitle>
                  </ItemContent>
                  <ItemActions>
                    <Text variant="strong">{each.amount}</Text>
                  </ItemActions>
                </Item>
              ))}
            </ItemGroup>
          </Section>
        )}
      </Body>
    ),
  }
}

type LogLevel = "INFO" | "WARN" | "ERROR"

const logLines: { time: string; level: LogLevel; source: string; message: string; long?: boolean }[] = [
  { time: "06:21:04", level: "INFO", source: "api", message: "POST /bookings 201 in 182 ms" },
  { time: "06:21:02", level: "INFO", source: "sync", message: "Calendar sync, 14 slots, no changes" },
  { time: "06:20:57", level: "WARN", source: "mail", message: "Reminder for MR-2044 not sent: no email on file" },
  { time: "06:20:41", level: "ERROR", source: "pay", message: "Card declined for MR-2044" },
  { time: "06:20:40", level: "INFO", source: "pay", message: "POST /payments 402 in 611 ms" },
  { time: "06:19:58", level: "INFO", source: "api", message: "GET /slots?day=2026-12-05 200 in 41 ms" },
  { time: "06:19:12", level: "INFO", source: "auth", message: "Inês Carvalho signed in" },
  { time: "06:18:40", level: "INFO", source: "sync", message: "Tide table updated for Ericeira", long: true },
  { time: "06:18:02", level: "WARN", source: "api", message: "Slow query on /bookings, 1.2 s", long: true },
  { time: "06:17:30", level: "INFO", source: "api", message: "GET /instructors 200 in 22 ms", long: true },
  { time: "06:16:55", level: "INFO", source: "mail", message: "Daily summary sent to 3 staff", long: true },
]

const declined = `{
  "code": "card_declined",
  "booking": "MR-2044",
  "amount": 4500,
  "attempt": 2
}`

function LogLine({ time, level, source, message }: { time: string; level: LogLevel; source: string; message: string }) {
  return (
    <Text variant="small" mono className="flex flex-wrap gap-x-2">
      <Text inline>{time}</Text>
      <Text inline tone={level === "WARN" ? "warning" : level === "ERROR" ? "destructive" : undefined}>
        {level}
      </Text>
      <Text inline>{source}</Text>
      <Text inline>{message}</Text>
    </Text>
  )
}

// K Logs: what the booking service is doing.
function logs(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <div className="flex items-center justify-between gap-3">
      <Text variant="quiet">Streaming, 1,284 lines today</Text>
      <Button variant="ghost" disabled={disabled}>
        <DownloadIcon data-icon="inline-start" />
        Download
      </Button>
    </div>
  )
  const panel = { title: "Logs", control: <Pick label="Stream" values={["Live", "Paused"]} value="Live" /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <Skeleton className="h-7 w-full" />
          <SkLines rows={12} />
        </Body>
      ),
    }
  if (state === "empty")
    return {
      ...panel,
      children: (
        <Nothing
          icon={<TerminalIcon />}
          title="Nothing logged in this range"
          line="Nothing between 06:00 and 06:21 matches. Widen the range or clear the filter."
          action={
            <Button>
              <CloseIcon data-icon="inline-start" />
              Clear filter
            </Button>
          }
        />
      ),
    }
  if (state === "error")
    return {
      ...panel,
      children: (
        <Failed
          title="Log stream disconnected"
          line="Reconnecting in 10 seconds. Lines logged meanwhile are kept and arrive in order."
          code="Closed 1006, after 41 min"
          action={<TryAgain label="Reconnect now" />}
        />
      ),
    }
  const long = state === "scrolled"
  const levels = ["All levels", "INFO", "WARN", "ERROR"].map((each) => ({ value: each, label: each }))
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <SearchInput aria-label="Filter logs" placeholder="Filter logs" className="w-full" />
          </div>
          <Select items={levels} defaultValue="All levels">
            <SelectTrigger aria-label="Level">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {levels.map((each) => (
                <SelectItem key={each.value} value={each.value}>
                  {each.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-3">
          {logLines
            .filter((line) => long || !line.long)
            .map((line) => (
              <div key={line.time} className="flex flex-col gap-2">
                <LogLine {...line} />
                {line.level === "ERROR" && (
                  <CodeBlock size="sm">
                    <CodeBlockContent wrap>{declined}</CodeBlockContent>
                  </CodeBlock>
                )}
              </div>
            ))}
        </div>
      </Body>
    ),
  }
}

const schools = ["Nazaré", "Baleal", "Peniche", "Ericeira", "Carcavelos", "Costa da Caparica", "Sagres"]

// L Access and roles: what one person in the team can see and do.
function access(state: PanelState): Panel {
  const panel = { title: "Access" }
  const foot = (disabled: boolean) => (
    <div className="flex flex-col gap-3">
      <Button className="w-full" disabled={disabled}>
        Save access
      </Button>
      <Text variant="quiet">Luísa sees the change the next time she opens Maré.</Text>
    </div>
  )
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkPerson />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
          <SkSection>
            <Skeleton className="h-14 w-full" />
          </SkSection>
          <SkSection>
            <SkLines rows={4} />
          </SkSection>
        </Body>
      ),
    }
  if (state === "empty")
    return {
      ...panel,
      children: <Nothing icon={<UsersIcon />} title="No one selected" line="Pick a person in the team list to set what they can see and do." />,
    }
  if (state === "error")
    return {
      ...panel,
      children: (
        <Failed title="Could not load Luísa's access" line="Nothing was changed. Access loads again once the connection is back." code="Request 5b20c7e9" />
      ),
    }
  const long = state === "scrolled"
  const saved = state === "saved"
  const locked = state === "readonly"
  return {
    ...panel,
    control: locked ? done : undefined,
    foot: saved ? <SavedFoot /> : locked ? undefined : foot(false),
    children: (
      <Body>
        {saved && <SavedLine line="Luísa is Head coach at Sagres." />}
        {locked && <ReadOnlyNote line="Admins are set by the owner. Ask Tomás Amaro to change this." />}
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>LB</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col gap-1">
            <Text variant="title">Luísa Brito</Text>
            <Text variant="quiet">luisa@mare.pt, since March</Text>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <RadioGroup aria-label="Role" defaultValue="head" readOnly={locked}>
            <RadioGroupCard value="instructor" title="Instructor" description="Their own lessons and students." />
            <RadioGroupCard value="head" title="Head coach" description="Everything at the schools below." />
            <RadioGroupCard value="admin" title="Admin" description="Every school, payouts and settings." />
          </RadioGroup>
          {saved && <Was>Instructor</Was>}
        </div>
        <Section title="Schools" end={<Text variant="small">1 of {schools.length}</Text>}>
          <ToggleGroup multiple variant="outline" size="sm" aria-label="Schools" defaultValue={["Sagres"]} disabled={locked} className="flex-wrap">
            {schools.map((school) => (
              <ToggleGroupItem key={school} value={school}>
                {school}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Section>
        <Section title="Can">
          <div className="flex flex-col gap-3">
            <SwitchField label="Edit and move lessons" on readOnly={locked} />
            <SwitchField label="Cancel lessons and refund" on={false} readOnly={locked} />
            <SwitchField label="See payouts" on={false} readOnly={locked} />
            <SwitchField label="Message students" on readOnly={locked} />
          </div>
        </Section>
        {long && (
          <Section title="Changes">
            <Timeline>
              <ol className="flex flex-col">
                <Entry mark={<Face initials="AV" />} time="12 Nov" dateTime="2026-11-12" title="Head coach, set by Ana Vieira" />
                <Entry mark={<Face initials="TA" />} time="3 Mar" dateTime="2026-03-03" title="Instructor, set by Tomás Amaro" />
                <Entry mark={<Face initials="TA" />} time="3 Mar" dateTime="2026-03-03" title="Invited by Tomás Amaro" />
              </ol>
            </Timeline>
          </Section>
        )}
      </Body>
    ),
  }
}

const week: { day: string; lessons: string[] }[] = [
  { day: "Mon", lessons: ["09:00 Beginner, 6"] },
  { day: "Tue", lessons: ["08:30 Improver, 4", "15:00 Private"] },
  { day: "Wed", lessons: ["09:00 Improver, 5"] },
  { day: "Thu", lessons: [] },
  { day: "Fri", lessons: ["10:30 Beginner, 8"] },
  { day: "Sat", lessons: ["09:00 Beginner, 8", "12:30 Beginner, 6"] },
  { day: "Sun", lessons: ["12:30 Beginner, 4"] },
]

// M Nested record: an instructor, opened from inside a booking.
function nestedRecord(state: PanelState, context: PanelContext): Panel {
  const panel = { title: "Miguel Costa" }
  const foot = (disabled: boolean) => (
    <WithHints>
      <Pair2>
        <Button variant="secondary" disabled={disabled}>
          Open schedule
        </Button>
        <Button disabled={disabled}>Message Miguel</Button>
      </Pair2>
    </WithHints>
  )
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <Skeleton className="h-3 w-48" />
          <SkName />
          <SkLines rows={7} />
          <SkSection>
            <SkLines rows={3} />
          </SkSection>
        </Body>
      ),
    }
  if (state === "empty")
    return {
      ...panel,
      children: <Nothing icon={<UserIcon />} title="No instructor selected" line="Pick an instructor to see their week, reviews and certificates." />,
    }
  if (state === "error")
    return {
      ...panel,
      children: <Failed title="Could not load Miguel Costa" line="The schedule service did not answer. The rest of Maré works." code="Request a41f9d02" />,
    }
  const long = state === "scrolled"
  const locked = state === "readonly"
  const back = (event: React.MouseEvent) => {
    event.preventDefault()
    context.open("a")
  }
  return {
    ...panel,
    control: locked ? done : undefined,
    foot: locked ? <Button variant="secondary">Message Ana</Button> : foot(false),
    children: (
      <Body>
        {locked && <ReadOnlyNote line="Miguel's week is set by the head office. Changes go through Ana Vieira." />}
        <div className="flex flex-col gap-3">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#" onClick={back}>
                  Ericeira
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#" onClick={back}>
                  Instructors
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Miguel Costa</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Text variant="quiet">Head coach, Ericeira</Text>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <Text variant="figure">9</Text>
            <Text>lessons this week, 41 students</Text>
          </div>
          <div className="flex flex-col gap-2">
            {week.map((day) => (
              <div key={day.day} className="flex items-start gap-3">
                <Text className="w-8 shrink-0">{day.day}</Text>
                {day.lessons.length ? (
                  <div className="flex min-w-0 flex-wrap gap-1.5">
                    {day.lessons.map((lesson) => (
                      <Badge key={lesson} variant="outline">
                        {lesson}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <Text variant="quiet">Day off</Text>
                )}
              </div>
            ))}
          </div>
        </div>
        <Section title="Reviews" end={<RatingDisplay value={5} />}>
          <div className="flex flex-col gap-4">
            <Quote line={quote} by="Marta Silva, Mon 30 Nov" />
            {long && (
              <>
                <Quote line={"“Patient with the nervous ones. Always checks the rip first.”"} by="Leonor Santos, Sat 28 Nov" />
                <Quote line={"“Booked again for the whole family.”"} by="Duarte Nunes, Sun 22 Nov" />
              </>
            )}
          </div>
        </Section>
        <Section title="Certified">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline">ISA Level 2</Badge>
            <Badge variant="outline">Lifeguard, to Mar 2027</Badge>
            <Badge variant="outline">First aid</Badge>
          </div>
        </Section>
      </Body>
    ),
  }
}

// N Cancel with hold: cancelling one booking, held to confirm.
function cancelBooking(state: PanelState): Panel {
  const panel = { title: "Cancel booking" }
  const foot = (disabled: boolean) => (
    <div className="flex flex-col gap-3">
      <Pair2>
        <Button variant="ghost" disabled={disabled}>
          Keep booking
        </Button>
        <HoldToConfirm tone="danger" aria-label="Hold to cancel the booking" doneLabel="Cancelled" disabled={disabled}>
          Hold to cancel
        </HoldToConfirm>
      </Pair2>
      <Text variant="quiet">This cannot be undone. Francisco can book again.</Text>
    </div>
  )
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <SkName />
          <SkSection>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          </SkSection>
          <SkFields rows={1} />
        </Body>
      ),
    }
  if (state === "empty")
    return { ...panel, children: <Nothing icon={<CalendarIcon />} title="No booking to cancel" line="Pick a booking in the table first." /> }
  const failed = state === "error"
  const long = state === "scrolled"
  const saved = state === "saved"
  return {
    ...panel,
    foot: saved ? <SavedFoot by="Cancelled by you at 06:21" undo={false} action="Close" /> : foot(false),
    children: (
      <Body>
        {failed && (
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertTitle>Not cancelled.</AlertTitle>
            <AlertDescription>The refund failed because the card has expired. Keep it as credit, or try again.</AlertDescription>
          </Alert>
        )}
        {saved && <SavedLine line="Cancelled. €120 goes back to Francisco's card in 3 to 5 days." />}
        <div className="flex flex-col gap-1">
          <Text variant="quiet">Wed 2 Dec, Private lesson, Nazaré</Text>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <Text variant="figure">14:00</Text>
            <Text variant="strong">Francisco Almeida</Text>
          </div>
        </div>
        <Text>Vasco Reis keeps the slot free for someone else.</Text>
        <Section title="Money back">
          <RadioGroup aria-label="Money back" defaultValue="refund">
            <RadioGroupCard value="refund" title="Refund €120 to the card" description="Back in 3 to 5 days" aria-invalid={failed || undefined} />
            <RadioGroupCard value="credit" title="Keep €120 as credit" description="For any lesson until June" />
            <RadioGroupCard value="none" title="No refund" description="Inside 24 hours of the lesson" />
          </RadioGroup>
        </Section>
        <FieldGroup className="gap-3">
          <TextField label="Reason, for Francisco" value="The swell at Nazaré is over 4 m on Wednesday. Too big for a first private lesson." />
          <SwitchField label="Email Francisco" on />
        </FieldGroup>
        {long && (
          <Section title="Booking">
            <DescriptionList layout="half">
              <Pair term="Instructor">Vasco Reis</Pair>
              <Pair term="Booked">Fri 27 Nov, by phone</Pair>
              <Pair term="Paid">€120, card ending 0417</Pair>
              <Pair term="Reference">
                <Text inline>
                  MR-2077
                </Text>
              </Pair>
            </DescriptionList>
          </Section>
        )}
      </Body>
    ),
  }
}

const panelKinds: PanelKind[] = [
  { value: "a", letter: "A", name: "Record details", step: { at: 1, of: 12, noun: "booking" }, saved: true, readonly: true, panel: recordDetails },
  { value: "b", letter: "B", name: "Person", step: { at: 12, of: 86, noun: "student" }, saved: true, readonly: true, panel: person },
  { value: "c", letter: "C", name: "Activity timeline", panel: activity },
  { value: "d", letter: "D", name: "Comments", panel: comments },
  { value: "e", letter: "E", name: "Edit form", saved: true, readonly: true, panel: editForm },
  { value: "f", letter: "F", name: "Filters", panel: filters },
  { value: "g", letter: "G", name: "Inspector", step: { at: 4, of: 9, noun: "slot" }, saved: true, readonly: true, panel: inspector },
  { value: "h", letter: "H", name: "File preview", width: 560, step: { at: 1, of: 3, noun: "page" }, panel: filePreview },
  { value: "i", letter: "I", name: "Multi-select", saved: true, panel: multiSelect },
  { value: "j", letter: "J", name: "Analytics", width: 480, panel: analytics },
  { value: "k", letter: "K", name: "Logs", panel: logs },
  { value: "l", letter: "L", name: "Access and roles", step: { at: 6, of: 8, noun: "team member" }, saved: true, readonly: true, panel: access },
  { value: "m", letter: "M", name: "Nested record", readonly: true, panel: nestedRecord },
  { value: "n", letter: "N", name: "Cancel with hold", saved: true, panel: cancelBooking },
]

// A kind's panel in a state, as the aside takes it: its width, its stepper
// (named for what it steps through; at either end that way has no handler),
// Close; a state the kind does not have says so in its body.
function panelFor(kind: PanelKind, state: PanelState, context: PanelContext = resting): Panel {
  const unused = (state === "saved" && !kind.saved) || (state === "readonly" && !kind.readonly)
  const base = kind.panel(unused ? "default" : state, context)
  const { step } = kind
  const at = step ? Math.min(step.of, Math.max(1, step.at + context.step)) : 0
  return {
    ...base,
    width: kind.width,
    closable: true,
    stepper: step && {
      label: `${at} of ${step.of}`,
      previousLabel: `Previous ${step.noun}`,
      nextLabel: `Next ${step.noun}`,
      onPrevious: at > 1 ? () => context.move(-1) : undefined,
      onNext: at < step.of ? () => context.move(1) : undefined,
    },
    ...(unused && { foot: undefined, children: <Text variant="quiet">Not used for this kind.</Text> }),
  }
}

// The table beside the panel: twelve Maré bookings, Marta Silva's selected.
type Status = "Confirmed" | "Pending" | "Cancelled"

const tones: Record<Status, "success" | "warning" | "destructive"> = {
  Confirmed: "success",
  Pending: "warning",
  Cancelled: "destructive",
}

const bookings: { student: string; status: Status; instructor: string; level: string; date: string; price: string }[] = [
  { student: "Marta Silva", status: "Confirmed", instructor: "Miguel Costa", level: "Beginner", date: "Mon 30 Nov, 09:00", price: "€45.00" },
  { student: "Duarte Pereira", status: "Pending", instructor: "Pedro Matos", level: "Improver", date: "Mon 30 Nov, 11:30", price: "€55.00" },
  { student: "Leonor Santos", status: "Confirmed", instructor: "Ana Vieira", level: "Private", date: "Tue 1 Dec, 08:30", price: "€90.00" },
  { student: "Gonçalo Martins", status: "Cancelled", instructor: "João Freitas", level: "Beginner", date: "Tue 1 Dec, 10:00", price: "€45.00" },
  { student: "Carolina Rocha", status: "Confirmed", instructor: "Miguel Costa", level: "Improver", date: "Wed 2 Dec, 09:00", price: "€55.00" },
  { student: "Francisco Almeida", status: "Confirmed", instructor: "Vasco Reis", level: "Private", date: "Wed 2 Dec, 14:00", price: "€120.00" },
  { student: "Sofia Nunes", status: "Pending", instructor: "Luísa Brito", level: "Beginner", date: "Thu 3 Dec, 09:30", price: "€45.00" },
  { student: "Henrique Gomes", status: "Confirmed", instructor: "João Freitas", level: "Improver", date: "Thu 3 Dec, 16:00", price: "€55.00" },
  { student: "Matilde Teixeira", status: "Confirmed", instructor: "Pedro Matos", level: "Beginner", date: "Fri 4 Dec, 10:30", price: "€45.00" },
  { student: "Rodrigo Pinto", status: "Cancelled", instructor: "Miguel Costa", level: "Private", date: "Fri 4 Dec, 15:00", price: "€90.00" },
  { student: "Mariana Cardoso", status: "Confirmed", instructor: "Ana Vieira", level: "Improver", date: "Sat 5 Dec, 09:00", price: "€55.00" },
  { student: "Afonso Moreira", status: "Confirmed", instructor: "Luísa Brito", level: "Improver", date: "Sat 5 Dec, 11:00", price: "€55.00" },
]

// Each row's icon, for the folded sidebar.
const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Schools: SchoolIcon,
  Instructors: UsersIcon,
  Students: CircleUserIcon,
  Lessons: SurfboardIcon,
  Payouts: WalletIcon,
  Reviews: StarIcon,
  Messages: MessagesIcon,
  Reports: BarChartIcon,
}

const nav = ["Overview", "Bookings", "Calendar", "Students", "Instructors", "Payouts", "Reports"].map((label) => ({
  label,
  icon: stripIcons[label],
  count: label === "Bookings" ? "104" : undefined,
  active: label === "Bookings",
}))

const kindItems = panelKinds.map((kind) => ({ value: kind.value, label: `${kind.letter} ${kind.name}` }))
const stateItems = panelStates.map((state) => ({ value: state.value, label: state.label }))

// Where ↑ and ↓ belong to the control itself (a field, a list, a group, the edge).
const ownArrows =
  "input, textarea, select, [contenteditable], [role=combobox], [role=listbox], [role=radiogroup], [role=slider], [role=separator], [role=menu], [role=menubar], [role=tablist], [role=toolbar], [data-slot=toggle-group], [data-slot=segmented-control]"

function RightPanelsBlock() {
  const [kind, setKind] = React.useState("a")
  const [state, setState] = React.useState<PanelState>("default")
  const [row, setRow] = React.useState(0)
  const [asideOpen, setAsideOpen] = React.useState(true)

  // Each other kind's stepper keeps its own place, away from its first.
  const [places, setPlaces] = React.useState<Record<string, number>>({})
  const root = React.useRef<HTMLDivElement>(null)
  const current = panelKinds.find((each) => each.value === kind) ?? panelKinds[0]

  const move = React.useCallback((by: number) => setRow((at) => Math.min(bookings.length - 1, Math.max(0, at + by))), [])
  // Record details steps through the table's rows; the others through their own.
  const followsTable = current.value === "a"
  const place = followsTable ? row : (places[current.value] ?? 0)
  const step = (by: number) => {
    if (followsTable) return move(by)
    const first = current.step?.at ?? 1
    const of = current.step?.of ?? 1
    setPlaces((all) => ({ ...all, [current.value]: Math.min(of - first, Math.max(1 - first, place + by)) }))
  }
  const context: PanelContext = { step: place, move: step, open: setKind }

  // Scrolled moves the aside's own body down, so its head shows the rule.
  React.useEffect(() => {
    const body = root.current?.querySelector<HTMLElement>('[data-slot="app-shell-aside"] [data-slot="scroll-progress-viewport"]')
    if (body) body.scrollTop = state === "scrolled" ? scrolledOffset : 0
  }, [kind, state, asideOpen])

  // A row that had focus hands it to the newly selected row.
  React.useEffect(() => {
    const active = document.activeElement
    if (!(active instanceof HTMLTableRowElement) || !root.current?.contains(active)) return
    root.current.querySelector<HTMLElement>(`[data-booking="${row}"]`)?.focus({ preventScroll: true })
  }, [row])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target
    if (event.defaultPrevented || !(target instanceof Element) || !root.current?.contains(target)) return
    if (event.key === "Escape" && asideOpen) {
      event.preventDefault()
      setAsideOpen(false)
    } else if ((event.key === "ArrowUp" || event.key === "ArrowDown") && !target.closest(ownArrows)) {
      event.preventDefault()
      move(event.key === "ArrowUp" ? -1 : 1)
    }
  }

  return (
    <div ref={root} className="flex h-full flex-col" onKeyDown={onKeyDown}>
      <div className="flex shrink-0 flex-wrap items-center gap-2 px-3 pt-3">
        <Select items={kindItems} value={kind} onValueChange={(value) => value && setKind(value)}>
          <SelectTrigger size="sm" aria-label="Panel">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {kindItems.map((each) => (
              <SelectItem key={each.value} value={each.value}>
                {each.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          items={stateItems}
          value={state}
          onValueChange={(value) => {
            const next = panelStates.find((each) => each.value === value)
            if (next) setState(next.value)
          }}
        >
          <SelectTrigger size="sm" aria-label="Panel state">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {stateItems.map((each) => (
              <SelectItem key={each.value} value={each.value}>
                {each.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-h-0 flex-1">
        <AppShell
          id="mare-right-panels"
          contentAlign="top"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={nav}
          settings={{ label: "Settings", icon: SettingsIcon }}
          breadcrumb={
            <Breadcrumb>
              <BreadcrumbList>
                {/* A section with no views: its name alone, no "/" after it. */}
                <BreadcrumbItem className="min-w-0" aria-current="page">
                  <span className="truncate">Bookings</span>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          }
          header={
            <PageHeader look="toprow">
              <PageHeaderActions primary={{ label: "New booking", onClick: () => {} }} />
            </PageHeader>
          }
          aside={panelFor(current, state, context)}
          asideOpen={asideOpen}
          onAsideOpenChange={setAsideOpen}
        >
          <Table bordered>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Instructor</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking, index) => (
                <TableRow
                  key={booking.student}
                  data-booking={index}
                  data-state={index === row ? "selected" : undefined}
                  aria-selected={index === row ? true : undefined}
                  tabIndex={index === row ? 0 : -1}
                  onClick={() => setRow(index)}
                >
                  <TableCell emphasis="strong">{booking.student}</TableCell>
                  <TableCell>
                    <Badge look="status" tone={tones[booking.status]}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell emphasis="muted">{booking.instructor}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{booking.level}</Badge>
                  </TableCell>
                  <TableCell numeric>{booking.date}</TableCell>
                  <TableCell numeric className="text-right">
                    {booking.price}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </AppShell>
      </div>
    </div>
  )
}

export { RightPanelsBlock, panelFor, panelKinds, panelStates, scrolledOffset }
export type { Panel, PanelKind, PanelState }

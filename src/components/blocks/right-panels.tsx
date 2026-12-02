"use client"

import * as React from "react"
import { Bar, BarChart, XAxis } from "recharts"

import {
  ArrowUpRightIcon,
  AsteriskIcon,
  BarChartIcon,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  CloseIcon,
  CopyIcon,
  CreditCardIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileTextIcon,
  HistoryIcon,
  InboxIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  MessageIcon,
  MoreHorizontalIcon,
  PaperclipIcon,
  PencilIcon,
  RefreshCwIcon,
  TagIcon,
  TerminalIcon,
  TrashIcon,
  TriangleAlertIcon,
  UserIcon,
} from "@/components/icons"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AppShell, type AppShellAside } from "@/components/ui/app-shell"
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbLink, BreadcrumbList, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
import { CopyButton } from "@/components/ui/copy-button"
import { DatePicker } from "@/components/ui/date-picker"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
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
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Link } from "@/components/ui/link"
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/ui/message"
import { Meter } from "@/components/ui/meter"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { PromptBox } from "@/components/ui/prompt-box"
import { RangeSlider } from "@/components/ui/range-slider"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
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
// what the aside shows: eleven kinds of content (A Record details to K
// Logs) in five states each (Default, Loading, Empty, Error, Scrolled).
// Every panel is data plus pieces, as { title, control, children, foot },
// the shape App Shell's aside takes. Scrolled is the long content, scrolled
// down by a set offset, so the head shows its rule. The review page
// (/blocks/right-panels/all) shows all 55 side by side.

type PanelState = "default" | "loading" | "empty" | "error" | "scrolled"

type Panel = AppShellAside

type PanelKind = { value: string; letter: string; name: string; panel: (state: PanelState) => Panel }

const panelStates: { value: PanelState; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "loading", label: "Loading" },
  { value: "empty", label: "Empty" },
  { value: "error", label: "Error" },
  { value: "scrolled", label: "Scrolled" },
]

// How far Scrolled moves the aside's body down (the browser stops at the end).
const scrolledOffset = 360

// Local looks no piece has: each is a Gap in docs/briefs/REPORT-batch35.md,
// allowlisted in scripts/check-rules.mjs, made of the theme's own text
// classes and the Popover's paper classes.
function Name({ children }: { children: React.ReactNode }) {
  return <span className="text-base font-medium">{children}</span>
}

function Mono({ children }: { children: React.ReactNode }) {
  return <span className="font-mono">{children}</span>
}

function Ink({ tone, children }: { tone: "success" | "warning" | "destructive" | "cobalt"; children: React.ReactNode }) {
  return <span className={tone === "success" ? "text-success-ink" : tone === "warning" ? "text-warning-ink" : tone === "destructive" ? "text-destructive-ink" : "text-cobalt"}>{children}</span>
}

function Paper({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-3 rounded-xl border border-popover-border bg-popover p-5 text-popover-foreground shadow-paper">{children}</div>
}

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
      <DescriptionDetails numeric={numeric}>{children}</DescriptionDetails>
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
      <Mono>{children}</Mono>
    </Text>
  )
}

function Nothing({ icon, title, line, action }: { icon: React.ReactNode; title: string; line: string; action?: React.ReactNode }) {
  return (
    <Empty look="box" className="py-10">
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
    <ErrorState look="box" className="py-10">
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
          <Skeleton className="size-8 shrink-0" />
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

// A Record details: one booking.
function recordDetails(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <Pair2>
      <Button variant="secondary" disabled={disabled}>
        Message
      </Button>
      <Button disabled={disabled}>Check in</Button>
    </Pair2>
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
        <Failed title="Could not load BK-20931" line="The booking service did not answer in time. Nothing was changed." code="Request 7f3a92c1" />
      ),
    }
  const long = state === "scrolled"
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Name>Marta Silva</Name>
            <Badge look="status" tone="success">
              Confirmed
            </Badge>
          </div>
          <Count>BK-20931</Count>
        </div>
        <DescriptionList layout="columns" className="grid-cols-2">
          <Pair term="Lesson">Group, Beginner</Pair>
          <Pair term="Date" numeric>
            Mon 30 Nov, 09:00
          </Pair>
          <Pair term="Duration">2 hours</Pair>
          <Pair term="Instructor">
            <Person initials="MC" name="Miguel Costa" />
          </Pair>
          <Pair term="Beach">Ribeira d&apos;Ilhas</Pair>
          <Pair term="Board">8&apos;0 foam, number 14</Pair>
        </DescriptionList>
        <Section
          title="Payment"
          end={
            <Badge look="status" tone="success">
              Paid
            </Badge>
          }
        >
          <DescriptionList layout="columns" className="grid-cols-2">
            <Pair term="Price" numeric>
              €45.00
            </Pair>
            <Pair term="Method">
              <CreditCardIcon />
              Visa ending 4242
            </Pair>
            <Pair term="Receipt">
              <Link href="#" external>
                <Mono>RC-4421</Mono>
              </Link>
            </Pair>
          </DescriptionList>
        </Section>
        <Section title="Note from Marta">
          <Text>First lesson. Can swim, gets nervous in big waves, would like the inside group.</Text>
        </Section>
        {long && (
          <>
            <Section title="History" end={<Text variant="small">3 events</Text>}>
              <DescriptionList layout="columns" className="grid-cols-2">
                <Pair term="30 Nov">Checked in by Inês Carvalho</Pair>
                <Pair term="28 Nov">Paid by card, €45.00</Pair>
                <Pair term="27 Nov">Booked online</Pair>
              </DescriptionList>
            </Section>
            <Section title="Waiver">
              <div className="flex flex-col gap-3">
                <DescriptionList layout="columns" className="grid-cols-2">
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

function Waiver() {
  return (
    <Attachment size="sm" className="w-full min-w-0">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>waiver-marta-silva.pdf</AttachmentTitle>
        <AttachmentDescription>184 KB</AttachmentDescription>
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
    <Pair2>
      <Button variant="secondary" disabled={disabled}>
        <MessageIcon data-icon="inline-start" />
        Message
      </Button>
      <Button disabled={disabled}>New booking</Button>
    </Pair2>
  )
  const panel = { title: "Student", control: <Pick label="Student view" values={["Overview", "Lessons", "Notes"]} value="Overview" /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0" />
            <SkName />
          </div>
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
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>MS</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <Name>Marta Silva</Name>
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
          <DescriptionList layout="columns" className="grid-cols-2">
            <Pair term="Phone">
              <Mono>+351 912 448 031</Mono>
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
  const panel = { title: "Activity", control: <Pick label="Activity shown" values={["All", "Changes", "Payments"]} value="All" /> }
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
          <Entry mark={<Face initials="AV" />} time="10:12" dateTime="2026-11-30T10:12" title={<><strong>Ana Vieira</strong> changed the instructor</>}>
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
          <Entry mark={<StatusDot tone="success" />} time="09:58" dateTime="2026-11-30T09:58" title={<><strong>Marta Silva</strong> paid €45.00 by card</>} />
          <Entry mark={<Face initials="IC" />} time="09:41" dateTime="2026-11-30T09:41" title={<><strong>Inês Carvalho</strong> checked Marta in at the beach</>} />
        </TimelineGroup>
        <TimelineGroup label="Yesterday">
          {long && (
            <Entry mark={<Face initials="TA" />} time="18:30" dateTime="2026-11-29T18:30" title={<><strong>Tomás Amaro</strong> added a note for the instructor</>}>
              <Text>&ldquo;Nervous in big waves, keep her on the inside.&rdquo;</Text>
            </Entry>
          )}
          <Entry mark={<StatusDot tone="neutral" />} time="18:23" dateTime="2026-11-29T18:23" title="Reminder sent by email to Marta" />
          <Entry mark={<Face initials="MS" />} time="18:22" dateTime="2026-11-29T18:22" title={<><strong>Marta Silva</strong> booked Group, Beginner</>}>
            <Text variant="small">From the website, on a phone</Text>
          </Entry>
          {long && (
            <Entry mark={<Face initials="MS" />} time="14:02" dateTime="2026-11-29T14:02" title={<>Waiver signed by <strong>Marta Silva</strong></>}>
              <Waiver />
            </Entry>
          )}
        </TimelineGroup>
        {long && (
          <TimelineGroup label="Fri 27 Nov">
            <Entry mark={<Face initials="MS" />} time="21:10" dateTime="2026-11-27T21:10" title={<><strong>Marta Silva</strong> created an account</>} />
            <Entry mark={<Face initials="MS" />} time="20:54" dateTime="2026-11-27T20:54" title={<><strong>Marta Silva</strong> asked about a beginner lesson</>}>
              <Text variant="small">By WhatsApp</Text>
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
      <MessageAvatar>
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
          Marta asked for the inside group. <Ink tone="cobalt">@Miguel</Ink> can she stay near the channel for the first hour?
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
}: {
  label: string
  value: string
  values: string[]
  error?: string
}) {
  const id = React.useId()
  const items = values.map((each) => ({ value: each, label: each }))
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select items={items} defaultValue={value}>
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
      {error && <FieldError>{error}</FieldError>}
    </Field>
  )
}

function InputField({ label, value }: { label: string; value: string }) {
  const id = React.useId()
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} defaultValue={value} />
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

function NoteField() {
  const id = React.useId()
  return (
    <Field>
      <FieldLabel htmlFor={id}>Note for the instructor</FieldLabel>
      <Textarea id={id} defaultValue="First lesson. Can swim, gets nervous in big waves." />
      <FieldDescription>Shown to the instructor on the day.</FieldDescription>
    </Field>
  )
}

function SwitchField({ label, line, on }: { label: string; line?: string; on: boolean }) {
  const id = React.useId()
  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        {line && <FieldDescription>{line}</FieldDescription>}
      </FieldContent>
      <Switch id={id} defaultChecked={on} />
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
  const panel = { title: "Edit booking", control: <IconAction label="Close" icon={<CloseIcon />} /> }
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
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        {failed && (
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertTitle>Not saved.</AlertTitle>
            <AlertDescription>Ana Vieira already teaches at 09:00 on Mon 30 Nov. Pick another time or instructor.</AlertDescription>
          </Alert>
        )}
        <FieldGroup className="gap-3">
          <InputField label="Student" value="Marta Silva" />
          <SelectField label="Lesson" value="Group, Beginner" values={["Group, Beginner", "Group, Improver", "Private"]} />
        </FieldGroup>
        <FieldGroup className="gap-3">
          <DateField label="Date" value={new Date(2026, 10, 30)} />
          <div className="grid grid-cols-2 gap-3">
            <SelectField label="Time" value="09:00" values={["09:00", "10:30", "12:30"]} error={failed ? "Taken at 09:00" : undefined} />
            <SelectField label="Length" value="2 hours" values={["2 hours"]} />
          </div>
        </FieldGroup>
        <FieldGroup className="gap-3">
          <SelectField
            label="Instructor"
            value="Ana Vieira"
            values={instructors}
            error={failed ? "Teaches Group, Improver at 09:00." : undefined}
          />
          <SelectField label="Board" value="8'0 foam" values={["8'0 foam"]} />
        </FieldGroup>
        <FieldGroup className="gap-3">
          <NoteField />
        </FieldGroup>
        {long && (
          <FieldGroup className="gap-3">
            <InputField label="Price" value="€45.00" />
            <SelectField label="Paid by" value="Card" values={["Card"]} />
          </FieldGroup>
        )}
        <FieldGroup className="gap-3">
          <SwitchField label="Send a confirmation" line="By email, once saved" on />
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
          <Alert>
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
          <ToggleGroup multiple variant="outline" size="sm" aria-label="Level" defaultValue={["beginner"]}>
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
          <RangeSlider aria-label="Price" min={0} max={150} defaultValue={[30, 90]} format={(value) => `€${value}`} showValue={false} />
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
function inspector(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <Pair2>
      <Button variant="secondary" disabled={disabled}>
        <CopyIcon data-icon="inline-start" />
        Duplicate
      </Button>
      <Button disabled={disabled}>Edit slot</Button>
    </Pair2>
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
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <div className="flex flex-col gap-1">
          <Name>Sat 5 Dec, 10:30</Name>
          <Text>Group lesson, Improver, 2 hours</Text>
        </div>
        <Section title="Capacity" end={<Count>6 of 8</Count>}>
          <div className="flex flex-col gap-2">
            <Meter aria-label="Places taken" value={6} max={8} valueText="6 of 8" />
            <Text variant="small">2 places left, 1 on the wait list</Text>
          </div>
        </Section>
        <Section title="Properties">
          <DescriptionList layout="columns" className="grid-cols-2">
            <Pair term="ID">
              <Mono>slot_7f3a92</Mono>
              <CopyButton value="slot_7f3a92" label="Copy ID" size="icon-xs" />
            </Pair>
            <Pair term="Created">
              <Mono>28 Nov 2026, 14:02</Mono>
            </Pair>
            <Pair term="Updated">
              <Mono>2 Dec 2026, 06:10</Mono>
            </Pair>
            <Pair term="Source">
              <RefreshCwIcon />
              Calendar sync
            </Pair>
            <Pair term="Beach">Ribeira d&apos;Ilhas</Pair>
            <Pair term="Instructor">
              <Person initials="AV" name="Ana Vieira" />
            </Pair>
          </DescriptionList>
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

// H File preview: the signed waiver.
function filePreview(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <Pair2>
      <Button variant="secondary" disabled={disabled}>
        <LinkIcon data-icon="inline-start" />
        Copy link
      </Button>
      <Button disabled={disabled}>Download</Button>
    </Pair2>
  )
  const panel = { title: "Waiver", control: <IconAction label="Open in a new tab" icon={<ExternalLinkIcon />} /> }
  if (state === "loading")
    return {
      ...panel,
      foot: foot(true),
      children: (
        <Body>
          <Skeleton className="h-96 w-full" />
          <SkPairs rows={4} />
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
  const long = state === "scrolled"
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <div className="flex flex-col gap-2">
          <Paper>
            <div className="flex flex-col gap-1">
              <Text variant="small">Maré Surf School</Text>
              <Text variant="strong">Liability waiver and photo consent</Text>
            </div>
            <div className="flex flex-col gap-2 py-2">
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-5/6" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-2/3" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-1/2" />
            </div>
            <div className="flex flex-col gap-1 pt-4">
              <Text variant="strong">Marta Silva</Text>
              <Separator />
              <Text variant="small">
                <Mono>Signed digitally, 28 Nov 2026</Mono>
              </Text>
            </div>
          </Paper>
          <div className="flex items-center justify-between">
            <Text variant="small">Page 1 of 2</Text>
            <Button variant="ghost" size="icon-sm" aria-label="Next page">
              <ChevronRightIcon />
            </Button>
          </div>
        </div>
        <DescriptionList layout="columns" className="grid-cols-2">
          <Pair term="File">
            <Mono>waiver-marta-silva.pdf</Mono>
          </Pair>
          <Pair term="Size">184 KB, 2 pages</Pair>
          <Pair term="Signed">
            <Mono>28 Nov 2026, 14:02</Mono>
          </Pair>
          <Pair term="By">
            <Person initials="MS" name="Marta Silva" />
          </Pair>
        </DescriptionList>
        {long && (
          <Section title="Versions">
            <ItemGroup className="-mx-3">
              <Lesson title="Version 2, signed" line="28 Nov, 14:02, by Marta Silva" end={<Badge variant="secondary">Current</Badge>} />
              <Item size="sm">
                <ItemContent>
                  <ItemTitle>Version 1, sent</ItemTitle>
                  <ItemDescription>27 Nov, 21:15, by email</ItemDescription>
                </ItemContent>
              </Item>
            </ItemGroup>
          </Section>
        )}
      </Body>
    ),
  }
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
  return {
    ...panel,
    foot: foot(false),
    children: (
      <Body>
        <ItemGroup className="-mx-3">
          <Picked
            name="Marta Silva"
            line="Sat 5 Dec, 10:30, Group"
            end={
              <Badge look="status" tone="success">
                Confirmed
              </Badge>
            }
          />
          <Picked
            name="Leonor Santos"
            line="Sat 5 Dec, 10:30, Group"
            end={
              <Badge look="status" tone="warning">
                Pending
              </Badge>
            }
          />
          <Picked
            name="Duarte Nunes"
            line="Sat 5 Dec, 12:30, Private"
            end={
              <Badge look="status" tone="success">
                Confirmed
              </Badge>
            }
          />
        </ItemGroup>
        <Section title="Together">
          <DescriptionList layout="columns" className="grid-cols-2">
            <Pair term="Total" numeric>
              €135.00
            </Pair>
            <Pair term="Paid">2 of 3</Pair>
            <Pair term="Instructors">Ana Vieira, Miguel Costa</Pair>
            <Pair term="Day">Sat 5 Dec</Pair>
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
            <Item size="sm" render={<button type="button" />}>
              <ItemMedia variant="icon">
                <Ink tone="destructive">
                  <TrashIcon />
                </Ink>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>
                  <Ink tone="destructive">Cancel 3 bookings</Ink>
                </ItemTitle>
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
const revenueData = november.map((amount, index) =>
  index + 1 === highlighted ? { day: index + 1, revenue: 0, highlight: amount } : { day: index + 1, revenue: amount, highlight: 0 }
)
const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--quiet-foreground)" },
  highlight: { label: "Sat 28 Nov", color: "var(--primary)" },
} satisfies ChartConfig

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
            <Text>
              <Ink tone="success">+8% on October</Ink>
            </Text>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Text variant="small">Sat 28 Nov, €890</Text>
          <ChartContainer config={revenueConfig} className="h-32 w-full">
            <BarChart accessibilityLayer data={revenueData} margin={{ left: 20, right: 20 }}>
              <XAxis dataKey="day" ticks={[1, 15, 30]} interval={0} tickLine={false} axisLine={false} tickFormatter={(day: number) => `${day} Nov`} />
              <Bar dataKey="revenue" stackId="day" fill="var(--color-revenue)" isAnimationActive={false} />
              <Bar dataKey="highlight" stackId="day" fill="var(--color-highlight)" isAnimationActive={false} />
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
  { time: "06:20:57", level: "WARN", source: "mail", message: "Reminder for BK-20934 not sent: no email on file" },
  { time: "06:20:41", level: "ERROR", source: "pay", message: "Card declined for BK-20934" },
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
  "booking": "BK-20934",
  "amount": 4500,
  "attempt": 2
}`

function LogLine({ time, level, source, message }: { time: string; level: LogLevel; source: string; message: string }) {
  return (
    <Text variant="small" className="flex flex-wrap gap-x-2">
      <Mono>{time}</Mono>
      <Mono>{level === "INFO" ? level : <Ink tone={level === "WARN" ? "warning" : "destructive"}>{level}</Ink>}</Mono>
      <Mono>{source}</Mono>
      <Mono>{message}</Mono>
    </Text>
  )
}

// K Logs: what the booking service is doing.
function logs(state: PanelState): Panel {
  const foot = (disabled: boolean) => (
    <div className="flex items-center justify-between gap-3">
      <Text variant="small">Streaming, 1,284 lines today</Text>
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

const panelKinds: PanelKind[] = [
  { value: "a", letter: "A", name: "Record details", panel: recordDetails },
  { value: "b", letter: "B", name: "Person", panel: person },
  { value: "c", letter: "C", name: "Activity timeline", panel: activity },
  { value: "d", letter: "D", name: "Comments", panel: comments },
  { value: "e", letter: "E", name: "Edit form", panel: editForm },
  { value: "f", letter: "F", name: "Filters", panel: filters },
  { value: "g", letter: "G", name: "Inspector", panel: inspector },
  { value: "h", letter: "H", name: "File preview", panel: filePreview },
  { value: "i", letter: "I", name: "Multi-select", panel: multiSelect },
  { value: "j", letter: "J", name: "Analytics", panel: analytics },
  { value: "k", letter: "K", name: "Logs", panel: logs },
]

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

const nav = ["Overview", "Bookings", "Calendar", "Students", "Instructors", "Payouts", "Reports"].map((label) => ({
  label,
  count: label === "Bookings" ? "104" : undefined,
  active: label === "Bookings",
}))

const kindItems = panelKinds.map((kind) => ({ value: kind.value, label: `${kind.letter} ${kind.name}` }))

function RightPanelsBlock() {
  const [kind, setKind] = React.useState("a")
  const [state, setState] = React.useState<PanelState>("default")
  const root = React.useRef<HTMLDivElement>(null)
  const current = panelKinds.find((each) => each.value === kind) ?? panelKinds[0]

  // Scrolled moves the aside's own body down, so its head shows the rule.
  React.useEffect(() => {
    const body = root.current?.querySelector<HTMLElement>('[data-slot="app-shell-aside"] [data-slot="scroll-progress-viewport"]')
    if (body) body.scrollTop = state === "scrolled" ? scrolledOffset : 0
  }, [kind, state])

  return (
    <div ref={root} className="flex h-full flex-col">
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
        <SegmentedControl
          size="sm"
          aria-label="Panel state"
          value={state}
          onValueChange={(value) => {
            const next = panelStates.find((each) => each.value === value)
            if (next) setState(next.value)
          }}
        >
          {panelStates.map((each) => (
            <SegmentedControlItem key={each.value} value={each.value}>
              {each.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className="min-h-0 flex-1">
        <AppShell
          id="mare-right-panels"
          contentAlign="top"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={nav}
          settings={{ label: "Settings" }}
          header={
            <PageHeader look="toprow">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbSection>
                    <BreadcrumbLink href="#">Bookings</BreadcrumbLink>
                  </BreadcrumbSection>
                </BreadcrumbList>
              </Breadcrumb>
              <SearchInput aria-label="Search bookings" placeholder="Search" />
              <PageHeaderActions primary={{ label: "New booking", onClick: () => {} }} />
            </PageHeader>
          }
          aside={current.panel(state)}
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
              {bookings.map((booking) => (
                <TableRow
                  key={booking.student}
                  data-state={booking.student === "Marta Silva" ? "selected" : undefined}
                  aria-selected={booking.student === "Marta Silva" ? true : undefined}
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

export { RightPanelsBlock, panelKinds, panelStates, scrolledOffset }
export type { Panel, PanelKind, PanelState }

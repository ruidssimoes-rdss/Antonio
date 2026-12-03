"use client"

import * as React from "react"
import { cn } from "cn"

import {
  ArrowUpIcon,
  ExternalLinkIcon,
  AsteriskIcon,
  BarChartIcon,
  BookOpenIcon,
  CalendarIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  LogOutIcon,
  MoonIcon,
  PlayIcon,
  PlusIcon,
  SchoolIcon,
  SettingsIcon,
  SunIcon,
  SurfboardIcon,
  TrashIcon,
  UploadIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  WavesIcon,
} from "@/components/icons"
import { AppShell, type AppShellLabels, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbPage, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DocumentViewer } from "@/components/ui/document-viewer"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { NavItem, NavList } from "@/components/ui/nav-item"
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { useStageTheme } from "@/components/ui/stage-theme"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"
import { Text } from "@/components/ui/text"

import { Row } from "./row"
import { ScanPage } from "./scan-page"

const sections = [
  { label: "Overview", icon: HomeIcon, line: "Today across the seven schools." },
  { label: "Bookings", icon: CalendarIcon, line: "Lessons booked for this week.", count: "104" },
  { label: "Schools", icon: SchoolIcon, line: "Seven schools from Ericeira to Sagres." },
  { label: "Instructors", icon: UsersIcon, line: "Twenty two instructors on the rota." },
  { label: "Payouts", icon: WalletIcon, line: "Paid to schools every Friday." },
]

const bookings = [
  { id: "MR-2041", student: "Marta Silva", school: "Ericeira", lesson: "Beginner", when: "Mon 30 Nov, 09:00", instructor: "Miguel Costa" },
  { id: "MR-2043", student: "Leonor Santos", school: "Costa da Caparica", lesson: "Private", when: "Tue 1 Dec, 08:30", instructor: "Ana Vieira" },
  { id: "MR-2054", student: "Tomás Amaro", school: "Ericeira", lesson: "Beginner", when: "Sun 6 Dec, 12:30", instructor: "Miguel Costa" },
]

const account = {
  name: "António Ferreira",
  detail: "Head of Product",
  initials: "AF",
  menu: (
    <>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <UserIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <LogOutIcon />
        Sign out
      </DropdownMenuItem>
    </>
  ),
}

// The top row's switcher: the page's views.
const views = [
  { value: "overview", label: "Overview" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
]

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

// Strip, the default: the Maré admin in a 560 tall box (1440 by 900 at the
// stage's wide width). The nav switches the page, the top row's switcher its
// view, Search opens Command, a booking opens the right panel.
function StripDemo() {
  const [current, setCurrent] = React.useState("Bookings")
  const [view, setView] = React.useState("overview")
  const [picked, setPicked] = React.useState<string | null>(null)
  const booking = bookings.find((each) => each.id === picked)
  const row = (label: string): AppShellNavItem => ({
    label,
    count: label === "Bookings" ? "104" : undefined,
    active: label === current,
    onSelect: () => {
      setCurrent(label)
      setPicked(null)
    },
  })

  return (
    <Row label="Strip: sidebar on the page, one panel">
      <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border md:in-data-[stage-width=wide]:h-225 md:in-data-[stage-width=wide]:w-360">
        <AppShell
          id="mare-strip-demo"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={stripNav.map(row)}
          settings={row("Settings")}
          header={
            <PageHeader look="toprow">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbSection>{current}</BreadcrumbSection>
                  <BreadcrumbSwitcher label={views.find((each) => each.value === view)?.label} aria-label={`${current} view`}>
                    <DropdownMenuRadioGroup value={view} onValueChange={(value) => setView(String(value))}>
                      {views.map((each) => (
                        <DropdownMenuRadioItem key={each.value} value={each.value} closeOnClick>
                          {each.label}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </BreadcrumbSwitcher>
                </BreadcrumbList>
              </Breadcrumb>
              <PageHeaderActions primary={{ label: "New booking" }} />
            </PageHeader>
          }
          panel={
            booking && {
              open: true,
              onOpenChange: (open) => !open && setPicked(null),
              title: booking.student,
              description: booking.id,
              children: (
                <DescriptionList>
                  <DescriptionItem>
                    <DescriptionTerm>School</DescriptionTerm>
                    <DescriptionDetails>{booking.school}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>When</DescriptionTerm>
                    <DescriptionDetails>{booking.when}</DescriptionDetails>
                  </DescriptionItem>
                </DescriptionList>
              ),
            }
          }
        >
          {current === "Bookings" ? (
            <NavList aria-label="Bookings this week">
              {bookings.map((each) => (
                <NavItem
                  key={each.id}
                  render={<button type="button" />}
                  active={each.id === picked}
                  onClick={() => setPicked(each.id)}
                  className="h-auto min-h-7 py-1.5 text-left"
                >
                  <span className="min-w-0">{each.student}</span>
                  <span className="ml-auto shrink-0 text-muted-foreground">{each.when}</span>
                </NavItem>
              ))}
            </NavList>
          ) : (
            <p className="text-sm text-muted-foreground">Pick Bookings to open one in the right panel.</p>
          )}
        </AppShell>
      </div>
    </Row>
  )
}

// The Strip demos' box: 560 tall, 1440 by 900 at the stage's wide width.
function StripBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border md:in-data-[stage-width=wide]:h-225 md:in-data-[stage-width=wide]:w-360">
      {children}
    </div>
  )
}

// A top row with the section and the page's name.
function SimpleTopRow({ section, page }: { section: string; page: string }) {
  return (
    <PageHeader look="toprow">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbSection>{section}</BreadcrumbSection>
          <BreadcrumbPage>{page}</BreadcrumbPage>
        </BreadcrumbList>
      </Breadcrumb>
    </PageHeader>
  )
}

const plainNav = (current: string) =>
  stripNav.map((label): AppShellNavItem => ({ label, count: label === "Bookings" ? "104" : undefined, active: label === current }))

// Maré's lockup, the asterisk and the name, as an app would pass its own.
function MareLockup() {
  return (
    <svg viewBox="0 0 72 28" width="72" height="28" fill="none" aria-hidden="true">
      <g transform="translate(2 4) scale(1.25)" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <AsteriskIcon />
      </g>
      <text x="28" y="18.5" fill="currentColor" fontSize="15" fontWeight="500">
        Maré
      </text>
    </svg>
  )
}

// Full mark: brand.mark in place of the logo and the name.
function FullMarkDemo() {
  return (
    <Row label="Full mark: an app's own lockup in the brand's place" id="full-mark">
      <StripBox>
        <AppShell
          id="mare-mark-demo"
          brand={{ name: "Maré", mark: <MareLockup /> }}
          nav={plainNav("Bookings")}
          settings={{ label: "Settings" }}
          header={<SimpleTopRow section="Bookings" page="Overview" />}
        >
          <Text>On a phone the mark is clipped to a 28 square from its start, unless a logo is given.</Text>
        </AppShell>
      </StripBox>
    </Row>
  )
}

const notes = [
  { at: "0:12", pt: "Olha para o horizonte, não para a prancha.", en: "Look at the horizon, not at the board." },
  { at: "0:48", pt: "Rema com braços longos, mãos fundas.", en: "Paddle with long arms, hands deep." },
  { at: "1:30", pt: "A onda forma-se atrás do pico: espera por ela.", en: "The wave builds behind the peak: wait for it." },
  { at: "2:05", pt: "Pés na prancha num só movimento.", en: "Feet on the board in one move." },
  { at: "2:40", pt: "Joelhos dobrados, peso à frente.", en: "Knees bent, weight forward." },
  { at: "3:15", pt: "Se a espuma chega primeiro, deixa passar.", en: "If the white water comes first, let it pass." },
  { at: "4:02", pt: "Conta três ondas antes de remar outra vez.", en: "Count three waves before paddling again." },
  { at: "4:50", pt: "Sai da água pela lateral, nunca pelo pico.", en: "Leave the water from the side, never through the peak." },
  { at: "5:30", pt: "Respira fundo entre as séries.", en: "Breathe deep between the sets." },
  { at: "6:10", pt: "Amanhã: maré vazia às 9h, ideal para praticar.", en: "Tomorrow: low tide at 9, good for practice." },
  { at: "6:45", pt: "O vento de terra alisa a água: aproveita.", en: "An offshore wind smooths the water: make the most of it." },
  { at: "7:20", pt: "Escolhe ondas pequenas até ficares de pé três vezes.", en: "Pick small waves until you stand up three times." },
  { at: "8:05", pt: "Olha para onde queres ir, a prancha segue.", en: "Look where you want to go, the board follows." },
  { at: "8:40", pt: "Cai para trás e protege a cabeça.", en: "Fall backwards and cover your head." },
  { at: "9:15", pt: "Fim da aula: alonga ombros e costas.", en: "End of the lesson: stretch shoulders and back." },
]

// Docked panel: a lesson page with Coach notes beside it.
function DockedPanelDemo() {
  const [language, setLanguage] = React.useState("pt")
  const [speed, setSpeed] = React.useState("1x")
  return (
    <Row label="Docked panel: a lesson with Coach notes beside it" id="docked-panel" anchorAt="end">
      <StripBox>
        <AppShell
          id="mare-lesson-demo"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={["Today", "Lessons", "Progress", "Messages"].map((label) => ({ label, active: label === "Lessons" }))}
          settings={{ label: "Settings" }}
          header={<SimpleTopRow section="Lessons" page="Reading the waves" />}
          contentAlign="top"
          aside={{
            title: "Coach notes",
            control: (
              <div className="flex items-center gap-2">
                <SegmentedControl size="sm" aria-label="Language" value={language} onValueChange={(value) => value && setLanguage(String(value))}>
                  <SegmentedControlItem value="pt">PT</SegmentedControlItem>
                  <SegmentedControlItem value="en">EN</SegmentedControlItem>
                </SegmentedControl>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="sm" aria-label={`Playback speed: ${speed}`} />}>
                    {speed}
                    <ChevronDownIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-32">
                    <DropdownMenuRadioGroup value={speed} onValueChange={(value) => setSpeed(String(value))}>
                      {["0.75x", "1x", "1.25x"].map((each) => (
                        <DropdownMenuRadioItem key={each} value={each} closeOnClick>
                          {each}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ),
            children: (
              <div className="flex flex-col gap-4">
                {notes.map((note) => (
                  <div key={note.at} className="flex flex-col gap-1">
                    <Text variant="eyebrow">{note.at}</Text>
                    <Text>{language === "pt" ? note.pt : note.en}</Text>
                  </div>
                ))}
              </div>
            ),
            foot: (
              <div className="flex items-center gap-2">
                <Input aria-label="Ask the coach" placeholder="Ask the coach" />
                <Button size="icon" aria-label="Send">
                  <ArrowUpIcon />
                </Button>
              </div>
            ),
          }}
        >
          <div className="flex max-w-xl flex-col gap-1">
            <Text variant="eyebrow">Lesson 3 of 8</Text>
            <PageHeaderTitle level={2} size="heading">Reading the waves</PageHeaderTitle>
          </div>
          <Text>
            Before standing up, a surfer learns to read the sea: where the peak forms, which way the wave breaks and when
            the next set comes. Today we sit on the sand at Ericeira for ten minutes before going in.
          </Text>
          <Text>Watch three sets. Count the waves in each and where they break. The coach notes beside follow the video.</Text>
          <div>
            <Button variant="secondary">
              <PlayIcon />
              Play the video
            </Button>
          </div>
        </AppShell>
      </StripBox>
    </Row>
  )
}

// Foot: the account row, the theme switch as an icon button at its end. It
// starts on the stage's own theme and then flips the demo's state only.
function TwoRowFootDemo() {
  const stageNight = useStageTheme()?.startsWith("dark") ?? false
  const [picked, setNight] = React.useState<boolean | null>(null)
  const night = picked ?? stageNight
  return (
    <Row label="Foot: account and theme" id="two-row-foot" alsoAt={["foot"]} anchorAt="end">
      <StripBox>
        <AppShell
          id="mare-foot-demo"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={plainNav("Bookings")}
          foot={[
            {
              label: account.name,
              icon: CircleUserIcon,
              menu: account.menu,
              action: night
                ? { label: "Switch to Day", icon: SunIcon, onClick: () => setNight(false) }
                : { label: "Switch to Night", icon: MoonIcon, onClick: () => setNight(true) },
            },
          ]}
          header={<SimpleTopRow section="Bookings" page="Overview" />}
        >
          <Text>The account row opens its menu; the icon at its end switches Day and Night. On a phone the row shows its icon only.</Text>
        </AppShell>
      </StripBox>
    </Row>
  )
}

// Rail: the Maré admin in a 560 tall box: the nav switches the page, a
// booking opens the right panel, New slot opens the takeover.
function RailDemo() {
  const [current, setCurrent] = React.useState("Bookings")
  const [picked, setPicked] = React.useState<string | null>(null)
  const [adding, setAdding] = React.useState(false)
  const section = sections.find((each) => each.label === current) ?? sections[0]
  const booking = bookings.find((each) => each.id === picked)

  const nav: AppShellNavItem[] = sections.map(({ label, icon, count }) => ({
    label,
    icon,
    count,
    active: label === current,
    onSelect: () => {
      setCurrent(label)
      setPicked(null)
    },
  }))

  return (
    <Row label="Rail: icon sidebar that folds, right panel, takeover">
      <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border">
        <AppShell
          id="mare-admin-demo"
          look="rail"
          brand={{ name: "Maré", detail: "Admin", logo: <WavesIcon /> }}
          nav={nav}
          account={account}
          title={current}
          header={
            <PageHeader>
              <PageHeaderRow>
                <PageHeaderContent>
                  <PageHeaderTitle level={2}>{section.label}</PageHeaderTitle>
                  <PageHeaderDescription>{section.line}</PageHeaderDescription>
                </PageHeaderContent>
                <PageHeaderActions primary={{ label: "New slot", icon: PlusIcon, onClick: () => setAdding(true) }} />
              </PageHeaderRow>
            </PageHeader>
          }
          panel={
            booking && {
              open: Boolean(booking),
              onOpenChange: (open) => !open && setPicked(null),
              title: booking.student,
              description: booking.id,
              children: (
                <DescriptionList>
                  <DescriptionItem>
                    <DescriptionTerm>School</DescriptionTerm>
                    <DescriptionDetails>{booking.school}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>Lesson</DescriptionTerm>
                    <DescriptionDetails>
                      <Badge variant="secondary">{booking.lesson}</Badge>
                    </DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>When</DescriptionTerm>
                    <DescriptionDetails>{booking.when}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>Instructor</DescriptionTerm>
                    <DescriptionDetails>{booking.instructor}</DescriptionDetails>
                  </DescriptionItem>
                </DescriptionList>
              ),
            }
          }
          takeover={{
            open: adding,
            onOpenChange: setAdding,
            title: "New lesson slot",
            actions: (
              <Button onClick={() => setAdding(false)}>Add slot</Button>
            ),
            children: (
              <FieldGroup>
                <Field>
                  <InputGroup>
                    <InputGroupInput id="slot-school" defaultValue="Ericeira" />
                    <InputGroupAddon align="block-start">
                      <Label htmlFor="slot-school">School</Label>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
                <Field>
                  <InputGroup>
                    <InputGroupInput id="slot-when" defaultValue="Sat 12 Dec, 09:00" />
                    <InputGroupAddon align="block-start">
                      <Label htmlFor="slot-when">When</Label>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              </FieldGroup>
            ),
          }}
        >
          {current === "Bookings" ? (
            <NavList aria-label="Bookings this week">
              {bookings.map((each) => (
                <NavItem
                  key={each.id}
                  render={<button type="button" />}
                  active={each.id === picked}
                  onClick={() => setPicked(each.id)}
                  className="h-auto min-h-7 py-1.5 text-left"
                >
                  <CalendarIcon />
                  {/* On a phone the name wraps rather than cutting off; the day stays whole. */}
                  <span className="min-w-0">{each.student}</span>
                  <span className="ml-auto shrink-0 text-muted-foreground">{each.when}</span>
                </NavItem>
              ))}
            </NavList>
          ) : (
            <p className="text-sm text-muted-foreground">Pick Bookings to open one in the right panel.</p>
          )}
        </AppShell>
      </div>
    </Row>
  )
}

// A student's app: Today, Lessons, Progress and Messages, with icons so the
// sidebar can fold to them.
const studentNav = (current: string): AppShellNavItem[] =>
  [
    { label: "Today", icon: HomeIcon },
    { label: "Lessons", icon: BookOpenIcon },
    { label: "Progress", icon: BarChartIcon },
    { label: "Messages", icon: MessagesIcon, count: "2" },
  ].map((item) => ({ ...item, active: item.label === current }))

const course = [
  { title: "Safety on the beach", minutes: 15 },
  { title: "Your board and leash", minutes: 15 },
  { title: "Paddling out", minutes: 20 },
  { title: "Reading the waves", minutes: 20 },
  { title: "The pop up", minutes: 25 },
  { title: "Riding the white water", minutes: 30 },
  { title: "Turning", minutes: 30 },
  { title: "Your first green wave", minutes: 40 },
]

// The course in the sidebar: three lessons done, the fourth next.
function CourseTracker({ done, onPick }: { done: number; onPick: (index: number) => void }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Text variant="quiet">
        {done} of {course.length} done
      </Text>
      <NavList hover="sidebar" aria-label="Lessons in Learn to surf">
        {course.map((lesson, index) => {
          const Icon = index < done ? CircleCheckIcon : index === done ? CircleDotIcon : CircleDashedIcon
          return (
            <NavItem
              key={lesson.title}
              look="plain"
              render={<button type="button" />}
              active={index === done}
              onClick={() => onPick(index)}
              className="text-left"
            >
              <Icon className={index > done ? "text-muted-foreground" : undefined} />
              <span className="truncate">{lesson.title}</span>
            </NavItem>
          )
        })}
      </NavList>
    </div>
  )
}

// Folded, the course is a column of marks: done, next and to come.
function CourseMarks({ done }: { done: number }) {
  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-1.5">
      {course.map((lesson, index) => (
        <span
          key={lesson.title}
          className={cn(
            "size-1.5 rounded-full",
            index < done ? "bg-muted-foreground" : index === done ? "bg-foreground" : "bg-border"
          )}
        />
      ))}
    </div>
  )
}

// Sidebar content, fold and footer: a course beside the nav, the sidebar
// folding to icons (the toggle or Cmd+B), the next step pinned at the
// foot. On a phone the dock holds the nav and Menu opens the sidebar.
function SidebarContentDemo() {
  const [current, setCurrent] = React.useState("Lessons")
  const [open, setOpen] = React.useState(3)
  const lesson = course[open]
  return (
    <Row label="Sidebar content, fold and footer" id="sidebar-content">
      <StripBox>
        <AppShell
          id="mare-course-demo"
          foldable
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={studentNav(current).map((item) => ({ ...item, onSelect: () => setCurrent(item.label) }))}
          settings={{ label: "Settings", icon: SettingsIcon }}
          header={<SimpleTopRow section="Lessons" page="Learn to surf" />}
          contentAlign="top"
          sidebarContent={{
            label: "Learn to surf",
            icon: SurfboardIcon,
            children: <CourseTracker done={3} onPick={setOpen} />,
            folded: <CourseMarks done={3} />,
          }}
          footer={
            <div className="flex items-center justify-between gap-3">
              <Text variant="quiet" className="min-w-0 truncate">
                Lesson {open + 1} of {course.length}, {lesson.minutes} minutes
              </Text>
              <Button>Start lesson {open + 1}</Button>
            </div>
          }
          phoneLayout={{ layout: "dock" }}
        >
          <div className="flex max-w-xl flex-col gap-1">
            <Text variant="eyebrow">Lesson {open + 1}</Text>
            <PageHeaderTitle level={2} size="heading">{lesson.title}</PageHeaderTitle>
          </div>
          {course.map((each, index) => (
            <Text key={each.title} className="max-w-xl">
              {index + 1}. {each.title}: {each.minutes} minutes with your instructor at Ericeira, then the same again on
              your own while the tide allows.
            </Text>
          ))}
        </AppShell>
      </StripBox>
    </Row>
  )
}

// Page-owned scroll: the page holds the main panel's scroll area and keeps
// the line being read in the middle while the lesson plays.
function PageScrollDemo() {
  const scroll = React.useRef<HTMLDivElement>(null)
  const [line, setLine] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setLine((at) => {
        if (at >= notes.length - 1) {
          setPlaying(false)
          return at
        }
        return at + 1
      })
    }, 1500)
    return () => window.clearInterval(timer)
  }, [playing])

  React.useEffect(() => {
    const viewport = scroll.current
    const target = viewport?.querySelector<HTMLElement>(`[data-line="${line}"]`)
    if (!viewport || !target || !playing) return
    const top = target.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop
    viewport.scrollTo({
      top: top - viewport.clientHeight / 2 + target.offsetHeight / 2,
      behavior: prefersReducedMotion(viewport) ? "auto" : "smooth",
    })
  }, [line, playing])

  return (
    <Row label="Page-owned scroll: the line being read stays in the middle" id="page-scroll">
      <StripBox>
        <AppShell
          id="mare-scroll-demo"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={plainNav("Lessons")}
          settings={{ label: "Settings" }}
          header={<SimpleTopRow section="Lessons" page="Reading the waves" />}
          contentAlign="top"
          scrollRef={scroll}
          footer={
            <div className="flex items-center justify-between gap-3">
              <Text variant="quiet">
                {notes[line].at}, line {line + 1} of {notes.length}
              </Text>
              <Button
                variant="secondary"
                onClick={() => {
                  if (!playing && line >= notes.length - 1) setLine(0)
                  setPlaying(!playing)
                }}
              >
                {playing ? "Pause" : "Play"}
              </Button>
            </div>
          }
        >
          <div className="flex max-w-xl flex-col gap-4">
            {notes.map((note, index) => (
              <div key={note.at} data-line={index} className="flex flex-col gap-1">
                <Text variant="eyebrow">{note.at}</Text>
                <Text className={cn("transition-colors duration-quick ease-even motion-reduce:transition-none", index !== line && "text-muted-foreground")}>
                  {note.en}
                </Text>
              </div>
            ))}
          </div>
        </AppShell>
      </StripBox>
    </Row>
  )
}

// European Portuguese, as an app in Lisbon would set it.
const portuguese: Partial<AppShellLabels> = {
  skipToMain: "Saltar para o conteúdo",
  openMenu: "Abrir menu",
  menu: "Menu",
  search: "Pesquisar",
  searchDescription: "Ir para uma parte de {name}",
  searchPlaceholder: "Ir para",
  searchGroup: "Ir para",
  searchEmpty: "Nada corresponde.",
  foldSidebar: "Recolher barra lateral",
  unfoldSidebar: "Abrir barra lateral",
  toggleSidebar: "Alternar barra lateral",
  sidebar: "Barra lateral",
  sidebarDescription: "Mostra a barra lateral.",
  back: "Voltar",
  backFrom: "Voltar de {title}",
  close: "Fechar",
  closeTitled: "Fechar {title}",
  closePanel: "Fechar painel",
  showPanel: "Mostrar painel",
  hidePanel: "Esconder painel",
  openPanel: "Abrir {title}",
  panelWidth: "Largura do painel",
  account: "Conta: {name}",
  section: "Secção: {name}",
}

// Labels: every word the shell shows or reads out, set in Portuguese.
function LabelsDemo() {
  return (
    <Row label="Labels: the shell in European Portuguese" id="labels">
      <StripBox>
        <AppShell
          id="mare-labels-demo"
          foldable
          labels={portuguese}
          navLabel="Principal"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={[
            { label: "Hoje", icon: HomeIcon },
            { label: "Aulas", icon: BookOpenIcon, active: true },
            { label: "Progresso", icon: BarChartIcon },
            { label: "Mensagens", icon: MessagesIcon },
          ]}
          settings={{ label: "Definições", icon: SettingsIcon }}
          header={<SimpleTopRow section="Aulas" page="Ler as ondas" />}
          phoneLayout={{ layout: "dock" }}
        >
          <Text className="max-w-xl">
            Every word the shell shows or reads out comes from labels: Pesquisar opens the search, the toggle reads
            Recolher barra lateral, and on a phone Menu opens the sidebar.
          </Text>
        </AppShell>
      </StripBox>
    </Row>
  )
}

// Half: a supplier's invoice as the record on the left, its scan in the
// aside at half the panel, dragged anywhere, double click back to half.
type InvoiceLine = { id: string; item: string; qty: number; price: number; total: number }

const invoiceLines: InvoiceLine[] = [
  { id: "l1", item: "Soft-top board 8'0", qty: 6, price: 210, total: 1260 },
  { id: "l2", item: "Soft-top board 7'0", qty: 4, price: 185, total: 740 },
  { id: "l3", item: "Leash 8ft", qty: 10, price: 24, total: 240 },
  { id: "l4", item: "Wax, cold water", qty: 24, price: 3.5, total: 84 },
  { id: "l5", item: "Fin set, soft", qty: 6, price: 18, total: 108 },
]

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })
const invoiceHelper = createDataTableColumns<InvoiceLine>()
const invoiceColumns = invoiceHelper.columns([
  invoiceHelper.accessor("item", { header: "Line as printed", meta: { kind: "text" } }),
  invoiceHelper.accessor("qty", { header: "Qty", meta: { kind: "number", align: "end", numeric: true } }),
  invoiceHelper.accessor("price", {
    header: "Unit price",
    meta: { kind: "number", align: "end", numeric: true },
    cell: ({ getValue }) => money.format(getValue()),
  }),
  invoiceHelper.accessor("total", {
    header: "Total",
    meta: { kind: "number", align: "end", numeric: true, emphasis: "strong" },
    cell: ({ getValue }) => money.format(getValue()),
  }),
])

const scanPages = [
  { id: "p1", width: 595, height: 842, content: <ScanPage page={1} /> },
  { id: "p2", width: 595, height: 842, content: <ScanPage page={2} /> },
]

function HalfAsideDemo() {
  return (
    <Row label="Half: a scan beside its record" id="half-aside" anchorAt="end">
      <StripBox>
        <AppShell
          id="mare-invoice-demo"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={["Today", "Invoices", "Payouts", "Schools"].map((label) => ({ label, active: label === "Invoices" }))}
          settings={{ label: "Settings" }}
          header={<SimpleTopRow section="Invoices" page="AP-2026-118" />}
          contentAlign="top"
          aside={{
            title: "Scan",
            width: "half",
            children: (
              <DocumentViewer
                pages={scanPages}
                tools={
                  <>
                    <Button variant="ghost" size="icon" aria-label="Replace the scan">
                      <UploadIcon />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Open in a new tab">
                      <ExternalLinkIcon />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Remove the scan">
                      <TrashIcon />
                    </Button>
                  </>
                }
              />
            ),
          }}
        >
          <div className="flex flex-col gap-6">
            <DescriptionList layout="columns">
              <DescriptionItem>
                <DescriptionTerm>Supplier</DescriptionTerm>
                <DescriptionDetails>Atlântico Pranchas</DescriptionDetails>
              </DescriptionItem>
              <DescriptionItem>
                <DescriptionTerm>Date</DescriptionTerm>
                <DescriptionDetails>3 Nov 2026</DescriptionDetails>
              </DescriptionItem>
            </DescriptionList>
            <DataTable
              columns={invoiceColumns}
              data={invoiceLines}
              getRowId={(line) => line.id}
              toolbar="none"
              pagination={false}
              totals={[
                { kind: "subtotal", label: "Lines", values: { total: money.format(2432) } },
                { kind: "subtotal", label: "VAT 23%", values: { total: money.format(559.36) } },
                { kind: "total", label: "Grand total", values: { total: money.format(2991.36) } },
              ]}
            />
          </div>
        </AppShell>
      </StripBox>
    </Row>
  )
}

function AppShellDemo() {
  return (
    <div className="flex flex-col gap-8">
      <StripDemo />
      <FullMarkDemo />
      <DockedPanelDemo />
      <HalfAsideDemo />
      <TwoRowFootDemo />
      <SidebarContentDemo />
      <PageScrollDemo />
      <LabelsDemo />
      <RailDemo />
    </div>
  )
}

export { AppShellDemo }

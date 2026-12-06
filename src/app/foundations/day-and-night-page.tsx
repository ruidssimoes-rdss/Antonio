import Image from "next/image"
import type { ReactNode } from "react"
import { cn } from "cn"

import { AiSparkleFilledIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import surf from "../../../public/foundations/surf.jpg"

import { allRoles, ratio, roleGroups } from "./colour-page"
import { dayAndNightValues } from "./day-and-night-values"
import { Tag } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable } from "./page-parts"

// The Day and Night page (Batch 34, from Rui's frame): the same card in both
// themes, how the switch is made, the Night ceiling on the scale, images and
// marks in Night, do and don't, rules. Every number and claim is read at
// build time (day-and-night-values.ts); the Night halves are pinned with
// .dark, the Day halves with .light, and no Night colour is written here.

type Theme = "light" | "dark"
const themes: Theme[] = ["light", "dark"]

function list(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`
}

// The Don't card breaks the Night rule on purpose: pure black and white.
const pureBlackAndWhite = { card: "bg-black text-white ring-0", text: "text-white", button: "bg-white text-black hover:bg-white" }

// The one photo (Batch 36): a surfer paddling out past a breaking wave,
// cropped to a wide band for the card's strip. The same file in either
// theme, as a photo is.
// Imported, not addressed by its path: the proxy answers every
// /foundations/<name> that is not a page with the not found page.
const photo = { src: surf, alt: "A surfer paddling out past a breaking wave, seen from above" }

// The booking card, the same pieces in either theme.
function BookingCard({ theme }: { theme: Theme }) {
  return (
    <Card className="w-85 max-w-full">
      <CardHeader>
        <CardTitle>Beginner lesson, Ericeira</CardTitle>
        <CardDescription>Sat 5 December, 9:00, 2 students</CardDescription>
        <CardAction>
          <Badge look="status" tone="success">
            Confirmed
          </Badge>
        </CardAction>
      </CardHeader>
      <div className="relative">
        <CardMedia className="relative h-24">
          <Image src={photo.src} alt={photo.alt} fill sizes="340px" className="object-cover" />
        </CardMedia>
        <Avatar className="absolute -bottom-3 left-3">
          <AvatarFallback>TA</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Checkbox id={`dn-wetsuit-${theme}`} defaultChecked />
          <Label htmlFor={`dn-wetsuit-${theme}`}>Wetsuit hire</Label>
        </div>
        <Switch aria-label="Remind the instructor" />
      </div>
      <Input aria-label="Note for the instructor" placeholder="Note for the instructor" />
      <CardFooter>
        <Button variant="secondary">Message</Button>
        <Button>Pay €90.00</Button>
      </CardFooter>
    </Card>
  )
}

// One box split in two: the Day half pinned .light, the Night half .dark.
function Split({ children, className }: { children: (theme: Theme) => ReactNode; className?: string }) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-md border border-border">
      {themes.map((theme) => (
        <div key={theme} className={cn(theme, "flex items-center justify-center gap-3 bg-background text-foreground", className)}>
          {children(theme)}
        </div>
      ))}
    </div>
  )
}

function InNight({ demo, title, text }: { demo: ReactNode; title: string; text: string }) {
  return (
    <Card className="min-w-0">
      {demo}
      <div className="flex flex-col gap-3">
        <CardTitle>{title}</CardTitle>
        <p className="text-xs text-muted-foreground">{text}</p>
      </div>
    </Card>
  )
}

function Payout({ broken = false }: { broken?: boolean }) {
  return (
    <div className="dark flex w-full max-w-md justify-center rounded-md bg-background px-6 py-8 text-foreground">
      <Card className={cn("w-70 max-w-full", broken && pureBlackAndWhite.card)}>
        <CardHeader>
          <CardTitle>Payout sent</CardTitle>
          <CardDescription className={cn(broken && pureBlackAndWhite.text)}>€1,240.00 to the account ending 4821.</CardDescription>
        </CardHeader>
        <Button tabIndex={-1} className={cn(broken && pureBlackAndWhite.button)}>
          View payout
        </Button>
      </Card>
    </div>
  )
}

function DayAndNightPage() {
  const values = dayAndNightValues(allRoles)
  const { ceiling, steps, lowest, lightestValues, lightestInk, brand } = values
  const top = ceiling?.step ?? ""

  // How switching works: each row stays only while the code bears it out.
  const switching = [
    values.themeClass && { title: "The toggle switches the theme.", line: `${values.themeClass} on html` },
    { title: "Every role updates.", line: values.scriptTests === 0 ? "No piece reads the theme in script." : "" },
    values.circle && { title: `A circle reveal from the button, ${values.themeMs}ms.`, line: "View Transitions on --ease-even" },
    values.atOnce && values.heldOneFrame && { title: "With reduced motion, the switch is instant.", line: "" },
    values.darkVariant && { title: "Any part of the page can pin its theme with .light or .dark.", line: "" },
  ].filter((row): row is { title: string; line: string } => Boolean(row))

  // The lightest Night values: what each is.
  const jobs: Record<string, string> = Object.fromEntries(roleGroups.flatMap(({ roles }) => roles))
  jobs["chart-2"] = "The second chart series"
  jobs.range = "The Slider's filled part"
  if (lightestInk) jobs[lightestInk] = "The lightest status ink, under the ceiling"

  const pageStep = values.stepOf("background")
  const textStep = values.stepOf("foreground")
  const primaryStep = values.stepOf("primary")

  return (
    <FoundationPage>
      <PageHead
        title="Day and Night"
        intro={`Night never goes lighter than step ${top}. Pieces use roles, and roles change per theme.`}
        facts={[
          { label: "Switch", value: values.onHtml ? "class on html" : "attribute on html" },
          { label: "Change", value: `circle, ${values.themeMs}ms` },
          { label: "Ceiling", value: `${top} ${ceiling?.hex ?? ""}` },
        ]}
      />

      <Section
        title="In a real piece"
        caption="The same card in Day and Night."
      >
        <div className="grid overflow-hidden rounded-md border border-border md:grid-cols-2">
          {themes.map((theme) => (
            <div key={theme} className={cn(theme, "flex flex-col gap-4 bg-background p-4 pb-12 text-foreground")}>
              <p className="text-xs text-muted-foreground">{theme === "light" ? "Day" : "Night"}</p>
              <div className="flex justify-center">
                <BookingCard theme={theme} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="How switching works">
        <div className="grid gap-6 md:grid-cols-[--spacing(80)_minmax(0,1fr)]">
          <div className="relative min-h-60 overflow-hidden rounded-md border border-border bg-background">
            <span aria-hidden="true" className="dark absolute top-7.5 right-7.5 size-92 translate-x-1/2 -translate-y-1/2 rounded-full bg-background dark:hidden" />
            <span aria-hidden="true" className="light absolute top-7.5 right-7.5 hidden size-92 translate-x-1/2 -translate-y-1/2 rounded-full bg-background dark:block" />
            <ThemeToggle className="absolute top-4 right-4 bg-background" />
            <Tag className="absolute bottom-4 left-4">circle from the button, {values.themeMs}ms</Tag>
          </div>
          <ol className="flex flex-col border-t border-border">
            {switching.map(({ title, line }, index) => (
              <li
                key={title}
                className="grid grid-cols-[--spacing(6)_minmax(0,1fr)] items-baseline gap-x-6 border-b border-border px-2 py-3"
              >
                <span className="font-mono text-xs text-muted-foreground">{index + 1}</span>
                <span className="flex flex-col gap-1">
                  <span className="text-sm leading-5">{title}</span>
                  {line && <span className="text-xs text-muted-foreground">{line}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        title={`The ${top} ceiling`}
        caption={`Night uses steps ${lowest?.step ?? ""} to ${top}. Numbers show how many roles use each step.`}
      >
        <div className="overflow-x-auto rounded-md border border-border">
          <ul className="flex min-w-max">
            {steps.map(({ step, hex, count, above }) => (
              <li
                key={step}
                aria-label={`antonio ${step}, ${hex}: ${count} Night ${count === 1 ? "role" : "roles"}`}
                className={cn(
                  "flex min-w-11 flex-1 flex-col items-center gap-1.5 border-l border-border px-1 pt-2 pb-2 first:border-l-0",
                  step === top && "border-r-2 border-r-cobalt"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("aspect-square w-full rounded-sm border border-border", above && "opacity-30")}
                  style={{ background: `var(--antonio-${step})` }}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-xs tabular-nums",
                    step === top ? "text-cobalt" : "text-muted-foreground",
                    above && "opacity-50"
                  )}
                >
                  {step}
                </span>
                <span aria-hidden="true" className="min-h-4 font-mono text-xs tabular-nums">
                  {count > 0 ? count : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <SpecTable columns={[{ label: "Lightest Night values" }, { label: "OKLCH L" }, { label: "What it is", wide: true }]}>
          {lightestValues.map(({ roles, value, l }) => (
            <SpecRow key={value}>
              <SpecCell mono>--{roles[0]}</SpecCell>
              <SpecCell mono className="tabular-nums">
                {l.toFixed(3)}
              </SpecCell>
              <SpecCell wide className="text-muted-foreground">
                {roles.length > 1
                  ? `${list(roles)} all stop at ${values.stepOf(roles[0]) ?? ""} ${value}`
                  : (jobs[roles[0]] ?? "")}
              </SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Images and marks in Night">
        <div className="grid gap-6 md:grid-cols-3">
          <InNight
            demo={
              <Split className="h-22">
                {() => (
                  <Avatar size="lg">
                    <Image src={photo.src} alt={photo.alt} width={40} height={40} className="size-full rounded-full object-cover" />
                  </Avatar>
                )}
              </Split>
            }
            title="Photos keep their colour"
            text={`No filter, no dimming.${
              values.avatarEdge
                ? " Avatars keep a visible edge on dark photos."
                : ""
            }`}
          />
          <InNight
            demo={
              <Split className="h-22">
                {(theme) => (
                  <>
                    <BrandMark look="plain" aria-label="Maré" role="img">
                      <AiSparkleFilledIcon />
                    </BrandMark>
                    <Checkbox aria-label={`Checked, ${theme === "light" ? "Day" : "Night"}`} defaultChecked />
                    <Switch aria-label={`Off, ${theme === "light" ? "Day" : "Night"}`} />
                  </>
                )}
              </Split>
            }
            title="Marks and icons invert"
            text={[
              values.iconsCurrent && values.plainMark && "Icons and the Brand Mark use currentColor.",
              values.checkboxPrimary &&
                "Active marks use Primary.",
                          ]
              .filter(Boolean)
              .join(" ")}
          />
          <InNight
            demo={
              <Split className="h-22">
                {(theme) => (
                  <span className={cn("brand-sample", theme)}>
                    <Button tabIndex={-1}>Book</Button>
                  </span>
                )}
              </Split>
            }
            title="A brand keeps its hue"
            text={`A brand colour maps to ${brand.toPrimary ? "Primary and the ring" : "Primary"}, lifted in Night for contrast.`}
          />
        </div>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto"
          doDemo={<Payout />}
          doText={`From the tokens: step ${pageStep ?? ""} page, step ${textStep ?? ""} text, step ${primaryStep ?? ""} Primary. Text ${
            values.doText >= 4.5 ? "clears 4.5:1" : `reads ${ratio(values.doText)}:1`
          }.`}
          dontDemo={<Payout broken />}
          dontText="Pure black and pure white. 21:1 contrast glares and flattens the card."
        />
      </Section>

      <Rules
        items={[
          "Never write a Night colour. Use the role.",
          `Nothing in Night is lighter than ${top}. If text looks dim, darken the surface, not the text.`,
          "Check both themes. Every pair needs 4.5:1 for text and 3:1 for edges, in Day and Night.",
          "Samples, code blocks and previews may pin .light or .dark. Pages may not.",
        ]}
      />
    </FoundationPage>
  )
}

export { DayAndNightPage }

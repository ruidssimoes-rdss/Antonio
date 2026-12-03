import Image from "next/image"
import type { ReactNode } from "react"
import { cn } from "cn"

import { AiSparkleFilledIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import surf from "../../../public/foundations/surf-silas-baisch.jpg"

import { allRoles, pairs, ratio, roleGroups } from "./colour-page"
import { contrast } from "./colour-values"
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
// by Silas Baisch on Unsplash (Unsplash License), cropped to a wide band
// for the card's strip. The same file in either theme, as a photo is.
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
  const { ceiling, steps, unused, lowest, lightestValues, lightestInk, brand } = values
  const top = ceiling?.step ?? ""

  // How switching works: each row stays only while the code bears it out.
  const switching = [
    values.themeClass && {
      title: "The toggle asks next-themes for the other theme",
      line: `theme-toggle.tsx, classes ${values.themeClass} on html`,
    },
    {
      title: values.scriptTests === 0 ? "Tokens swap, and no piece asks for the theme" : "Tokens swap",
      line: `The .dark block in globals.css re-points every role. ${
        values.scriptTests === 0 ? "No piece reads the theme in script; " : ""
      }${values.darkFiles} files in src/components/ui add dark: classes, ${values.darkClasses} in all, where a role alone falls short.`,
    },
    values.circle && {
      title: "The new theme grows as a circle from the button",
      line: `document.startViewTransition, clip-path circle over --duration-theme ${values.themeMs} on --ease-even`,
    },
    values.atOnce &&
      values.heldOneFrame && {
        title: "Reduced motion or no View Transitions: at once",
        line: "Transitions are held off for one frame, so nothing fades through the change",
      },
    values.darkVariant && {
      title: "A part of the page can keep its own theme",
      line: `dark: is (${values.darkVariant}), so .light inside Night brings Day back`,
    },
  ].filter((row): row is { title: string; line: string } => Boolean(row))

  // The lightest Night values: what each is.
  const jobs: Record<string, string> = Object.fromEntries(roleGroups.flatMap(({ roles }) => roles))
  jobs["chart-2"] = "The second chart series"
  jobs.range = "The Slider's filled part"
  if (lightestInk) jobs[lightestInk] = "The lightest status ink, under the ceiling"

  // Rule 3: true only while every Colour page pair clears its level in both.
  const pairsClear = pairs
    .filter(({ kind }) => kind !== "decorative")
    .every(({ text, on, tint, kind }) =>
      (["day", "night"] as const).every((mode) => contrast(text, on, mode, tint) >= (kind === "edge" ? 3 : 4.5))
    )

  const pageStep = values.stepOf("background")
  const textStep = values.stepOf("foreground")
  const primaryStep = values.stepOf("primary")
  const checkStep = values.stepOf("primary-foreground")

  return (
    <FoundationPage>
      <PageHead
        title="Day and Night"
        intro={`Night is never brighter than ${top}. Every piece reads its roles, the roles change, and nothing else has to know which theme it is in.`}
        facts={[
          { label: "Switch", value: values.onHtml ? "class on html" : "attribute on html" },
          { label: "Change", value: `circle, ${values.themeMs}` },
          { label: "Ceiling", value: `${top} ${ceiling?.hex ?? ""}` },
        ]}
      />

      <Section
        title="In a real piece"
        caption="The same card in both, side by side. This works because .light and .dark can be set on any part of the page."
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
            <Tag className="absolute bottom-4 left-4">circle from the button, {values.themeMs}</Tag>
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
                  <span className="text-xs text-muted-foreground">{line}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        title={`The ${top} ceiling`}
        caption={`Night uses the scale from ${lowest?.step ?? ""} up to ${top} and stops. The number under a step is how many Night roles point at it. Day steps ${
          unused[0]?.step ?? ""
        } to ${unused.at(-1)?.step ?? ""} are never used in Night.`}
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
                ? " Avatar draws its edge with after:border-border, mix-blend darken in Day and lighten in Night, so a dark photo still has an edge."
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
              values.iconsCurrent && values.plainMark && "Icons and the Brand Mark take currentColor.",
              values.checkboxPrimary &&
                `On marks are Primary, so a Night Checkbox is a ${primaryStep ?? ""} square with a ${checkStep ?? ""} check.`,
              values.thumbMuted && "The off Switch thumb turns muted-foreground.",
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
            text={`.brand-sample carries a brand to ${brand.toPrimary ? "Primary and the ring" : "Primary"}: ${brand.day ?? ""} in Day, ${
              brand.night ?? ""
            } in Night, lifted so it reads on ${values.nightBackground}.`}
          />
        </div>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto"
          doDemo={<Payout />}
          doText={`Night from the tokens: a ${pageStep ?? ""} page, ${textStep ?? ""} text and a ${primaryStep ?? ""} Primary. Quiet, and its text ${
            values.doText >= 4.5 ? "clears 4.5:1" : `reads ${ratio(values.doText)}:1`
          }.`}
          dontDemo={<Payout broken />}
          dontText="Pure black and pure white. The contrast is 21:1, it glares, and the card no longer sits on the page."
        />
      </Section>

      <Rules
        items={[
          "Never write a colour for Night. Use the role; the .dark block does the rest.",
          `Nothing in Night is lighter than ${top}. If text looks dim, the surface is too light, not the text too dark.`,
          pairsClear
            ? "Check both themes. The pairs on the Colour page clear 4.5:1 for text and 3:1 for edges in Day and in Night; a new pair has to as well."
            : "Check both themes. A pair has to clear 4.5:1 for text and 3:1 for edges in Day and in Night; check the Colour page for the ones that fall short.",
          "A sample, a code block or a preview may pin its theme with .light or .dark. A page may not.",
        ]}
      />
    </FoundationPage>
  )
}

export { DayAndNightPage }

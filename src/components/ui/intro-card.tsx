import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Progress } from "@/components/ui/progress"
import { StatRow, type StatRowItem } from "@/components/ui/stat-row"

// Intro Card: the opening of a lesson, a chapter, a word or a result, as one
// wide card. On one side a picture (Halftone Field in the brand by default,
// or media) with a small paper card floating on it (aside: the figures, a
// score, a word); on the other an icon, an eyebrow, the title at 24, a line,
// and at the foot either key points on a thin rule or actions. From 768 the
// two sides sit next to each other (the picture a little wider); below,
// they stack, picture first. breakout lets it run 160 past the text column
// on each side from 1024 (where the window has room), so it reads as the
// page's cover. Points and actions can both show: the points, then the
// actions under them. A point's title can carry its language (lang). The title is the
// page's heading (h1 unless titleAs says otherwise).

// The brand in a Halftone Field: ink in the brand, paper a step lighter.
const brandField = "[--field-ink:var(--primary)] [--field-paper:color-mix(in_oklab,var(--primary)_80%,var(--background))]"

type IntroCardPoint = { title: React.ReactNode; text: React.ReactNode; lang?: string }

function IntroCardFloat({ className, ...props }: React.ComponentProps<typeof Card>) {
  return <Card look="paper" size="sm" data-slot="intro-card-float" className={cn("relative w-full max-w-64", className)} {...props} />
}

function IntroCard({
  title,
  eyebrow,
  description,
  icon,
  aside,
  media,
  seed,
  points,
  actions,
  breakout = false,
  titleAs: Title = "h1",
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "title" | "children"> & {
  title: React.ReactNode
  eyebrow?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  // What floats on the picture: usually an IntroCardFloat.
  aside?: React.ReactNode
  // The picture. Without it, a Halftone Field in the brand drawn from seed.
  media?: React.ReactNode
  seed?: string
  points?: IntroCardPoint[]
  actions?: React.ReactNode
  breakout?: boolean
  titleAs?: "h1" | "h2" | "h3"
}) {
  return (
    <Card data-slot="intro-card" className={cn(breakout && "lg:-mx-40", className)} {...props}>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className={cn("relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg p-4", !media && brandField)}>
            {media ?? <HalftoneField seed={seed ?? (typeof title === "string" ? title : "intro")} speed={0} className="absolute inset-0" />}
            {aside}
          </div>
          <div className="flex flex-col justify-between gap-8 py-1">
            <div className="flex flex-col gap-3">
              {icon && <span className="text-foreground [&_svg]:size-5">{icon}</span>}
              <div className="flex flex-col gap-1">
                {eyebrow && <p className="text-xs font-medium text-muted-foreground">{eyebrow}</p>}
                <Title className="text-2xl font-medium text-foreground">{title}</Title>
              </div>
              {description && <p className="text-sm text-muted-foreground">{description}</p>}
            </div>
            {((points && points.length > 0) || actions) && (
              <div className="flex flex-col gap-6">
                {points && points.length > 0 && (
                  <div className="flex flex-col">
                    {points.map((point, at) => (
                      <div key={at} className={cn("flex flex-col gap-1", at === 0 ? "pb-4" : "border-t pt-4")}>
                        <p lang={point.lang} className="text-sm font-medium text-foreground">{point.title}</p>
                        <p className="text-sm text-muted-foreground">{point.text}</p>
                      </div>
                    ))}
                  </div>
                )}
                {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// IntroCardScore: the floating card as a result: a label, the score at 30,
// a Progress line and a Stat Row. IntroCardTerm: the floating card as a
// word: the word at 24 in its language with a listen button, and a line.

function IntroCardScore({ label, score, value, items }: { label: string; score: React.ReactNode; value: number; items?: StatRowItem[] }) {
  return (
    <IntroCardFloat>
      <CardHeader>
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <span className="text-3xl font-medium text-foreground tabular-nums">{score}</span>
        <Progress value={value} aria-label={label} />
        {items && <StatRow items={items} className="pt-1" />}
      </CardContent>
    </IntroCardFloat>
  )
}

function IntroCardTerm({
  term,
  lang = "pt-PT",
  onListen,
  listenLabel = "Listen to {term}",
  children,
}: {
  term: string
  lang?: string
  onListen?: () => void
  listenLabel?: string
  children?: React.ReactNode
}) {
  return (
    <IntroCardFloat className="max-w-72">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle lang={lang} className="text-2xl leading-8">{term}</CardTitle>
          {onListen && (
            <Button variant="ghost" size="icon" aria-label={listenLabel.replace("{term}", term)} onClick={onListen}>
              <VolumeIcon />
            </Button>
          )}
        </div>
        {children}
      </CardHeader>
    </IntroCardFloat>
  )
}

export { IntroCard, IntroCardFloat, IntroCardScore, IntroCardTerm, type IntroCardPoint }

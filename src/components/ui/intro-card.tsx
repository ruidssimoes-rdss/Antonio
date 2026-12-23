import * as React from "react"
import { cn } from "cn"

import { VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Progress } from "@/components/ui/progress"
import { Scene } from "@/components/ui/scene"
import { StatRow, type StatRowItem } from "@/components/ui/stat-row"

// Intro Card: the opening of a lesson, a chapter, a word or a result. Two
// looks. page (the default): no box, the page's own head: an eyebrow, the
// title at the page's title step, a lead, then a picture as wide as the
// page lets one run (Scene in the brand by default, or media; media false
// leaves it out, for a page led by its words) with a small paper card floating on
// its foot corner (aside: the figures, a score, a word), then key points in
// two columns on a thin rule, then actions at 44 tall. card: the earlier
// look, one wide card with the picture on one side and the text on the
// other (the title at the section step); breakout lets it run 160 past the text column on
// each side from 1024. icon shows in card only. A point's title can carry
// its language (lang). The title is the page's heading (h1 unless titleAs
// says otherwise).

// The brand in a Halftone Field (card look only): ink in the brand, paper a step lighter.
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
  look = "page",
  breakout = false,
  titleAs: Title = "h1",
  titleLang,
  after,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "title" | "children" | "look"> & {
  title: React.ReactNode
  eyebrow?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  aside?: React.ReactNode
  media?: React.ReactNode
  seed?: string
  points?: IntroCardPoint[]
  actions?: React.ReactNode
  look?: "page" | "card"
  breakout?: boolean
  titleAs?: "h1" | "h2" | "h3"
  titleLang?: string
  after?: React.ReactNode
}) {
  const drawn = seed ?? (typeof title === "string" ? title : "intro")
  if (look === "page") {
    // The card's own props (size, selected, onSelect, onOpen) mean nothing without a card.
    const { size: _size, selected: _selected, onSelect: _onSelect, onOpen: _onOpen, ...rest } = props
    void [_size, _selected, _onSelect, _onOpen]
    return (
      <div data-slot="intro-card" data-look="page" className={cn("flex flex-col", className)} {...rest}>
        {eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
        <div className={cn("flex items-start justify-between gap-4", eyebrow && "mt-3")}>
          <Title lang={titleLang} className="text-[length:var(--text-page-title)] leading-(--text-page-title--line-height) tracking-(--text-page-title--letter-spacing) font-(--title-weight,500) text-foreground">{title}</Title>
          {after}
        </div>
        {description && <p className="mt-4 text-[length:var(--text-lead)] leading-(--text-lead--line-height) text-muted-foreground">{description}</p>}
        {media !== false && (
          <div className="relative mx-(--prose-out,0px) mt-10 flex aspect-[16/9] w-(--prose-wide,100%) items-end overflow-clip rounded-xl p-4 pt-12">
            {media ?? <Scene seed={drawn} className="absolute inset-0" />}
            {aside && <div className="relative w-full sm:w-68 [&_[data-slot=intro-card-float]]:max-w-none">{aside}</div>}
          </div>
        )}
        {points && points.length > 0 && (
          <div className={cn("grid gap-x-8 gap-y-4 border-t pt-5 sm:grid-cols-2", media === false ? "mt-8 border-b pb-5" : "mt-6")}>
            {points.map((point, at) => (
              <div key={at} className="flex flex-col gap-1">
                <p lang={point.lang} className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) font-medium text-foreground">{point.title}</p>
                <p className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{point.text}</p>
              </div>
            ))}
          </div>
        )}
        {actions && (
          <div className="mt-6 flex flex-wrap gap-2 [&>[data-slot=button]]:h-11 [&>[data-slot=button]]:px-5 [&>[data-slot=button]]:text-copy">{actions}</div>
        )}
      </div>
    )
  }

  return (
    <Card data-slot="intro-card" data-look="card" className={cn(breakout && "lg:-mx-40", className)} {...props}>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className={cn("relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg p-4", !media && brandField)}>
            {media ?? <HalftoneField seed={drawn} speed={0} className="absolute inset-0" />}
            {aside}
          </div>
          <div className="flex flex-col justify-between gap-8 py-1">
            <div className="flex flex-col gap-3">
              {icon && <span className="text-foreground [&_svg]:size-5">{icon}</span>}
              <div className="flex flex-col gap-1">
                {eyebrow && <p className="text-xs font-medium text-muted-foreground">{eyebrow}</p>}
                <div className="flex items-start justify-between gap-3">
                  <Title lang={titleLang} className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground">{title}</Title>
                  {after}
                </div>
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

// IntroCardScore: the floating card as a result: a label, the score at the figure step,
// a Progress line and a Stat Row. IntroCardTerm: the floating card as a
// word: the word at the section step in its language with a listen button, and a line.

function IntroCardScore({ label, score, value, items }: { label: string; score: React.ReactNode; value: number; items?: StatRowItem[] }) {
  return (
    <IntroCardFloat>
      <CardHeader>
        <p className="text-sm text-muted-foreground">{label}</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <span className="text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing) font-medium text-foreground tabular-nums">{score}</span>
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
          <CardTitle lang={lang} className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing)">{term}</CardTitle>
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

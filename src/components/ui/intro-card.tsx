import * as React from "react"
import { cn } from "cn"

import { ArrowLeftIcon, VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Progress } from "@/components/ui/progress"
import { Scene } from "@/components/ui/scene"
import { StatRow, type StatRowItem } from "@/components/ui/stat-row"

// Intro Card: the opening of a lesson, a chapter, a word or a result. Two
// looks. page (the default) has no box. With a picture, the picture is the
// opening: media, or a Scene in the brand drawn from seed, as wide as the
// page lets one run, 420 tall on a phone and 400 above it (440 on an open
// page). Its foot fades into a dark ground, and on it stand the title in
// two tones (title in white, subtitle under it at 62%) and one way on
// (actions, frosted, the width of a phone and at the end of the row above
// it). back is a round button at the picture's top, eyebrow a dark tag
// beside it. The lead, the facts as grey tags, aside and the key points
// follow under it. fill makes that opening as tall as the window: the
// picture takes the height that is left, so the way on and the facts are in
// view on a phone without scrolling; aside and the points come after it. The
// room around it (24, or what Course Frame leaves) is --opener-less.
// media false leaves the picture out, and so does an aside
// (a score) without media: then the words lead, in the same two tones, with
// the aside beside them.
// IntroCardPicture is the picture with words at its foot on its own, for
// what comes next (Reader Next); IntroCardFacts is the row of tags on its own.
// card: the earlier look, one wide card with the picture on one side, aside
// floating on it, and the text on the other (the title at the section step);
// breakout lets it run 160 past the text column on each side from 1024. icon
// shows in card only. A point's title can carry its language (lang). The
// title is the page's heading (h1 unless titleAs says otherwise).

// The brand in a Halftone Field (card look only): ink in the brand, paper a step lighter.
const brandField = "[--field-ink:var(--primary)] [--field-paper:color-mix(in_oklab,var(--primary)_80%,var(--background))]"

// In the page look aside has no box: the page is its ground.
const bare = "[&_[data-slot=intro-card-float]]:rounded-none [&_[data-slot=intro-card-float]]:border-0 [&_[data-slot=intro-card-float]]:bg-transparent [&_[data-slot=intro-card-float]]:p-0 [&_[data-slot=intro-card-float]]:shadow-none [&_[data-slot=intro-card-float]_[data-slot=card-header]]:px-0 [&_[data-slot=intro-card-float]_[data-slot=card-content]]:px-0"

type IntroCardPoint = { title: React.ReactNode; text: React.ReactNode; lang?: string }

function IntroCardFloat({ className, ...props }: React.ComponentProps<typeof Card>) {
  return <Card look="paper" size="sm" data-slot="intro-card-float" className={cn("relative w-full max-w-64", className)} {...props} />
}

// As wide as the page lets a picture run; a Course Frame that opens on one moves it closer to a phone's edges.
const run = "mx-(--opener-out,var(--prose-out,0px)) w-(--opener-wide,var(--prose-wide,100%))"

// A button on the picture: white glass, so it reads on any foot.
const glass =
  "[&>[data-slot=button]]:h-12.5 [&>[data-slot=button]]:rounded-2xl [&>[data-slot=button]]:border-transparent [&>[data-slot=button]]:bg-on-scrim/22 [&>[data-slot=button]]:px-6 [&>[data-slot=button]]:text-copy [&>[data-slot=button]]:text-on-scrim [&>[data-slot=button]]:backdrop-blur-md [&>[data-slot=button]]:hover:bg-on-scrim/30 [&>[data-slot=button]]:focus-visible:ring-on-scrim/60 [&>[data-slot=button]]:max-md:flex-1"

function IntroCardPicture({
  media,
  top,
  size = "page",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  // An image or a drawing; it fills the picture.
  media: React.ReactNode
  // Over the picture's top edge: a back button, a tag.
  top?: React.ReactNode
  // page opens a page; small is one of two, side by side.
  size?: "page" | "small"
}) {
  return (
    <div
      data-slot="intro-card-picture"
      data-size={size}
      className={cn(
        "@container relative isolate flex flex-col justify-end overflow-hidden rounded-4xl bg-picture-foot text-on-scrim",
        size === "page" ? "min-h-105 md:min-h-100 lg:in-data-[width=open]:min-h-110" : "min-h-55 lg:in-data-[width=open]:min-h-75",
        className
      )}
      {...props}
    >
      <div className={cn("absolute inset-x-0 top-0 -z-10 mask-b-from-75% mask-b-to-92% *:size-full *:object-(--opener-focus,center) *:object-cover", size === "page" ? "h-6/7 md:h-full" : "h-full")}>{media}</div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 mask-t-from-40% mask-t-to-100% backdrop-blur-lg" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-picture-foot from-30% via-picture-foot/70 via-65% to-transparent" />
      {top && <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">{top}</div>}
      <div className={cn("flex flex-col gap-4.5 px-4.5 pb-4.5 @xl:flex-row @xl:items-end @xl:justify-between @xl:gap-8 @xl:px-7 @xl:pb-7", top ? "pt-20" : "pt-12")}>{children}</div>
    </div>
  )
}

function IntroCardFacts({ facts, className }: { facts: string[]; className?: string }) {
  return (
    <ul data-slot="intro-card-facts" className={cn("flex flex-wrap gap-2", className)}>
      {facts.map((fact) => (
        <li key={fact} className="flex min-h-8.5 items-center rounded-full bg-muted px-3.5 text-sm text-muted-foreground tabular-nums">{fact}</li>
      ))}
    </ul>
  )
}

function IntroCard({
  title,
  subtitle,
  subtitleLang,
  eyebrow,
  back,
  description,
  icon,
  aside,
  media,
  seed,
  facts,
  points,
  actions,
  look = "page",
  fill = false,
  mediaFocus,
  breakout = false,
  titleAs: Title = "h1",
  titleLang,
  after,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Card>, "title" | "children" | "look"> & {
  title: React.ReactNode
  // The title's second line, a tone quieter: the same words in the other language, or what it is about.
  subtitle?: React.ReactNode
  subtitleLang?: string
  eyebrow?: React.ReactNode
  // A round button at the picture's top (page look).
  back?: { label: string; href?: string; onClick?: () => void }
  description?: React.ReactNode
  icon?: React.ReactNode
  aside?: React.ReactNode
  media?: React.ReactNode
  seed?: string
  // Grey tags (page look): time, words, how far.
  facts?: string[]
  points?: IntroCardPoint[]
  actions?: React.ReactNode
  look?: "page" | "card"
  // As tall as the window, the picture growing to fit (page look, with a picture).
  fill?: boolean
  // What to keep in view where the picture is cut, as "40% 50%".
  mediaFocus?: string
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
    const own = media !== undefined && media !== null && media !== false
    const beside = !own && aside
    const pictured = media !== false && !beside
    const BackTag = back?.href ? "a" : "button"
    const heading = (
      <Title
        lang={titleLang}
        className="min-w-0 text-[length:var(--text-opener,var(--text-page-title))] leading-(--text-opener--line-height,var(--text-page-title--line-height)) font-medium tracking-(--text-opener--letter-spacing,var(--text-page-title--letter-spacing)) text-balance wrap-break-word"
      >
        {title}
        {subtitle && (
          <>
            {" "}
            <span lang={subtitleLang} className={cn("block", pictured ? "text-on-scrim/62" : "text-muted-foreground")}>{subtitle}</span>
          </>
        )}
      </Title>
    )
    const filled = fill && pictured
    const opening = (
      <>
        {pictured ? (
          <IntroCardPicture
            className={cn(run, filled && "min-h-70 flex-1 md:min-h-70 lg:in-data-[width=open]:min-h-70")}
            style={mediaFocus ? ({ "--opener-focus": mediaFocus } as React.CSSProperties) : undefined}
            media={own ? media : <Scene seed={drawn} />}
            top={
              (back || eyebrow) && (
                <>
                  {back ? (
                    <Button
                      size="icon-xl"
                      aria-label={back.label}
                      nativeButton={BackTag === "button"}
                      render={<BackTag href={back.href} onClick={back.onClick} />}
                      className="rounded-full bg-on-scrim/92 text-picture-foot hover:bg-on-scrim active:bg-on-scrim [&_svg]:size-5"
                    >
                      <ArrowLeftIcon />
                    </Button>
                  ) : (
                    <span />
                  )}
                  {eyebrow && <p className="flex min-h-8.5 items-center rounded-xl bg-picture-foot/80 px-3.5 text-sm">{eyebrow}</p>}
                </>
              )
            }
          >
            <div className="flex min-w-0 items-end gap-3">
              {heading}
              {after}
            </div>
            {actions && <div data-slot="intro-card-actions" className={cn("flex shrink-0 gap-2", glass)}>{actions}</div>}
          </IntroCardPicture>
        ) : (
          <div className={cn("flex flex-col gap-8", beside && "sm:flex-row sm:items-start sm:gap-10")}>
            <div className="min-w-0 flex-1">
              {eyebrow && <p className="mb-3 text-sm text-muted-foreground">{eyebrow}</p>}
              <div className="flex items-start justify-between gap-4 text-foreground">
                {heading}
                {after}
              </div>
              {description && <p className="mt-4 text-[length:var(--text-body)] leading-(--text-body--line-height) text-muted-foreground">{description}</p>}
              {actions && (
                <div data-slot="intro-card-actions" className="mt-6 flex flex-wrap gap-2 [&>[data-slot=button]]:h-11 [&>[data-slot=button]]:rounded-xl [&>[data-slot=button]]:px-5 [&>[data-slot=button]]:text-copy">{actions}</div>
              )}
            </div>
            {beside && <div className={cn("w-full shrink-0 sm:w-44", bare)}>{aside}</div>}
          </div>
        )}
        {pictured && description && <p className="mt-7 text-[length:var(--text-lead)] leading-(--text-lead--line-height) text-foreground">{description}</p>}
        {facts && facts.length > 0 && <IntroCardFacts facts={facts} className={filled && !description ? "mt-4" : "mt-6"} />}
      </>
    )
    return (
      <div data-slot="intro-card" data-look="page" data-fill={filled || undefined} className={cn("flex flex-col", className)} {...rest}>
        {filled ? <div className="flex min-h-[calc(100svh-var(--opener-less,--spacing(6))-env(safe-area-inset-bottom))] flex-col">{opening}</div> : opening}
        {own && aside && <div className={cn("mt-8", bare)}>{aside}</div>}
        {points && points.length > 0 && (
          <div className="mt-10 grid gap-x-8 gap-y-4 border-t pt-5 sm:grid-cols-2">
            {points.map((point, at) => (
              <div key={at} className="flex flex-col gap-1">
                <p lang={point.lang} className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) font-medium text-foreground">{point.title}</p>
                <p className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{point.text}</p>
              </div>
            ))}
          </div>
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

export { IntroCard, IntroCardFacts, IntroCardFloat, IntroCardPicture, IntroCardScore, IntroCardTerm, type IntroCardPoint }

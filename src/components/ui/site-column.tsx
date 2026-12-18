import * as React from "react"
import { cn } from "cn"

// Site Column: the narrow column a small site's page sits in: 440 of
// content in the middle of the window (24 each side on a phone). A part
// that needs more room breaks out to 680 from 768px with md:-mx-30. On wide
// screens (1680px and up) the whole column grows by an eighth, to 495, type,
// spacing and breakouts together, so a line holds the same words and the
// page keeps its shape, only a little larger. grow={false} keeps it at 440.
// The column is its own layer, so a full bleed picture can sit behind it.
// It sets the site register (data-register="site"): every piece inside
// takes a site's type and spacing (body 15 on 24, section heads 24, display
// 48) from the same tokens, with no change of its own.

function SiteColumn({
  grow = true,
  className,
  ...props
}: React.ComponentProps<"div"> & { grow?: boolean }) {
  return (
    <div
      data-slot="site-column"
      data-register="site"
      className={cn("isolate mx-auto flex w-full max-w-122 flex-col px-6", grow && "min-[1680px]:[zoom:1.125]", className)}
      {...props}
    />
  )
}

// A site page is three acts: its promise (the hero), its proof (work,
// story, numbers) and its ask (how to order, questions, the way in).
// SiteAct holds one act: its sections the section interval apart (96 on a
// site). Acts after the first open on a hairline the column's width, half
// the act interval (160) above it and half below, so the page has a pulse
// instead of one even gap. Put the acts straight in the page's main.
function SiteAct({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="site-act"
      className={cn(
        "flex flex-col gap-(--space-section) not-first:mt-[calc(var(--space-act)/2)] not-first:border-t not-first:border-border not-first:pt-[calc(var(--space-act)/2)]",
        className
      )}
      {...props}
    />
  )
}

// SiteHero: the promise, which owns the first screen. It is at least the
// window's height less the 64 header, its words centred in that, so the
// page starts with a decision, not with content stacking from the top. It
// is bounded: never taller than 896 on a tall screen, and on a short
// desktop (about 720) or a phone it simply grows from the top, so the
// line and the actions stay above the fold. 24 above it and below it.
function SiteHero({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="site-hero"
      className={cn("flex min-h-(--size-site-hero) flex-col justify-center py-6", className)}
      {...props}
    />
  )
}

// SiteTile: the one dark tile on a site's page, for the ask at its end. It
// takes Night's tokens whatever the theme, so in Day it is a dark tile on
// the light page and in Night it sits on Night's raised step,
// corners 12. Everything inside (words, buttons, an empty Media Slot's
// halftone, drawn straight on the tile) follows. One per page.
function SiteTile({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="site-tile"
      className={cn("dark relative overflow-hidden rounded-xl bg-card text-foreground [&_[data-slot=media-slot][data-kind=empty]]:bg-transparent", className)}
      {...props}
    />
  )
}

export { SiteColumn, SiteAct, SiteHero, SiteTile }

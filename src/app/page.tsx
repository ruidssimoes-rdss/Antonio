import Link from "next/link"

import { MountainPanel } from "@/components/landing/mountain-panel"
import { SearchPalette } from "@/components/landing/search-palette"
import { WordDrum } from "@/components/landing/word-drum"
import { Button } from "@/components/ui/button"
import { pieces } from "./library/pieces"

// The landing, laid out with superlogical.com's rules: a fixed wordmark,
// a fixed mountain panel on the right, and one column of content left of
// it (hero, release card, credit). --field is the panel's share of the width
// from lg. No top bar here.
export default function Home() {
  const searchable = pieces.map(({ slug, name }) => ({ slug, name }))

  return (
    <main className="flex min-h-dvh flex-col bg-accent [--field:clamp(30vw,calc(100vw_-_4rem_-_47.6rem_-_4rem),40vw)] dark:bg-sidebar">
      {/* The content column. Its right padding keeps clear of the fixed panel. */}
      <div
        data-landing-column
        className="my-8 flex flex-col px-6 pr-[calc(10px+1.5rem)] sm:my-10 sm:px-10 sm:pr-[calc(80px+2.5rem)] lg:my-12 lg:px-16 lg:pr-[calc(var(--field)+4rem)]"
      >
        {/* A 24px header row, as on superlogical.com. The wordmark is fixed
            at the same spot, so it stays put when the page scrolls. */}
        <div className="h-6">
          <p className="fixed top-8 left-6 z-10 text-2xl leading-6 font-medium tracking-[-0.03em] text-foreground sm:top-10 sm:left-10 lg:top-12 lg:left-16">
            António
          </p>
        </div>

        {/* The hero. From md its margins put the active line at the middle
            of the viewport, lifted on short screens. From lg the drum's
            faded words overflow the block. */}
        <div className="mt-44 mb-16 md:[--hero-half-height:max(21.25rem,50svh)] md:[--hero-lift:max(0px,calc(25.5rem_-_var(--hero-half-height)))] md:mt-[max(0px,calc(var(--hero-half-height)_-_3.75rem_-_var(--hero-lift)))] md:mb-[max(calc(1rem_+_var(--hero-lift)),calc(var(--hero-half-height)_-_13.75rem_+_var(--hero-lift)))] lg:[--hero-lift:max(0px,calc(26rem_-_var(--hero-half-height)))] lg:mt-[max(0px,calc(var(--hero-half-height)_-_4.5rem_-_var(--hero-lift)))] lg:mb-[max(calc(1rem_+_var(--hero-lift)),calc(var(--hero-half-height)_-_13.5rem_+_var(--hero-lift)))]">
          <WordDrum />
        </div>

        {/* The release card. Below sm the buttons wrap under the text. */}
        <div className="flex flex-wrap items-center gap-4 self-stretch rounded-xl border border-border bg-card pt-2.5 pr-2.5 pb-2.5 pl-3 sm:flex-nowrap sm:self-start">
          <div className="flex items-center gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-sm font-medium text-secondary-foreground">
              1.0
            </div>
            <div className="text-sm">
              <p className="text-card-foreground">Release 1.0 lands on 4 December.</p>
              {/* WIRE: changelog route */}
              <a href="#" className="text-muted-foreground hover:text-foreground">
                Read the changelog
              </a>
            </div>
          </div>
          <div className="flex gap-1.5 max-sm:basis-full sm:ml-auto">
            <Button nativeButton={false} render={<Link href="/library" />}>
              Browse components
            </Button>
            <SearchPalette pieces={searchable} />
          </div>
        </div>

        <p className="mt-10 text-xs leading-4 text-muted-foreground">Built by Rui Simoes with the António library.</p>
      </div>

      <MountainPanel />
    </main>
  )
}

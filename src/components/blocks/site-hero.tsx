"use client"

import { ArrowRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CardMedia } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { PageHeader, PageHeaderContent, PageHeaderTitle } from "@/components/ui/page-header"
import { RatingDisplay } from "@/components/ui/rating"
import { Text } from "@/components/ui/text"

// Site hero: the top of a site's front page, under the Site nav. A small
// line above the title (what is new), the page's one h1 at the display
// step, two lines that say what the product does, one primary action and
// one quiet one, and the proof under them (the rating and how many said
// so). Beside it a Halftone Field in a media frame, the drifting texture
// that stands in for a picture until there is a real one. Two states: split
// (words on the start side, the field on the end, from 768) and centre
// (the words centred, the field a wide band under them). On a phone both
// stack: words first, then the field.

type SiteHeroState = "split" | "center"

function HeroWords({ center }: { center: boolean }) {
  return (
    <PageHeader align={center ? "center" : "start"} className="gap-6">
      <PageHeaderContent className="max-w-xl gap-3">
        <Text variant="eyebrow">Winter lessons now open in Peniche</Text>
        <PageHeaderTitle level={1} size="display">
          Surf lessons on seven beaches, booked in a minute
        </PageHeaderTitle>
        <Text variant="reading">
          Small groups, boards and wetsuits included, and the forecast checked the evening before. Move a lesson for
          free up to 24 hours ahead.
        </Text>
      </PageHeaderContent>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="lg">Book a lesson</Button>
        <Button size="lg" variant="ghost">
          See the beaches
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <RatingDisplay value={4.9} />
        <Text variant="quiet">4.9 from 2,140 reviews</Text>
      </div>
    </PageHeader>
  )
}

function SiteHeroBlock({ state }: { state?: SiteHeroState }) {
  const center = (state ?? "split") === "center"

  if (center)
    return (
      <section aria-label="Introduction" className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 py-16 md:gap-16 md:py-24">
        <HeroWords center />
        <CardMedia className="aspect-video w-full">
          <HalftoneField seed="mare-hero" className="size-full" />
        </CardMedia>
      </section>
    )

  return (
    <section
      aria-label="Introduction"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24"
    >
      <HeroWords center={false} />
      <CardMedia className="aspect-video w-full md:aspect-square">
        <HalftoneField seed="mare-hero" className="size-full" />
      </CardMedia>
    </section>
  )
}

export { SiteHeroBlock }
export type { SiteHeroState }

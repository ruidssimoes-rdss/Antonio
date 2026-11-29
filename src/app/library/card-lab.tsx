import type { ReactNode } from "react"

import { MoreHorizontalIcon, WavesIcon } from "@/components/icons"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

// The Card lab at the foot of /library/card: five looks for the Card's
// slots, live in Day and Night, for a pick. A preview, not pieces: the Card
// piece and its API do not change. Each is built from the same tokens the
// Card uses (its ring, radius, spacing and fills).

// Ericeira at dawn, from the theme's tokens, as on Image Compare.
function Dawn() {
  return (
    <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block h-28 w-full">
      <defs>
        <linearGradient id="card-lab-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cobalt)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--warning)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="card-lab-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--info)" />
          <stop offset="1" stopColor="var(--cobalt)" />
        </linearGradient>
      </defs>
      <rect width="300" height="150" fill="var(--background)" />
      <rect width="300" height="90" fill="url(#card-lab-sky)" />
      <circle cx="210" cy="70" r="16" fill="var(--warning)" opacity="0.85" />
      <rect y="84" width="300" height="40" fill="url(#card-lab-sea)" />
      <path d="M0 98 Q 40 90 80 98 T 160 98 T 240 98 T 320 98" fill="none" stroke="var(--background)" strokeOpacity="0.6" />
      <path d="M0 122 Q 80 110 160 120 T 300 114 L 300 150 L 0 150 Z" fill="var(--warning)" opacity="0.45" />
    </svg>
  )
}

// The media slot: the image on the card's top edge, 6px in, its corners at
// 6 so they stay concentric with the card's 12.
function Media() {
  return (
    <div className="p-1.5 pb-0">
      <div className="overflow-hidden rounded-md">
        <Dawn />
      </div>
    </div>
  )
}

// The plain look's text: title and line, at the card's own spacing.
function PlainBody() {
  return (
    <div className="flex flex-col gap-1 px-(--card-spacing)">
      <p className="font-medium">Ericeira, Saturday</p>
      <p className="text-muted-foreground">12 lessons booked, 3 on weather hold.</p>
    </div>
  )
}

const looks: { letter: string; name: string; card: ReactNode }[] = [
  {
    letter: "A",
    name: "Default look",
    card: (
      <Card>
        <CardHeader>
          <CardTitle>Ericeira, Saturday</CardTitle>
          <CardAction>
            <Button variant="ghost" size="icon" aria-label="Ericeira actions">
              <MoreHorizontalIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>12 lessons booked, 3 on weather hold.</CardContent>
        <CardFooter>
          <Button>Open</Button>
        </CardFooter>
      </Card>
    ),
  },
  {
    letter: "B",
    name: "Plain look",
    card: (
      <Card>
        <PlainBody />
      </Card>
    ),
  },
  {
    letter: "C",
    name: "Icon slot",
    card: (
      <Card>
        <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-2.5">
          <BrandMark className="row-span-2 bg-bubble-tint text-foreground">
            <WavesIcon />
          </BrandMark>
          <CardTitle className="col-span-1 col-start-2">Ericeira, Saturday</CardTitle>
          <CardDescription className="col-start-2">Swell 1.2 m, offshore</CardDescription>
        </CardHeader>
        <CardContent>12 lessons booked, 3 on weather hold.</CardContent>
        <CardFooter>
          <Button>Open</Button>
        </CardFooter>
      </Card>
    ),
  },
  {
    letter: "D",
    name: "Media slot",
    card: (
      <Card className="pt-0">
        <Media />
        <CardHeader>
          <CardTitle>Ericeira, Saturday</CardTitle>
        </CardHeader>
        <CardContent>12 lessons booked, 3 on weather hold.</CardContent>
        <CardFooter>
          <Button>Open</Button>
        </CardFooter>
      </Card>
    ),
  },
  {
    letter: "E",
    name: "Plain plus media",
    card: (
      <Card className="pt-0">
        <Media />
        <PlainBody />
      </Card>
    ),
  },
]

function CardLab() {
  return (
    <section aria-labelledby="card-lab" className="mt-12 flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id="card-lab" className="text-sm font-medium">
          Lab
        </h2>
        <p className="text-sm text-muted-foreground">
          Five looks for the Card&apos;s slots, Day and Night, to pick from. Nothing here ships yet.
        </p>
      </div>
      {(["light", "dark"] as const).map((theme) => (
        <div key={theme} className={`${theme} flex flex-col gap-4 rounded-xl border border-border bg-background p-6 text-foreground`}>
          <p className="text-xs text-muted-foreground">{theme === "light" ? "Day" : "Night"}</p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {looks.map(({ letter, name, card }) => (
              <div key={letter} className="flex flex-col gap-2.5">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{letter}</span> {name}
                </p>
                {card}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export { CardLab }

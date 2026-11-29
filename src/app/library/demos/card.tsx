import { EyeIcon, MoreHorizontalIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardMedia,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Row } from "./row"

const smallCards = [
  { title: "Bookings", body: "312 lessons booked for December." },
  { title: "Schools", body: "Six schools, from Ericeira to Sagres." },
  { title: "Releases", body: "Maré 2.4 is next. Tag due Fri 4 Dec." },
]

// Ericeira at dawn, drawn from the theme's tokens, as on Image Compare.
function Dawn({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block h-28 w-full">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cobalt)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--warning)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--info)" />
          <stop offset="1" stopColor="var(--cobalt)" />
        </linearGradient>
      </defs>
      <rect width="300" height="150" fill="var(--background)" />
      <rect width="300" height="90" fill={`url(#${id}-sky)`} />
      <circle cx="210" cy="70" r="16" fill="var(--warning)" opacity="0.85" />
      <rect y="84" width="300" height="40" fill={`url(#${id}-sea)`} />
      <path d="M0 98 Q 40 90 80 98 T 160 98 T 240 98 T 320 98" fill="none" stroke="var(--background)" strokeOpacity="0.6" />
      <path d="M0 122 Q 80 110 160 120 T 300 114 L 300 150 L 0 150 Z" fill="var(--warning)" opacity="0.45" />
    </svg>
  )
}

// A to E: both looks and both slots, each from the piece.
const looks = [
  {
    letter: "A",
    name: "Default",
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
    name: "Plain",
    card: (
      <Card look="plain">
        <CardHeader>
          <CardTitle>Ericeira, Saturday</CardTitle>
          <CardDescription>12 lessons booked, 3 on weather hold.</CardDescription>
        </CardHeader>
      </Card>
    ),
  },
  {
    letter: "C",
    name: "Icon",
    card: (
      <Card>
        <CardHeader>
          <CardIcon>
            <WavesIcon />
          </CardIcon>
          <CardTitle>Ericeira, Saturday</CardTitle>
          <CardDescription>Swell 1.2 m, offshore</CardDescription>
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
    name: "Media",
    card: (
      <Card>
        <CardMedia>
          <Dawn id="card-d" />
        </CardMedia>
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
    name: "Plain with media",
    card: (
      <Card look="plain">
        <CardMedia>
          <Dawn id="card-e" />
        </CardMedia>
        <CardHeader>
          <CardTitle>Ericeira, Saturday</CardTitle>
          <CardDescription>12 lessons booked, 3 on weather hold.</CardDescription>
        </CardHeader>
      </Card>
    ),
  },
]

function CardDemo() {
  return (
    <>
    <Row label="With action and footer">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Maré 2.4</CardTitle>
          <CardAction>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Maré 2.4 actions"
                  />
                }
              >
                <MoreHorizontalIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem>Rename</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem variant="destructive">
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardAction>
        </CardHeader>
        <CardContent>
          New booking flow and weather holds. Tag due Fri 4 Dec.
        </CardContent>
        <CardFooter>
          <Button variant="secondary" size="icon" aria-label="View">
            <EyeIcon />
          </Button>
          <Button>Export</Button>
        </CardFooter>
      </Card>
    </Row>
    <Row label="No footer">
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {smallCards.map(({ title, body }) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>{body}</CardContent>
          </Card>
        ))}
      </div>
    </Row>
    <Row label="Looks and slots: A default, B plain, C icon, D media, E plain with media">
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {looks.map(({ letter, name, card }) => (
          <div key={letter} className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{letter}</span> {name}
            </p>
            {card}
          </div>
        ))}
      </div>
    </Row>
    </>
  )
}

export { CardDemo }

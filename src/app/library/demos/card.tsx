import { EyeIcon, MoreHorizontalIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Text } from "@/components/ui/text"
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

import { SelectableCards } from "./card-selectable"
import { Row } from "./row"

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

function CardDemo() {
  return (
    <>
      <Row label="Default: a card that does something" id="default">
        <Card className="w-75 max-w-full">
          <CardHeader>
            <CardTitle>Ericeira, Saturday</CardTitle>
            <CardDescription>12 lessons booked, 3 on weather hold.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button>Open</Button>
            <Button variant="secondary" size="icon" aria-label="Ericeira actions">
              <MoreHorizontalIcon />
            </Button>
          </CardFooter>
        </Card>
      </Row>
      <Row label="Plain: a card that only tells" id="plain">
        <Card look="plain" className="w-75 max-w-full">
          <CardHeader>
            <CardTitle>Ericeira, Saturday</CardTitle>
            <CardDescription>12 lessons booked, 3 on weather hold.</CardDescription>
          </CardHeader>
        </Card>
      </Row>
      <Row label="Section: a part of an app panel, no box" id="section-inside-an-app-panel">
        <div className="w-140 max-w-full">
          <Card look="section">
            <CardHeader>
              <CardTitle>Recent bookings</CardTitle>
              <CardDescription>The last seven days, every school</CardDescription>
              <CardAction>
                <Button variant="ghost">View all</Button>
              </CardAction>
            </CardHeader>
            <CardContent className="text-muted-foreground">104 bookings, 7 cancelled.</CardContent>
          </Card>
        </div>
      </Row>
      <Row label="Paper: a page in a preview" id="paper">
        <div className="w-100 max-w-full">
          <Card look="paper">
            <div className="flex items-baseline justify-between gap-3">
              <Text variant="strong">Maré Surf Schools, liability waiver</Text>
              <Text variant="small">Page 1 of 2</Text>
            </div>
            <Text variant="reading">
              I can swim 50 metres without help. I will follow the instructor, stay inside the area they set, and leave the
              water when they say.
            </Text>
          </Card>
        </div>
      </Row>
      <Row label="Slot: icon" id="icon">
        <Card className="w-75 max-w-full">
          <CardHeader>
            <CardTitle>Ericeira, Saturday</CardTitle>
            <CardDescription>Swell 1.2 m, offshore</CardDescription>
            <CardIcon>
              <WavesIcon />
            </CardIcon>
          </CardHeader>
          <CardContent className="text-muted-foreground">12 lessons booked, 3 on weather hold.</CardContent>
          <CardFooter>
            <Button>Open</Button>
          </CardFooter>
        </Card>
      </Row>
      <Row label="Slot: media" id="media">
        <Card className="w-100 max-w-full">
          <CardMedia>
            <Dawn id="card-d" />
          </CardMedia>
          <CardHeader>
            <CardTitle>Ericeira, Saturday</CardTitle>
            <CardDescription>12 lessons booked, 3 on weather hold.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button>Open</Button>
          </CardFooter>
        </Card>
      </Row>
      <Row label="Slots: action and footer" id="with-action-and-footer">
        <Card className="w-100 max-w-full">
          <CardHeader>
            <CardTitle>Maré 2.4</CardTitle>
            <CardDescription>New booking flow and weather holds. Tag due Fri 4 Dec.</CardDescription>
            <CardAction>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" size="icon" aria-label="Maré 2.4 actions" />}
                >
                  <MoreHorizontalIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem>Rename</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardAction>
          </CardHeader>
          <CardFooter>
            <Button variant="secondary" size="icon" aria-label="View">
              <EyeIcon />
            </Button>
            <Button>Export</Button>
          </CardFooter>
        </Card>
      </Row>
      <Row label="Plain with media" id="plain-with-media">
        <Card look="plain" className="w-100 max-w-full">
          <CardMedia>
            <Dawn id="card-e" />
          </CardMedia>
          <CardHeader>
            <CardTitle>Ericeira, Saturday</CardTitle>
            <CardDescription>12 lessons booked, 3 on weather hold.</CardDescription>
          </CardHeader>
        </Card>
      </Row>
      <Row label="Selectable: a click selects, a double click or Enter opens" id="selectable">
        <SelectableCards />
      </Row>
    </>
  )
}

export { CardDemo }

import { EyeIcon, MoreHorizontalIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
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
    </>
  )
}

export { CardDemo }

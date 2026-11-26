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
  { title: "Foundations", body: "Colour, type, sizes and states." },
  { title: "Library", body: "14 components, built on the foundations." },
  { title: "Releases", body: "Release 1.0 is next. Tag due Fri 4 Dec." },
]

function CardDemo() {
  return (
    <>
    <Row label="With action and footer">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Release 1.0</CardTitle>
          <CardAction>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Release 1.0 actions"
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
          14 components and the foundations. Tag due Fri 4 Dec.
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

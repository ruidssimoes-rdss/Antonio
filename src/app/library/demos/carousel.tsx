import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import { SpringWheelExample } from "./relatives"
import { Row } from "./row"

const schools = [
  { name: "Ericeira", note: "12 instructors, all levels" },
  { name: "Baleal", note: "Beginner and Improver" },
  { name: "Costa da Caparica", note: "Boards and wetsuits included" },
  { name: "Carcavelos", note: "Lessons from 08:00" },
  { name: "Sagres", note: "Private lessons only" },
]

// Each card sits in 4px of inner padding, so its border and corners stay
// inside the carousel's clip.
function SchoolCard({ name, note }: { name: string; note: string }) {
  return (
    <div className="p-1">
      <Card>
        <CardHeader>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{note}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}

// The arrows sit 48px outside each carousel, so each one gets 48px of room.
function CarouselDemo() {
  return (
    <>
      <Row label="One at a time">
        <div className="max-w-full px-12">
          <Carousel className="w-xs max-w-full">
            <CarouselContent>
              {schools.map((school) => (
                <CarouselItem key={school.name}>
                  <SchoolCard {...school} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Row>
      <Row label="Several at once">
        <div className="max-w-full px-12">
          <Carousel className="w-lg max-w-full" opts={{ align: "start" }}>
            <CarouselContent>
              {schools.map((school) => (
                <CarouselItem key={school.name} className="basis-1/2">
                  <SchoolCard {...school} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Row>
      <Row label="Vertical">
        <div className="max-w-full px-12 py-12">
          <Carousel orientation="vertical" className="w-xs max-w-full" opts={{ align: "start" }}>
            <CarouselContent className="h-54">
              {schools.map((school) => (
                <CarouselItem key={school.name} className="basis-1/2">
                  <SchoolCard {...school} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Row>
      <SpringWheelExample />
    </>
  )
}

export { CarouselDemo }

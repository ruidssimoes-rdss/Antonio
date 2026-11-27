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

import { Row } from "./row"

const pieces = [
  { name: "Button", note: "5 variants, 3 sizes" },
  { name: "Card", note: "Default and small" },
  { name: "Dialog", note: "Form and confirmation" },
  { name: "Select", note: "Single choice from a list" },
  { name: "Table", note: "Rows of tokens" },
]

// Each card sits in 4px of inner padding, as in stock shadcn, so its border
// and corners stay inside the carousel's clip.
function PieceCard({ name, note }: { name: string; note: string }) {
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
        <div className="px-12">
          <Carousel className="w-xs max-w-full">
            <CarouselContent>
              {pieces.map((piece) => (
                <CarouselItem key={piece.name}>
                  <PieceCard {...piece} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Row>
      <Row label="Several at once">
        <div className="px-12">
          <Carousel className="w-lg max-w-full" opts={{ align: "start" }}>
            <CarouselContent>
              {pieces.map((piece) => (
                <CarouselItem key={piece.name} className="basis-1/2">
                  <PieceCard {...piece} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Row>
      <Row label="Vertical">
        <div className="px-12 py-12">
          <Carousel orientation="vertical" className="w-xs max-w-full" opts={{ align: "start" }}>
            <CarouselContent className="h-[216px]">
              {pieces.map((piece) => (
                <CarouselItem key={piece.name} className="basis-1/2">
                  <PieceCard {...piece} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </Row>
    </>
  )
}

export { CarouselDemo }

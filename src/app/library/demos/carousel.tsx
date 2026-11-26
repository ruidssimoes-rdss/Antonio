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

function PieceCard({ name, note }: { name: string; note: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{note}</CardDescription>
      </CardHeader>
    </Card>
  )
}

function CarouselDemo() {
  return (
    <>
    <Row label="One at a time">
      <Carousel className="mx-12 w-full max-w-xs">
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
    </Row>
    <Row label="Several at once">
      <Carousel className="mx-12 w-full max-w-xl" opts={{ align: "start" }}>
        <CarouselContent>
          {pieces.map((piece) => (
            <CarouselItem key={piece.name} className="basis-1/2 md:basis-1/3">
              <PieceCard {...piece} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </Row>
    <Row label="Vertical">
      <Carousel
        orientation="vertical"
        className="mx-12 my-12 w-full max-w-xs"
        opts={{ align: "start" }}
      >
        <CarouselContent className="h-56">
          {pieces.map((piece) => (
            <CarouselItem key={piece.name} className="basis-1/2">
              <PieceCard {...piece} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </Row>
    </>
  )
}

export { CarouselDemo }

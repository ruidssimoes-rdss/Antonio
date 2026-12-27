import { Button } from "@/components/ui/button"
import { Spinner, type SpinnerVariant } from "@/components/ui/spinner"

import { WorkingLineExample } from "./relatives"
import { Row } from "./row"

const looks: { variant: SpinnerVariant; name: string }[] = [
  { variant: "ticks", name: "Ticks" },
  { variant: "ring", name: "Ring" },
  { variant: "dots", name: "Dots (default)" },
  { variant: "bars", name: "Bars" },
  { variant: "pixels", name: "Pixels" },
  { variant: "arc", name: "Arc" },
]

function SpinnerDemo() {
  return (
    <>
      <Row label="Looks">
        {looks.map(({ variant, name }) => (
          <div key={variant} className="flex w-24 flex-col items-center gap-3">
            <span className="text-xs text-muted-foreground">{name}</span>
            <Spinner variant={variant} className="size-7" />
            <Button>
              <Spinner variant={variant} data-icon="inline-start" /> Saving
            </Button>
          </div>
        ))}
      </Row>
      <Row label="Sizes">
        <div className="flex items-center gap-6">
          <Spinner className="size-3" />
          <Spinner />
          <Spinner className="size-6" />
        </div>
      </Row>
      <WorkingLineExample />
    </>
  )
}

export { SpinnerDemo }

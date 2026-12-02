import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { theme } from "./theme"

// One foundation page's stage content each, drawn from the theme.

// Day and Night -------------------------------------------------------------

function DayAndNightSpecimen() {
  const { scale } = theme()
  const ceiling = scale.find(({ step }) => step === "300")
  return (
    <div className="flex w-160 max-w-full flex-col gap-8">
      <div className="grid grid-cols-2 gap-5">
        {(["light", "dark"] as const).map((mode) => (
          <div key={mode} className={mode}>
            <Card className="bg-background text-foreground">
              <CardHeader>
                <CardTitle>{mode === "light" ? "Day" : "Night"}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">Maré 2.4</p>
                  <p className="text-sm text-muted-foreground">In review, tag due Fri 4 Dec.</p>
                </div>
                <div className="flex gap-2">
                  <Button tabIndex={-1}>Publish</Button>
                  <Button variant="secondary" tabIndex={-1}>
                    Preview
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
      <p className="text-sm">
        Night ceiling: no Night value is lighter than 300 {ceiling?.hex}, so text and Primary never glare.
      </p>
      <p className="text-sm text-muted-foreground">
        The page&apos;s root carries the class dark for Night and theme-light for Day. A pick on the toggle is kept in
        this browser and comes back on the next visit; until one is made, the page follows the system setting. Inside
        Night, the class light brings Day back for one sample, as on the card above.
      </p>
    </div>
  )
}

export { DayAndNightSpecimen }

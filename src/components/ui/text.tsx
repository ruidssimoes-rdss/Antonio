import * as React from "react"
import { cn } from "cn"

// Text: a line of quiet text in the body size, muted, for the lines around
// a form or a list that are not a label, a description or an error: "New
// to Maré? Create an account", a sent message. A Link inside keeps its own
// colour.

function Text({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="text" className={cn("text-sm text-muted-foreground", className)} {...props} />
}

export { Text }

import * as React from "react"
import { cn } from "cn"

// Site Column: the narrow column a small site's page sits in: 440 of
// content in the middle of the window (24 each side on a phone). A part
// that needs more room breaks out to 680 from 768px with md:-mx-30. On wide
// screens (1680px and up) the whole column grows by an eighth, to 495, type,
// spacing and breakouts together, so a line holds the same words and the
// page keeps its shape, only a little larger. grow={false} keeps it at 440.
// The column is its own layer, so a full bleed picture can sit behind it.

function SiteColumn({
  grow = true,
  className,
  ...props
}: React.ComponentProps<"div"> & { grow?: boolean }) {
  return (
    <div
      data-slot="site-column"
      className={cn("isolate mx-auto flex w-full max-w-122 flex-col px-6", grow && "min-[1680px]:[zoom:1.125]", className)}
      {...props}
    />
  )
}

export { SiteColumn }

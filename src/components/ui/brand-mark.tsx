import * as React from "react"
import { cn } from "cn"

// Brand Mark: an app's logo on a Primary square, so the brand layer
// (--brand, --brand-foreground) colours it. Default is 32 with a 16 icon,
// the App Shell's brand row; lg is 40 with a 20 icon, for a screen that
// stands alone, like Sign in. Pass the logo as its child. It is decoration
// beside the app's name; alone, give it an aria-label and role="img".
// sm is 24 with a 16 icon. look "plain" drops the tile: the logo alone in
// the text colour, filling the mark (App Shell's Strip sidebar, Sign in).

const sizes = {
  sm: "size-6 rounded-sm [&_svg]:size-4",
  default: "size-8 rounded-md [&_svg]:size-4",
  lg: "size-10 rounded-lg [&_svg]:size-5",
} as const

function BrandMark({
  size = "default",
  look = "tile",
  className,
  ...props
}: React.ComponentProps<"span"> & { size?: keyof typeof sizes; look?: "tile" | "plain" }) {
  return (
    <span
      data-slot="brand-mark"
      data-size={size}
      data-look={look}
      className={cn(
        "flex shrink-0 items-center justify-center",
        sizes[size],
        look === "tile" ? "bg-primary text-primary-foreground" : "text-foreground [&_svg]:size-full",
        className
      )}
      {...props}
    />
  )
}

export { BrandMark }

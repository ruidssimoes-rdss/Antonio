import * as React from "react"
import { cn } from "cn"

// Brand Mark: an app's logo on a Primary square, so the brand layer
// (--brand, --brand-foreground) colours it. Default is 32 with a 16 icon,
// the App Shell's brand row; lg is 40 with a 20 icon, for a screen that
// stands alone, like Sign in. Pass the logo as its child. It is decoration
// beside the app's name; alone, give it an aria-label and role="img".

const sizes = {
  default: "size-8 rounded-md [&_svg]:size-4",
  lg: "size-10 rounded-lg [&_svg]:size-5",
} as const

function BrandMark({
  size = "default",
  className,
  ...props
}: React.ComponentProps<"span"> & { size?: keyof typeof sizes }) {
  return (
    <span
      data-slot="brand-mark"
      data-size={size}
      className={cn(
        "flex shrink-0 items-center justify-center bg-primary text-primary-foreground",
        sizes[size],
        className
      )}
      {...props}
    />
  )
}

export { BrandMark }

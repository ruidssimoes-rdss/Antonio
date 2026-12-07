import * as React from "react"
import { cn } from "cn"

// Brand Sphere: a small round mark in the site owner's brand colour, lit
// from above: a soft gradient from a lighter step at the top, through the
// colour, to a deeper step at the foot. One colour makes all three, so any
// brand gets the same sphere in its own colour. It reads --brand (then
// --primary); color sets it for one sphere. tone "empty" is the other side of
// a conversation: a plain muted circle with a hairline. Still, no motion.
// Sizes: sm 20, default 24, lg 32.

const sizes = { sm: "size-5", default: "size-6", lg: "size-8" } as const

function BrandSphere({
  tone = "brand",
  size = "default",
  color,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"span">, "color" | "children"> & {
  tone?: "brand" | "empty"
  size?: keyof typeof sizes
  // Any CSS colour; leave it out to follow the brand token.
  color?: string
}) {
  return (
    <span
      aria-hidden="true"
      data-slot="brand-sphere"
      data-tone={tone}
      className={cn(
        "inline-block shrink-0 rounded-full",
        sizes[size],
        tone === "brand"
          ? "[background:linear-gradient(to_bottom,color-mix(in_oklab,var(--sphere)_50%,white),var(--sphere)_55%,color-mix(in_oklab,var(--sphere)_60%,black))]"
          : "border border-border bg-muted",
        className
      )}
      style={{ "--sphere": color ?? "var(--brand, var(--primary))", ...style } as React.CSSProperties}
      {...props}
    />
  )
}

export { BrandSphere }

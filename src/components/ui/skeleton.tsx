import { cn } from "cn"

// A loading look, like the spinners: with reduced motion the pulse slows to
// a 3s cycle instead of stopping. shape "circle" (Batch 37) is round, for
// an avatar's place.
function Skeleton({
  className,
  shape = "default",
  ...props
}: React.ComponentProps<"div"> & { shape?: "default" | "circle" }) {
  return (
    <div
      data-slot="skeleton"
      data-shape={shape}
      className={cn("animate-pulse rounded-md bg-track motion-reduce:[animation-duration:3s]", shape === "circle" && "rounded-full", className)}
      {...props}
    />
  )
}

export { Skeleton }

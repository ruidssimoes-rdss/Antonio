import { cn } from "cn"

// A loading look, like the spinners: with reduced motion the pulse slows to
// a 3s cycle instead of stopping.
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-track motion-reduce:[animation-duration:3s]", className)}
      {...props}
    />
  )
}

export { Skeleton }

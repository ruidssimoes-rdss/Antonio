import type { ReactNode } from "react"
import { cn } from "cn"

// The head of every page: its name on the left, what you can do with it on
// the right, on the ground above the cards. Where the strip of tabs already
// says the name (Foundations and Patterns on a small screen) it is only read
// out.
function PageHead({ name, named = false, className, children }: { name: string; named?: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("flex min-h-11 min-w-0 items-center gap-1 wide:col-span-6", named && (children ? "justify-end" : "min-h-0 wide:min-h-11"), className)}>
      <h1 className={cn("mr-auto truncate text-heading font-medium tracking-(--text-heading--letter-spacing)", named && "sr-only wide:not-sr-only wide:mr-auto wide:truncate")}>{name}</h1>
      {children}
    </div>
  )
}

export { PageHead }

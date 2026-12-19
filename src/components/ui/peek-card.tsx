import * as React from "react"
import { cn } from "cn"

// Peek Card: a card in two halves for a site's "how it works": the intro on
// the start side (a mark, a title, a short line), and on the end side a panel
// that peeks in from the edge, running off the card's end and foot like a
// window into the product (a message thread, an order, a booking). The card
// is a hairline box, radius 12, on the card surface; the panel sits on the
// page colour with its own hairline and a 12 corner where it shows. The
// halves sit side by side only when the card itself is 576 wide or more;
// in a site's 440 column and on a phone they stack and the panel peeks in
// under the intro. One signal: the raised edge (a hairline in Day, the
// raised fill alone in Night).
// PeekCardPanel takes a title for its top row; its children are the content.

function PeekCard({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="peek-card"
      className={cn("@container/peek-card overflow-hidden rounded-xl border border-(--raised-edge) bg-card text-card-foreground", className)}
      {...props}
    >
      <div className="grid @xl/peek-card:grid-cols-2">{children}</div>
    </div>
  )
}

function PeekCardIntro({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="peek-card-intro" className={cn("flex flex-col gap-4 p-6", className)} {...props} />
}

function PeekCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="peek-card-title" className={cn("text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground", className)} {...props} />
}

function PeekCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="peek-card-description" className={cn("text-sm text-muted-foreground", className)} {...props} />
}

function PeekCardPanel({
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title?: React.ReactNode }) {
  return (
    <div data-slot="peek-card-panel" className={cn("flex min-h-0 pl-6 @xl/peek-card:pt-6", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col rounded-tl-xl border-t border-l border-border bg-background">
        {title ? <div className="flex h-10 items-center border-b border-border px-4 text-sm text-muted-foreground">{title}</div> : null}
        <div className="flex flex-col gap-5 p-4 pb-6">{children}</div>
      </div>
    </div>
  )
}

export { PeekCard, PeekCardIntro, PeekCardTitle, PeekCardDescription, PeekCardPanel }

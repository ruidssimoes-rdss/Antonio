"use client"

import * as React from "react"
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { ScrollTicks } from "@/components/ui/scroll-progress"
import { ArrowDownIcon } from "@/components/icons"

function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>
) {
  return <MessageScrollerPrimitive.Provider {...props} />
}

function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

// Scrolls with António's waveform scroll in place of the native bar, with
// 12px of room for it while it overflows; the thread's own jumps (a new
// message landing) do not set it off, only the reader's scrolling. That room, or a window
// resize, narrows the thread and its text rewraps, taller or shorter; a
// thread sitting at its end stays at its end (it opened 22px short of it at
// 390: it scrolled to the end, then the room came and the text grew 22px).
function MessageScrollerViewport({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  const setRefs = React.useCallback(
    (el: HTMLDivElement | null) => {
      setViewport(el)
      if (typeof ref === "function") ref(el)
      else if (ref) ref.current = el
    },
    [ref]
  )
  // Before the first paint, so the width and height it starts from are the
  // ones before the ticks' room comes. At the end means at the end of the
  // thread as it was before the change: the scroll event comes only after
  // the text has rewrapped.
  React.useLayoutEffect(() => {
    const content = viewport?.querySelector(":scope > [data-slot=message-scroller-content]")
    if (!viewport || !content) return
    let width = content.getBoundingClientRect().width
    let height = viewport.scrollHeight
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.borderBoxSize[0]?.inlineSize ?? entry.contentRect.width
      const atEnd = viewport.scrollTop + viewport.clientHeight >= height - 1
      if (next !== width && atEnd) viewport.scrollTop = viewport.scrollHeight
      width = next
      height = viewport.scrollHeight
    })
    observer.observe(content, { box: "border-box" })
    return () => observer.disconnect()
  }, [viewport])
  return (
    <>
      <MessageScrollerPrimitive.Viewport
        ref={setRefs}
        data-slot="message-scroller-viewport"
        className={cn(
          "no-scrollbar size-full min-h-0 min-w-0 scroll-fade-b overflow-y-auto overscroll-contain contain-content data-overflowing:pr-3 data-pending-scroll:invisible",
          className
        )}
        {...props}
      />
      <ScrollTicks target={viewport} userOnly className="absolute inset-y-0 right-0 w-1.5" />
    </>
  )
}

// The bottom gap is always there, so nothing moves when the jump to end
// button comes or goes: its 16px offset, its 24px height and the 8px step
// (48px), so the last bubble's text never sits under it. Put side and top
// padding on the content with px and pt, since a p- class would replace it.
function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-6 pb-12", className)}
      {...props}
    />
  )
}

// Every message is drawn. Skipping the ones out of view (content-visibility)
// left Safari with a 160px guess for each until it drew it, so the thread
// opened at the wrong height and jumped when scrolled up.
function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "min-w-0 shrink-0",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerButton({
  direction = "end",
  className,
  children,
  render,
  variant = "secondary",
  size = "icon-sm",
  onClick,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Button> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      data-direction={direction}
      data-variant={variant}
      data-size={size}
      direction={direction}
      className={cn(
        "absolute inset-s-1/2 -translate-x-1/2 border-border bg-background text-foreground transition-[translate,scale,opacity] duration-quick hover:bg-accent hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-overlay data-[active=false]:ease-even data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-drum data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180",
        className
      )}
      render={render ?? <Button variant={variant} size={size} />}
      // The button hides itself once used: hand its focus to the thread
      // (the viewport takes focus), so it does not fall to the page.
      onClick={(event) => {
        onClick?.(event)
        const button = event.currentTarget
        if (document.activeElement !== button) return
        button
          .closest("[data-slot=message-scroller]")
          ?.querySelector<HTMLElement>("[data-slot=message-scroller-viewport]")
          ?.focus({ preventScroll: true })
      }}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon
          />
          <span className="sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  )
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}

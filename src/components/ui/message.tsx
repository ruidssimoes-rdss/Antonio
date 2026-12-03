import * as React from "react"
import { cn } from "cn"

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse",
        className
      )}
      {...props}
    />
  )
}

// align "top" (Batch 37) sits the avatar beside the message's first line, for
// notes in a narrow panel; "bottom", the default, beside its last.
function MessageAvatar({
  className,
  align = "bottom",
  ...props
}: React.ComponentProps<"div"> & { align?: "top" | "bottom" }) {
  return (
    <div
      data-slot="message-avatar"
      data-align={align}
      className={cn(
        "flex w-fit min-w-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted group-has-data-[slot=message-footer]/message:-translate-y-8",
        align === "top" && "self-start group-has-data-[slot=message-footer]/message:translate-y-0",
        className
      )}
      {...props}
    />
  )
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end",
        className
      )}
      {...props}
    />
  )
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0",
        className
      )}
      {...props}
    />
  )
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        "flex max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end",
        className
      )}
      {...props}
    />
  )
}

// The bubble and its actions on one line (added): put the Bubble, then
// MessageActions, inside. The actions sit on the bubble's outer side, the
// right of a start message and the left of an end one, centred on it.
function MessageBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-body"
      className={cn(
        "flex max-w-full min-w-0 items-center gap-1 group-data-[align=end]/message:flex-row-reverse",
        className
      )}
      {...props}
    />
  )
}

// A message's actions (added): small ghost icon buttons, and a menu for the
// rest. They fade in while the pointer is on the message or focus is inside
// it, and stay while their menu is open; on a touch screen, with no hover,
// they always show. Give it an aria-label (the row is a toolbar).
function MessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="toolbar"
      data-slot="message-actions"
      className={cn(
        "flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity duration-quick ease-even group-focus-within/message:opacity-100 group-hover/message:opacity-100 has-aria-expanded:opacity-100 pointer-coarse:opacity-100 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

export {
  MessageBody,
  MessageActions,
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
}

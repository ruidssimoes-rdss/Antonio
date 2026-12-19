"use client"

import * as React from "react"
import { cn } from "cn"

import { InfoIcon, TriangleAlertIcon, XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Banner: a full width notice across the top of a page or panel. One line of
// text, an optional action and an optional dismiss button. The tone colours
// the icon only; the strip and the text stay neutral.

const toneIcon = {
  info: { Icon: InfoIcon, className: "text-info" },
  warning: { Icon: TriangleAlertIcon, className: "text-warning" },
} as const

function Banner({
  tone = "info",
  onDismiss,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { tone?: keyof typeof toneIcon; onDismiss?: () => void }) {
  const { Icon, className: iconClass } = toneIcon[tone]
  return (
    <div
      role="status"
      data-slot="banner"
      data-tone={tone}
      className={cn(
        "flex w-full min-w-0 items-center gap-2.5 rounded-lg border border-transparent bg-muted py-1.5 pr-1.5 pl-3 text-sm text-foreground",
        className
      )}
      {...props}
    >
      <Icon className={cn("size-4 shrink-0", iconClass)} />
      {children}
      {onDismiss && (
        <Button variant="ghost" size="icon" aria-label="Dismiss" onClick={onDismiss} className="text-muted-foreground">
          <XIcon />
        </Button>
      )}
    </div>
  )
}

// The message takes the free width, so the action and dismiss sit at the end.
function BannerText({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="banner-text"
      className={cn("min-w-0 flex-1 py-1 *:[strong]:font-medium", className)}
      {...props}
    />
  )
}

function BannerAction({ className, ...props }: React.ComponentProps<typeof Button>) {
  return <Button variant="outline" size="sm" className={cn("shrink-0", className)} {...props} />
}

export { Banner, BannerText, BannerAction }

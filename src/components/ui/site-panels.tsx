import * as React from "react"
import { cn } from "cn"

// Site Panels: a row of panels side by side on a site's page, for a few
// ways in (connect, install, read the docs) or a few plans. Each panel is a
// column of its own: a mark or a name, a line, a list, and an action that
// sits at its foot, so the actions line up across the row. On a phone, and
// under 768px, the panels stack.
// Two looks:
// - "frame": one hairline frame with 12 corners, the panels split by
//   hairlines, on the card surface (the raised edge: a hairline in Day, the
//   raised fill alone in Night).
// - "rules": no frame and no fill, a hairline above and below the row and
//   between the panels, so the row reads as part of the page.
// columns sets how many sit side by side from 768px (2, 3 or 4; 3 by
// default); 1 keeps them as rows at every width.
// SitePanel takes chosen for the one to look at first (a plan most people
// take): it sits on the muted fill, the one signal; Primary on its action
// is the page's to give.

const columns = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
} as const

function SitePanels({
  look = "frame",
  columns: count = 3,
  className,
  ...props
}: React.ComponentProps<"div"> & { look?: "frame" | "rules"; columns?: keyof typeof columns }) {
  return (
    <div
      data-slot="site-panels"
      data-look={look}
      className={cn(
        "grid",
        columns[count],
        look === "frame" && "overflow-hidden rounded-xl border border-(--raised-edge) bg-card text-card-foreground",
        look === "rules" && "border-y border-border",
        "divide-y divide-border",
        count > 1 && "md:divide-x md:divide-y-0",
        className
      )}
      {...props}
    />
  )
}

function SitePanel({ chosen = false, className, ...props }: React.ComponentProps<"div"> & { chosen?: boolean }) {
  return (
    <div
      data-slot="site-panel"
      data-chosen={chosen || undefined}
      className={cn(
        "flex min-w-0 flex-col gap-4 p-6",
        chosen && "bg-muted",
        className
      )}
      {...props}
    />
  )
}

// The foot of a panel: its action, pushed to the bottom so the actions of
// a row line up.
function SitePanelFoot({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="site-panel-foot" className={cn("mt-auto flex gap-2 pt-2", className)} {...props} />
}

export { SitePanels, SitePanel, SitePanelFoot }

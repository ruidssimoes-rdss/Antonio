import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons"

// Link: a styled anchor. Inline sits in running text with a quiet underline
// that darkens on hover. Standalone stands on its own line in weight 500 with
// a trailing arrow. Quiet sits in a list of links, a site's footer: muted,
// no underline, the text colour on hover. External opens a new tab, ends in an up right arrow and
// says so to screen readers. Visited links look the same as the rest.
// Pass render to use the framework's own link, like Next's Link.

const linkVariants = {
  inline:
    "text-foreground underline decoration-control-edge underline-offset-4 transition-[text-decoration-color] duration-quick hover:decoration-foreground",
  standalone:
    "inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 decoration-transparent underline transition-[text-decoration-color] duration-quick hover:decoration-foreground [&_svg]:size-3.5 [&_svg]:shrink-0",
  quiet:
    "text-muted-foreground transition-colors duration-quick hover:text-foreground motion-reduce:transition-none",
} as const

function Link({
  variant = "inline",
  external = false,
  className,
  children,
  render,
  ...props
}: useRender.ComponentProps<"a"> & { variant?: keyof typeof linkVariants; external?: boolean }) {
  const content = (
    <>
      {children}
      {variant === "standalone" && !external && <ArrowRightIcon />}
      {external && <ArrowUpRightIcon className={variant !== "standalone" ? "ml-0.5 inline size-3 align-baseline" : undefined} />}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  )
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn("rounded-xs", linkVariants[variant], className),
        children: content,
        ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
      },
      props
    ),
    render,
    state: { slot: "link", variant },
  })
}

export { Link }

"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from "react"
import { cn } from "cn"

import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CodeIcon,
  CopyIcon,
  ExternalLinkIcon,
  EyeIcon,
  MonitorIcon,
  SmartphoneIcon,
  TabletIcon,
} from "@/components/icons"
import { Button, buttonVariants } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type View = "preview" | "code"
type Width = "phone" | "tablet" | "desktop"
type Neighbour = { href: string; name: string }

const widths: Record<Width, string> = {
  phone: "w-[390px] border-x border-dashed border-border",
  tablet: "w-[768px] border-x border-dashed border-border",
  desktop: "w-fit max-w-[652px]",
}

// Copies text and says so for 1.5s.
function useCopy(text: string) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1500)
    })
  }

  return { copied, copy }
}

// Every icon control has a name in its tooltip and its aria-label.
function Tip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function CopyButton({ code }: { code: string }) {
  const { copied, copy } = useCopy(code)
  const label = copied ? "Copied" : "Copy code"
  return (
    <Tip label={label}>
      <Button variant="ghost" size="icon" aria-label={label} onClick={copy}>
        {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
      </Button>
    </Tip>
  )
}

// One piece page after Rui's frame: name and description, a toolbar, the
// stage with the demo or its code, and when to use it.
function PieceView({
  slug,
  name,
  description,
  code,
  use,
  prev,
  next,
  children,
}: {
  slug: string
  name: string
  description: string
  code: string
  use: string[]
  prev: Neighbour
  next: Neighbour
  children: ReactNode
}) {
  const router = useRouter()
  const [view, setView] = useState<View>("preview")
  const [width, setWidth] = useState<Width>("desktop")

  // Option (Alt) with the left and right arrows walks the sidebar order,
  // except while typing, where those keys move the caret by word.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select"))
      ) {
        return
      }
      event.preventDefault()
      router.push(event.key === "ArrowLeft" ? prev.href : next.href)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router, prev.href, next.href])

  return (
    <>
      <div className="h-[100px] shrink-0 pt-10">
        <h1 className="truncate text-sm" title={`${name} / ${description}`}>
          <span className="font-medium text-foreground">{name}</span>
          <span className="mx-3 text-muted-foreground">/</span>
          <span className="text-muted-foreground">{description}</span>
        </h1>
      </div>

      <div className="mt-10 grid h-7 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3">
        <h2 className="truncate text-sm font-medium">Kinds and states</h2>

        <div className="flex items-center gap-1.5">
          <ToggleGroup
            variant="outline"
            size="sm"
            spacing={0}
            value={[view]}
            onValueChange={(value) => {
              const picked = value[0]
              if (picked === "preview" || picked === "code") setView(picked)
            }}
          >
            <Tip label="Preview">
              <ToggleGroupItem value="preview" aria-label="Preview">
                <EyeIcon className="size-3.5" />
              </ToggleGroupItem>
            </Tip>
            <Tip label="Code">
              <ToggleGroupItem value="code" aria-label="Code">
                <CodeIcon className="size-3.5" />
              </ToggleGroupItem>
            </Tip>
          </ToggleGroup>

          <ToggleGroup
            variant="outline"
            size="sm"
            spacing={0}
            className="hidden lg:flex"
            value={[width]}
            onValueChange={(value) => {
              const picked = value[0]
              if (picked === "phone" || picked === "tablet" || picked === "desktop") setWidth(picked)
            }}
          >
            <Tip label="Phone">
              <ToggleGroupItem value="phone" aria-label="Phone">
                <SmartphoneIcon className="size-3.5" />
              </ToggleGroupItem>
            </Tip>
            <Tip label="Tablet">
              <ToggleGroupItem value="tablet" aria-label="Tablet">
                <TabletIcon className="size-3.5" />
              </ToggleGroupItem>
            </Tip>
            <Tip label="Desktop">
              <ToggleGroupItem value="desktop" aria-label="Desktop">
                <MonitorIcon className="size-3.5" />
              </ToggleGroupItem>
            </Tip>
          </ToggleGroup>

          <div className="flex items-center gap-0.5">
            <CopyButton code={code} />
            <Tip label="Open in a new tab">
              <a
                href={`/library/${slug}/preview`}
                target="_blank"
                rel="noreferrer"
                aria-label="Open in a new tab"
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <ExternalLinkIcon className="size-3.5" />
              </a>
            </Tip>
          </div>
        </div>

        <div className="flex items-center justify-end gap-0.5">
          <Tip label={`Previous: ${prev.name}`}>
            <Link
              href={prev.href}
              aria-label={`Previous: ${prev.name}`}
              className={buttonVariants({ variant: "ghost", size: "icon" })}
            >
              <ChevronLeftIcon className="size-3.5" />
            </Link>
          </Tip>
          <Tip label={`Next: ${next.name}`}>
            <Link
              href={next.href}
              aria-label={`Next: ${next.name}`}
              className={buttonVariants({ variant: "ghost", size: "icon" })}
            >
              <ChevronRightIcon className="size-3.5" />
            </Link>
          </Tip>
        </div>
      </div>

      <div className="relative mt-10 min-h-0 flex-1 rounded-xl border border-border">
        <div className="h-full overflow-auto px-5">
          {view === "preview" ? (
            // Centred both ways when the demo is shorter than the stage;
            // a taller demo starts at the top and scrolls.
            <div className="flex min-h-full flex-col py-10">
              <div className={cn("m-auto flex max-w-full flex-col gap-6", widths[width])}>
                {children}
              </div>
            </div>
          ) : (
            <pre className="py-5 font-mono text-[12px] leading-5">
              <code>{code}</code>
            </pre>
          )}
        </div>
        {view === "code" && (
          <div className="absolute top-3 right-3">
            <CopyButton code={code} />
          </div>
        )}
      </div>

      <p className="mt-4 shrink-0 text-xs text-muted-foreground">{use.join(" ")}</p>
    </>
  )
}

export { PieceView }

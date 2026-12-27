"use client"

import * as React from "react"
import { cn } from "cn"

import { AnimatedCopyCapture } from "@/components/ui/animated-icon"
import { ChevronDownIcon, LayersIcon, TypeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Copy Menu: copies a post's words, or its words together with its pictures,
// so both can be pasted into a letter or a page in one go. The main button
// copies the words; the one beside it asks which. What was copied stays lit
// for a moment and the rest steps back, so there is no doubt about what is
// on the clipboard: wrap the pictures and the words in CopyMenuPart.
// A browser that cannot hold pictures and words together gets the words.

type Copied = "words" | "all"

const CopyMenuContext = React.createContext<Copied | null>(null)
const copyMenuLabels = { copy: "Copy", copied: "Copied", copiedAll: "Copied with pictures", more: "More ways to copy", words: "Words only", all: "Words and pictures" }

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

function CopyMenu({
  text,
  pictures,
  labels: given,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  text: string
  // The addresses of the pictures, in the order they are shown.
  pictures: string[]
  labels?: Partial<typeof copyMenuLabels>
}) {
  const labels = { ...copyMenuLabels, ...given }
  const [copied, setCopied] = React.useState<Copied | null>(null)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy(what: Copied) {
    let got = what
    try {
      if (what === "all" && typeof ClipboardItem !== "undefined") {
        const html = `<p>${escapeHtml(text)}</p>${pictures.map((src) => `<img src="${escapeHtml(new URL(src, document.baseURI).href)}">`).join("")}`
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([text], { type: "text/plain" }), "text/html": new Blob([html], { type: "text/html" }) })])
      } else {
        got = "words"
        await navigator.clipboard.writeText(text)
      }
    } catch {
      return
    }
    setCopied(got)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(null), 1800)
  }

  const said = copied === "all" ? labels.copiedAll : copied ? labels.copied : labels.copy
  return (
    <CopyMenuContext.Provider value={copied}>
      <div data-slot="copy-menu" className={cn("flex flex-col gap-3", className)} {...props}>
        {children}
        <div className="flex items-center gap-0.5">
          <Button variant="secondary" className="rounded-e-xs" onClick={() => void copy("words")}>
            <AnimatedCopyCapture done={copied !== null} data-icon="inline-start" />
            {said}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="secondary" size="icon" aria-label={labels.more} className="rounded-s-xs" />}>
              <ChevronDownIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => void copy("words")}>
                <TypeIcon />
                {labels.words}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => void copy("all")}>
                <LayersIcon />
                {labels.all}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <span aria-live="polite" className="sr-only">
            {copied ? said : ""}
          </span>
        </div>
      </div>
    </CopyMenuContext.Provider>
  )
}

function CopyMenuPart({ part, className, ...props }: React.ComponentProps<"div"> & { part: "words" | "pictures" }) {
  const copied = React.useContext(CopyMenuContext)
  return <div data-slot="copy-menu-part" className={cn("transition-opacity duration-move ease-even", copied === "words" && part === "pictures" && "opacity-40", className)} {...props} />
}

export { CopyMenu, CopyMenuPart, copyMenuLabels }

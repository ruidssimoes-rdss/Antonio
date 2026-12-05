"use client"

import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"

import { install, siteUrl } from "@/app/get-started/install"
import {
  AiSparkleFilledIcon,
  CopyIcon,
  DownloadIcon,
  LinkIcon,
  PaletteIcon,
  TerminalIcon,
} from "@/components/icons"
import { CodeIcon } from "@/components/site-icons"
import {
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuLabel,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from "@/components/ui/context-menu"
import { repository } from "../../package.json"

// The site's mark menu (App Shell's brand.menu), opened by a right click or a
// long press on the mark: what a visitor reaches for first (the setup line,
// the agent skill, a link to this page, the source), then the mark itself in
// the theme on screen. The mark's files are the exports in public/brand (npm
// run brand:export); its colours are read from the theme's --logo-1 to
// --logo-5, front pill first, so they always match the mark on screen.
function logoColours() {
  if (typeof window === "undefined") return []
  const style = getComputedStyle(document.documentElement)
  return [1, 2, 3, 4, 5].map((n) => style.getPropertyValue(`--logo-${n}`).trim())
}

function copy(text: string) {
  navigator.clipboard?.writeText(text).catch(() => {})
}

function download(href: string) {
  const link = document.createElement("a")
  link.href = href
  link.download = href.split("/").pop() ?? ""
  link.click()
}

const source = repository.url.replace(/^git\+/, "").replace(/\.git$/, "")

function SiteMarkMenu() {
  const pathname = usePathname()
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === "dark" ? "night" : "day"
  const name = theme === "night" ? "Night" : "Day"
  const svg = `/brand/antonio-mark-${theme}.svg`
  const css = logoColours()
    .map((value, i) => `--logo-${i + 1}: ${value};`)
    .join("\n")
  return (
    <>
      <ContextMenuGroup>
        <ContextMenuItem onClick={() => copy(install.setup[0])}>
          <TerminalIcon />
          Copy setup command
        </ContextMenuItem>
        <ContextMenuItem onClick={() => copy(`${install.runner} add skill`)}>
          <AiSparkleFilledIcon />
          Copy agent skill command
        </ContextMenuItem>
        <ContextMenuItem onClick={() => copy(`${siteUrl}${pathname === "/" ? "" : pathname}`)}>
          <LinkIcon />
          Copy link to this page
        </ContextMenuItem>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuItem onClick={() => window.open(source, "_blank", "noopener,noreferrer")}>
        <CodeIcon />
        View source
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuSub>
        <ContextMenuSubTrigger>
          <PaletteIcon />
          Mark
        </ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuGroup>
            <ContextMenuLabel>{name} version</ContextMenuLabel>
            <ContextMenuItem
              onClick={() =>
                fetch(svg)
                  .then((response) => response.text())
                  .then(copy)
                  .catch(() => {})
              }
            >
              <CopyIcon />
              Copy as SVG
            </ContextMenuItem>
            <ContextMenuItem onClick={() => download(svg)}>
              <DownloadIcon />
              Download SVG
            </ContextMenuItem>
            <ContextMenuItem onClick={() => download(`/brand/antonio-mark-${theme}-1024.png`)}>
              <DownloadIcon />
              Download PNG
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuItem onClick={() => copy(css)}>
            <PaletteIcon />
            Copy colours as CSS
          </ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
    </>
  )
}

export { SiteMarkMenu }

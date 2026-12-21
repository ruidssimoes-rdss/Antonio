"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { LayersIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { Tip } from "./bars"

// The canvas: one thing at its real size on one tile, four columns wide. The
// tile stays from page to page; only what is on it changes. A piece in the
// tile's own colour sits on the page's colour instead, so it shows.

function Canvas({ name, page = false, menu, tools, children }: { name: string; page?: boolean; menu?: ReactNode; tools?: ReactNode; children: ReactNode }) {
  return (
    <section aria-label={name} className={cn("relative flex min-h-[64dvh] min-w-0 flex-col rounded-md wide:col-span-4 wide:min-h-0", page ? "bg-background ring-1 ring-border ring-inset" : "bg-tile")}>
      <h1 className="sr-only">{name}</h1>
      {(menu || tools) && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
          {tools}
          {menu && (
            <DropdownMenu>
              <Tip label="Variants">
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Variants" />}>
                  <LayersIcon />
                </DropdownMenuTrigger>
              </Tip>
              <DropdownMenuContent sideOffset={10} align="end" className="w-60 site-menu">
                {menu}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}
      <PageTransition key={name}>
        <div data-page-content className={cn("flex min-h-0 flex-1 flex-col overflow-auto overscroll-contain", (menu || tools) && "py-10")}>
          {children}
        </div>
      </PageTransition>
    </section>
  )
}

export { Canvas }

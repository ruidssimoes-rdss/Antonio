"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { LayersIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { Tip } from "./bars"
import { PageHead } from "./page-head"

// The canvas: one thing at its real size on a stage, four columns wide, under
// the page's head with its tools. The stage stays from page to page; only
// what is on it changes. A piece in the card's own colour stands on the
// page's colour instead, so it shows.

function Canvas({ name, page = false, named, menu, tools, children }: { name: string; page?: boolean; named?: boolean; menu?: ReactNode; tools?: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHead name={name} named={named}>
        {tools}
        {menu && (
          <DropdownMenu>
            <Tip label="Variants">
              <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Variants" className="pointer-coarse:size-11" />}>
                <LayersIcon />
              </DropdownMenuTrigger>
            </Tip>
            <DropdownMenuContent align="end" className="w-60 site-menu">
              {menu}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </PageHead>
      <section aria-label={name} className={cn("relative flex min-h-[46dvh] min-w-0 flex-col overflow-hidden wide:col-span-4 wide:min-h-0", page ? "site-stage bg-none bg-background" : "site-stage")}>
      <PageTransition key={name}>
        <div data-page-content className={cn("flex min-h-0 flex-1 flex-col overflow-auto overscroll-x-contain wide:overscroll-contain")}>
          {children}
        </div>
      </PageTransition>
      </section>
    </>
  )
}

export { Canvas }

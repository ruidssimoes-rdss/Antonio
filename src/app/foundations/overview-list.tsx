"use client"

import Link from "next/link"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { ArrowUpRightIcon } from "@/components/icons"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"

import { ViewSwitch } from "@/app/library/overview"
import { TopRowActions } from "@/app/site-shell"

type Group = { name: string; pages: { slug: string; name: string }[] }

// The Grid or List switch, in the panel's top row, as on the Library.
function FoundationsViewSwitch() {
  return (
    <TopRowActions>
      <ViewSwitch />
    </TopRowActions>
  )
}

// List: the groups side by side (stacked on phones), each a heading and its
// pages as rows. Hover is the fluid hover, as on the Library's list. Also the
// Motion overview's list, with base "/motion".
function FoundationsList({ groups, base = "/foundations" }: { groups: Group[]; base?: string }) {
  const hover = useFluidHover<HTMLDivElement>({ rows: "a", axis: "both" })
  return (
    <div
      ref={hover}
      className={cn(
        "relative hidden grid-cols-1 gap-x-1.5 gap-y-6 in-data-[library-view=list]:grid sm:grid-cols-3",
        groups.length > 3 && "lg:grid-cols-5"
      )}
    >
      <span role="none" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      {groups.map(({ name, pages }) => (
        <section key={name} className="flex min-w-0 flex-col gap-1">
          <h2 className="px-2.5 text-xs leading-5 text-muted-foreground">{name}</h2>
          <ul className="flex flex-col gap-2.5">
            {pages.map(({ slug, name: page }) => (
              <li key={slug} className="min-w-0">
                <Link
                  href={`${base}/${slug}`}
                  data-change-row
                  className="group relative flex h-(--size-row) items-center gap-1.5 rounded-md pr-7 pl-2.5 text-sm"
                >
                  <span className="truncate">{page}</span>
                  <ChangeTag page={`${base}/${slug}`} />
                  <ArrowUpRightIcon className="absolute right-2.5 size-3.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export { FoundationsList, FoundationsViewSwitch }

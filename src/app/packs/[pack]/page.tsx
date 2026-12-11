import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { PageTransition } from "@/app/page-transition"
import { catalogueIcons } from "@/app/catalogue/icons"
import { CatalogueView } from "@/app/catalogue/view"
import { add } from "@/app/get-started/install"
import { PageActions } from "@/app/site-shell"
import { built, jobs, packOf, packs, row } from "@/catalogue"

export function generateStaticParams() {
  return packs.filter(({ slug }) => slug !== "base").map(({ slug }) => ({ pack: slug }))
}

export async function generateMetadata({ params }: PageProps<"/packs/[pack]">): Promise<Metadata> {
  const pack = packOf((await params).pack)
  return pack ? { title: `${pack.name} pack`, description: pack.line } : {}
}

// A pack: its pieces and blocks, as the Catalogue with the pack fixed, and
// Install copying the one command that adds them all. The params are read
// inside Suspense so a move between packs can show the frame at once.
export default function Pack({ params }: PageProps<"/packs/[pack]">) {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <Suspense>
          <PackBody params={params} />
        </Suspense>
      </div>
    </PageTransition>
  )
}

async function PackBody({ params }: Pick<PageProps<"/packs/[pack]">, "params">) {
  const pack = packOf((await params).pack)
  if (!pack || pack.slug === "base") notFound()
  return (
    <>
      <PageActions install={add(["pack", pack.slug])} />
      <CatalogueView
        rows={built.filter((item) => item.pack === pack.slug).map(row)}
        jobs={jobs}
        packs={packs}
        icons={catalogueIcons()}
        pack={pack.slug}
        title={`${pack.name} pack`}
        line={pack.line}
      />
    </>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { add } from "@/app/get-started/install"
import { InstallLine } from "@/app/system/head-tools"
import { PackWall } from "@/app/system/wall"
import { built, packOf, packs } from "@/catalogue"

export function generateStaticParams() {
  return packs.filter(({ slug }) => slug !== "base").map(({ slug }) => ({ pack: slug }))
}

export async function generateMetadata({ params }: PageProps<"/packs/[pack]">): Promise<Metadata> {
  const pack = packOf((await params).pack)
  return pack ? { title: `${pack.name} pack`, description: pack.line } : {}
}

// A pack is the wall with only its own on it. The params are read inside
// Suspense so a move between packs can show the frame at once.
export default function Pack({ params }: PageProps<"/packs/[pack]">) {
  return (
    <Suspense>
      <PackPage params={params} />
    </Suspense>
  )
}

async function PackPage({ params }: Pick<PageProps<"/packs/[pack]">, "params">) {
  const pack = packOf((await params).pack)
  if (!pack || pack.slug === "base") notFound()
  return (
    <PackWall
      name={`${pack.name} pack`}
      list={packs.filter(({ slug }) => slug !== "base").map(({ slug, name }) => ({ href: `/packs/${slug}`, name }))}
      at={`/packs/${pack.slug}`}
      install={<InstallLine line={add(["pack", pack.slug])} className="max-w-full" />}
      items={built.filter((item) => item.pack === pack.slug && (item.kind === "piece" || item.kind === "block")).map(({ path, name, kind, slug }) => ({ href: path, name, kind, slug }))}
    />
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { add } from "@/app/get-started/install"
import { Wall } from "@/app/system/wall"
import { built, packOf, packs } from "@/catalogue"

export function generateStaticParams() {
  return packs.filter(({ slug }) => slug !== "base").map(({ slug }) => ({ pack: slug }))
}

export async function generateMetadata({ params }: PageProps<"/packs/[pack]">): Promise<Metadata> {
  const pack = packOf((await params).pack)
  return pack ? { title: `${pack.name} pack`, description: pack.line } : {}
}

// A pack is the wall with only its own on it, and the one command that adds
// them all. The params are read inside Suspense so a move between packs can
// show the frame at once.
export default function Pack({ params }: PageProps<"/packs/[pack]">) {
  return (
    <Suspense>
      <PackWall params={params} />
    </Suspense>
  )
}

async function PackWall({ params }: Pick<PageProps<"/packs/[pack]">, "params">) {
  const pack = packOf((await params).pack)
  if (!pack || pack.slug === "base") notFound()
  return (
    <Wall
      name={`${pack.name} pack`}
      install={add(["pack", pack.slug])}
      items={built.filter((item) => item.pack === pack.slug && (item.kind === "piece" || item.kind === "block")).map(({ path, name, kind, slug }) => ({ href: path, name, kind, slug }))}
    />
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { add } from "@/app/get-started/install"
import { BarMenu } from "@/app/system/bars"
import { InstallBar } from "@/app/system/foot"
import { Wall } from "@/app/system/wall"
import { built, packOf, packs } from "@/catalogue"

export function generateStaticParams() {
  return packs.filter(({ slug }) => slug !== "base").map(({ slug }) => ({ pack: slug }))
}

export async function generateMetadata({ params }: PageProps<"/packs/[pack]">): Promise<Metadata> {
  const pack = packOf((await params).pack)
  return pack ? { title: `${pack.name} pack`, description: pack.line } : {}
}

// A pack is the wall with only its own on it, under two bars: which pack, and
// the one command that adds all of it. The params are read inside Suspense so a move between packs can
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
      bars={
        <>
          <BarMenu label={`Pack: ${pack.name}`} list={packs.filter(({ slug }) => slug !== "base").map(({ slug, name }) => ({ href: `/packs/${slug}`, name }))} at={`/packs/${pack.slug}`}>
            <span className="mr-auto truncate">{pack.name}</span>
          </BarMenu>
          <InstallBar line={add(["pack", pack.slug])} className="md:col-span-3" />
        </>
      }
      items={built.filter((item) => item.pack === pack.slug && (item.kind === "piece" || item.kind === "block")).map(({ path, name, kind, slug }) => ({ href: path, name, kind, slug }))}
    />
  )
}

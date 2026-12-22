import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { OverviewPage } from "@/app/system/overview-page"
import { places } from "@/app/system/places"

const placeOf = (group: string) => places.find(({ href }) => href === `/catalogue/${group}`)

export function generateStaticParams() {
  return places.filter(({ section }) => section === "catalogue").map(({ href }) => ({ group: href.split("/")[2] }))
}

export async function generateMetadata({ params }: PageProps<"/catalogue/[group]">): Promise<Metadata> {
  const place = placeOf((await params).group)
  return place ? { title: place.name } : {}
}

// One group of the Catalogue.
export default async function CatalogueGroupPage({ params }: PageProps<"/catalogue/[group]">) {
  const place = placeOf((await params).group)
  if (!place) notFound()
  return <OverviewPage key={place.href} href={place.href} />
}

import type { Metadata } from "next"

import { places } from "@/app/system/places"
import { isLive, items, row } from "@/catalogue"

import { Loader } from "./loader"

export const metadata: Metadata = {
  title: "Tinker",
  description: "Put António's pieces side by side and see how they look and behave together, in the mood they are for.",
}

export default function TinkerPage() {
  return (
    <>
      <h1 className="px-4 pt-4 site-md font-strong lg:sr-only">Tinker</h1>
      <Loader rows={items.filter(isLive).map(row)} groups={places.filter(({ things }) => things.every(({ kind }) => kind === "piece" || kind === "combination"))} />
    </>
  )
}

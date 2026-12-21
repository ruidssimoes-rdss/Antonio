import type { Metadata } from "next"

import { Wall } from "@/app/system/wall"
import { built } from "@/catalogue"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// Home is the wall: every piece, at its real size.
export default function Home() {
  return <Wall items={built.filter(({ kind }) => kind === "piece").map(({ path, name, kind, slug }) => ({ href: path, name, kind, slug }))} />
}

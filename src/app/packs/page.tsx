import type { Metadata } from "next"

import { OverviewPage } from "@/app/system/overview-page"

export const metadata: Metadata = { title: "Packs" }

export default function PacksPage() {
  return <OverviewPage href="/packs" />
}

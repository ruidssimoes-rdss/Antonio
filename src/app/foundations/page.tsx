import type { Metadata } from "next"

import { OverviewPage } from "@/app/system/overview-page"

export const metadata: Metadata = { title: "Foundations" }

export default function FoundationsPage() {
  return <OverviewPage href="/foundations" />
}

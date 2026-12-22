import type { Metadata } from "next"

import { OverviewPage } from "@/app/system/overview-page"

export const metadata: Metadata = { title: "Patterns" }

export default function PatternsPage() {
  return <OverviewPage href="/patterns" />
}

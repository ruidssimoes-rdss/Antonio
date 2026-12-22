import type { Metadata } from "next"

import { OverviewPage } from "@/app/system/overview-page"

export const metadata: Metadata = { title: "Docs" }

export default function DocsPage() {
  return <OverviewPage href="/docs" />
}

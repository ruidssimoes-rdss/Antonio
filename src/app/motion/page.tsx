import type { Metadata } from "next"

import { OverviewPage } from "@/app/system/overview-page"

export const metadata: Metadata = { title: "Motion" }

export default function MotionPage() {
  return <OverviewPage href="/motion" />
}

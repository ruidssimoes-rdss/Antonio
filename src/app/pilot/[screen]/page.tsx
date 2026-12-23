import { notFound } from "next/navigation"

import { FocusedScreen } from "@/components/pilot/focused"
import { OperationalScreen } from "@/components/pilot/operational"
import { PiecesScreen } from "@/components/pilot/pieces"
import { ReadingScreen } from "@/components/pilot/reading"
import { SiteScreen } from "@/components/pilot/site"

// The pilot's screens, bare: four written with plain pieces, one a register,
// and the same set of pieces in each register and in a dialog.
export const metadata = { robots: { index: false } }

const screens = ["operational", "reading", "site", "focused", "pieces-operational", "pieces-reading", "pieces-site", "pieces-focused", "pieces-dialog"]

export const generateStaticParams = () => screens.map((screen) => ({ screen }))

export default async function PilotPage({ params }: PageProps<"/pilot/[screen]">) {
  const { screen } = await params
  if (screen === "operational") return <OperationalScreen />
  if (screen === "reading") return <ReadingScreen />
  if (screen === "site") return <SiteScreen />
  if (screen === "focused") return <FocusedScreen />
  if (screen.startsWith("pieces-")) return <PiecesScreen mood={screen.slice(7)} />
  notFound()
}

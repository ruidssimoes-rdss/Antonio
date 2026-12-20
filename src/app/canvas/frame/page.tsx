import type { Metadata } from "next"

import { CanvasFrame } from "./frame"

export const metadata: Metadata = { title: "Canvas frame", robots: { index: false } }

// One page of a board, alone in its window: no top bar, no sidebar. The
// board shows it in a frame at a true width and sends it what to draw.
export default function CanvasFramePage() {
  return <CanvasFrame />
}

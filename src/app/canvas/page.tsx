import type { Metadata } from "next"

import { Board } from "./board"

export const metadata: Metadata = {
  title: "Canvas",
  description: "A board for laying out pages with António's own blocks, at real widths, in Day and Night.",
}

export default function CanvasPage() {
  return <Board />
}

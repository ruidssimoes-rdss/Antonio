import type { BoardPage, Theme } from "@/canvas/board"
import type { CanvasKey } from "@/canvas/keymap"
import type { MathTally } from "@/canvas/math"

// What the board and a frame say to each other. A frame is the page alone
// in a window of its own (/canvas/frame), so its breakpoints answer the
// frame's width as they would a visitor's window. The board sends the page
// to draw; the frame says where its sections stand, hands over its keys and
// reports words changed in place.

type Box = { id: string; top: number; bottom: number; left: number; right: number }

type ToFrame =
  // only draws one section alone in the column, in the look given. math
  // draws the page's measures over it.
  // try hands the page to the pointer and the keys, to be used as built.
  | { type: "canvas-render"; page: BoardPage; theme: Theme; only?: { sectionId: string; look: string }; math?: boolean; try?: boolean }
  // How small the board shows the frame, so its measures stay readable.
  | { type: "canvas-zoom"; zoom: number }
  // Start changing the words under this point of the frame, or the first
  // words of a section.
  | { type: "canvas-edit-at"; x: number; y: number }
  | { type: "canvas-edit-in"; sectionId: string }
  | { type: "canvas-edit-stop" }

type FromFrame =
  | { type: "canvas-ready" }
  | { type: "canvas-layout"; height: number; sections: Box[] }
  // What Show the math counted on the page.
  | { type: "canvas-math"; tally: MathTally }
  | { type: "canvas-editing"; on: boolean }
  | { type: "canvas-commit"; sectionId: string; path: string; value: string }
  | { type: "canvas-key"; key: CanvasKey }
  | { type: "canvas-wheel"; dx: number; dy: number; zoom: boolean; x: number; y: number }

// A message of Canvas's own, with every number it carries a real one, so
// a page that misbehaves cannot put a broken measure into the board.
const numbers: Record<string, string[]> = { "canvas-layout": ["height"], "canvas-wheel": ["dx", "dy", "x", "y"], "canvas-edit-at": ["x", "y"], "canvas-zoom": ["zoom"] }
function isCanvasMessage(data: unknown): data is { type: string } {
  if (typeof data !== "object" || data === null || !("type" in data) || typeof data.type !== "string" || !data.type.startsWith("canvas-")) return false
  return (numbers[data.type] ?? []).every((key) => Number.isFinite((data as Record<string, unknown>)[key]))
}

export { isCanvasMessage }
export type { Box, FromFrame, ToFrame }

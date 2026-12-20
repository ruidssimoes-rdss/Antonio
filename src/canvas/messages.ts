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
  | { type: "canvas-render"; page: BoardPage; theme: Theme; only?: { sectionId: string; look: string }; math?: boolean }
  // Start changing the words under this point of the frame.
  | { type: "canvas-edit-at"; x: number; y: number }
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

const isCanvasMessage = (data: unknown): data is { type: string } =>
  typeof data === "object" && data !== null && "type" in data && typeof data.type === "string" && data.type.startsWith("canvas-")

export { isCanvasMessage }
export type { Box, FromFrame, ToFrame }

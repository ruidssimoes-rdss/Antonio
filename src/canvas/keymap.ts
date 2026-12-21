// One keymap for the board and for every frame on it, so a key does the
// same thing wherever the focus is. The board listens on its own window;
// each frame hands its keys to the board through this.

// control: the key was pressed on a button or a link, which Enter and the
// arrows belong to. popup: it was pressed in an open menu or list, which
// Escape closes before it does anything else.
type CanvasKey = { key: string; meta: boolean; shift: boolean; alt: boolean; typing: boolean; control?: boolean; popup?: boolean }

type CanvasCommand = "up" | "down" | "left" | "right" | "edit" | "add" | "compare" | "pick-a" | "pick-b" | "pick-c" | "pick-d" | "pick-e" | "pick-f" | "leave" | "remove" | "math" | "undo" | "redo" | "fit" | "keys"

// Whether the key was pressed while writing: in a field, a text box, a
// select, words being edited in place, or halfway through a composed
// character.
function isTyping(event: KeyboardEvent): boolean {
  const target = event.target as HTMLElement | null
  if (event.isComposing) return true
  if (!target || typeof target.closest !== "function") return false
  // A menu or a list that is open reads letters and arrows as its own.
  return target.isContentEditable || target.closest('input, textarea, select, [contenteditable], [role="menu"], [role="listbox"]') !== null
}

function keyOf(event: KeyboardEvent): CanvasKey {
  const target = event.target as HTMLElement | null
  const control = typeof target?.closest === "function" && target.closest('button, a[href], [role="button"], [role="radio"], [role="tab"], summary') !== null
  const popup = typeof target?.closest === "function" && target.closest('[role="menu"], [role="listbox"]') !== null
  return { key: event.key, meta: event.metaKey || event.ctrlKey, shift: event.shiftKey, alt: event.altKey, typing: isTyping(event), control, popup }
}

// What a key asks for. Cmd K always answers. Single keys answer only when
// nobody is writing and no modifier is held. C opens Compare; inside it
// A to F (or 1 to 6) keep a look or a state and Escape leaves. M shows the
// math, 0 fits the board to the window, ? lists the keys, and Cmd Z and
// Shift Cmd Z (or Ctrl Y) step back and forward through the board's
// changes. The arrows move what is chosen: up and down through a page's
// sections, left and right across the frames; Enter opens its words.
function commandOf({ key, meta, shift, alt, typing, control, popup }: CanvasKey, comparing: boolean): CanvasCommand | null {
  const k = key.toLowerCase()
  if (meta && k === "k") return "add"
  // Undo and redo answer whenever nobody is writing; while words are being
  // changed the keys are the text's own.
  if (meta && k === "z" && !typing) return shift ? "redo" : "undo"
  if (meta && !shift && k === "y" && !typing) return "redo"
  if (key === "Escape") return popup ? null : "leave"
  if (typing || meta || alt) return null
  if (comparing) {
    if (k === "a" || k === "1") return "pick-a"
    if (k === "b" || k === "2") return "pick-b"
    if (k === "c" || k === "3") return "pick-c"
    if (k === "d" || k === "4") return "pick-d"
    if (k === "e" || k === "5") return "pick-e"
    if (k === "f" || k === "6") return "pick-f"
    return null
  }
  if (k === "c") return "compare"
  if (k === "m") return "math"
  if (k === "0") return "fit"
  if (key === "?") return "keys"
  if (control || shift) return null
  if (key === "Backspace" || key === "Delete") return "remove"
  if (key === "ArrowUp") return "up"
  if (key === "ArrowDown") return "down"
  if (key === "ArrowLeft") return "left"
  if (key === "ArrowRight") return "right"
  if (key === "Enter") return "edit"
  return null
}

export { commandOf, isTyping, keyOf }
export type { CanvasCommand, CanvasKey }

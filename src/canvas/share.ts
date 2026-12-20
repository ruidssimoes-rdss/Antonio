// A board in a link: its text, packed small and written in letters that are
// safe in an address, after the # so it never reaches a server. Only for
// light boards: a picture kept in one browser does not travel, and past
// the limit a board is better saved as a file.

const mark = "b="
const limit = 12000

// Bytes to letters a few thousand at a time, so a large board never
// spreads its whole self onto the call stack.
function toText(bytes: Uint8Array) {
  let binary = ""
  for (let at = 0; at < bytes.length; at += 8192) binary += String.fromCharCode(...bytes.subarray(at, at + 8192))
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}
function toBytes(text: string) {
  const plain = text.replace(/-/g, "+").replace(/_/g, "/")
  return Uint8Array.from(atob(plain.padEnd(Math.ceil(plain.length / 4) * 4, "=")), (char) => char.charCodeAt(0))
}

// The part of an address's hash that holds a board, or nothing.
const carried = (hash: string) => new URLSearchParams(hash.replace(/^#/, "")).get("b") ?? undefined

async function through(bytes: Uint8Array<ArrayBuffer>, stream: CompressionStream | DecompressionStream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())
}

// The link for a board, or nothing when the board is too large for one.
async function shareLink(board: string, address: string): Promise<string | undefined> {
  const packed = await through(new TextEncoder().encode(JSON.stringify(JSON.parse(board))), new CompressionStream("deflate-raw"))
  const start = `${address.split("#")[0]}#${mark}`
  // Four letters for every three bytes: too long is known before writing.
  if (start.length + Math.ceil((packed.length * 4) / 3) > limit) return undefined
  return `${start}${toText(packed)}`
}

// The board a link carries, as text, or nothing when it carries none.
async function sharedBoard(hash: string): Promise<string | undefined> {
  const text = carried(hash)
  if (!text) return undefined
  try {
    return new TextDecoder().decode(await through(toBytes(text), new DecompressionStream("deflate-raw")))
  } catch {
    return undefined
  }
}

export { carried, sharedBoard, shareLink }

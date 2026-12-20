// A board in a link: its text, packed small and written in letters that are
// safe in an address, after the # so it never reaches a server. Only for
// light boards: a picture kept in one browser does not travel, and past
// the limit a board is better saved as a file.

const mark = "b="
const limit = 12000

const toText = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
const toBytes = (text: string) => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (char) => char.charCodeAt(0))

async function through(bytes: Uint8Array<ArrayBuffer>, stream: CompressionStream | DecompressionStream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())
}

// The link for a board, or nothing when the board is too large for one.
async function shareLink(board: string, address: string): Promise<string | undefined> {
  const packed = await through(new TextEncoder().encode(JSON.stringify(JSON.parse(board))), new CompressionStream("deflate-raw"))
  const link = `${address.split("#")[0]}#${mark}${toText(packed)}`
  return link.length > limit ? undefined : link
}

// The board a link carries, as text, or nothing when it carries none.
async function sharedBoard(hash: string): Promise<string | undefined> {
  const at = hash.indexOf(mark)
  if (at < 0) return undefined
  try {
    return new TextDecoder().decode(await through(toBytes(hash.slice(at + mark.length)), new DecompressionStream("deflate-raw")))
  } catch {
    return undefined
  }
}

export { sharedBoard, shareLink }

import { resolve } from "../../../packages/cli/bin/resolve.mjs"
import data from "@/catalogue/catalogue.json"

// /resolve?intent=pick a date range: the piece that answers the ask, why,
// the runner-up, up to three options with when to use each, its install command and where its example is. The same
// resolver as Search and the installer's MCP tool, so the same ask gets the
// same piece everywhere. Nothing fits: 404 with the ask, a gap to log.
export async function GET(request: Request) {
  const ask = new URL(request.url).searchParams.get("intent")?.trim() ?? ""
  if (!ask) return Response.json({ error: "Give the ask as ?intent=, like /resolve?intent=pick a date range" }, { status: 400 })
  const answer = resolve(data, ask)
  if (!answer) return Response.json({ ask, piece: null, reason: "Nothing in António answers this yet. Log it as a gap." }, { status: 404 })
  return Response.json(answer)
}

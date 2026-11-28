import { markdown, pages, sections, type Section } from "@/app/md/markdown"

// /library/<slug>.md, /foundations/<slug>.md and /motion/<slug>.md land
// here (rewritten in next.config.ts), each made at build time.
export function generateStaticParams() {
  return pages.map(({ section, slug }) => ({ section, slug }))
}

export async function GET(_request: Request, { params }: RouteContext<"/md/[section]/[slug]">) {
  const { section, slug } = await params
  const body = sections.includes(section as Section) ? markdown(section as Section, slug) : undefined
  if (!body) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } })
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
}

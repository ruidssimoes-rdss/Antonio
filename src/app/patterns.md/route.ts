import { siteUrl } from "@/app/get-started/install"
import { patternsMarkdown } from "@/app/patterns/patterns"

// /patterns.md: the Patterns page as Markdown for agents, from the same
// source as the page.
export function GET() {
  return new Response(patternsMarkdown(siteUrl), { headers: { "Content-Type": "text/markdown; charset=utf-8" } })
}

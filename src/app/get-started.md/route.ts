import { getStartedMarkdown, markdownResponse } from "@/app/md/index-pages"

// /get-started.md: the docs home as Markdown.
export function GET() {
  return markdownResponse(getStartedMarkdown())
}

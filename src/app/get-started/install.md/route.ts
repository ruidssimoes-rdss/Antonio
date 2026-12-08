import { installMarkdown, markdownResponse } from "@/app/md/index-pages"

// /get-started/install.md: the full install guide as Markdown.
export function GET() {
  return markdownResponse(installMarkdown())
}

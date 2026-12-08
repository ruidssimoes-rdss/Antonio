import { markdownResponse, sectionMarkdown } from "@/app/md/index-pages"

// /motion.md: the section's overview as Markdown, every page with its line.
export function GET() {
  return markdownResponse(sectionMarkdown("motion"))
}

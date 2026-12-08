import { creditsMarkdown, markdownResponse } from "@/app/md/index-pages"

// /credits.md: CREDITS.md as written, licence texts included.
export function GET() {
  return markdownResponse(creditsMarkdown())
}

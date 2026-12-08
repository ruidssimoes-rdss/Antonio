import { changelogMarkdown, markdownResponse } from "@/app/md/index-pages"

// /changelog.md: CHANGELOG.md as written.
export function GET() {
  return markdownResponse(changelogMarkdown())
}

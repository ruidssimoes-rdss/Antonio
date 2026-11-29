import { blocks } from "@/app/blocks/blocks"
import { pieces } from "@/app/library/pieces"
import { SiteHeaderBar } from "@/components/site-header-bar"

// The site's top bar. A server component so the search gets the piece list
// (names and slugs only) without the demos coming along to the browser.
function SiteHeader() {
  return (
    <SiteHeaderBar
      pieces={pieces.map(({ slug, name, added, updated }) => ({ slug, name, added, updated }))}
      blocks={blocks.map(({ slug, name, added, updated }) => ({ slug, name, added, updated }))}
    />
  )
}

export { SiteHeader }

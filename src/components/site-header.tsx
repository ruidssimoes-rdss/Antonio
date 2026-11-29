import { searchIndex } from "@/components/search-index"
import { SiteHeaderBar } from "@/components/site-header-bar"

// The site's top bar. A server component so the search gets its index
// (names and slugs only) without the demos coming along to the browser.
function SiteHeader() {
  return <SiteHeaderBar index={searchIndex()} />
}

export { SiteHeader }

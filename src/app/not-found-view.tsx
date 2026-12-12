"use client"

import Link from "next/link"

import { PageName, useSiteSearch } from "@/app/site-shell"
import { FileSearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

// Empty, centred on the panel: what happened in one line, then Search (the
// one way to find anything) and the Catalogue. The top row's trail reads
// "Page not found".
function NotFoundView() {
  const openSearch = useSiteSearch()
  return (
    <div data-page-content className="flex flex-1 items-center justify-center py-16">
      <PageName name="Page not found" />
      <Empty kind="no-results" size="page">
        <EmptyMedia variant="tile">
          <FileSearchIcon />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Nothing here</EmptyTitle>
          <EmptyDescription>This address has no page. It may have moved, or a letter may be off.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-2">
          {openSearch && <Button onClick={openSearch}>Open Search</Button>}
          <Button variant="secondary" nativeButton={false} render={<Link href="/catalogue" />}>
            Open the Catalogue
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}

export { NotFoundView }

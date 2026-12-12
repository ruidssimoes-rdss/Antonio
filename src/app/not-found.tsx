import type { Metadata } from "next"

import { NotFoundView } from "@/app/not-found-view"

export const metadata: Metadata = {
  title: "Page not found",
}

// Any address with no page: the site's own No results moment, in the shell,
// with Search and the Catalogue as the ways back.
export default function NotFound() {
  return <NotFoundView />
}

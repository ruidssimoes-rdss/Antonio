import type { Metadata } from "next"
import Link from "next/link"

import { places } from "@/app/system/places"

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Every piece, screen, foundation and pattern in António.",
}

// The Catalogue is the Finder: this address opens it (src/app/site-shell.tsx).
// The page under it is the same index as plain links, for screen readers,
// search engines and a page without scripts.
export default function CataloguePage() {
  return (
    <div data-page-content className="sr-only">
      <h1>Catalogue</h1>
      {places.map(({ slug, name, things }) => (
        <section key={slug}>
          <h2>{name}</h2>
          <ul>
            {things.map((thing) => (
              <li key={thing.href}>
                <Link href={thing.href} tabIndex={-1}>
                  {thing.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

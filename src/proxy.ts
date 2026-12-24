import { NextResponse, type NextRequest } from "next/server"

import routes from "./routes.json"

// An unknown slug answers 404 with the site's not found page. The slug pages
// stream their shell before they know a slug is unknown, so on their own
// they answer 200; here the slug is checked against the section's list
// (src/routes.json, written before every build by scripts/routes.mjs) first.
// .md addresses pass: their route answers 404 itself.
const known: Record<string, Set<string>> = Object.fromEntries(
  Object.entries(routes).map(([section, slugs]) => [section, new Set(slugs)])
)

export function proxy(request: NextRequest) {
  const [, section, slug, sub] = request.nextUrl.pathname.split("/")
  if (slug.endsWith(".md")) return NextResponse.next()
  // A foundation's parts: Status, inside Colour.
  if (section === "foundations" && sub) return routes.parts.includes(`${slug}/${sub}`) ? NextResponse.next() : NextResponse.rewrite(new URL("/not-found", request.url))
  const found = known[section]?.has(slug) && (sub !== "phone" || slug === "app-shell") && (sub !== "all" || slug === "right-panels")
  if (found) return NextResponse.next()
  return NextResponse.rewrite(new URL("/not-found", request.url))
}

export const config = {
  matcher: [
    "/library/:slug",
    "/library/:slug/preview",
    "/library/:slug/phone",
    "/blocks/:slug",
    "/blocks/:slug/preview",
    "/blocks/:slug/all",
    "/catalogue/:slug",
    "/combinations/:slug",
    "/foundations/:slug",
    "/foundations/:slug/:part",
    "/motion/:slug",
    "/patterns/:slug",
  ],
}

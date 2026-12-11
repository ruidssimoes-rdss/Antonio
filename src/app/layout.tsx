import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { pieces } from "@/app/library/pieces"
import { built, core, isLive, items, jobs, packs, row } from "@/catalogue"
import { foundations } from "@/app/foundations/foundations"
import { behaviours } from "@/app/motion/motion"
import { blocks } from "@/app/blocks/blocks"
import { patterns } from "@/app/patterns/patterns"
import { PageNavMark, SiteTransition } from "@/app/page-transition"
import { SiteFrame, type SiteSection } from "@/app/site-shell"
import "./globals.css"

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.antonio-ui.com"),
  title: { default: "António", template: "%s · António" },
  description: "A component library: every piece with its code, the foundations and the motion, in Day and Night.",
}

// A section's pages in its list's order, or group by group when given the
// groups' order, A to Z inside each (the Library's list runs A to Z across
// its groups). A page's
// group folds it under that group's row in the sidebar.
const pagesOf = (section: string, list: { slug: string; name: string; group?: string }[], order?: readonly string[]) =>
  (order ? [...list].sort((a, b) => order.indexOf(a.group ?? "") - order.indexOf(b.group ?? "") || a.name.localeCompare(b.name)) : list).map(
    ({ slug, name, group }) => ({ href: `${section}/${slug}`, name, group })
  )

// The site nav: six fixed sections, built from the catalogue. Catalogue
// holds only the core pieces, by job; everything else is one search or one
// filter away on the Catalogue page, so the nav keeps its size however many
// pieces arrive. Packs lists the installable sets.
const coreJobs = jobs.filter((job) => core.some((item) => item.job === job))
const sections: SiteSection[] = [
  { href: "/get-started", name: "Get started", pages: [] },
  { href: "/foundations", name: "Foundations", pages: pagesOf("/foundations", foundations) },
  { href: "/motion", name: "Motion", pages: pagesOf("/motion", behaviours) },
  {
    href: "/catalogue",
    name: "Catalogue",
    count: built.length,
    hint: `${built.length} pieces and blocks`,
    // Every piece and block page is in the Catalogue, listed in the sidebar or not.
    match: ["/library", "/blocks"],
    pages: core
      .slice()
      .sort((a, b) => coreJobs.indexOf(a.job!) - coreJobs.indexOf(b.job!) || a.name.localeCompare(b.name))
      .map(({ path, name, job }) => ({ href: path, name, group: job })),
  },
  {
    href: "/packs",
    name: "Packs",
    count: packs.length - 1,
    pages: packs.filter(({ slug }) => slug !== "base").map(({ slug, name }) => ({ href: `/packs/${slug}`, name })),
  },
  {
    href: "/patterns",
    name: "Patterns",
    count: patterns.length,
    hint: `${patterns.length} patterns`,
    pages: [{ href: "/patterns/rules", name: "Rules" }, ...pagesOf("/patterns", patterns)],
  },
]

// What the top strip names a piece or block page that the sidebar does not
// list, and whether it is still experimental.
const catalogueCrumbs = Object.fromEntries(built.map(({ path, name, status, job }) => [path, { name, job: job!, experimental: status === "experimental" }]))

// Search: every live item, slim.
const searchRows = items.filter((item) => isLive(item) && item.kind !== "rule").map(row)

// Each section's nav order, its index first, for the page transitions. The
// Library and Blocks pages keep their own lists' order.
const sectionOrders = {
  ...Object.fromEntries(
    sections.filter(({ pages }) => pages.length > 0).map(({ href, pages }) => [href, [href, ...pages.map((page) => page.href)]])
  ),
  "/library": ["/catalogue", ...pieces.map(({ slug }) => `/library/${slug}`)],
  "/blocks": ["/catalogue", ...blocks.map(({ slug }) => `/blocks/${slug}`)],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          value={{ light: "theme-light", dark: "dark" }}
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <PageNavMark orders={sectionOrders} />
            <SiteTransition>
              <SiteFrame sections={sections} crumbs={catalogueCrumbs} search={searchRows}>
                {children}
              </SiteFrame>
            </SiteTransition>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

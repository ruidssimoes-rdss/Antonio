import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { pieces } from "@/app/library/pieces"
import { built, isLive, items, packs, row } from "@/catalogue"
import { foundations } from "@/app/foundations/foundations"
import { behaviours } from "@/app/motion/motion"
import { blocks } from "@/app/blocks/blocks"
import { patterns } from "@/app/patterns/patterns"
import { PageNavMark, SiteTransition } from "@/app/page-transition"
import { SiteFrame, type SiteSection } from "@/app/site-shell"
import "./globals.css"

// Inter served from the site itself: the variable Latin file keeps its
// optical size axis and every character set, so --font-features (open
// digits, tailed l) reaches the page. A shared font host strips the sets.
const inter = localFont({
  variable: "--font-sans",
  src: "../../public/fonts/InterVariable.woff2",
  weight: "100 900",
  display: "swap",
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

// The site nav: seven fixed sections, built from the catalogue. Catalogue
// lists every piece and block A to Z; Packs lists the installable sets.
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
    // Every piece and block, A to Z, one flat list, as the old Library read.
    pages: built
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(({ path, name }) => ({ href: path, name })),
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
  // The board for laying out pages: a tool of its own, full window, outside the site's frame.
  { href: "/canvas", name: "Canvas", pages: [] },
]

// What the top strip names a piece or block page that the sidebar does not
// list.
const catalogueCrumbs = Object.fromEntries(built.map(({ path, name, job }) => [path, { name, job: job! }]))

// Search: every live item (the rules too), slim.
const searchRows = items.filter(isLive).map(row)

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

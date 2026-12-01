import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { SiteHeader } from "@/components/site-header"
import { searchArt } from "@/components/search-art"
import { searchIndex } from "@/components/search-index"
import { TooltipProvider } from "@/components/ui/tooltip"
import { pieces } from "@/app/library/pieces"
import { foundations } from "@/app/foundations/foundations"
import { behaviours } from "@/app/motion/motion"
import { blocks } from "@/app/blocks/blocks"
import { PageNavMark, SiteTransition } from "@/app/page-transition"
import { SiteFrame, siteNavScript } from "@/app/site-shell"
import type { SiteSection } from "@/app/site-nav"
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
  title: { default: "António", template: "%s · António" },
  description: "A component library: every piece with its code, the foundations and the motion, in Day and Night.",
}

// A section's pages in its list's order (A to Z), as the old sidebar had them.
const pagesOf = (section: string, list: { slug: string; name: string }[]) =>
  list.map(({ slug, name }) => ({ href: `${section}/${slug}`, name }))

// The site nav's five sections, in order. Counts come from the lists.
const sections: SiteSection[] = [
  { href: "/get-started", name: "Get started", pages: [] },
  { href: "/foundations", name: "Foundations", pages: pagesOf("/foundations", foundations) },
  { href: "/motion", name: "Motion", pages: pagesOf("/motion", behaviours) },
  {
    href: "/library",
    name: "Library",
    count: pieces.length,
    hint: `${pieces.length} pieces`,
    pages: pagesOf("/library", pieces),
  },
  {
    href: "/blocks",
    name: "Blocks",
    count: blocks.length,
    hint: `${blocks.length} blocks`,
    pages: pagesOf("/blocks", blocks),
  },
]

// Each section's nav order, its index first, for the page transitions.
const sectionOrders = Object.fromEntries(
  sections.filter(({ pages }) => pages.length > 0).map(({ href, pages }) => [href, [href, ...pages.map((page) => page.href)]])
)

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: siteNavScript }} />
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
              <SiteFrame sections={sections} index={searchIndex()} art={searchArt()} header={<SiteHeader />}>
                {children}
              </SiteFrame>
            </SiteTransition>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { groups, pieces } from "@/app/library/pieces"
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

// The site nav's six sections, in order. Counts come from the lists.
const sections: SiteSection[] = [
  { href: "/get-started", name: "Get started", pages: [] },
  { href: "/foundations", name: "Foundations", pages: pagesOf("/foundations", foundations) },
  { href: "/motion", name: "Motion", pages: pagesOf("/motion", behaviours) },
  {
    href: "/library",
    name: "Library",
    count: pieces.length,
    hint: `${pieces.length} pieces`,
    pages: pagesOf("/library", pieces, groups),
  },
  {
    href: "/blocks",
    name: "Blocks",
    count: blocks.length,
    hint: `${blocks.length} blocks`,
    pages: pagesOf("/blocks", blocks),
  },
  {
    href: "/patterns",
    name: "Patterns",
    count: patterns.length,
    hint: `${patterns.length} patterns`,
    pages: [{ href: "/patterns/rules", name: "Rules", group: "Start here" }, ...pagesOf("/patterns", patterns)],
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
              <SiteFrame sections={sections}>
                {children}
              </SiteFrame>
            </SiteTransition>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

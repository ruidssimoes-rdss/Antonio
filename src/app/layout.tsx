import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { built, isLive, items, packs, row } from "@/catalogue"
import { PageNavMark } from "@/app/page-transition"
import { SiteFrame } from "@/app/site-shell"
import { heads, overviews, places } from "@/app/system/places"
import { version } from "../../package.json"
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

// Search: every live item (the rules too), slim.
const searchRows = items.filter(isLive).map(row)
// What the foot of the list says.
const totals = { pieces: built.length, packs: packs.length, version }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background">
        <ThemeProvider
          attribute="class"
          value={{ light: "theme-light", dark: "dark" }}
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <PageNavMark />
            <SiteFrame heads={heads} places={places} overviews={overviews} search={searchRows} totals={totals}>
              {children}
            </SiteFrame>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

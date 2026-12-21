import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { isLive, items, row } from "@/catalogue"
import { PageNavMark } from "@/app/page-transition"
import { SiteFrame } from "@/app/site-shell"
import { foundations } from "@/app/foundations/foundations"
import { behaviours } from "@/app/motion/motion"
import { places } from "@/app/system/places"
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

// Every place's order, for the page transitions: a thing further down its
// place comes in from the right, one further up from the left.
const placeOrder = Object.fromEntries(["/library", "/blocks", "/foundations", "/motion", "/patterns", "/packs"].map((base) => [
  base,
  places.flatMap(({ things }) => things.map(({ href }) => href)).filter((href) => href.startsWith(`${base}/`)),
]))

// The Finder plays a foundation or a motion page as its drawing. Those read
// the theme file, so they are drawn here, on the server.
const drawings = Object.fromEntries([
  ...foundations.map(({ slug, Art }) => [`/foundations/${slug}`, <Art key={slug} />]),
  ...behaviours.map(({ slug, Art }) => [`/motion/${slug}`, <Art key={slug} />]),
])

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
            <PageNavMark orders={placeOrder} />
            <SiteFrame places={places} drawings={drawings} search={searchRows}>
              {children}
            </SiteFrame>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

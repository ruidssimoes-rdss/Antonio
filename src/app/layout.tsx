import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { SiteHeader } from "@/components/site-header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { pieces } from "@/app/library/pieces";
import { foundations } from "@/app/foundations/foundations";
import { behaviours } from "@/app/motion/motion";
import { blocks } from "@/app/blocks/blocks";
import { PageNavMark, SiteTransition } from "@/app/page-transition";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "António", template: "%s · António" },
  description: "A component library: every piece with its code, the foundations and the motion, in Day and Night.",
};

// Each section's sidebar order, Overview first, for the page transitions.
const sectionOrders = {
  "/library": ["/library", ...pieces.map(({ slug }) => `/library/${slug}`)],
  "/foundations": ["/foundations", ...foundations.map(({ slug }) => `/foundations/${slug}`)],
  "/motion": ["/motion", ...behaviours.map(({ slug }) => `/motion/${slug}`)],
  "/blocks": ["/blocks", ...blocks.map(({ slug }) => `/blocks/${slug}`)],
};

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
            <SiteHeader />
            <SiteTransition>{children}</SiteTransition>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

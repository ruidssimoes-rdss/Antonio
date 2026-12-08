import Link from "next/link"

import registry from "../../registry.json"
import { AntonioMark } from "@/components/antonio-mark"
import { Clock } from "@/components/landing/clock"
import { MountainField } from "@/components/landing/mountain-field"
import { SearchPalette } from "@/components/landing/search-palette"
import { searchIndex } from "@/components/search-index"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Text } from "@/components/ui/text"
import { licence, npmUrl, repoUrl } from "@/app/get-started/install"
import { version } from "../../package.json"

// Every piece the registry ships.
const pieceCount = registry.items.filter(({ type }) => type === "registry:ui").length

// The landing: one full screen picture, the mountain field, with the clock
// and the theme toggle at the top, the card bottom left and the wordmark
// (with who made it and a link to the code) bottom right, 40 in, on its own low Card, bottoms level. No site header
// here. Below 768 the card spans the window 16 in, the wordmark's card sits
// above it on the right, every control is 44.
// From 768 to 1024 the card is 320 wide, then 340. Its two buttons share
// the card's width in two equal columns; under them one quiet line of
// links: Library, Blocks, the source, the installer on npm and the licence.
export default function Home() {
  return (
    <main className="h-dvh overflow-hidden bg-background">
      <MountainField />

      <div className="fixed inset-x-4 top-4 flex items-center justify-between md:inset-x-10 md:top-8 md:items-start">
        <Clock className="font-mono text-xs text-muted-foreground md:mt-1" />
        <ThemeToggle className="max-md:size-11" />
      </div>

      <div className="fixed inset-x-4 bottom-4 flex flex-col items-end gap-4 md:inset-x-10 md:bottom-10 md:flex-row-reverse md:justify-between">
        <Card size="compact">
          <h1 className="flex items-center gap-2 text-xl font-medium tracking-(--text-display--letter-spacing) text-foreground">
            <AntonioMark size={24} />
            António UI
          </h1>
        </Card>
        <Card className="w-full md:w-80 lg:w-85">
          <CardContent>
            <Text variant="strong" className="text-base">
              A calm UI kit for careful software.
            </Text>
            <Text className="mt-2">
              {pieceCount} pieces, the foundations under them and the motion between them. This page is built with
              them.
            </Text>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <Button nativeButton={false} render={<Link href="/get-started" />} className="w-full max-md:h-11">
                Get started
              </Button>
              <SearchPalette index={searchIndex()} className="w-full max-md:h-11 max-md:pr-3" />
            </div>
            <nav aria-label="More" className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              {[
                { label: "Library", href: "/library" },
                { label: "Blocks", href: "/blocks" },
                { label: "Source", href: repoUrl },
                { label: "npm", href: npmUrl },
                { label: `${licence.name} licence`, href: licence.url },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-xs outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 max-md:py-2"
                >
                  {label}
                </Link>
              ))}
              <span className="ml-auto tabular-nums">{version}</span>
            </nav>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

import Link from "next/link"

import registry from "../../registry.json"
import { Clock } from "@/components/landing/clock"
import { MountainField } from "@/components/landing/mountain-field"
import { SearchPalette } from "@/components/landing/search-palette"
import { searchIndex } from "@/components/search-index"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Link as TextLink } from "@/components/ui/link"
import { Text } from "@/components/ui/text"

// Every piece the registry ships.
const pieceCount = registry.items.filter(({ type }) => type === "registry:ui").length

// The landing: one full screen picture, the mountain field, with the clock
// and the theme toggle at the top, the card bottom left and the wordmark
// (with who made it and a link to the code) bottom right, 40 in, on its own low Card, bottoms level. No site header
// here. Below 768 the card spans the window 16 in, the wordmark's card sits
// above it on the right, every control is 44.
// From 768 to 1024 the card is 320 wide, then 340.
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
          <h1 className="text-xl font-medium tracking-(--text-display--letter-spacing) text-foreground">António UI</h1>
          {/* Who made it, and the code. */}
          <Text variant="quiet" className="mt-1 text-xs">
            By Rui Simões ·{" "}
            <TextLink variant="quiet" external href="https://github.com/ruidssimoes-rdss/Antonio">
              Code
            </TextLink>
          </Text>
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
            <div className="mt-6 flex gap-2">
              <Button nativeButton={false} render={<Link href="/library" />} className="max-md:h-11">
                Explore library
              </Button>
              <SearchPalette index={searchIndex()} className="max-md:h-11 max-md:pr-3" />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

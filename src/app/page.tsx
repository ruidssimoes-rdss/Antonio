import Link from "next/link"

import { RollingList } from "@/components/landing/rolling-list"
import { SearchPalette } from "@/components/landing/search-palette"
import { TileGrid } from "@/components/landing/tile-grid"
import { Button } from "@/components/ui/button"
import { pieces } from "./library/pieces"

// The landing: wordmark, rolling list, actions and credit on the left,
// Rui's tiles on the right. Stacks below lg. No top bar here.
export default function Home() {
  const searchable = pieces.map(({ slug, name }) => ({ slug, name }))

  return (
    <main className="flex min-h-dvh flex-col gap-12 bg-accent p-6 lg:flex-row lg:gap-[100px] lg:p-20 dark:bg-sidebar">
      <div className="flex flex-col justify-between gap-12 lg:w-[min(862px,45vw)] lg:shrink-0">
        <p className="text-2xl leading-7 font-medium tracking-[-0.03em] text-foreground">António</p>

        {/* --pitch is the row pitch of the rolling list. The padding keeps its
            four rows above and below clear of the wordmark and credit. */}
        <div className="flex flex-col gap-8 [--pitch:37px] sm:pt-[calc(var(--pitch)*4)] sm:pb-[calc(var(--pitch)*4_-_60px)] lg:self-end xl:[--pitch:49px]">
          <RollingList />
          <div className="flex gap-1.5">
            <Button nativeButton={false} render={<Link href="/library" />}>
              Browse components
            </Button>
            <SearchPalette pieces={searchable} />
          </div>
        </div>

        <p className="text-xs leading-4 text-muted-foreground">
          Built by Rui Simoes with the António library.
        </p>
      </div>

      <TileGrid />
    </main>
  )
}

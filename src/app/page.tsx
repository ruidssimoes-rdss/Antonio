import Link from "next/link"

import { MountainPanel } from "@/components/landing/mountain-panel"
import { RollingList } from "@/components/landing/rolling-list"
import { SearchPalette } from "@/components/landing/search-palette"
import { Button } from "@/components/ui/button"
import { pieces } from "./library/pieces"

// The landing: wordmark, rolling list, actions and credit on the left,
// the mountain panel on the right. Below xl it stacks: wordmark, list,
// actions, panel, credit. No top bar here.
export default function Home() {
  const searchable = pieces.map(({ slug, name }) => ({ slug, name }))

  return (
    <main className="flex min-h-dvh flex-col gap-12 bg-accent p-6 xl:flex-row xl:gap-[100px] xl:p-20 dark:bg-sidebar">
      {/* From xl the column is never narrower than its 32px sentence and
          list. Below xl it steps aside (contents), so its pieces join the
          page's stack and the credit can go after the panel. The rolling
          list listens for the wheel and the pointer on this column. */}
      <div
        data-landing-column
        className="contents xl:flex xl:w-[min(862px,45vw)] xl:min-w-max xl:shrink-0 xl:flex-col xl:justify-between xl:gap-12"
      >
        <p className="text-2xl leading-7 font-medium tracking-[-0.03em] text-foreground">António</p>

        {/* --pitch is the row pitch of the rolling list, which keeps its
            four faded rows above and below inside its own block, so the
            actions sit below the lowest one, at the left edge. */}
        <div className="flex flex-col gap-6 [--pitch:37px] sm:gap-8 sm:[--pitch:49px]">
          <div className="xl:self-end">
            <RollingList />
          </div>
          <div className="flex gap-1.5 self-start">
            <Button nativeButton={false} render={<Link href="/library" />}>
              Browse components
            </Button>
            <SearchPalette pieces={searchable} />
          </div>
        </div>

        <p className="order-last text-xs leading-4 text-muted-foreground xl:order-none">
          Built by Rui Simoes with the António library.
        </p>
      </div>

      <MountainPanel />
    </main>
  )
}

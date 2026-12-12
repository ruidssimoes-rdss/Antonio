import type { Metadata } from "next"

import { BookOpenIcon, MessagesIcon, PencilIcon, WalletIcon, type IconComponent } from "@/components/icons"
import { HalftoneIcon, MegaphoneIcon } from "@/components/site-icons"
import { Tile, TileIcon } from "@/components/tile"
import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { built, packs } from "@/catalogue"

export const metadata: Metadata = {
  title: "Packs",
  description: "António's installable sets, each added with one command.",
}

const packIcons: Record<string, IconComponent> = {
  reading: BookOpenIcon,
  learning: PencilIcon,
  business: WalletIcon,
  assistant: MessagesIcon,
  marketing: MegaphoneIcon,
  ambient: HalftoneIcon,
}

// Every pack as a tile: its pieces and blocks are one command away. Base is
// the default install and has no page.
export default function Packs() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <PageIntro title="Packs">António&apos;s installable sets, each added with one command.</PageIntro>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {packs
            .filter(({ slug }) => slug !== "base")
            .map(({ slug, name }) => {
              const Icon = packIcons[slug]
              const count = built.filter((item) => item.pack === slug).length
              return (
                <li key={slug} className="min-w-0">
                  <Tile href={`/packs/${slug}`} name={name} tag={<span className="text-xs text-muted-foreground tabular-nums">{count}</span>}>
                    <TileIcon>
                      <Icon />
                    </TileIcon>
                  </Tile>
                </li>
              )
            })}
        </ul>
      </div>
    </PageTransition>
  )
}

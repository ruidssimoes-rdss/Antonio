import type { Metadata } from "next"

import { BookOpenIcon, MessagesIcon, PencilIcon, WalletIcon, type IconComponent } from "@/components/icons"
import { HalftoneIcon, MegaphoneIcon } from "@/components/site-icons"
import { Tile, tileGrid } from "@/components/tile"
import { BlockMiniature } from "@/app/blocks/overview"
import { LiveTile } from "@/app/library/miniatures"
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

// Each pack's card shows one of its own pieces, live (or one of its
// screens), so the well holds the real thing instead of a symbol.
const packCover: Record<string, { piece: string } | { block: string }> = {
  reading: { piece: "paged-reader" },
  learning: { block: "lesson" },
  business: { block: "reconciliation" },
  assistant: { block: "agent-approval" },
  marketing: { block: "site-hero" },
  ambient: { piece: "orb" },
}

// Every pack as a tile: its pieces and blocks are one command away. Base is
// the default install and has no page.
export default function Packs() {
  return (
    <PageTransition>
      <div data-page-content className="w-full max-w-(--size-page)">
        <PageIntro title="Packs">António&apos;s installable sets, each added with one command.</PageIntro>
        <ul className={tileGrid}>
          {packs
            .filter(({ slug }) => slug !== "base")
            .map(({ slug, name, line }) => {
              const Icon = packIcons[slug]
              const count = built.filter((item) => item.pack === slug).length
              const cover = packCover[slug]
              const tag = (
                <span className="font-normal text-muted-foreground tabular-nums">
                  <span aria-hidden="true" className="text-quiet-foreground">[</span>
                  {count}
                  <span aria-hidden="true" className="text-quiet-foreground">]</span>
                </span>
              )
              return (
                <li key={slug} className="min-w-0">
                  {cover && "piece" in cover ? (
                    <LiveTile slug={cover.piece} href={`/packs/${slug}`} name={name} caption={line} tag={tag} icon={<Icon />} />
                  ) : (
                    <Tile href={`/packs/${slug}`} name={name} caption={line} tag={tag}>
                      <BlockMiniature slug={cover?.block ?? "lesson"} />
                    </Tile>
                  )}
                </li>
              )
            })}
        </ul>
      </div>
    </PageTransition>
  )
}

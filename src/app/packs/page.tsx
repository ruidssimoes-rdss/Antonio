import type { Metadata } from "next"

import { HalftoneIcon } from "@/components/site-icons"
import { Tile, TileIcon } from "@/components/tile"
import { BlockMiniature } from "@/app/blocks/overview"
import { PageIntro, SectionHead } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { built, packOf } from "@/catalogue"
import { kinds, progress } from "@/catalogue/wholes"

export const metadata: Metadata = {
  title: "Packs",
  description: "What are you making? Each pack is on its way to a whole working app or site, added with one command.",
}

const groups = [
  { group: "app", title: "Making an app", line: "Every screen an app needs, home to not found. The count says how many are built." },
  { group: "site", title: "Making a site", line: "The pages a small site needs, with the form that takes its enquiries." },
] as const

const count = "shrink-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums"

// Packs by what someone is making: each kind of app or site as a tile
// showing one of its real screens, with how many of the screens it needs
// are built (src/catalogue/wholes.json). A tile opens the pack that holds
// its pieces and blocks. Ambient is textures, not a thing to make, and sits
// last; Base is the default install and has no page.
export default function Packs() {
  const ambient = packOf("ambient")
  return (
    <PageTransition>
      <div data-page-content className="mx-auto flex w-full max-w-(--size-page) flex-col gap-10">
        <PageIntro title="Packs">What are you making? Each pack is on its way to a whole working app or site, added with one command.</PageIntro>
        {groups.map(({ group, title, line }) => (
          <section key={group} className="flex flex-col gap-5">
            <SectionHead title={title} line={line} />
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {kinds
                .filter((kind) => kind.group === group)
                .map((kind) => {
                  const { have, of } = progress(kind)
                  return (
                    <li key={kind.slug} className="min-w-0">
                      <Tile
                        href={kinds.filter((other) => other.pack === kind.pack).length > 1 ? `/packs/${kind.pack}?kind=${kind.slug}` : `/packs/${kind.pack}`}
                        name={kind.name}
                        tag={
                          <span className={count}>
                            {have} of {of}
                            <span className="sr-only"> {group === "app" ? "screens" : "pages"} built</span>
                          </span>
                        }
                      >
                        <BlockMiniature slug={kind.cover.block} state={kind.cover.state} />
                      </Tile>
                    </li>
                  )
                })}
            </ul>
          </section>
        ))}
        {ambient && (
          <section className="flex flex-col gap-5">
            <SectionHead title="Textures" line="Quiet moving marks for a hero or an empty space. Not a thing to make, something to add." />
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              <li className="min-w-0">
                <Tile href="/packs/ambient" name={ambient.name} tag={<span className={count}>{built.filter((item) => item.pack === "ambient").length}</span>}>
                  <TileIcon>
                    <HalftoneIcon />
                  </TileIcon>
                </Tile>
              </li>
            </ul>
          </section>
        )}
      </div>
    </PageTransition>
  )
}

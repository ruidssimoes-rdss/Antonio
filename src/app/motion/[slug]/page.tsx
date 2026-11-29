import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { buildPrompt } from "@/app/library/prompt"
import { PieceView } from "@/app/library/piece-view"

import { behaviours, getBehaviour, usedByLinks } from "../motion"
import { MotionStage } from "../stage"

export function generateStaticParams() {
  return behaviours.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/motion/[slug]">): Promise<Metadata> {
  const behaviour = getBehaviour((await params).slug)
  return behaviour ? { title: behaviour.name, description: behaviour.why } : {}
}

// The behaviour before and after this one in the sidebar order, wrapping around.
function neighbour(index: number) {
  const { slug, name } = behaviours[(index + behaviours.length) % behaviours.length]
  return { href: `/motion/${slug}`, name }
}

export default async function BehaviourPage({ params }: PageProps<"/motion/[slug]">) {
  const behaviour = getBehaviour((await params).slug)
  if (!behaviour) notFound()
  const { name, why, Stage, code, tall } = behaviour
  const index = behaviours.indexOf(behaviour)

  return (
    <PieceView
      previewHref={null}
      tall={tall}
      name={name}
      description={why}
      code={code}
      prompt={buildPrompt({ name, use: [why], code })}
      prev={neighbour(index - 1)}
      next={neighbour(index + 1)}
    >
      <MotionStage usedBy={usedByLinks(behaviour)}>
        <Stage />
      </MotionStage>
    </PieceView>
  )
}

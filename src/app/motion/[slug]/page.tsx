import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { addCommand } from "@/app/get-started/install"
import { buildPrompt, codeFile } from "@/app/library/prompt"
import { PieceView } from "@/app/library/piece-view"

import { behaviours, getBehaviour, usedByLinks } from "../motion"
import { MotionStage } from "../stage"
import { TimingSpecs } from "../timing-specs"
import { neighbours } from "@/lib/neighbours"

export function generateStaticParams() {
  return behaviours.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/motion/[slug]">): Promise<Metadata> {
  const behaviour = getBehaviour((await params).slug)
  return behaviour ? { title: behaviour.title ?? behaviour.name, description: behaviour.why } : {}
}

// The behaviour before and after this one in the sidebar order, wrapping around.
export default async function BehaviourPage({ params }: PageProps<"/motion/[slug]">) {
  const behaviour = getBehaviour((await params).slug)
  if (!behaviour) notFound()
  const { name, why, Stage, code, tall, still } = behaviour
  const { prev, next } = neighbours(behaviours, behaviour, "/motion")

  return (
    <PieceView
      previewHref={null}
      tall={tall}
      file={codeFile(behaviour.slug, code)}
      name={name}
      code={code}
      prompt={buildPrompt({ name, use: [why], code })}
      install={addCommand(code)}
      prev={prev}
      next={next}
      intro={why}
      reference={behaviour.slug === "curves-and-timings" ? <TimingSpecs /> : undefined}
    >
      <MotionStage usedBy={usedByLinks(behaviour)} still={still}>
        <Stage />
      </MotionStage>
    </PieceView>
  )
}

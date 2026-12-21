import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { boardAt } from "@/app/foundations/boards"
import { buildPrompt } from "@/app/library/prompt"
import { Board } from "@/app/system/board"

import { behaviours, getBehaviour, usedByLinks } from "../motion"
import { MotionStage } from "../stage"

export function generateStaticParams() {
  return behaviours.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/motion/[slug]">): Promise<Metadata> {
  const behaviour = getBehaviour((await params).slug)
  return behaviour ? { title: behaviour.title ?? behaviour.name, description: behaviour.why } : {}
}

export default async function BehaviourPage({ params }: PageProps<"/motion/[slug]">) {
  const behaviour = getBehaviour((await params).slug)
  if (!behaviour) notFound()
  const { slug, name, why, Stage, code } = behaviour
  const board = boardAt(slug)
  if (board) return <Board key={slug} {...board} />
  if (!Stage) notFound()
  return (
    <MotionStage key={slug} name={name} code={code} prompt={buildPrompt({ name, use: [why], code })} usedBy={usedByLinks(behaviour)}>
      <Stage />
    </MotionStage>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { boardAt } from "@/app/foundations/boards"
import { Board } from "@/app/system/board"
import { neighbours } from "@/app/system/places"

import { behaviours, getBehaviour, usedByCards } from "../motion"
import { MotionPage } from "../stage"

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
  const { slug, name, Stage, code, demos, words } = behaviour
  const near = neighbours(`/motion/${slug}`)
  const board = boardAt(slug)
  if (board) return <Board key={slug} {...board} {...near} />
  if (!Stage) notFound()
  return (
    <MotionPage key={slug} name={name} code={code} demos={demos} words={words} usedBy={usedByCards(behaviour)} {...near}>
      <Stage />
    </MotionPage>
  )
}

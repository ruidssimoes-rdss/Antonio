import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

import { getPiece, pieces } from "../pieces"

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/library/[slug]">): Promise<Metadata> {
  const piece = getPiece((await params).slug)
  return piece ? { title: piece.name, description: piece.description } : {}
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-border py-10">
      <h2 className="text-sm font-medium">{title}</h2>
      {children}
    </section>
  )
}

export default async function PiecePage({ params }: PageProps<"/library/[slug]">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { name, description, Demo, code, use } = piece

  return (
    <>
      <header className="flex flex-col gap-1.5 py-10">
        <h1 className="text-2xl font-medium tracking-tight">{name}</h1>
        <p className="text-muted-foreground">{description}</p>
      </header>

      <Part title="Kinds and states">
        <div className="flex flex-col gap-6 rounded-xl border border-border p-5">
          <Demo />
        </div>
      </Part>

      <Part title="Code">
        <pre className="overflow-x-auto rounded-lg bg-muted p-5 font-mono text-[12px] leading-5">
          <code>{code}</code>
        </pre>
      </Part>

      <Part title="When to use it">
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground marker:text-label">
          {use.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Part>
    </>
  )
}

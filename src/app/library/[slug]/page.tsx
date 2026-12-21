import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, pieceItem } from "@/app/get-started/install"
import { buildPrompt } from "@/app/library/prompt"
import { PhoneLab } from "../phone-lab"
import { PieceBottom } from "../piece-bottom"
import { importedComponents } from "../props"
import { PieceView } from "../piece-view"
import { getPiece, pieces } from "../pieces"
import { neighbours } from "@/lib/neighbours"

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/library/[slug]">): Promise<Metadata> {
  const piece = getPiece((await params).slug)
  return piece ? { title: piece.name, description: piece.description } : {}
}

// A registry item's packages and files, for a manual install: each file at
// the path the installer would write it to.
function manual(item: string) {
  try {
    const entry = JSON.parse(readFileSync(join(process.cwd(), "public/r", `${item}.json`), "utf8")) as {
      dependencies?: string[]
      files?: { path: string; target?: string; content?: string }[]
    }
    const path = (file: { path: string; target?: string }) =>
      (file.target ?? file.path).replace(/^@ui\//, "components/ui/").replace(/^@components\//, "components/").replace(/^~\//, "")
    return {
      packages: entry.dependencies ?? [],
      files: (entry.files ?? []).filter((file) => file.content).map((file) => ({ path: path(file), content: file.content as string })),
    }
  } catch {
    return { packages: [], files: [] }
  }
}

// Pieces whose layout follows their own panel's width open at wide (1440,
// zoomed to fit), so the page shows their full layout: App Shell, and Split
// Layout, which stacks below a 1000 panel. Phone and Tablet show the stack.
const opensWide = new Set(["app-shell", "split-layout"])

// The piece before and after this one in the sidebar order, wrapping around.
export default async function PiecePage({ params }: PageProps<"/library/[slug]">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { slug, name, Demo, code, use } = piece
  const { prev, next } = neighbours(pieces, piece, "/library")
  const command = add([pieceItem(piece)])

  return (
    <PieceView
      previewHref={`/library/${slug}/preview`}
      name={name}
      code={code}
      prompt={buildPrompt({ name, use, code })}
      install={command}
      bottom={
        <PieceBottom
          install={command}
          {...manual(pieceItem(piece))}
          code={code}
          components={importedComponents(code)
            .filter(({ file }) => file === pieceItem(piece))
            .map(({ component }) => component)}
          prev={prev}
          next={next}
          lab={slug === "app-shell" ? <PhoneLab /> : undefined}
        />
      }
      prev={prev}
      next={next}
      defaultWidth={opensWide.has(slug) ? "wide" : undefined}
    >
      <Demo />
    </PieceView>
  )
}

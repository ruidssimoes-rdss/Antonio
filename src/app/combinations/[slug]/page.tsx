import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add } from "@/app/get-started/install"
import examplesData from "@/app/library/examples.json"
import { CombinationDemo } from "@/app/library/demos/combinations"
import { CombinationPage } from "@/app/system/combination-page"
import { neighbours } from "@/app/system/places"
import { items } from "@/catalogue"
import { combinations } from "@/catalogue/combinations"
import { addName } from "../../../../packages/cli/bin/resolve.mjs"

const examples = examplesData as Record<string, { examples: { name: string; code: string }[] }>
const find = (slug: string) => combinations.find((each) => each.slug === slug)

export function generateStaticParams() {
  return combinations.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/combinations/[slug]">): Promise<Metadata> {
  const combination = find((await params).slug)
  return combination ? { title: combination.name, description: combination.line } : {}
}

export default async function Page({ params }: PageProps<"/combinations/[slug]">) {
  const combination = find((await params).slug)
  if (!combination) notFound()
  const { slug, name, parts } = combination
  const made = parts.flatMap((part) => items.find((item) => item.kind === "piece" && item.slug === part) ?? [])
  return (
    <CombinationPage
      key={slug}
      slug={slug}
      name={name}
      command={add(made.map(addName))}
      examples={examples[slug].examples}
      parts={made.map(({ path, name: title, slug: part }) => ({ href: path, name: title, kind: "piece", slug: part }))}
      {...neighbours(`/combinations/${slug}`)}
    >
      <CombinationDemo slug={slug} />
    </CombinationPage>
  )
}

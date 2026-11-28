import type { Metadata } from "next"

import { LayoutBentoIcon } from "@/components/icons"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia } from "@/components/ui/empty"
import { PageTransition } from "@/app/page-transition"

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready-made screens built only from António pieces.",
}

// A holding page in the overview layout, until the first blocks land.
export default function Blocks() {
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-[calc(1280px+3rem)] px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Blocks</h1>
        <Empty className="mt-10 border py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <LayoutBentoIcon />
            </EmptyMedia>
            <EmptyDescription>Ready-made screens built only from António pieces. The first ones land soon.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    </PageTransition>
  )
}

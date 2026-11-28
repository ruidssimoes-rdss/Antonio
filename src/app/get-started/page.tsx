import type { Metadata } from "next"
import Link from "next/link"

import { TerminalIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia } from "@/components/ui/empty"
import { PageTransition } from "@/app/page-transition"

export const metadata: Metadata = {
  title: "Get started",
  description: "How to add António to a project.",
}

// A holding page in the overview layout, until the registry lands.
export default function GetStarted() {
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-[calc(1280px+3rem)] px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Get started</h1>
        <Empty className="mt-10 border py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <TerminalIcon />
            </EmptyMedia>
            <EmptyDescription>
              One command to add António to a project lands with the registry. Until then, every piece page has Copy
              prompt in its code panel.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" nativeButton={false} render={<Link href="/library" />}>
              Explore library
            </Button>
          </EmptyContent>
        </Empty>
      </main>
    </PageTransition>
  )
}

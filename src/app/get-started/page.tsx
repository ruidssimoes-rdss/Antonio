import type { Metadata } from "next"
import { cn } from "cn"

import { AntonioMark } from "@/components/antonio-mark"
import { Link } from "@/components/ui/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageTransition } from "@/app/page-transition"

import { Commands } from "./commands"
import { add, install, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// The docs home's first screen (Rui's frame, 4 Dec): two halves inside the
// panel, 12 in from its edge (the shell pads pages 40, 16 on a phone, so the
// halves pull out by the difference). Left, the mark on its own. Right, what
// António is, the install in two tabs (for you, for agents) and, at the
// foot, the latest release with a link to the Changelog; a hidden copy of
// that line at the top keeps the middle centred. From 1024 the halves sit
// side by side and fill the panel's height (the window less the strip, the
// panel's foot and the 12s); below, they stack.
function Release({ hidden = false }: { hidden?: boolean }) {
  return (
    <p aria-hidden={hidden || undefined} className={cn("text-xs text-muted-foreground", hidden && "invisible")}>
      <span>
        <span className="font-medium">Navigation, refined.</span> Top strip addition, section tree in the sidebar, and a folded
        rail.
      </span>{" "}
      <span className="font-medium whitespace-nowrap">
        {hidden ? "See the changelog →" : <Link href="/changelog">See the changelog →</Link>}
      </span>
    </p>
  )
}

function Hero() {
  const half = "rounded-md border border-border bg-background"
  return (
    <section
      aria-label="António"
      className="-mx-1 -my-1 grid gap-3 @3xl/app-shell:-mx-7 @3xl/app-shell:-my-7 lg:h-(--size-panel-fill) lg:min-h-140 lg:grid-cols-2"
    >
      <div className={`${half} flex h-60 items-center justify-center lg:h-auto`}>
        <AntonioMark size={188} className="max-lg:size-24" />
      </div>
      <div className={`${half} @container/half flex min-w-0 flex-col gap-10 p-6 @3xl/app-shell:p-12`}>
        <div className="max-lg:hidden">
          <Release hidden />
        </div>
        <div className="my-auto flex w-full flex-col gap-6">
          <div className="flex flex-col gap-6">
            <p className="text-sm text-foreground">Make any interface feel consistently polished.</p>
            <p className="text-sm text-muted-foreground">
              António brings your work into one family: a shared protocol for consistent themes, foundations, and craft across
              every screen.
            </p>
          </div>
          <Tabs defaultValue="you" className="gap-6">
            <TabsList className="w-full">
              <TabsTrigger value="you">For you</TabsTrigger>
              <TabsTrigger value="agents">For agents</TabsTrigger>
            </TabsList>
            <TabsContent value="you" className="flex flex-col gap-6">
              <p className="text-sm text-muted-foreground">
                Run it in your app&apos;s folder, new or existing. It keeps your setup intact and adds the theme as its own file.
              </p>
              <div className="grid gap-3 @md/half:grid-cols-2">
                <Commands title="Init" lines={install.setup} className="min-w-0" />
                <Commands title="Add a piece" lines={[install.example]} className="min-w-0" />
              </div>
              <p className="text-xs text-muted-foreground">
                Brand, updates and every option: <Link href="/get-started/install">Install in full</Link>
              </p>
            </TabsContent>
            <TabsContent value="agents" className="flex flex-col gap-6">
              <p className="text-sm text-muted-foreground">
                Add the skill and your app&apos;s agents look in António before building by hand. Every page is also plain text for
                any agent to read.
              </p>
              <div className="grid gap-3 @md/half:grid-cols-2">
                <Commands title="Add the skill" lines={[add(["skill"])]} className="min-w-0" />
                <Commands title="Every page" lines={[`${siteUrl.replace("https://", "")}/llms.txt`]} className="min-w-0" />
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <Release />
      </div>
    </section>
  )
}

// The docs home: the first screen and nothing under it, so it fits the
// panel. The steps in full are on /get-started/install.
export default function GetStarted() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <h1 className="sr-only">Get started</h1>
        <Hero />
      </div>
    </PageTransition>
  )
}

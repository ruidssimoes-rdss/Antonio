"use client"

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { ArrowDownIcon, ArrowUpIcon } from "@/components/icons"
import { arrangeEditorial, editorialNotes, editorialSections, placeEditorial } from "@/components/blocks/editorial-page"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { StatusDot } from "@/components/ui/status-dot"
import { Text } from "@/components/ui/text"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PageIntro } from "@/app/page-intro"

// Compose: the Editorial page put together by hand. Tick the sections a
// site needs and move them into order; the page draws itself in the frame
// as it will stand, and the code under it is that page. A ticked section
// lands where it reads best, and an order that repeats itself is named
// with one tap to put it right. The choice lives
// in the address, so a page can be sent to someone as a link.

const starts = [
  { name: "One page", sections: ["hero", "photo", "story", "gallery", "how", "invitation", "questions"] },
  { name: "Product", sections: ["hero", "screen", "features", "plans", "invitation", "questions"] },
  { name: "Services", sections: ["hero", "services", "proof", "examples", "plans", "enquiry", "questions"] },
  { name: "Place", sections: ["hero", "statement", "prices", "people", "journal", "visit", "signup"] },
]

const groups = ["Open", "Show", "Tell", "Prove", "Act"] as const
const known = new Set(editorialSections.map((section) => section.id))
const noop = () => () => {}

// The hero's looks. Full bleed needs the hero to open the page.
const heroes = [
  { value: "standard", name: "Standard" },
  { value: "bleed", name: "Full bleed" },
  { value: "bleed-centre", name: "Full bleed, centred" },
  { value: "bleed-plain", name: "No fade" },
  { value: "bleed-plain-centre", name: "No fade, centred" },
]

function heroTag(hero: string) {
  const props = [
    ...(hero.includes("centre") ? [`align="center"`] : []),
    `media={{ src: "/hero-day.jpg", srcDark: "/hero-night.jpg", alt: "", bleed: true${hero.includes("plain") ? ", fade: false" : ""} }}`,
  ]
  return `<EditorialHero ${props.join(" ")} />`
}

function pageCode(ids: string[], hero = "standard") {
  const chosen = ids.map((id) => editorialSections.find((section) => section.id === id)).filter((section) => section !== undefined)
  const leads = chosen[0] && chosen[0].shape !== "lead"
  const names = ["EditorialHeader", ...(leads ? ["EditorialLead"] : []), ...chosen.map((section) => section.export), "EditorialFooter"]
  return [
    `import { SiteColumn } from "@/components/ui/site-column"`,
    `import {`,
    ...names.map((name) => `  ${name},`),
    `} from "@/components/blocks/editorial-page"`,
    ``,
    `export default function Page() {`,
    `  return (`,
    `    <SiteColumn>`,
    `      <EditorialHeader />`,
    `      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">`,
    ...chosen.map((section, i) =>
      i === 0 && leads
        ? `        <EditorialLead><${section.export} /></EditorialLead>`
        : i === 0 && section.id === "hero" && hero !== "standard"
          ? `        ${heroTag(hero)}`
          : `        <${section.export} />`
    ),
    `      </main>`,
    `      <div className="pb-10">`,
    `        <EditorialFooter />`,
    `      </div>`,
    `    </SiteColumn>`,
    `  )`,
    `}`,
  ].join("\n")
}

// The same page as a brief for a coding agent: what to install, the page
// itself, and what must stay as it is while the words become real.
function pagePrompt(ids: string[], hero = "standard") {
  const chosen = ids.map((id) => editorialSections.find((section) => section.id === id)).filter((section) => section !== undefined)
  return [
    `Build this site's home page with António's Editorial page block.`,
    `1. Install it: npx antonio-ui add editorial-page`,
    `2. Make app/page.tsx exactly this:\n\n${pageCode(ids, hero)}`,
    `3. The page has ${chosen.length} sections, top to bottom: ${chosen.map((section) => section.name).join(", ")}. Each takes a data prop. Give each one the real words and pictures of this business in place of its placeholders. Ask me for anything you do not have. Never invent a fact, a price, a name or a quote.`,
    ...(hero !== "standard" && ids[0] === "hero"
      ? [
          `The hero is full bleed: its picture runs the whole width behind the header and the words. Ask me for the picture and its Night version and save them as public/hero-day.jpg and public/hero-night.jpg.${hero.includes("plain") ? " The words sit on the picture with no fade, so it must have a calm, even area where they stand (open sky, a plain wall). If mine has none, tell me before you build." : ""}`,
        ]
      : []),
    `4. Keep the sections and their order, the narrow column, the space between sections, and every piece with its look. Add no section, card, icon, gradient or colour of your own.`,
    `5. Colour comes only from the brand: npx antonio-ui add brand --accent "<the brand colour>"`,
    `6. Check the page in Day and in Night, on a phone and at 1920px.`,
  ].join("\n\n")
}

function Composer() {
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light"
  const frame = useRef<HTMLIFrameElement>(null)
  const [ready, setReady] = useState(false)
  const [width, setWidth] = useState("full")
  const [order, setOrder] = useState<string[]>(starts[0].sections)
  const [hero, setHero] = useState("standard")
  const opens = order[0] === "hero"
  const look = opens ? hero : "standard"

  // The address holds the page: read it once, keep it in step after.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("s")
    const ids = asked?.split(",").filter((id) => known.has(id))
    // Read once from the address after the page wakes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (ids?.length) setOrder(ids)
    const look0 = new URLSearchParams(window.location.search).get("h")
    if (look0 && heroes.some((item) => item.value === look0)) setHero(look0)
  }, [])
  useEffect(() => {
    if (!mounted) return
    const params = new URLSearchParams(window.location.search)
    params.set("s", order.join(","))
    if (look === "standard") params.delete("h")
    else params.set("h", look)
    window.history.replaceState(null, "", `?${params}`)
  }, [mounted, order, look])

  const state = `compose:${order.join(",")}${look === "standard" ? "" : `|${look}`}`
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      if (typeof event.data === "object" && event.data?.type === "antonio-block-ready") setReady(true)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])
  useEffect(() => {
    if (!ready) return
    frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme, state }, window.location.origin)
  }, [ready, theme, state])

  const [first, setFirst] = useState<string | undefined>(undefined)
  if (mounted && !first) setFirst(`/blocks/editorial-page/preview?theme=${theme}&state=${encodeURIComponent(state)}`)

  const [take, setTake] = useState("code")
  const code = useMemo(() => (take === "prompt" ? pagePrompt(order, look) : pageCode(order, look)), [order, take, look])
  const start = starts.find((item) => item.sections.join() === order.join())?.name

  function toggle(id: string, on: boolean) {
    setOrder((current) => (on ? placeEditorial(current, id) : current.filter((item) => item !== id)))
  }
  function move(id: string, by: number) {
    setOrder((current) => {
      const from = current.indexOf(id)
      const to = from + by
      if (from < 0 || to < 0 || to >= current.length) return current
      const next = [...current]
      next.splice(from, 1)
      next.splice(to, 0, id)
      return next
    })
  }

  const notes = useMemo(() => editorialNotes(order), [order])
  const section = (id: string) => editorialSections.find((item) => item.id === id)

  return (
    <div className="flex flex-col gap-6">
      <PageIntro title="Compose an Editorial page">Pick the sections a site needs, put them in order, see the page and take its code.</PageIntro>
      <div className="grid gap-6 lg:grid-cols-[--spacing(72)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Text variant="eyebrow">Start from</Text>
            <ToggleGroup
              variant="outline"
              spacing={1}
              value={start ? [start] : []}
              onValueChange={(next: string[]) => {
                const picked = starts.find((item) => item.name === next[0])
                if (picked) setOrder(picked.sections)
              }}
              aria-label="Start from"
              className="flex-wrap"
            >
              {starts.map((item) => (
                <ToggleGroupItem key={item.name} value={item.name}>{item.name}</ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          {order.includes("hero") ? (
            <div className="flex flex-col gap-2">
              <Text variant="eyebrow">Hero</Text>
              <ToggleGroup
                variant="outline"
                spacing={1}
                value={[look]}
                onValueChange={(next: string[]) => {
                  if (next[0]) setHero(next[0])
                }}
                disabled={!opens}
                aria-label="Hero"
                className="flex-wrap"
              >
                {heroes.map((item) => (
                  <ToggleGroupItem key={item.value} value={item.value}>{item.name}</ToggleGroupItem>
                ))}
              </ToggleGroup>
              <Text variant="quiet">
                {!opens
                  ? "Full bleed needs the hero to open the page. Move it to the top."
                  : look.includes("plain")
                    ? "The words sit on the picture: give it one with a calm, even area for them."
                    : look === "standard"
                      ? "Full bleed runs one picture the whole width behind the header and the words."
                      : "The picture fades into the page under the words."}
              </Text>
            </div>
          ) : null}

          <div className="flex flex-col gap-2">
            <Text variant="eyebrow">Your page, top to bottom</Text>
            <ol className="flex flex-col rounded-xl border border-(--raised-edge) bg-card">
              <li className="flex h-9 items-center px-3 text-sm text-muted-foreground">Header</li>
              {order.map((id, i) => (
                <li key={id} className="flex h-9 items-center gap-2 border-t border-border pr-1 pl-3 text-sm">
                  <Text inline variant="quiet" mono className="w-5">{String(i + 1).padStart(2, "0")}</Text>
                  <span className="flex-1 truncate font-medium text-foreground">{section(id)?.name}</span>
                  <Button variant="ghost" size="icon-sm" aria-label={`Move ${section(id)?.name} up`} disabled={i === 0} onClick={() => move(id, -1)}>
                    <ArrowUpIcon />
                  </Button>
                  <Button variant="ghost" size="icon-sm" aria-label={`Move ${section(id)?.name} down`} disabled={i === order.length - 1} onClick={() => move(id, 1)}>
                    <ArrowDownIcon />
                  </Button>
                </li>
              ))}
              <li className="flex h-9 items-center border-t border-border px-3 text-sm text-muted-foreground">Footer</li>
            </ol>
            {notes.length ? (
              <div className="flex flex-col gap-2">
                <ul className="flex flex-col gap-1">
                  {notes.map(({ id, note }) => (
                    <li key={id} className="flex items-start gap-2">
                      <StatusDot tone="warning" className="mt-1.5" />
                      <Text variant="quiet"><Text inline variant="strong">{section(id)?.name}.</Text> {note}.</Text>
                    </li>
                  ))}
                </ul>
                <div className="flex">
                  <Button variant="secondary" size="sm" onClick={() => setOrder(arrangeEditorial(order))}>Arrange it for me</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <StatusDot tone="success" />
                <Text variant="quiet">Reads well: nothing repeats back to back.</Text>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <Text variant="eyebrow">Every section</Text>
            {groups.map((group) => (
              <div key={group} className="flex flex-col gap-2">
                <Text variant="quiet">{group}</Text>
                {editorialSections
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <label key={item.id} className="flex items-center gap-2 text-sm text-foreground">
                      <Checkbox checked={order.includes(item.id)} onCheckedChange={(on) => toggle(item.id, on === true)} />
                      {item.name}
                    </label>
                  ))}
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-background lg:sticky lg:top-4">
            <div className="flex h-11 items-center justify-between gap-4 border-b border-border px-3">
              <Text variant="quiet">{order.length} sections</Text>
              <SegmentedControl value={width} onValueChange={setWidth} aria-label="Width">
                <SegmentedControlItem value="phone">Phone</SegmentedControlItem>
                <SegmentedControlItem value="full">Desktop</SegmentedControlItem>
              </SegmentedControl>
            </div>
            <div className={cn("flex h-[calc(100dvh-(--spacing(44)))] min-h-120 justify-center", mounted && theme, width === "phone" && "bg-muted")}>
              {first && (
                <iframe
                  ref={frame}
                  src={first}
                  title="Your page"
                  className={cn(
                    "h-full bg-background transition-opacity duration-quick motion-reduce:transition-none",
                    width === "phone" ? "w-97.5 max-w-full border-x border-border" : "w-full",
                    ready ? "opacity-100" : "opacity-0"
                  )}
                />
              )}
            </div>
          </div>

        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <Text variant="eyebrow">Take it</Text>
          <SegmentedControl value={take} onValueChange={setTake} aria-label="Take it as">
            <SegmentedControlItem value="code">Code</SegmentedControlItem>
            <SegmentedControlItem value="prompt">Prompt for your agent</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>{take === "prompt" ? "Paste this to your coding agent" : "app/page.tsx"}</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={code} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers className="max-h-(--size-code-block) text-xs">
            {code}
          </CodeBlockContent>
        </CodeBlock>
        <Text variant="quiet">
          First run <code className="font-mono text-foreground">npx antonio-ui add editorial-page</code>, then paste this page. Each section takes a data prop for its words and pictures.
        </Text>
      </div>
    </div>
  )
}

export { Composer }

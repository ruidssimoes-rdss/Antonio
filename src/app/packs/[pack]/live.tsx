"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { CopyButton, Snippet } from "@/components/ui/copy-button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Text } from "@/components/ui/text"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarGroup, ToolbarSeparator } from "@/components/ui/toolbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { PageIntro } from "@/app/page-intro"
import { accents, progress, type Kind } from "@/catalogue/wholes"

import { brandCss, generateTheme, type Theme } from "../../../../packages/cli/bin/theme.mjs"

const noop = () => () => {}
const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
const isHex = (value: string) => /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)
const bases = ["neutral", "warm", "cool"] as const
const contrasts = ["soft", "standard", "high"] as const
const title = (word: string) => word[0].toUpperCase() + word.slice(1)

// A pack as the thing it makes: its app or site, running, one screen at a
// time, with the screens still owed shown dashed. The Make it yours bar
// under it takes an accent, a base and a contrast, works the theme out
// (packages/cli/bin/theme.mjs, the installer's own generator) and pours it
// into the running screen; Get it gives the two commands for that exact
// look. Everything picked lives in the address, so a look can be shared.
// "Its parts" is the pack as the Catalogue lists it.
function PackLive({ pack, name, line, kinds, parts }: { pack: string; name: string; line: string; kinds: Kind[]; parts: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const set = useCallback(
    (changes: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString())
      for (const [name, value] of Object.entries(changes)) {
        if (value === null) next.delete(name)
        else next.set(name, value)
      }
      const query = next.toString()
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
    },
    [params, pathname, router]
  )

  const kind = kinds.find((item) => item.slug === params.get("kind")) ?? kinds[0]
  const built = kind.screens.filter((screen) => screen.block)
  const screen = built.find((item) => key(item.name) === params.get("screen")) ?? built[0]
  const view = params.get("view") === "parts" ? "parts" : "app"
  const accent = params.get("accent")
  const base = bases.find((value) => value === params.get("base")) ?? "neutral"
  const contrast = contrasts.find((value) => value === params.get("contrast")) ?? "standard"
  const { have, of } = progress(kind)
  const unit = kind.group === "app" ? "screens" : "pages"

  // The theme for what is picked; a colour it cannot solve leaves the last one.
  const theme = useMemo<Theme | null>(() => {
    try {
      return generateTheme({ accent: accent && isHex(accent) ? accent : undefined, base, contrast })
    } catch {
      return null
    }
  }, [accent, base, contrast])
  const css = useMemo(() => (theme ? brandCss(theme) : ""), [theme])
  const plain = !theme?.inputs.accent && base === "neutral" && contrast === "standard"

  return (
    <div className="flex flex-col gap-5">
      <PageIntro title={`${name} pack`}>{line}</PageIntro>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {kinds.length > 1 && (
          <SegmentedControl aria-label="What you are making" value={kind.slug} onValueChange={(value) => set({ kind: value, screen: null })}>
            {kinds.map((item) => (
              <SegmentedControlItem key={item.slug} value={item.slug}>
                {item.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        )}
        <Text variant="quiet" className="tabular-nums">
          {have} of {of} {unit} built
        </Text>
        <SegmentedControl aria-label="View" className="ml-auto" value={view} onValueChange={(value) => set({ view: value === "parts" ? "parts" : null })}>
          <SegmentedControlItem value="app">{kind.group === "app" ? "The app" : "The site"}</SegmentedControlItem>
          <SegmentedControlItem value="parts">Its parts</SegmentedControlItem>
        </SegmentedControl>
      </div>
      {view === "parts" ? (
        parts
      ) : (
        <>
          <ToggleGroup aria-label={title(unit)} variant="outline" className="flex-wrap" value={[key(screen.name)]} onValueChange={(next: string[]) => next[0] && set({ screen: next[0] })}>
            {kind.screens.map((item) =>
              item.block ? (
                <ToggleGroupItem key={item.name} value={key(item.name)}>
                  {item.name}
                </ToggleGroupItem>
              ) : (
                <Tooltip key={item.name}>
                  <TooltipTrigger
                    render={
                      <span aria-disabled="true" className="inline-flex h-7 items-center rounded-md border border-dashed border-border px-2.5 text-sm text-muted-foreground/70">
                        {item.name}
                      </span>
                    }
                  />
                  <TooltipContent>Not built yet</TooltipContent>
                </Tooltip>
              )
            )}
          </ToggleGroup>
          <Screen key={`${screen.block}-${screen.state ?? ""}`} slug={screen.block ?? ""} state={screen.state} name={screen.name} css={css} />
          <div className="pointer-events-none sticky bottom-4 z-10 flex justify-center">
            <Toolbar aria-label="Make it yours" className="pointer-events-auto max-w-full flex-wrap justify-center shadow-paper">
              <ToolbarGroup className="px-1">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <button type="button" aria-label="António's ink" aria-pressed={!accent} onClick={() => set({ accent: null })} className={cn("size-5 rounded-full bg-foreground outline-offset-2 outline-ring aria-pressed:outline-2")} />
                    }
                  />
                  <TooltipContent>António&apos;s ink</TooltipContent>
                </Tooltip>
                {accents.map((item) => (
                  <Tooltip key={item.value}>
                    <TooltipTrigger
                      render={
                        <button
                          type="button"
                          aria-label={item.name}
                          aria-pressed={accent === item.value}
                          onClick={() => set({ accent: item.value })}
                          style={{ backgroundColor: item.value }}
                          className="size-5 rounded-full outline-offset-2 outline-ring aria-pressed:outline-2"
                        />
                      }
                    />
                    <TooltipContent>{item.name}</TooltipContent>
                  </Tooltip>
                ))}
                <HexField value={accent ?? ""} onPick={(value) => set({ accent: value })} />
              </ToolbarGroup>
              <ToolbarSeparator className="max-sm:hidden" />
              <SegmentedControl aria-label="Base" size="sm" value={base} onValueChange={(value) => set({ base: value === "neutral" ? null : value })}>
                {bases.map((value) => (
                  <SegmentedControlItem key={value} value={value}>
                    {title(value)}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
              <SegmentedControl aria-label="Contrast" size="sm" value={contrast} onValueChange={(value) => set({ contrast: value === "standard" ? null : value })}>
                {contrasts.map((value) => (
                  <SegmentedControlItem key={value} value={value}>
                    {title(value)}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
              <ToolbarSeparator className="max-sm:hidden" />
              <Popover>
                <PopoverTrigger render={<Button size="sm">Get it</Button>} />
                <PopoverContent side="top" align="end" className="flex w-96 max-w-full flex-col gap-3">
                  <PopoverHeader>
                    <PopoverTitle>Take {kind.name.toLowerCase()} as it looks here</PopoverTitle>
                    <PopoverDescription>
                      {plain || !theme
                        ? "Run this in your app's folder. Pick a colour first to take your own look with it."
                        : `Run both in your app's folder. ${theme.checks.length} contrast checks pass, Day and Night.`}
                    </PopoverDescription>
                  </PopoverHeader>
                  <Snippet command={`npx antonio-ui add pack ${pack}`} />
                  {theme && !plain && <Snippet command={brandCommand(theme)} />}
                  {theme?.inputs.accent && (
                    <Text variant="quiet">
                      Day {theme.day.primary} with {words(theme.day)} words, Night {theme.night.primary} with{" "}
                      {words(theme.night)} words.
                      {accent && theme.day.primary.toLowerCase() !== accent.toLowerCase() ? ` Day is the nearest to ${accent} that reads on white.` : ""}
                    </Text>
                  )}
                  <div className="flex items-center justify-between">
                    <Text variant="quiet">Share this look</Text>
                    <ShareLink />
                  </div>
                </PopoverContent>
              </Popover>
            </Toolbar>
          </div>
        </>
      )}
    </div>
  )
}

// White or dark words on the accent, whichever the generator chose.
const words = (side: Record<string, string>) => (side["primary-foreground"] === side.card || /^#f/i.test(side["primary-foreground"]) ? "white" : "dark")

const brandCommand = (theme: Theme) =>
  ["npx antonio-ui add brand", theme.inputs.accent && `--accent "${theme.inputs.accent}"`, theme.inputs.base !== "neutral" && `--base ${theme.inputs.base}`, theme.inputs.contrast !== "standard" && `--contrast ${theme.inputs.contrast}`]
    .filter(Boolean)
    .join(" ")

function ShareLink() {
  const href = useSyncExternalStore(noop, () => window.location.href, () => "")
  return <CopyButton value={href} label="Copy link" />
}

// Any hex colour, taken once it is whole.
function HexField({ value, onPick }: { value: string; onPick: (value: string) => void }) {
  const [text, setText] = useState(value)
  const [seen, setSeen] = useState(value)
  if (seen !== value) {
    setSeen(value)
    setText(value)
  }
  return (
    <Input
      aria-label="Your colour, as a hex code"
      placeholder="Your colour"
      spellCheck={false}
      value={text}
      onChange={(event) => {
        const next = event.target.value.trim()
        setText(next)
        const hex = next.startsWith("#") ? next : `#${next}`
        if (isHex(hex) && hex.length === 7) onPick(hex.toLowerCase())
      }}
      className="h-6 w-24 font-mono text-xs"
    />
  )
}

// One screen of the pack, running in a frame of its own: the block's own
// preview, in the site's Day or Night, with the look poured in as a style
// tag (the frame is this site's own page).
function Screen({ slug, state, name, css }: { slug: string; state?: string; name: string; css: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [ready, setReady] = useState(false)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === "dark" ? "dark" : "light"
  const [src, setSrc] = useState<string | null>(null)
  if (mounted && resolvedTheme && src === null) setSrc(`/blocks/${slug}/preview?theme=${theme}${state ? `&state=${state}` : ""}`)

  const pour = useCallback(() => {
    const doc = frame.current?.contentDocument
    if (!doc?.head) return
    let tag = doc.getElementById("antonio-look")
    if (!tag) {
      tag = doc.createElement("style")
      tag.id = "antonio-look"
      doc.head.appendChild(tag)
    }
    tag.textContent = css
  }, [css])

  useEffect(() => {
    if (ready) pour()
  }, [ready, pour])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme, state }, window.location.origin)
  }, [ready, theme, state])

  return (
    <div className="h-(--size-pack-stage) min-h-(--size-stage-min) overflow-hidden rounded-xl border border-border bg-background">
      {src && (
        <iframe
          ref={frame}
          src={src}
          title={`${name}, running`}
          onLoad={() => {
            setReady(true)
            pour()
          }}
          className={cn("block size-full transition-opacity duration-quick ease-drum", ready ? "opacity-100" : "opacity-0")}
        />
      )}
    </div>
  )
}

export { PackLive }

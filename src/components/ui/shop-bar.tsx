"use client"

import * as React from "react"
import { cn } from "cn"

import { MinusIcon, PlusIcon, WalletIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { prefersReducedMotion } from "@/components/ui/use-motion"

// Shop Bar: a shop's Navigation Menu and its bag, in one bar over the page.
// The bar itself grows to hold whichever is open and goes from one to the
// next without closing. fly, from useShopBar, sends a picture on the page in
// an arc to the bag. Escape, a press on the page or leaving with a mouse
// closes it; the bag stays until it is closed.
// Reduced motion: nothing flies and the bar opens at once.

type ShopMenu = { label: string; links: { label: string; href: string; picture: string }[] }
type BagItem = { id: string; name: string; price: number; picture: string; count: number }

const shopBarLabels = { bag: "Bag", empty: "Nothing in the bag yet", pay: "Pay {total}", less: "One less: {name}", more: "One more: {name}", close: "Close" }
const ShopBarContext = React.createContext<(from: HTMLElement, done: () => void) => void>((_, done) => done())
const useShopBar = () => React.useContext(ShopBarContext)
const bagView = "\u0000bag"

function ShopBar({
  logo,
  menus,
  bag,
  onCountChange,
  onPay,
  currency = "EUR",
  locale = "en-GB",
  labels: given,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  logo: React.ReactNode
  menus: ShopMenu[]
  bag: BagItem[]
  // 0 takes it out.
  onCountChange: (id: string, count: number) => void
  onPay: () => void
  currency?: string
  locale?: string
  labels?: Partial<typeof shopBarLabels>
}) {
  const labels = { ...shopBarLabels, ...given }
  const names = [...menus.map(({ label }) => label), bagView]
  const [open, setOpen] = React.useState<string | null>(null)
  const [view, setView] = React.useState(names[0])
  const [from, setFrom] = React.useState(1)
  const [lit, setLit] = React.useState(0)
  const [tall, setTall] = React.useState(0)
  const root = React.useRef<HTMLDivElement>(null)
  const inner = React.useRef<HTMLDivElement>(null)
  const icon = React.useRef<HTMLSpanElement>(null)
  const money = (value: number) => new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: value % 1 ? 2 : 0 }).format(value)
  const count = bag.reduce((sum, item) => sum + item.count, 0)
  const menu = menus.find(({ label }) => label === view)

  const show = (name: string | null) => {
    if (name && name !== view) {
      setFrom(names.indexOf(name) > names.indexOf(view) ? 1 : -1)
      setView(name)
      setLit(0)
    }
    setOpen(name)
  }
  React.useEffect(() => {
    if (!inner.current) return
    const watch = new ResizeObserver(([entry]) => setTall(entry.contentRect.height))
    watch.observe(inner.current)
    return () => watch.disconnect()
  }, [])

  const fly = React.useCallback((picture: HTMLElement, done: () => void) => {
    const [page, to] = [root.current, icon.current]
    if (!page || !to || prefersReducedMotion(page)) return done()
    const [a, b, r] = [picture.getBoundingClientRect(), to.getBoundingClientRect(), page.getBoundingClientRect()]
    // One element goes across and the other up, each at its own pace: an arc.
    const across = document.createElement("div")
    const copy = picture.cloneNode() as HTMLElement
    across.setAttribute("aria-hidden", "true")
    across.style.cssText = `position:absolute;left:${a.left - r.left}px;top:${a.top - r.top}px;width:${a.width}px;height:${a.height}px;z-index:30;pointer-events:none`
    copy.style.cssText = "width:100%;height:100%;object-fit:cover"
    across.append(copy)
    page.append(across)
    const [x, y] = [b.left + b.width / 2 - a.left - a.width / 2, b.top + b.height / 2 - a.top - a.height / 2]
    const small = 24 / a.width
    const cut = Math.max(0, (a.height - a.width) / 2)
    across.animate([{ transform: "none" }, { transform: `translateX(${x}px)` }], { duration: 640, easing: "cubic-bezier(.5, 0, .75, .6)", fill: "forwards" })
    copy.animate(
      [
        { transform: "scale(1)", clipPath: "inset(0px 0px round 12px)" },
        { transform: `translateY(${y * 0.1}px) scale(.84)`, clipPath: `inset(${cut * 0.7}px 0px round 18px)`, offset: 0.2 },
        { transform: `translateY(${y}px) scale(${small})`, clipPath: `inset(${cut}px 0px round ${6 / small}px)` },
      ],
      { duration: 640, easing: "cubic-bezier(.3, .1, .2, 1)", fill: "forwards" }
    ).onfinish = () => {
      across.remove()
      done()
      to.animate([{ transform: "scale(1)" }, { transform: "scale(1.2)", offset: 0.35 }, { transform: "scale(1)" }], { duration: 380, easing: "ease-out" })
    }
  }, [])

  const tab = "h-9 rounded-lg px-2.5 outline-none transition-colors duration-quick focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-11"
  return (
    <ShopBarContext.Provider value={fly}>
      <div
        ref={root}
        data-slot="shop-bar"
        onKeyDown={(event) => event.key === "Escape" && show(null)}
        className={cn("relative overflow-hidden", className)}
        {...props}
      >
        {children}
        <button type="button" aria-label={labels.close} tabIndex={-1} onClick={() => show(null)} className={cn("absolute inset-0 bg-background/70 transition-opacity duration-move ease-even", !open && "pointer-events-none opacity-0")} />
        <div
          onPointerLeave={(event) => event.pointerType === "mouse" && open !== bagView && show(null)}
          style={{ height: `calc(var(--spacing) * 12 + ${open ? tall : 0}px)` }}
          className="absolute inset-x-3 top-3 z-10 overflow-hidden rounded-2xl bg-card text-sm ring-1 ring-(--raised-edge) transition-[height] duration-theme ease-drum motion-reduce:transition-none"
        >
          <div className="flex h-12 items-center gap-1 px-3">
            <span className="mr-2 [&_svg]:size-5">{logo}</span>
            {menus.map(({ label }) => (
              <button
                key={label}
                type="button"
                aria-expanded={open === label}
                onPointerEnter={(event) => event.pointerType === "mouse" && open !== bagView && show(label)}
                onClick={(event) => show(open === label && (event.nativeEvent as PointerEvent).pointerType !== "mouse" ? null : label)}
                className={cn(tab, open && open !== label && "text-muted-foreground")}
              >
                {label}
              </button>
            ))}
            <button type="button" aria-expanded={open === bagView} aria-label={`${labels.bag}, ${count}`} onClick={() => show(open === bagView ? null : bagView)} className={cn(tab, "ml-auto flex items-center gap-2")}>
              {count > 0 && <RollingCounter aria-hidden="true" value={count} />}
              <span ref={icon} className="relative flex size-6 items-center justify-center">
                {bag.length ? (
                  bag.slice(-2).map((item, i, all) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={item.id}
                      src={item.picture}
                      alt=""
                      className={cn("absolute inset-0 size-full rounded-md object-cover ring-2 ring-card transition-transform duration-move ease-spring motion-reduce:transition-none", all.length > 1 && (i ? "translate-x-0.5 rotate-6" : "-translate-x-1 -rotate-6"))}
                    />
                  ))
                ) : (
                  <WalletIcon className="size-4" />
                )}
              </span>
            </button>
          </div>
          <div ref={inner} inert={!open} className={cn("transition-opacity duration-move ease-even", !open && "opacity-0")}>
            <div key={view} className={cn("p-3 pt-1", open && "animate-in fade-in-0 duration-move ease-drum motion-reduce:animate-none", open && (from > 0 ? "slide-in-from-right-4" : "slide-in-from-left-4"))}>
              {menu ? (
                <div className="grid grid-cols-2 gap-3">
                  <ul className="flex flex-col justify-end pl-1">
                    {menu.links.map(({ label, href }, i) => (
                      <li key={href}>
                        <a href={href} onPointerEnter={() => setLit(i)} onFocus={() => setLit(i)} className={cn("flex h-11 items-center rounded-md text-section outline-none transition-opacity duration-move focus-visible:ring-3 focus-visible:ring-ring/50", lit !== i && "opacity-45")}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="relative h-44 overflow-hidden rounded-xl">
                    {menu.links.map(({ picture, href }, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={href} src={picture} alt="" className={cn("absolute inset-0 size-full object-cover transition-[opacity,scale] duration-theme ease-drum motion-reduce:transition-none", lit !== i && "scale-105 opacity-0")} />
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {!bag.length && <p className="py-8 text-center text-muted-foreground">{labels.empty}</p>}
                  <ul>
                    {bag.map(({ id, name, picture, count: each }) => (
                      <li key={id} className="flex h-14 items-center gap-3 pl-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={picture} alt="" className="size-10 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1 truncate">{name}</span>
                        <Button size="icon" variant="ghost" aria-label={labels.less.replace("{name}", name)} onClick={() => onCountChange(id, each - 1)}>
                          <MinusIcon />
                        </Button>
                        <RollingCounter value={each} className="w-4 justify-center" />
                        <Button size="icon" variant="ghost" aria-label={labels.more.replace("{name}", name)} onClick={() => onCountChange(id, each + 1)}>
                          <PlusIcon />
                        </Button>
                      </li>
                    ))}
                  </ul>
                  {count > 0 && (
                    <Button size="xl" className="mt-2 w-full" onClick={onPay}>
                      {labels.pay.replace("{total}", money(bag.reduce((sum, item) => sum + item.price * item.count, 0)))}
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </ShopBarContext.Provider>
  )
}

export { ShopBar, shopBarLabels, useShopBar }
export type { BagItem, ShopMenu }

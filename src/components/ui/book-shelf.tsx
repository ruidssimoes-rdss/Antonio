"use client"

import * as React from "react"
import { cn } from "cn"

import { Spring, clamp, lerp, prefersReducedMotion, useFrame, useSize } from "@/components/ui/use-motion"

// Book Shelf: cloth bound books that stand on a shelf. Press a spine and the
// book slides out and turns to face you; press it again and it opens on a
// page. A press beside it closes it, then puts it back. For a reading list or
// a handful of stories; more than twelve want a list.
// Each spine is a button. Reduced motion: the book is simply out, or open.

type ShelfBook = {
  title: string
  // The first lines of it, for its open page.
  text: string
  picture: string
  // The cloth, and the title pressed into it, as colours.
  cloth: string
  ink: string
  // In px: how thick it is, 20 to 40, and how tall, up to 224.
  thick: number
  tall: number
}

const cover = 142
const weave = "repeating-linear-gradient(0deg,rgb(255 255 255/5%) 0 1px,transparent 1px 2px),repeating-linear-gradient(90deg,rgb(0 0 0/6%) 0 1px,transparent 1px 2px)"
const edges = "repeating-linear-gradient(90deg,#f5efe0 0 1px,#ddd4c0 1px 2px)"

function BookShelf({ books, onOpen, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { books: ShelfBook[]; onOpen?: (index: number) => void }) {
  const [root, { width }] = useSize<HTMLDivElement>()
  const [out, setOut] = React.useState(-1)
  const [open, setOpen] = React.useState(false)
  const moves = React.useRef<{ out: Spring; open: Spring; leaf: Spring; lean: Spring }[]>([])
  const total = books.reduce((sum, { thick }) => sum + thick + 1, 0)
  const places = books.map((book, i) => books.slice(0, i).reduce((sum, { thick }) => sum + thick + 1, 0) + book.thick / 2)
  // On a narrow screen the whole shelf stands a little further away.
  const far = width ? Math.min(1, (width - 32) / (total + 68)) : 1

  useFrame(root, (dt) => {
    const page = root.current
    if (!page) return
    const still = prefersReducedMotion(page)
    const [w, h] = [page.clientWidth / far, page.clientHeight / far]
    page.querySelectorAll<HTMLElement>("[data-book]").forEach((element, i) => {
      const it = (moves.current[i] ??= { out: new Spring(0, 74, 15), open: new Spring(0, 62, 14), leaf: new Spring(0, 40, 12), lean: new Spring(0, 120, 13) })
      const on = out === i
      it.out.to = Number(on)
      it.open.to = Number(on && open && it.out.x > 0.75)
      it.leaf.to = Number(on && open && it.open.x > 0.35)
      // The book beside the gap leans into it.
      it.lean.to = out >= 0 && out === i - 1 && !still ? -Math.min(11, (Math.atan(books[out].thick / books[i].tall) * 180) / Math.PI) : 0
      const [slid, opened, turned, lean] = [it.out, it.open, it.leaf, it.lean].map((spring) => (still ? spring.jump(spring.to) : spring.step(dt)))
      const face = clamp((slid - 0.22) / 0.78, 0, 1.1)
      const across = face * face * (3 - 2 * Math.min(1, face))
      const x = lerp(w / 2 - total / 2 + places[i], w / 2 - cover / 2 + opened * (cover / 2), across)
      const y = h * 0.74 - Math.sin(clamp(slid, 0, 1) * Math.PI) * 10 + face * 6
      element.style.transform = `translate3d(${x}px, ${y}px, ${clamp(slid * 2.2, 0, 1) * 70 + face * 20}px) rotateZ(${lean}deg) rotateY(${lerp(90, lerp(24, 0, opened), face)}deg)`
      const lid = element.querySelector<HTMLElement>("[data-cover]")
      const leaf = element.querySelector<HTMLElement>("[data-leaf]")
      if (lid) lid.style.transform = `translateZ(${books[i].thick / 2}px) rotateY(${-opened * 176}deg)`
      if (leaf) leaf.style.transform = `translateZ(${books[i].thick / 2 - 1.5}px) rotateY(${-turned * 172}deg)`
    })
  })
  const press = (i: number) => {
    if (out !== i) {
      setOpen(false)
      setOut(i)
      return
    }
    if (!open) onOpen?.(i)
    setOpen(!open)
  }
  const back = () => (open ? setOpen(false) : setOut(-1))
  const page = "absolute inset-y-1 right-1 left-0 bg-[#fbf8f0]"
  return (
    <div ref={root} data-slot="book-shelf" onClick={back} onKeyDown={(event) => event.key === "Escape" && back()} className={cn("relative h-120 w-full overflow-hidden", className)} {...props}>
      <div style={{ scale: far, width: `${100 / far}%`, height: `${100 / far}%`, perspective: 1500, perspectiveOrigin: "50% 42%" }} className="absolute top-0 left-0 origin-top-left">
        <div style={{ width: total + 68 }} className="absolute top-[74%] left-1/2 h-2.5 -translate-x-1/2 rounded-xs bg-linear-to-b from-[#e2d3b8] to-[#c4b08c] shadow-[0_14px_18px_-10px_rgb(0_0_0/35%)] dark:from-[#6b5d47] dark:to-[#4c4232]" />
        <ul className="absolute inset-0 transform-3d">
          {books.map(({ title, text, picture, cloth, ink, thick, tall }, i) => (
            <li key={title} data-book className="absolute top-0 left-0 origin-top-left transform-3d">
              <div
                style={{ top: -tall, width: cover, height: tall }}
                onClick={(event) => {
                  event.stopPropagation()
                  press(i)
                }}
                className="absolute left-0 cursor-pointer transform-3d"
              >
                <span style={{ background: cloth, transform: `translateZ(${-thick / 2}px)` }} className="absolute inset-0 rounded-r-sm" />
                <span style={{ width: thick - 4, background: edges, transform: `translateZ(${-thick / 2 + 2}px) rotateY(90deg)` }} className="absolute inset-y-1 right-1 origin-right" />
                <span style={{ height: thick - 4, background: edges.replace("90deg", "0deg"), transform: `translateZ(${-thick / 2 + 2}px) rotateX(90deg)` }} className="absolute top-1 right-1 left-0.5 origin-top" />
                <span aria-hidden={!(out === i && open)} style={{ transform: `translateZ(${thick / 2 - 2}px)` }} className={cn(page, "px-4 pt-6 text-left text-sm text-[#2b2b2b] shadow-[inset_16px_0_18px_-14px_rgb(60_40_10/35%)]")}>
                  <span className="block text-lead">{title}</span>
                  <span className="mt-3 block leading-5 text-[#5a5650]">{text}</span>
                </span>
                <span data-leaf className={cn(page, "origin-left bg-transparent transform-3d")}>
                  <span className="absolute inset-0 bg-[#fbf8f0] backface-hidden" />
                  <span className="absolute inset-0 transform-[rotateY(180deg)] bg-[#fbf8f0] p-3 shadow-[inset_-16px_0_18px_-14px_rgb(60_40_10/35%)] backface-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={picture} alt="" className="size-full rounded-xs object-cover" />
                  </span>
                </span>
                <span data-cover aria-hidden="true" className="absolute inset-0 origin-left transform-3d">
                  <span style={{ background: `${weave}, ${cloth}` }} className="absolute inset-0 rounded-r-sm shadow-[inset_7px_0_0_-6px_rgb(0_0_0/25%),inset_10px_0_6px_-8px_rgb(255_255_255/22%)] backface-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={picture} alt="" className="absolute inset-x-5 top-6 aspect-square w-[calc(100%-2.5rem)] rounded-xs object-cover" />
                    <span style={{ color: ink }} className="absolute inset-x-5 bottom-5 text-left text-lead">
                      {title}
                    </span>
                  </span>
                  <span style={{ background: cloth }} className="absolute inset-0 transform-[rotateY(180deg)] rounded-l-sm backface-hidden">
                    <span className="absolute inset-y-1 right-0 left-1 bg-[#f1ead9]" />
                  </span>
                </span>
                <button
                  type="button"
                  aria-expanded={out === i}
                  aria-label={title}
                  style={{ width: thick, color: ink, background: `linear-gradient(90deg,rgb(0 0 0/22%),rgb(255 255 255/16%) 22%,transparent 45%,rgb(0 0 0/20%)), ${weave}, ${cloth}`, transform: `translateX(${-thick / 2}px) rotateY(-90deg)` }}
                  className="absolute inset-y-0 left-0 rounded-xs outline-none focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <span className="absolute inset-x-0 top-3.5 h-px bg-current opacity-50" />
                  <span className="absolute inset-x-0 bottom-3.5 h-px bg-current opacity-50" />
                  <span className="absolute inset-0 flex items-center justify-center text-sm whitespace-nowrap [writing-mode:vertical-rl]">{title}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export { BookShelf }
export type { ShelfBook }

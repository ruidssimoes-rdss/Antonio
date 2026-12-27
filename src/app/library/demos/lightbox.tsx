"use client"

import { cn } from "cn"

import { Lightbox, LightboxTrigger, type LightboxItem } from "@/components/ui/lightbox"

import { PictureZoomExample } from "./relatives"
import { Row } from "./row"

// The images are drawn here from the chart greys, so they follow Day and
// Night; a real Lightbox takes an img.
const scenes = [
  { hills: ["var(--chart-2)", "var(--chart-3)", "var(--chart-4)"], sun: "var(--chart-1)", cx: 1180, cy: 300 },
  { hills: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"], sun: "var(--chart-4)", cx: 420, cy: 260 },
  { hills: ["var(--chart-3)", "var(--chart-4)", "var(--chart-5)"], sun: "var(--chart-2)", cx: 800, cy: 220 },
]

function Plate({ scene, className }: { scene: (typeof scenes)[number]; className?: string }) {
  return (
    <svg viewBox="0 0 1600 1000" aria-hidden="true" className={cn("block aspect-[8/5] rounded-xl", className)}>
      <rect width="1600" height="1000" fill="var(--muted)" />
      <circle cx={scene.cx} cy={scene.cy} r="120" fill={scene.sun} />
      <path d="M0 640 C 300 520 520 560 760 620 S 1260 540 1600 600 L 1600 1000 L 0 1000 Z" fill={scene.hills[0]} />
      <path d="M0 760 C 260 680 560 700 820 760 S 1300 700 1600 740 L 1600 1000 L 0 1000 Z" fill={scene.hills[1]} />
      <path d="M0 880 C 360 820 700 840 1000 880 S 1400 850 1600 870 L 1600 1000 L 0 1000 Z" fill={scene.hills[2]} />
    </svg>
  )
}

// A document page, drawn as a PDF page would show: A4 proportions on the
// card colour. The thumbnail shows bars where the text runs.
function Page({ thumb = false }: { thumb?: boolean }) {
  return (
    <div
      aria-hidden={thumb || undefined}
      className={cn(
        "flex aspect-[1/1.414] flex-col bg-card text-card-foreground",
        thumb ? "h-25 gap-1.5 p-2.5" : "h-full max-h-192 gap-4 rounded-md p-10 ring-1 ring-border"
      )}
    >
      {thumb ? (
        <>
          <span className="h-1.5 w-2/3 rounded-full bg-chart-3" />
          {[100, 92, 96, 70, 100, 88].map((width, index) => (
            <span key={index} style={{ width: `${width}%` }} className="h-1 rounded-full bg-track" />
          ))}
        </>
      ) : (
        <>
          <p className="text-xs text-muted-foreground">Release notes, page 1 of 6</p>
          <p className="text-heading font-medium">Maré 2.4</p>
          <p className="text-sm/6 text-muted-foreground">
            Maré 2.4 brings weather holds: when swell or wind turns, a lesson moves to the next good morning and every
            booked student hears first. Schools see the hold on their calendar, and payouts follow the new date.
          </p>
          <p className="text-sm/6 text-muted-foreground">
            Refunds reach the card in 3 days. Tide times now show for every beach from Ericeira to Sagres.
          </p>
          <p className="mt-auto text-xs text-muted-foreground">Prepared by António Ferreira, Fri 27 Nov 2026</p>
        </>
      )}
    </div>
  )
}

const full = "h-full max-h-160 w-auto max-w-full"

const items: LightboxItem[] = [
  { id: "dawn", title: "Dawn at Baleal", caption: "Cover for the Peniche school page, 1600 by 1000.", content: <Plate scene={scenes[0]} className={full} /> },
  { id: "noon", title: "Low tide at noon", caption: "App banner, cropped for the home screen.", content: <Plate scene={scenes[1]} className={full} /> },
  { id: "dusk", title: "Dusk", caption: "Cover for the Sagres school page.", content: <Plate scene={scenes[2]} className={full} /> },
  { id: "notes", title: "Release notes.pdf", caption: "Page 1 of 6, shown the same way as an image.", content: <Page /> },
]

function LightboxDemo() {
  return (
    <>
      <Lightbox items={items}>
        <Row label="Images and a PDF page">
          {scenes.map((scene, index) => (
            <LightboxTrigger key={items[index].id} index={index} aria-label={`Open ${items[index].title}`}>
              <Plate scene={scene} className="w-40 rounded-none" />
            </LightboxTrigger>
          ))}
          <LightboxTrigger index={3} aria-label="Open Release notes.pdf">
            <Page thumb />
          </LightboxTrigger>
        </Row>
      </Lightbox>
      <PictureZoomExample />
    </>
  )
}

export { LightboxDemo }

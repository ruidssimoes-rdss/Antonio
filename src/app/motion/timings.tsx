import NextLink from "next/link"

import { Row } from "@/app/library/demos/row"
import { Link } from "@/components/ui/link"

// Moved here from the Motion foundation (src/app/foundations/specimens.tsx).

// Each row as built in Motion 01: the variable from globals.css, or the literal
// value listed in REPORT-motion-01.md. The Slider spring has no duration; about
// 250 is how long the firm spring takes to settle (slider.tsx). Rows with an
// href link to their own Motion page. Bars stop at 700.
const timings: { name: string; ms: number; label: string; use: string; href?: string }[] = [
  { name: "Code panel", ms: 300, label: "300", use: "The Preview widens over the code panel. --duration-move, --ease-even." },
  { name: "Screen size", ms: 300, label: "300", use: "The frame resizes to phone, tablet or full. --duration-move, --ease-even. The device toggle's highlight glides with it." },
  { name: "Day and Night", ms: 400, label: "400", use: "A circle reveal from the toggle. --duration-theme, --ease-even." },
  { name: "Drum", href: "/motion/drum", ms: 700, label: "700", use: "Words roll, fade and blur by distance. 700ms on the drum curve." },
    { name: "Ticks ripple", ms: 150, label: "150, 300", use: "Scroll Progress and the Slider ruler. Each tick fades 20ms per step from the current one: 150 in, 300 out, 800ms after the last change." },
  { name: "Moving highlight", ms: 300, label: "300, 150", use: "Tabs and single toggle groups: --duration-move. Menus: --duration-quick, a --duration-overlay fade on leaving. All on --ease-drum." },
  { name: "Switch", ms: 300, label: "300", use: "The thumb stretches to 1.4 and squishes to 0.9: --duration-move, --ease-drum. Drag to scrub. Track colour 320, hover 1.035 over --duration-quick." },
  { name: "Slider spring", ms: 250, label: "about 250", use: "Thumb grows, tag sways, track stretches. Springs, no set duration." },
  { name: "Sidebar give back", ms: 300, label: "300", use: "The page takes the sidebar's space back. --duration-move, --ease-even." },
  { name: "Sidebar folding groups", ms: 300, label: "300", use: "Groups fold and fade, the chevron turns. --duration-move, --ease-even. Folding the sidebar to icons runs the same." },
  { name: "Genie", href: "/motion/genie", ms: 450, label: "about 450", use: "Dropdown Menu and Menubar pour out of their trigger on two springs, settled by about 450. Springs, no set duration." },
  { name: "Overlays", href: "/motion/overlay-entrances", ms: 150, label: "150, 100", use: "Popover, Hover Card, Tooltip, Select, Combobox and every other popup grow from their trigger: from 0.96 with a fade, --duration-quick on --ease-even; out in --duration-overlay. Dialog and Alert Dialog open in 150 and close in 100." },
  { name: "Page transitions", href: "/motion/page-transitions", ms: 400, label: "100, 300", use: "The old page leaves in --duration-overlay on --ease-even, the new one slides in after it over --duration-move on --ease-drum. Between sections a fade, --duration-quick." },
  { name: "Resizable", href: "/motion/resizable-snap", ms: 300, label: "300", use: "Holding still for 300ms lets go of the learned width. A let go within 2s of the last one replaces it. Nothing animates." },
  { name: "Spinners", href: "/motion/spinners", ms: 1400, label: "700 to 1400", use: "Each look runs its own cycle: Ring 700; Dots, Ticks and Bars 1000; Pixels 1200; Arc 1400. Reduced motion slows every look to 3s." },
]

function TimingTable() {
  return (
    <Row>
      <div className="flex flex-col gap-6">
        {/* On a phone the three columns are wider than the tile: they
            scroll in their own box, so the page never scrolls sideways. */}
        <div className="flex flex-col overflow-x-auto">
          {timings.map(({ name, ms, label, use, href }) => (
            <div key={name} className="grid grid-cols-[--spacing(35)_--spacing(40)_1fr] items-center gap-4 border-b border-border py-3 last:border-b-0">
              {href ? (
                <Link render={<NextLink href={href} />} className="w-fit text-sm font-medium">
                  {name}
                </Link>
              ) : (
                <span className="text-sm font-medium">{name}</span>
              )}
              <span className="flex items-center gap-2">
                <span className="h-1.5 rounded-full bg-primary" style={{ width: `${(Math.min(ms, 700) / 700) * 80}px` }} />
                <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">{label}</span>
              </span>
              <span className="text-sm text-muted-foreground">
                {/* Variable names never break across lines. */}
                {use.split(/(--[a-z-]+)/).map((part, i) =>
                  part.startsWith("--") ? <span key={i} className="whitespace-nowrap">{part}</span> : part
                )}
              </span>
            </div>
          ))}
        </div>
        <p className="text-sm">Reduced motion: highlights jump, content only fades, the theme swaps at once, the springs and squish are off.</p>
      </div>
    </Row>
  )
}

export { TimingTable }

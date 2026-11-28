// Moved here from the Motion foundation (src/app/foundations/specimens.tsx).

// Each row as built in Motion 01: the variable from globals.css, or the literal
// value listed in REPORT-motion-01.md. The Slider spring has no duration; about
// 250 is how long the firm spring takes to settle (slider.tsx).
const timings = [
  { name: "Code panel", ms: 300, label: "300", use: "The Preview widens over the code panel. --duration-move, ease-in-out." },
  { name: "Screen size", ms: 300, label: "300", use: "The frame resizes to phone, tablet or full. --duration-move, --ease-even. The device toggle's highlight glides with it." },
  { name: "Day and Night", ms: 400, label: "400", use: "A circle reveal from the toggle. --duration-theme, ease-in-out." },
  { name: "Landing drum", ms: 700, label: "700", use: "Words roll, fade and blur by distance. 700ms on the drum curve." },
  { name: "Tooltip", ms: 150, label: "150, 100", use: "Fades in and drops 4px toward the trigger: --duration-quick, --ease-drum. Fades out: --duration-overlay, --ease-even." },
  { name: "Ticks ripple", ms: 150, label: "150, 300", use: "Scroll Progress and the Slider ruler. Each tick fades 20ms per step from the current one: 150 in, 300 out, 800ms after the last change." },
  { name: "Moving highlight", ms: 300, label: "300, 150", use: "Tabs and single toggle groups: --duration-move. Menus: --duration-quick, a --duration-overlay fade on leaving. All on --ease-drum." },
  { name: "Switch", ms: 300, label: "300", use: "The thumb stretches to 1.4 and squishes to 0.9: --duration-move, --ease-drum. Drag to scrub. Track colour 320, hover 1.035 over --duration-quick." },
  { name: "Slider spring", ms: 250, label: "about 250", use: "Thumb grows, tag sways, track stretches. Springs, no set duration." },
  { name: "Sidebar give back", ms: 300, label: "300", use: "The page takes the sidebar's space back. --duration-move, ease-in-out." },
  { name: "Sidebar folding groups", ms: 200, label: "200", use: "Groups fold and fade, the chevron turns. 200ms on --ease-even." },
]

function TimingTable() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        {timings.map(({ name, ms, label, use }) => (
          <div key={name} className="grid grid-cols-[140px_160px_1fr] items-center gap-4 border-b border-border py-3 last:border-b-0">
            <span className="text-sm font-medium">{name}</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 rounded-full bg-primary" style={{ width: `${(ms / 700) * 80}px` }} />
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
  )
}

export { TimingTable }

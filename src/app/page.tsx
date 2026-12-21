import { Clock } from "@/components/landing/clock"
import { MountainField } from "@/components/landing/mountain-field"

// Home: the picture, the name in its sky and the hour. The bar at the foot
// is the same one as everywhere else, and the only way in.
export default function Home() {
  return (
    <main className="h-dvh overflow-hidden bg-background">
      <MountainField />
      <div className="fixed inset-x-0 top-[13dvh] flex flex-col items-center gap-4 transition-opacity duration-quick ease-even motion-reduce:transition-none md:[[data-finder]_&]:opacity-0">
        <h1 data-register="site" className="weight-display text-display-lg tracking-(--text-hero--letter-spacing) md:text-hero">
          António
        </h1>
        <Clock className="text-center font-mono text-xs text-muted-foreground" />
      </div>
    </main>
  )
}

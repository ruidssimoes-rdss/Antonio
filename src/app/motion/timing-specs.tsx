import { SpecItem, SpecList, SpecSection } from "@/app/foundations/spec-list"

// The curves and the durations under the Curves and timings stage, on the
// specimen list (8 Dec). A bar's fill shows the share of the longest step.

const curves: { token: string; job: string }[] = [
  { token: "ease-drum", job: "Arriving: fast start, long settle" },
  { token: "ease-even", job: "Resizing and leaving" },
]

const durations: { token: string; ms: number; job: string }[] = [
  { token: "duration-overlay", ms: 100, job: "Overlays leaving, the tooltip out" },
  { token: "duration-quick", ms: 150, job: "Colour, content entering, the tooltip in" },
  { token: "duration-leave", ms: 200, job: "Leaving after a 300 entrance" },
  { token: "duration-move", ms: 300, job: "Anything that travels or resizes" },
  { token: "duration-theme", ms: 400, job: "The Day and Night reveal only" },
]

function TimingSpecs() {
  return (
    <div className="flex flex-col gap-10">
      <SpecSection title="Curves">
        <SpecList>
          {curves.map(({ token, job }) => (
            <SpecItem key={token} chips={[token]}>
              <p className="text-sm">{job}</p>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
      <SpecSection title="Durations">
        <SpecList>
          {durations.map(({ token, ms, job }) => (
            <SpecItem key={token} chips={[token, { value: `${ms}ms`, copy: false }]}>
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-1 w-24 shrink-0 overflow-hidden rounded-full bg-track">
                  <span className="block h-full rounded-full bg-foreground" style={{ width: `${(ms / 400) * 100}%` }} />
                </span>
                <span className="truncate text-sm">{job}</span>
              </div>
            </SpecItem>
          ))}
        </SpecList>
      </SpecSection>
    </div>
  )
}

export { TimingSpecs }

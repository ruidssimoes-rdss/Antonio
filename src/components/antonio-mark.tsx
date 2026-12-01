import { cn } from "cn"

// António's own mark: a brand drawing, not an icon, so it lives here and not
// in icons.tsx. One path in a 240 square, filled with the text colour, no
// stroke. className sets its size. Only the site sidebar's head uses it; the
// asterisk stays Maré's app mark in the demos and blocks.
function AntonioMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" fill="currentColor" aria-hidden="true" className={cn("shrink-0", className)}>
      <path
        transform="translate(32.814 37.241)"
        d="M 95.39 0 C 96.91 0 98.32 0.81 99.08 2.13 L 167.43 120.55 C 168.35 122.13 168.14 124.12 166.93 125.49 C 165.72 126.86 163.77 127.3 162.08 126.59 C 135.66 115.35 106.31 113 78.44 119.89 C 50.57 126.78 25.69 142.54 7.55 164.79 C 6.15 166.51 3.66 166.87 1.84 165.61 C 0.01 164.35 -0.54 161.9 0.57 159.98 L 91.71 2.13 L 91.75 2.07 C 92.51 0.79 93.9 0 95.39 0 Z"
      />
    </svg>
  )
}

export { AntonioMark }

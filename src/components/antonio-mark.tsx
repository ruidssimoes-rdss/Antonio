import { cn } from "cn"

// António's mark: one line folded into an A. On its own it stands bare, in
// the colour of the text around it. Beside the name it sits on a tile, dark
// by Day and light by Night. A brand drawing, not an icon, so it lives here
// and not in icons.tsx. Source: brand/source/mark.svg; the path below is the
// same drawing. Small sizes are drawn a little heavier, so the thin crown
// holds. The asterisk stays Maré's app mark and Brand Mark stays the kit
// piece for any app's logo.

const MARK =
  "M4.16 -82.10C-16.38 -82.10 -33.45 -60.83 -44.67 -43.08C-58.51 -21.20 -87.94 35.89 -87.94 63.60C-87.94 75.10 -82.32 82.00 -72.00 82.00C-46.97 82.00 -25.03 40.59 0.23 40.59C25.08 40.59 44.65 81.98 70.99 81.98C82.44 81.98 87.87 75.49 87.87 63.18C87.87 38.32 60.24 -23.79 49.39 -43.10C38.64 -62.22 22.69 -82.10 4.16 -82.10ZM-4.29 -68.74C-16.20 -68.74 -27.30 -54.42 -35.31 -39.55C-46.82 -18.19 -62.98 25.45 -62.98 43.77C-62.98 53.40 -60.32 56.29 -55.04 56.29C-36.82 56.29 -16.49 24.83 11.30 24.83C21.19 24.83 30.62 29.77 36.17 29.77C39.95 29.77 40.70 27.42 40.70 23.23C40.70 12.57 29.84 -22.92 22.63 -39.68C16.54 -53.85 7.51 -68.74 -4.29 -68.74Z"

// The line added around the drawing, in its own units, by the tile's side in px.
const weight = (side: number) => (side < 28 ? 9 : side < 64 ? 5 : 0)

function AntonioMark({
  size = 20,
  tile = false,
  title,
  className,
}: {
  size?: number
  // On its tile, as it stands beside the name.
  tile?: boolean
  title?: string
  className?: string
}) {
  const half = tile ? 134 : 96
  const line = weight(tile ? size : size * 1.4)
  return (
    <svg
      width={size}
      height={size}
      viewBox={`${-half} ${-half} ${half * 2} ${half * 2}`}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      className={cn("shrink-0", className)}
    >
      {title ? <title>{title}</title> : null}
      {tile ? <rect x={-half} y={-half} width={half * 2} height={half * 2} rx={62} style={{ fill: "var(--foreground)" }} /> : null}
      <path
        d={MARK}
        fillRule="evenodd"
        strokeWidth={line}
        strokeLinejoin="round"
        style={{ fill: tile ? "var(--background)" : "currentColor", stroke: line ? (tile ? "var(--background)" : "currentColor") : "none" }}
      />
    </svg>
  )
}

export { AntonioMark }

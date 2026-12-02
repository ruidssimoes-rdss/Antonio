import { cn } from "cn"

// António's own mark: a square and an acute, the accent that makes António
// Portuguese. A brand drawing, not an icon, so it lives here and not in
// icons.tsx. Source: brand/source, copied from Figma section 09; never
// redraw it. Filled with the text colour, no stroke. Below 20px it switches
// to the pixel-snapped favicon drawing; 20px and up is the master. Only the
// site sidebar's head uses it; the asterisk stays Maré's app mark in the
// demos and blocks, and Brand Mark stays the kit piece for any app's logo.

const MASTER = [
  "M6 0H93.311C94.9023 0 96.4284 0.632141 97.5536 1.75736C98.6789 2.88258 99.311 4.4087 99.311 6V93.311C99.311 94.9023 98.6789 96.4284 97.5536 97.5536C96.4284 98.6789 94.9023 99.311 93.311 99.311H6C4.4087 99.311 2.88258 98.6789 1.75736 97.5536C0.632141 96.4284 0 94.9023 0 93.311L0 6C0 4.4087 0.632141 2.88258 1.75736 1.75736C2.88258 0.632141 4.4087 0 6 0Z",
  "M164.034 0H254C255.592 0 257.118 0.632141 258.243 1.75736C259.368 2.88258 260 4.4087 260 6V95.966C260 96.9888 259.739 97.9946 259.241 98.8879C258.743 99.7812 258.025 100.532 257.154 101.07L21.6204 246.638C20.4707 247.348 19.1148 247.65 17.7724 247.493C16.4301 247.337 15.1798 246.732 14.2242 245.776C13.2685 244.821 12.6635 243.57 12.5071 242.228C12.3507 240.886 12.6521 239.53 13.3624 238.38L158.93 2.846C159.468 1.97592 160.219 1.25772 161.113 0.759615C162.006 0.261507 163.012 2.45143e-05 164.034 0Z",
]

const FAVICON = [
  "M0.369231 0H5.63077C5.7287 0 5.82261 0.038901 5.89185 0.108145C5.9611 0.177389 6 0.271305 6 0.369231V5.63077C6 5.7287 5.9611 5.82261 5.89185 5.89185C5.82261 5.9611 5.7287 6 5.63077 6H0.369231C0.271305 6 0.177389 5.9611 0.108145 5.89185C0.038901 5.82261 0 5.7287 0 5.63077L0 0.369231C0 0.271305 0.038901 0.177389 0.108145 0.108145C0.177389 0.038901 0.271305 0 0.369231 0Z",
  "M10.2043 0H15.6304C15.7283 0 15.8223 0.038901 15.8915 0.108145C15.9607 0.177389 15.9996 0.271305 15.9996 0.369231V5.79538C15.9996 5.85801 15.9837 5.9196 15.9534 5.97438C15.923 6.02915 15.8792 6.0753 15.8261 6.10849L3.6178 13.7386C3.42899 13.8567 3.20576 13.9072 2.98453 13.882C2.76331 13.8568 2.55716 13.7574 2.39972 13.5999C2.24228 13.4425 2.14285 13.2363 2.11765 13.0151C2.09246 12.7939 2.14299 12.5707 2.261 12.3818L9.89115 0.173538C9.92434 0.120434 9.97049 0.0766434 10.0253 0.0462855C10.08 0.0159277 10.1416 -1.47696e-07 10.2043 0Z",
]

function AntonioMark({
  size = 20,
  title,
  className,
}: {
  size?: number
  title?: string
  className?: string
}) {
  const small = size < 20
  const box = small ? 16 : 260
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${box} ${box}`}
      fill="currentColor"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      className={cn("shrink-0", className)}
    >
      {title ? <title>{title}</title> : null}
      {(small ? FAVICON : MASTER).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export { AntonioMark }

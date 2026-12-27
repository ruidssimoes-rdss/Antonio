import { useId } from "react"

import { ImageCompare } from "@/components/ui/image-compare"

import { BendingCompareExample } from "./relatives"
import { Row } from "./row"

// Ericeira at dawn, drawn in code from the theme's tokens: the same scene
// raw (flat and grey) and graded.
// Gradient ids come from useId, so two scenes on one page never share one.
function Beach({ graded }: { graded: boolean }) {
  const id = `beach${useId().replace(/[^\w-]/g, "")}`
  return (
    <svg
      viewBox="0 0 300 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={graded ? undefined : { filter: "grayscale(1) contrast(0.7) brightness(1.08)" }}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cobalt)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--warning)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--info)" />
          <stop offset="1" stopColor="var(--cobalt)" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="var(--background)" />
      <rect width="300" height="120" fill={`url(#${id}-sky)`} />
      <circle cx="210" cy="92" r="18" fill="var(--warning)" opacity="0.85" />
      <rect y="110" width="300" height="50" fill={`url(#${id}-sea)`} />
      <path d="M0 128 Q 40 120 80 128 T 160 128 T 240 128 T 320 128" fill="none" stroke="var(--background)" strokeOpacity="0.6" />
      <path d="M0 142 Q 50 134 100 142 T 200 142 T 300 142" fill="none" stroke="var(--background)" strokeOpacity="0.45" />
      <path d="M0 160 Q 80 148 160 158 T 300 152 L 300 200 L 0 200 Z" fill="var(--warning)" opacity="0.45" />
      <path d="M0 172 Q 90 162 170 170 T 300 166 L 300 200 L 0 200 Z" fill="var(--warning)" opacity="0.35" />
    </svg>
  )
}

function ImageCompareDemo() {
  return (
    <>
      <Row label="Horizontal: the lesson photo, raw and graded">
        <ImageCompare
          aria-label="Ericeira lesson photo, raw and graded"
          beforeLabel="Raw"
          afterLabel="Graded"
          before={<Beach graded={false} />}
          after={<Beach graded />}
          className="max-w-md"
        />
      </Row>
      <Row label="Vertical">
        <ImageCompare
          aria-label="Ericeira lesson photo, raw and graded, top and bottom"
          orientation="vertical"
          beforeLabel="Raw"
          afterLabel="Graded"
          defaultPosition={40}
          before={<Beach graded={false} />}
          after={<Beach graded />}
          className="max-w-xs"
        />
      </Row>
      <BendingCompareExample />
    </>
  )
}

export { ImageCompareDemo }

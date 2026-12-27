import * as React from "react"
import { cn } from "cn"

// Mail Envelope: a drawing for Empty that acts out what the inbox is doing.
// full: letters stick out of it. busy: they fly off, one by one. clear: it
// closes and gets its tick. Say the same in words beside it; the drawing is
// hidden from a screen reader. Reduced motion: it changes at once.

type MailEnvelopeState = "full" | "busy" | "clear"

const slow = "duration-theme ease-drum motion-reduce:transition-none"

function MailEnvelope({ state, className, ...props }: Omit<React.ComponentProps<"svg">, "children"> & { state: MailEnvelopeState }) {
  const open = state !== "clear"
  return (
    <svg data-slot="mail-envelope" data-state={state} viewBox="0 0 160 150" fill="none" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" className={cn("w-44 overflow-visible stroke-foreground", className)} {...props}>
      <path d="M20 66L80 24L140 66" style={{ transitionDelay: open ? "0ms" : "200ms" }} className={cn("origin-[80px_66px] fill-secondary transition-[scale]", slow, !open && "scale-y-0")} />
      {[0, 1, 2, 3].map((i) => {
        const side = i - 1.5
        const at = { full: `translate(${side * 5}px, ${-i * 7}px) rotate(${side * 4}deg)`, busy: `translate(${side * 60}px, -120px) rotate(${side * 24}deg)`, clear: "translateY(40px)" }[state]
        return (
          <g key={i} style={{ transform: at, transitionDelay: `${i * 150}ms` }} className={cn("origin-[80px_80px] transition-[transform,opacity]", slow, state !== "full" && "opacity-0")}>
            <rect x="38" y="46" width="84" height="60" rx="3" className="fill-card" />
            <path d="M50 60H96M50 70H110" className="stroke-control-edge" />
          </g>
        )
      })}
      <path d="M20 66V128Q20 134 26 134H134Q140 134 140 128V66L80 104Z" className="fill-card" />
      <path d="M22 132L66 95M138 132L94 95" />
      <path d="M20 66L80 106L140 66" style={{ transitionDelay: open ? "0ms" : "200ms" }} className={cn("origin-[80px_66px] fill-card transition-[scale,opacity]", slow, open && "scale-y-0 opacity-0")} />
      <g style={{ transitionDelay: open ? "0ms" : "500ms" }} className={cn("origin-[134px_60px] transition-[scale] duration-theme ease-spring motion-reduce:transition-none", open && "scale-0")}>
        <circle cx="134" cy="60" r="13" strokeWidth="3" className="fill-foreground stroke-background" />
        <path d="M128.5 60.5L132.5 64.5L140 56.5" strokeWidth="1.8" strokeLinecap="round" className="stroke-background" />
      </g>
    </svg>
  )
}

export { MailEnvelope }
export type { MailEnvelopeState }

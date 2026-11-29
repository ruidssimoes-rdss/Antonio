"use client"

import * as React from "react"

// The one place pieces read reduced motion from. It is on when the system asks
// for it, or inside a scope that forces it: an element marked
// data-reduced-motion (a Motion page stage with its Reduced motion switch on).
// CSS reads the same two things through the motion-reduce and motion-safe
// variants in globals.css. Popups render in a portal outside the scope, so
// ReducedMotionScope also passes it down by context, and a popup that moves
// marks itself with reducedMotionAttribute().

const reducedQuery = "(prefers-reduced-motion: reduce)"

const ReducedMotionContext = React.createContext(false)

// For code that runs on an event: the system setting, or the element sits in a
// forcing scope.
function prefersReducedMotion(element?: Element | null) {
  if (typeof window === "undefined") return false
  return window.matchMedia(reducedQuery).matches || Boolean(element?.closest("[data-reduced-motion]"))
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia(reducedQuery)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

// For code that reads it while rendering: the system setting or the scope.
function useReducedMotion() {
  const scoped = React.useContext(ReducedMotionContext)
  const system = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedQuery).matches,
    () => false
  )
  return scoped || system
}

// Spread on a portaled popup, so CSS and code inside it see the scope.
function useReducedMotionAttribute() {
  const scoped = React.useContext(ReducedMotionContext)
  return scoped ? { "data-reduced-motion": "" } : {}
}

// Forces reduced motion on everything inside, popups included. The element
// that holds the pieces carries data-reduced-motion itself.
function ReducedMotionScope({ reduced, children }: { reduced: boolean; children: React.ReactNode }) {
  return React.createElement(ReducedMotionContext.Provider, { value: reduced }, children)
}

export { prefersReducedMotion, useReducedMotion, useReducedMotionAttribute, ReducedMotionScope }

import * as React from "react"

const MOBILE_BREAKPOINT = 768

const queryFor = (breakpoint: number) => `(max-width: ${breakpoint - 1}px)`

// False on the server and while hydrating, then the window's own answer:
// narrower than the breakpoint, 768 unless a caller asks for another.
export function useIsMobile(breakpoint = MOBILE_BREAKPOINT) {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(queryFor(breakpoint))
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    [breakpoint]
  )
  return React.useSyncExternalStore(
    subscribe,
    () => window.innerWidth < breakpoint,
    () => false
  )
}

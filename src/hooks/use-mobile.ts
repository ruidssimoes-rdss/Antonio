import * as React from "react"

const MOBILE_BREAKPOINT = 768

// In rem, as the styles' own breakpoints are: with larger browser text both
// come later, together. In px they part, and a window between the two gets
// neither the phone's layout nor the desktop's.
const queryFor = (breakpoint: number) => `not all and (min-width: ${breakpoint / 16}rem)`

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
    () => window.matchMedia(queryFor(breakpoint)).matches,
    () => false
  )
}

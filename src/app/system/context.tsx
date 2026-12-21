"use client"

import { createContext, useContext } from "react"

// What every part of the system can reach: the Finder, and the inspector,
// which stays as it was left from one object to the next.
type System = {
  openFinder: (place?: string) => void
  inspector: boolean
  setInspector: (open: boolean) => void
}

const SystemContext = createContext<System | null>(null)

function useSystem() {
  const system = useContext(SystemContext)
  if (!system) throw new Error("useSystem needs the system's frame around it")
  return system
}

export { SystemContext, useSystem }

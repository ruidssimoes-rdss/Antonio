"use client"

import { createContext, useContext } from "react"

// What every page can reach: Search, and which page of the right panel was
// last open, which holds from one piece to the next.
type System = {
  openSearch: () => void
  panel: string
  setPanel: (panel: string) => void
}

const SystemContext = createContext<System | null>(null)

function useSystem() {
  const system = useContext(SystemContext)
  if (!system) throw new Error("useSystem needs the site's frame around it")
  return system
}

export { SystemContext, useSystem }

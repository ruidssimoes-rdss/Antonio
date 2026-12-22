"use client"

import { createContext, useContext } from "react"

// What every page can reach: Search, which page of the right panel was last
// open, and which group the wall shows. All three hold from page to page.
type System = {
  openSearch: () => void
  panel: string
  setPanel: (panel: string) => void
  // The wall's group, or nothing for all of it.
  group: string
  setGroup: (group: string) => void
}

const SystemContext = createContext<System | null>(null)

function useSystem() {
  const system = useContext(SystemContext)
  if (!system) throw new Error("useSystem needs the site's frame around it")
  return system
}

export { SystemContext, useSystem }

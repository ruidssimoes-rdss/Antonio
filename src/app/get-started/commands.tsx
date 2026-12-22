"use client"

import * as React from "react"

import { Switcher } from "@/app/system/example"

import { managers, type Manager } from "./install"

// The visitor's package manager: one choice for every command block on the
// site, kept between visits. The server and the first paint show npm.
const key = "antonio-package-manager"
const changed = "antonio-package-manager-change"

function subscribe(onChange: () => void) {
  window.addEventListener(changed, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(changed, onChange)
    window.removeEventListener("storage", onChange)
  }
}

function readManager(): Manager {
  try {
    const stored = window.localStorage.getItem(key)
    return managers.includes(stored as Manager) ? (stored as Manager) : "npm"
  } catch {
    return "npm"
  }
}

function useManager() {
  const manager = React.useSyncExternalStore(subscribe, readManager, () => "npm" as Manager)
  const setManager = React.useCallback((next: Manager) => {
    try {
      window.localStorage.setItem(key, next)
    } catch {}
    window.dispatchEvent(new Event(changed))
  }, [])
  return [manager, setManager] as const
}

// The package manager switch: every command on the site follows it.
const options = Object.fromEntries(managers.map((name) => [name, name])) as Record<Manager, string>
function ManagerSwitch() {
  const [manager, setManager] = useManager()
  return <Switcher label="Package manager" options={options} value={manager} onValue={setManager} />
}

export { ManagerSwitch, useManager }

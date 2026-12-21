"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { tileStack } from "@/app/library/demos/row"
import type { PropsComponent } from "@/app/library/props"
import { StageActive, stageRows } from "@/app/library/stage"
import { Switch } from "@/components/ui/switch"

import { Choice, ObjectView, SettingRow, type Ref, type SourceFile } from "./object"
import { scenes, startValues, type Value } from "./scenes"

// A piece as an object. With a scene, its settings change the scene and the
// code together. Without one yet, its settings are the demos it already has,
// one on the stage at a time.
function PieceObject({
  slug,
  name,
  code,
  files,
  children,
  ...rest
}: {
  slug: string
  name: string
  code: string
  files: SourceFile[]
  command: string
  prompt: string
  components: PropsComponent[]
  related?: { title: string; list: Ref[] }
  // The piece's demos.
  children: ReactNode
}) {
  const scene = scenes[slug]
  const [values, setValues] = useState(() => startValues(slug))
  const [demos, setDemos] = useState<string[]>([])
  const [active, setActive] = useState(0)
  const set = (key: string, value: Value) => setValues((now) => ({ ...now, [key]: value }))

  if (scene) {
    const { Scene, controls } = scene
    return (
      <ObjectView
        name={name}
        files={[{ path: "example.tsx", content: scene.code(values) }, ...files]}
        settings={controls.map((control) => (
          <SettingRow key={control.key} label={control.label}>
            {"options" in control ? (
              <Choice label={control.label} value={String(values[control.key])} options={control.options} onChange={(next) => set(control.key, next)} />
            ) : (
              <Switch aria-label={control.label} checked={values[control.key] === true} onCheckedChange={(next) => set(control.key, next)} />
            )}
          </SettingRow>
        ))}
        {...rest}
      >
        <div className="flex flex-1 items-center-safe justify-center-safe px-4 py-10 lg:p-10">
          <Scene values={values} set={set} />
        </div>
      </ObjectView>
    )
  }

  return (
    <ObjectView
      name={name}
      files={[{ path: "example.tsx", content: code }, ...files]}
      settings={
        demos.length > 1 && (
          <SettingRow label="Showing">
            <Choice label="Showing" value={String(active)} options={demos.map((label, index) => ({ value: String(index), label }))} onChange={(next) => setActive(Number(next))} />
          </SettingRow>
        )
      }
      {...rest}
    >
      <DemoStage active={active} count={demos.length} onDemos={setDemos} onActive={setActive}>
        {children}
      </DemoStage>
    </ObjectView>
  )
}

// A demo's name: its row's label without the leading letter.
function demoName(row: HTMLElement, index: number) {
  const label = row.querySelector(":scope > p")
  const text = (label?.querySelector("span:last-child") ?? label)?.textContent?.trim()
  return text || `Demo ${index + 1}`
}

function DemoStage({
  active,
  count,
  onDemos,
  onActive,
  children,
}: {
  active: number
  count: number
  onDemos: (names: string[]) => void
  onActive: (index: number) => void
  children: ReactNode
}) {
  const stage = useRef<HTMLDivElement>(null)
  // The demos are read from the rows once the page runs; a link to a demo's
  // #id opens on that demo.
  useLayoutEffect(() => {
    const el = stage.current
    if (!el) return
    const rows = stageRows(el)
    rows.forEach((row) => row.setAttribute("data-stage-row", ""))
    onDemos(rows.map(demoName))
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      const index = hash ? rows.findIndex((row) => row.id === hash || row.querySelector(`[id="${CSS.escape(hash)}"]`)) : -1
      if (index >= 0) onActive(index)
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [onDemos, onActive])
  useLayoutEffect(() => {
    const el = stage.current
    if (!el) return
    stageRows(el).forEach((row, index) => row.toggleAttribute("data-stage-active", index === active))
    el.setAttribute("data-ready", "")
  }, [active, count])
  return (
    <div
      ref={stage}
      data-demo-stage=""
      onClickCapture={(event) => {
        if (event.target instanceof Element && event.target.closest("a[href='#']")) event.preventDefault()
      }}
      className={cn(
        "flex flex-1 flex-col",
        "not-data-ready:[&_[data-slot=demo-row]~[data-slot=demo-row]]:hidden data-ready:[&_[data-stage-row]:not([data-stage-active])]:hidden",
        "[&_:has(>[data-slot=demo-row])]:flex [&_:has(>[data-slot=demo-row])]:flex-1 [&_:has(>[data-slot=demo-row])]:flex-col",
        "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:flex-1 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:overflow-visible [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:rounded-none [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:p-4 lg:[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:p-10",
        "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>p]:sr-only",
        "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:flex-1 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:content-center [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:items-center-safe [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:justify-center-safe [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:py-0",
        tileStack
      )}
    >
      <div className="flex flex-1 flex-col not-has-[[data-slot=demo-row]]:items-center-safe not-has-[[data-slot=demo-row]]:justify-center-safe not-has-[[data-slot=demo-row]]:p-4 lg:not-has-[[data-slot=demo-row]]:p-10">
        <StageActive.Provider value={count > 1 ? active : null}>{children}</StageActive.Provider>
      </div>
    </div>
  )
}

export { PieceObject }

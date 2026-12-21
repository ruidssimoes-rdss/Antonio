"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { tileStack } from "@/app/library/demos/row"
import type { PropsComponent } from "@/app/library/props"
import { StageActive, stageRows } from "@/app/library/stage"
import { DropdownMenuCheckboxItem, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"

import { Canvas } from "./canvas"
import type { SourceFile } from "./files"
import { Code, Panel, Props } from "./panel"
import { scenes, startValues, type Value } from "./scenes"

// Pieces whose surface is the tile's own colour.
const raised = ["card", "word-card"]

// A piece's page: the piece on the canvas, its code and props beside it.
// With a scene, the variants menu changes the scene and the code together.
// Without one, it goes through the piece's demos, one at a time.
function PieceObject({
  slug,
  name,
  code,
  files,
  command,
  prompt,
  components,
  children,
}: {
  slug: string
  name: string
  code: string
  files: SourceFile[]
  command: string
  prompt: string
  components: PropsComponent[]
  // The piece's demos.
  children: ReactNode
}) {
  const scene = scenes[slug]
  const [values, setValues] = useState(() => startValues(slug))
  const [demos, setDemos] = useState<string[]>([])
  const [active, setActive] = useState(0)
  const set = (key: string, value: Value) => setValues((now) => ({ ...now, [key]: value }))

  const shown = scene ? scene.code(values) : code
  const source = files.map(({ path, content }) => (files.length > 1 ? `// ${path}\n\n${content}` : content)).join("\n\n")
  const panel = (
    <Panel
      label={`${name}, code`}
      prompt={prompt}
      pages={[
        { value: "code", label: "Code", copy: shown, body: <Code install={command}>{shown}</Code> },
        ...(components.length ? [{ value: "props", label: "Props", body: <Props components={components} /> }] : []),
        ...(source ? [{ value: "source", label: "Source", copy: source, body: <Code>{source}</Code> }] : []),
      ]}
    />
  )

  if (scene) {
    const { Scene, controls } = scene
    const choices = controls.filter((control) => "options" in control)
    const switches = controls.filter((control) => !("options" in control))
    return (
      <>
        <Canvas
          name={name}
          menu={
            controls.length > 0 && (
              <>
                {choices.map((control) => (
                  <DropdownMenuGroup key={control.key}>
                    <DropdownMenuLabel>{control.label}</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={String(values[control.key])} onValueChange={(next) => set(control.key, String(next))}>
                      {"options" in control &&
                        control.options.map((option) => (
                          <DropdownMenuRadioItem key={option.value} value={option.value}>
                            {option.label}
                          </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                ))}
                {switches.map((control) => (
                  <DropdownMenuCheckboxItem key={control.key} checked={values[control.key] === true} onCheckedChange={(next) => set(control.key, next)}>
                    {control.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </>
            )
          }
        >
          <div className="flex flex-1 items-center-safe justify-center-safe p-4 wide:p-10">
            <Scene values={values} set={set} />
          </div>
        </Canvas>
        {panel}
      </>
    )
  }

  return (
    <>
      <Canvas
        name={name}
        page={raised.includes(slug)}
        menu={
          demos.length > 1 && <DemoMenu demos={demos} active={active} onActive={setActive} />
        }
      >
        <DemoStage active={active} count={demos.length} onDemos={setDemos} onActive={setActive}>
          {children}
        </DemoStage>
      </Canvas>
      {panel}
    </>
  )
}

// The demos by name, one shown at a time.
function DemoMenu({ demos, active, onActive }: { demos: string[]; active: number; onActive: (index: number) => void }) {
  return (
    <DropdownMenuRadioGroup value={String(active)} onValueChange={(next) => onActive(Number(next))}>
      {demos.map((label, index) => (
        <DropdownMenuRadioItem key={index} value={String(index)}>
          <span className="truncate">{label}</span>
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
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
        "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:flex-1 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:overflow-visible [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:rounded-none [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:p-4 wide:[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)]:p-10",
        "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>p]:sr-only",
        "[&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:flex-1 [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:content-center [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:items-center-safe [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:justify-center-safe [&_[data-slot=demo-row]:not([data-slot=demo-row]_*)>div:last-child]:py-0",
        tileStack
      )}
    >
      <div className="flex flex-1 flex-col not-has-[[data-slot=demo-row]]:items-center-safe not-has-[[data-slot=demo-row]]:justify-center-safe not-has-[[data-slot=demo-row]]:p-4 wide:not-has-[[data-slot=demo-row]]:p-10">
        <StageActive.Provider value={count > 1 ? active : null}>{children}</StageActive.Provider>
      </div>
    </div>
  )
}

export { DemoMenu, DemoStage, PieceObject }

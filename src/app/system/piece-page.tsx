"use client"

import type { ReactNode } from "react"

import type { PropsComponent } from "@/app/library/props"

import { Detail, heading, Part, Rule, type Neighbour } from "./detail"
import { anchor, Examples, type ExampleCode } from "./example"
import type { SourceFile } from "./files"
import { Install } from "./install"
import { Table } from "./table"
import { TryIt } from "./try-it"

// A piece's page, top to bottom: its name, the first example, how to install
// it, every other example, its props, and the pieces before and after it.

// The piece itself needs no name over its props: the page has it.
function PropsTable({ component, own }: { component: PropsComponent; own: boolean }) {
  return (
    <section>
      <h3 className={own ? "sr-only" : "site-lg font-strong"}>{component.name}</h3>
      <Table
        className={own ? undefined : "mt-5"}
        head={["Prop", "Type", "Default", "Description"]}
        widths={[22, 24, 12, 42]}
        rows={component.props.map((prop) => ({
          key: prop.name,
          cells: [
            <code key="name" className="font-mono">
              {prop.name}
              {prop.required && <span className="text-muted-foreground">*</span>}
            </code>,
            <code key="type" className="font-mono">{prop.type}</code>,
            <code key="default" className="font-mono">{prop.default ?? "-"}</code>,
            prop.description || "-",
          ],
        }))}
      />
    </section>
  )
}

function PiecePage({
  slug,
  name,
  code,
  command,
  files,
  examples,
  components,
  previous,
  next,
  children,
}: {
  slug: string
  name: string
  code: string
  command: string
  files: SourceFile[]
  examples: ExampleCode[]
  components: PropsComponent[]
  previous?: Neighbour
  next?: Neighbour
  // The piece's demos: one tree, drawn once for the first example and once
  // for the others.
  children: ReactNode
}) {
  const others = examples.slice(1)
  const value = { list: examples, fallback: code, title: name }
  const parts = [
    { id: "installation", name: "Installation" },
    ...(others.length ? [{ id: "examples", name: "Examples" }] : []),
    ...others.map((each) => ({ id: anchor(each.name), name: each.name })),
    ...(components.length ? [{ id: "props", name: "Props" }] : []),
  ]
  // Whatever a demo wraps its examples in gives way to the page's own column.
  const column = "contents [&_:has(>[data-example])]:contents"
  return (
    <Detail name={name} previous={previous} next={next} parts={parts}>
      <div className={column}>
        <Examples.Provider value={{ ...value, part: "first", tools: <TryIt use={`piece/${slug}`} /> }}>{children}</Examples.Provider>
      </div>
      <Install command={command} files={files} />
      {others.length > 0 && (
        <>
          <Rule />
          <h2 id="examples" className={heading}>
            Examples
          </h2>
          <div className={column}>
            <Examples.Provider value={{ ...value, part: "rest" }}>{children}</Examples.Provider>
          </div>
        </>
      )}
      {components.length > 0 && (
        <Part name="Props">
          <div className="flex flex-col gap-8">
            {components
              .filter(({ props }) => props.length)
              .map((component) => (
                <PropsTable key={component.name} component={component} own={component.name === name.replaceAll(" ", "")} />
              ))}
          </div>
        </Part>
      )}
    </Detail>
  )
}

export { PiecePage }

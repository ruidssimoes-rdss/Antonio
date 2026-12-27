"use client"

import * as React from "react"

import { CornerFold, CornerFoldMark } from "@/components/ui/corner-fold"
import { PageStrip } from "@/components/ui/page-strip"

import { handbook } from "./reading-sample"
import { PageFoldExample } from "./relatives"
import { Row } from "./row"

function PageStripDemo() {
  const lesson = Array.from({ length: 24 }, (_, at) => ({ id: `l${at + 1}`, title: `Page ${at + 1}`, done: at < 12, marked: at === 13 }))
  const long = Array.from({ length: 120 }, (_, at) => ({ id: `p${at + 1}`, title: `Page ${at + 1}`, done: at < 50 }))
  const [one, setOne] = React.useState("l13")
  const [two, setTwo] = React.useState("pop-up")
  const [three, setThree] = React.useState("p50")
  return (
    <>
      <Row label="A One page of 24, page 14 marked">
        <PageStrip pages={lesson} page={one} onPageChange={setOne} />
      </Row>
      <Row label="B A spread">
        <PageStrip pages={handbook} page={two} spread onPageChange={setTwo} />
      </Row>
      <Row label="C 120 pages">
        <PageStrip pages={long} page={three} onPageChange={setThree} />
      </Row>
      <Row label="D A picture, no buttons">
        <PageStrip pages={lesson} page="l5" />
      </Row>
    </>
  )
}

function CornerFoldDemo() {
  const [left, setLeft] = React.useState(false)
  const [right, setRight] = React.useState(true)
  const sheet = (side: "left" | "right", folded: boolean, setFolded: (next: boolean) => void, n: number) => (
    <div className="relative flex h-48 w-40 flex-col max-md:w-30 justify-end rounded-md bg-background p-4 text-xs text-muted-foreground dark:bg-card">
      <CornerFold
        side={side}
        folded={folded}
        onFoldedChange={setFolded}
        label={{ fold: `Fold the corner of page ${n}`, unfold: `Unfold the corner of page ${n}` }}
        tooltip="Fold the corner"
        shortcut={side === "right" ? "d" : undefined}
      />
      <span className={side === "right" ? "text-right" : undefined}>{n}</span>
    </div>
  )
  return (
    <>
      <Row label="A Left and right pages, D folds the right">
        <div className="flex gap-3 rounded-lg bg-(--corner-fold-backdrop) p-3 [--corner-fold-backdrop:color-mix(in_oklab,var(--muted)_60%,var(--background))] dark:[--corner-fold-backdrop:var(--background)]">
          {sheet("left", left, setLeft, 8)}
          {sheet("right", right, setRight, 9)}
        </div>
      </Row>
      <Row label="B The mark">
        <div className="flex items-center gap-3 text-sm">
          <CornerFoldMark className="size-2.5" />
          <CornerFoldMark />
          <CornerFoldMark className="size-3.5" />
        </div>
      </Row>
      <PageFoldExample />
    </>
  )
}

export { CornerFoldDemo, PageStripDemo }

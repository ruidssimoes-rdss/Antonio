"use client"

import * as React from "react"

import {
  CheckIcon,
  ClockIcon,
  FileCodeIcon,
  FileTextIcon,
  RefreshCwIcon,
  XIcon,
} from "@/components/icons"
import { FileArchiveIcon, FileWarningIcon } from "@/components/site-icons"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { Row } from "./row"

const files = [
  { name: "mare-2.4-release-notes-for-schools-final.pdf", meta: "PDF · 240 KB", Icon: FileTextIcon },
  { name: "tide-tables.json", meta: "JSON · 18 KB", Icon: FileCodeIcon },
  { name: "school-photos.zip", meta: "ZIP · 4.2 MB", Icon: FileArchiveIcon },
]

// A row's files: Remove takes one away and hands focus to the next file's
// Remove (or the one before, or Put them back once the row is empty); Put
// them back brings the row back whole.
function Files({ vertical = false }: { vertical?: boolean }) {
  const [names, setNames] = React.useState(files.map((file) => file.name))
  const box = React.useRef<HTMLDivElement>(null)
  const focusAt = React.useRef<number | null>(null)

  React.useEffect(() => {
    const at = focusAt.current
    if (at === null) return
    focusAt.current = null
    const removes = box.current?.querySelectorAll<HTMLElement>('[data-slot="attachment-action"]')
    const next = removes?.[Math.min(at, removes.length - 1)] ?? box.current?.querySelector<HTMLElement>("[data-put-back]")
    next?.focus()
  }, [names])

  const remove = (name: string) => {
    focusAt.current = names.indexOf(name)
    setNames((all) => all.filter((each) => each !== name))
  }

  const items = files
    .filter((file) => names.includes(file.name))
    .map(({ name, meta, Icon }) => (
      <Attachment key={name} orientation={vertical ? "vertical" : undefined} className={vertical ? undefined : "w-full"}>
        <AttachmentMedia>
          <Icon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle cut="middle">{name}</AttachmentTitle>
          <AttachmentDescription>{meta}</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label={`Remove ${name}`} onClick={() => remove(name)}>
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    ))

  return (
    <div ref={box} className={cn("flex w-full flex-col gap-3", !vertical && "max-w-sm")}>
      {vertical ? <AttachmentGroup className="w-full">{items}</AttachmentGroup> : items}
      {names.length < files.length && (
        <Button data-put-back variant="ghost" size="sm" className="self-start" onClick={() => setNames(files.map((file) => file.name))}>
          Put them back
        </Button>
      )}
    </div>
  )
}

type FailedState = "error" | "uploading" | "done" | "removed"

function AttachmentDemo() {
  const [failed, setFailed] = React.useState<FailedState>("error")
  const states = React.useRef<HTMLDivElement>(null)
  // A pressed control that goes away hands focus to the one that replaces it.
  const refocus = React.useRef(false)

  // Retry uploads the failed file again: a short upload, then done.
  React.useEffect(() => {
    if (failed !== "uploading") return
    const timer = window.setTimeout(() => setFailed("done"), 1600)
    return () => window.clearTimeout(timer)
  }, [failed])

  React.useEffect(() => {
    if (!refocus.current) return
    refocus.current = false
    states.current?.querySelector<HTMLElement>(failed === "error" ? '[data-slot="attachment-action"]' : "[data-reset]")?.focus()
  }, [failed])

  const setFailedFrom = (next: FailedState) => {
    refocus.current = true
    setFailed(next)
  }

  return (
    <>
    <Row label="Horizontal">
      <Files />
    </Row>
    <Row label="Vertical, in a group">
      <Files vertical />
    </Row>
    <Row label="States">
      <div ref={states} className="flex w-full max-w-sm flex-col gap-3">
        <Attachment state="idle" className="w-full">
          <AttachmentMedia>
            <ClockIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>invoice-1207.pdf</AttachmentTitle>
            <AttachmentDescription>Ready to upload</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="uploading" className="w-full">
          <AttachmentMedia>
            <Spinner />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>school-photos.zip</AttachmentTitle>
            <AttachmentDescription>Uploading · 64%</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment state="processing" className="w-full">
          <AttachmentMedia>
            <FileCodeIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>tide-tables.json</AttachmentTitle>
            <AttachmentDescription>Reading tides</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        {failed === "error" && (
          <Attachment state="error" className="w-full">
            <AttachmentMedia>
              <FileWarningIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>wetsuit-sizes.csv</AttachmentTitle>
              <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                aria-label="Retry wetsuit-sizes.csv"
                onClick={() => setFailedFrom("uploading")}
              >
                <RefreshCwIcon />
              </AttachmentAction>
              <AttachmentAction
                aria-label="Remove wetsuit-sizes.csv"
                onClick={() => setFailedFrom("removed")}
              >
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        )}
        {failed === "uploading" && (
          <Attachment state="uploading" className="w-full">
            <AttachmentMedia>
              <Spinner />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>wetsuit-sizes.csv</AttachmentTitle>
              <AttachmentDescription>Uploading</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        )}
        {failed === "done" && (
          <Attachment state="done" className="w-full">
            <AttachmentMedia>
              <CheckIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>wetsuit-sizes.csv</AttachmentTitle>
              <AttachmentDescription>Uploaded · 12 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        )}
        <Attachment state="done" className="w-full">
          <AttachmentMedia>
            <CheckIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>mare-2.4-notes.pdf</AttachmentTitle>
            <AttachmentDescription>Uploaded · 240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        {failed !== "error" && (
          <Button data-reset variant="ghost" size="sm" className="self-start" onClick={() => setFailedFrom("error")}>
            Reset
          </Button>
        )}
      </div>
    </Row>
    <Row label="Sizes">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <Attachment size="default" className="w-full">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Default</AttachmentTitle>
            <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment size="sm" className="w-full">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Small</AttachmentTitle>
            <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Attachment size="xs" className="w-full">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Extra small</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      </div>
    </Row>
    </>
  )
}

export { AttachmentDemo }

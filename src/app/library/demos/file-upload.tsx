"use client"

import * as React from "react"

import { FileDropZone, FileList, FileListItem, FileUploadButton } from "@/components/ui/file-upload"

import { Row } from "./row"

type Upload = { id: number; name: string; size: number; progress: number; error?: string }

const limit = 10 * 1024 * 1024
const allowed = /\.(pdf|png|jpe?g)$/i

const startFiles: Upload[] = [
  { id: 1, name: "Surf school licence.pdf", size: 2_516_582, progress: 100 },
  { id: 2, name: "Miguel Costa headshot.jpg", size: 845_000, progress: 64 },
  { id: 3, name: "Baleal beach map.png", size: 14_890_000, progress: 0, error: "Over the 10 MB limit." },
]

// Uploads are pretend: each file gains 8 percent every 150ms.
function UploadQueue() {
  const [files, setFiles] = React.useState<Upload[]>([])
  const next = React.useRef(100)
  const queue = React.useRef<HTMLDivElement>(null)
  const busy = files.some((file) => file.progress < 100 && !file.error)

  React.useEffect(() => {
    if (!busy) return
    const timer = window.setInterval(() => {
      setFiles((now) =>
        now.map((file) => (file.error || file.progress >= 100 ? file : { ...file, progress: Math.min(100, file.progress + 8) }))
      )
    }, 150)
    return () => window.clearInterval(timer)
  }, [busy])

  function add(list: File[]) {
    setFiles((now) => [
      ...now,
      ...list.map((file) => ({
        id: next.current++,
        name: file.name,
        size: file.size,
        progress: 0,
        error: !allowed.test(file.name)
          ? "Only PDF, PNG or JPG."
          : file.size > limit
            ? "Over the 10 MB limit."
            : undefined,
      })),
    ])
  }

  return (
    <div ref={queue} className="flex w-105 flex-col gap-3">
      <FileDropZone onFiles={add} accept=".pdf,.png,.jpg,.jpeg" hint="PDF, PNG or JPG, up to 10 MB each" />
      {files.length > 0 && (
        <FileList aria-label="Uploads">
          {files.map((file) => (
            <FileListItem
              key={file.id}
              name={file.name}
              size={file.size}
              progress={file.progress}
              error={file.error}
              onRemove={() => {
                // The list goes with its last file: focus the drop zone.
                if (files.length === 1) queue.current?.querySelector<HTMLElement>("input[type=file]")?.focus()
                setFiles((now) => now.filter((f) => f.id !== file.id))
              }}
            />
          ))}
        </FileList>
      )}
    </div>
  )
}

function FileUploadDemo() {
  const [files, setFiles] = React.useState(startFiles)
  const own = React.useRef<HTMLInputElement>(null)
  const [picked, setPicked] = React.useState<string | null>(null)
  const [single, setSingle] = React.useState<{ name: string; size: number } | null>({
    name: "Instructor insurance.pdf",
    size: 182_000,
  })

  return (
    <>
      <Row label="Drop zone, idle">
        <UploadQueue />
      </Row>
      <Row label="Drag over">
        <FileDropZone dragging hint="PDF, PNG or JPG, up to 10 MB each" className="w-105" />
      </Row>
      <Row label="File list: uploaded, uploading, error">
        <FileList aria-label="Attached files" className="w-105">
          {files.map((file) => (
            <FileListItem
              key={file.id}
              name={file.name}
              size={file.size}
              progress={file.progress}
              error={file.error}
              onRemove={() => setFiles((now) => now.filter((f) => f.id !== file.id))}
            />
          ))}
        </FileList>
      </Row>
      <Row label="Single file, compact">
        <FileUploadButton
          file={single}
          onFile={(file) => setSingle(file ? { name: file.name, size: file.size } : null)}
          accept=".pdf"
          className="w-105"
        />
      </Row>
      <Row label="Drop zone, the page's own input" id="own-input">
        <div className="flex w-105 flex-col gap-2">
          <FileDropZone
            title={picked ?? "Choose a statement"}
            hint="CSV or PDF"
            onBrowse={() => own.current?.click()}
            onFiles={(files) => setPicked(files[0]?.name ?? null)}
          />
          <input
            ref={own}
            type="file"
            accept=".csv,.pdf"
            hidden
            onChange={(event) => {
              setPicked(event.target.files?.[0]?.name ?? null)
              event.target.value = ""
            }}
          />
        </div>
      </Row>
      <Row label="Disabled">
        <FileDropZone disabled hint="Uploads open on Mon 7 Dec" className="w-105" />
      </Row>
    </>
  )
}

export { FileUploadDemo }

"use client"

import * as React from "react"
import { cn } from "cn"

import { FileIcon, PaperclipIcon, UploadIcon, XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TruncateLine } from "@/components/ui/truncate"

// A native file input behind a drop zone, a list of files with their size,
// progress and errors, and a compact button for a single file. Uploading is
// the caller's job: the pieces show whatever state they are given.
// FileDropZone takes onBrowse when the page keeps its own file input: the
// zone is then a button that calls onBrowse (the page opens its input), and
// dropped files still come to onFiles.

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Whether a file is one that accept takes, as the browser's own picker reads
// it: endings (.pdf), whole types (image/png) and families (image/*). A drop
// passes no such check of its own.
function takes(accept: string | undefined, file: File) {
  const kinds = (accept ?? "").split(",").map((kind) => kind.trim().toLowerCase()).filter(Boolean)
  if (!kinds.length) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return kinds.some((kind) =>
    kind.startsWith(".") ? name.endsWith(kind) : kind === "*/*" || (kind.endsWith("/*") ? type.startsWith(kind.slice(0, -1)) : type === kind)
  )
}

function FileDropZone({
  onFiles,
  onRefused,
  refusedText = "Can't take {names}",
  accept,
  multiple = true,
  disabled,
  dragging: forceDragging,
  title = "Drop files here or browse",
  hint,
  onBrowse,
  className,
}: {
  onFiles?: (files: File[]) => void
  // Dropped files that accept does not take (added). They never reach
  // onFiles; the zone names them itself, in refusedText.
  onRefused?: (files: File[]) => void
  refusedText?: string
  onBrowse?: () => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  dragging?: boolean
  title?: string
  hint?: string
  className?: string
}) {
  const [over, setOver] = React.useState(false)
  const [refused, setRefused] = React.useState<string[]>([])
  const depth = React.useRef(0)
  const dragging = forceDragging ?? over

  const Zone = onBrowse ? "button" : "label"

  return (
    <Zone
      {...(onBrowse ? { type: "button" as const, disabled, onClick: onBrowse } : {})}
      data-slot="file-drop-zone"
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      onDragEnter={(event) => {
        event.preventDefault()
        depth.current++
        setOver(true)
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1)
        if (depth.current === 0) setOver(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        depth.current = 0
        setOver(false)
        if (disabled) return
        const dropped = Array.from(event.dataTransfer.files)
        const files = dropped.filter((file) => takes(accept, file))
        const left = dropped.filter((file) => !files.includes(file))
        setRefused(left.map((file) => file.name))
        if (left.length) onRefused?.(left)
        if (files.length) onFiles?.(multiple ? files : files.slice(0, 1))
      }}
      className={cn(
        "flex w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-control-edge px-6 py-8 text-center transition-colors duration-quick hover:bg-accent has-focus-visible:outline-(length:--size-focus) has-focus-visible:outline-offset-1 has-focus-visible:outline-ring has-focus-visible:outline-solid focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid data-dragging:border-field-focus data-dragging:bg-selected data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none",
        className
      )}
    >
      <span className="mb-2 flex size-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <UploadIcon />
      </span>
      <span className="text-sm font-medium">{dragging ? "Drop to upload" : title}</span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      <span role="alert" className="max-w-full text-xs wrap-anywhere text-destructive empty:hidden">
        {refused.length > 0 && refusedText.replace("{names}", refused.join(", "))}
      </span>
      {!onBrowse && <input
        type="file"
        className="sr-only"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
          setRefused([])
          if (files.length) onFiles?.(files)
          event.target.value = ""
        }}
      />}
    </Zone>
  )
}

// tabIndex -1: the list takes focus when its last file is removed, so focus
// never falls to the page.
function FileList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="file-list" tabIndex={-1} className={cn("flex w-full flex-col gap-2 outline-none", className)} {...props} />
}

function FileListItem({
  name,
  size,
  progress,
  error,
  onRemove,
  className,
}: {
  name: string
  size: number
  progress?: number
  error?: string
  onRemove?: () => void
  className?: string
}) {
  const uploading = progress !== undefined && progress < 100 && !error
  const row = React.useRef<HTMLLIElement>(null)
  // Before the row goes, focus moves on: the next file's Remove, else the one
  // before, else the list.
  function remove() {
    const item = row.current
    if (item?.contains(document.activeElement)) {
      const next = [item.nextElementSibling, item.previousElementSibling]
        .map((sibling) => sibling?.querySelector<HTMLElement>("[data-file-remove]"))
        .find(Boolean)
      const target = next ?? (item.parentElement?.matches("[data-slot=file-list]") ? item.parentElement : null)
      target?.focus()
    }
    onRemove?.()
  }
  return (
    <li
      ref={row}
      data-slot="file-list-item"
      data-invalid={error ? true : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg border border-border px-3 py-2.5 data-invalid:border-destructive/40",
        className
      )}
    >
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground",
          error && "text-destructive"
        )}
      >
        <FileIcon />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline gap-2">
          {/* Cut in the middle, so the end of the name and its extension show. */}
          <TruncateLine cut="middle" className="font-medium">
            {name}
          </TruncateLine>
          <span className="ml-auto shrink-0 text-xs text-muted-foreground tabular-nums">
            {uploading ? `${Math.round(progress)}% of ${formatBytes(size)}` : formatBytes(size)}
          </span>
        </div>
        {error ? (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        ) : uploading ? (
          <Progress value={progress} aria-label={`Uploading ${name}`} className="py-1.5" />
        ) : (
          <p className="text-xs text-muted-foreground">Uploaded</p>
        )}
      </div>
      {onRemove && (
        <Button variant="ghost" size="icon-sm" aria-label={`Remove ${name}`} data-file-remove="" onClick={remove}>
          <XIcon />
        </Button>
      )}
    </li>
  )
}

// One file, compact: a button that opens the picker, then the file's name
// and size with a remove button.
function FileUploadButton({
  file,
  onFile,
  accept,
  label = "Choose file",
  disabled,
  className,
}: {
  file?: { name: string; size: number } | null
  onFile?: (file: File | null) => void
  accept?: string
  label?: string
  disabled?: boolean
  className?: string
}) {
  const input = React.useRef<HTMLInputElement>(null)
  const picker = React.useRef<HTMLButtonElement>(null)
  return (
    <div data-slot="file-upload-button" className={cn("flex min-w-0 items-center gap-2", className)}>
      <Button ref={picker} variant="outline" disabled={disabled} onClick={() => input.current?.click()}>
        <PaperclipIcon data-icon="inline-start" />
        {file ? "Replace" : label}
      </Button>
      {file ? (
        <>
          <TruncateLine cut="middle">{file.name}</TruncateLine>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{formatBytes(file.size)}</span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Remove ${file.name}`}
            onClick={() => {
              // The remove button goes with the file: focus the picker.
              picker.current?.focus()
              onFile?.(null)
            }}
          >
            <XIcon />
          </Button>
        </>
      ) : (
        <span className="text-sm text-muted-foreground">No file chosen</span>
      )}
      <input
        ref={input}
        type="file"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        accept={accept}
        onChange={(event) => {
          onFile?.(event.target.files?.[0] ?? null)
          event.target.value = ""
        }}
      />
    </div>
  )
}

export { FileDropZone, FileList, FileListItem, FileUploadButton, formatBytes }

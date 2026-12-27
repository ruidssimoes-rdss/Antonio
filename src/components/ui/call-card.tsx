"use client"

import * as React from "react"
import { cn } from "cn"

import { CameraIcon, CameraOffIcon, MicIcon, MicOffIcon, MonitorIcon } from "@/components/icons"

// Call Card: a call that is on. Before you are in it says who is there and
// for how long; whoever is talking grows a little, so a glance is enough.
// Join turns into Leave and makes room for the three things you need once
// you are in: the microphone, the camera and sharing the screen.
// Reduced motion: sizes and places change at once.

type Caller = { id: string; name: string; media: React.ReactNode }

const callCardLabels = {
  join: "Join",
  leave: "Leave",
  waiting: "{count} are in",
  one: "1 is in",
  inside: "You are in",
  talking: "{name} is talking",
  mute: "Mute",
  unmute: "Unmute",
  camera: "Turn the camera on",
  cameraOff: "Turn the camera off",
  share: "Share the screen",
}

function CallCard({
  title,
  seconds,
  people,
  talking,
  joined,
  onJoinedChange,
  muted = false,
  onMutedChange,
  camera = false,
  onCameraChange,
  onShare,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title" | "children"> & {
  title: string
  // How long it has been on.
  seconds: number
  people: Caller[]
  // The id of whoever is talking.
  talking?: string
  joined: boolean
  onJoinedChange: (joined: boolean) => void
  muted?: boolean
  onMutedChange?: (muted: boolean) => void
  camera?: boolean
  onCameraChange?: (camera: boolean) => void
  onShare?: () => void
  labels?: Partial<typeof callCardLabels>
}) {
  const labels = { ...callCardLabels, ...given }
  const voice = people.find(({ id }) => id === talking)
  const tools = [
    { label: muted ? labels.unmute : labels.mute, icon: muted ? MicOffIcon : MicIcon, on: muted, press: () => onMutedChange?.(!muted) },
    { label: camera ? labels.cameraOff : labels.camera, icon: camera ? CameraIcon : CameraOffIcon, on: camera, press: () => onCameraChange?.(!camera) },
    { label: labels.share, icon: MonitorIcon, press: onShare },
  ]
  return (
    <section data-slot="call-card" aria-label={title} className={cn("flex h-84 w-full max-w-80 flex-col rounded-2xl bg-card p-5 text-sm ring-1 ring-(--raised-edge)", className)} {...props}>
      <p className="flex justify-between gap-3">
        <span className="truncate">{title}</span>
        <span className="text-muted-foreground tabular-nums">
          {Math.floor(seconds / 60)}:{String(Math.floor(seconds % 60)).padStart(2, "0")}
        </span>
      </p>
      <ul className="mt-10 flex h-16 items-center justify-center gap-2">
        {people.map(({ id, name, media }) => (
          <li
            key={id}
            aria-label={name}
            className={cn(
              "shrink-0 transition-[width,height] duration-theme ease-spring motion-reduce:transition-none *:size-full!",
              id === talking ? "size-15" : people.length > 5 ? "size-8" : "size-10"
            )}
          >
            {media}
          </li>
        ))}
      </ul>
      <p className="mt-3 min-h-5 text-center text-muted-foreground">{voice && labels.talking.replace("{name}", voice.name.split(" ")[0])}</p>
      <p aria-live="polite" className="mt-1 text-center text-heading font-(--weight-display)">
        {joined ? labels.inside : people.length === 1 ? labels.one : labels.waiting.replace("{count}", String(people.length))}
      </p>
      <div className="mt-auto flex h-12">
        <div inert={!joined} className={cn("flex overflow-hidden transition-[width,opacity] duration-theme ease-spring motion-reduce:transition-none", joined ? "w-43" : "w-0 opacity-0")}>
          {tools.map(({ label, icon: Icon, on, press }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={press}
              className={cn("me-2 flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary outline-none transition-colors duration-quick focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", on ? "bg-foreground text-background" : "hover:bg-secondary/80")}
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onJoinedChange(!joined)}
          className={cn(
            "h-12 min-w-0 flex-1 rounded-full text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium outline-none transition-colors duration-move focus-visible:ring-3 focus-visible:ring-ring/50",
            joined ? "bg-destructive-subtle text-destructive-ink" : "bg-primary text-primary-foreground"
          )}
        >
          {joined ? labels.leave : labels.join}
        </button>
      </div>
    </section>
  )
}

export { CallCard, callCardLabels }
export type { Caller }

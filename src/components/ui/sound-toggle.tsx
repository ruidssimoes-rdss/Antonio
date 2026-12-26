"use client"

import * as React from "react"

import { MusicIcon, MusicOffIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { useSoundsOn } from "@/components/ui/use-sounds"

// The switch for the app's sounds, kept on this device. Off is a struck-out
// note, never colour alone. The label stays the same; aria-pressed carries the
// state.
function SoundToggle({
  label = "Sounds",
  size = "icon",
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children" | "variant"> & {
  // The name screen readers hear. It stays the same on and off.
  label?: string
}) {
  const [on, setOn] = useSoundsOn()
  return (
    <Button
      data-slot="sound-toggle"
      variant="ghost"
      size={size}
      aria-label={label}
      aria-pressed={on}
      onClick={(event) => {
        setOn(!on)
        onClick?.(event)
      }}
      {...props}
    >
      {on ? <MusicIcon /> : <MusicOffIcon />}
    </Button>
  )
}

export { SoundToggle }

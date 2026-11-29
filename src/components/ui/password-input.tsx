"use client"

import * as React from "react"
import { cn } from "cn"

import { EyeIcon, EyeOffIcon } from "@/components/icons"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"

// An Input Group with a show and hide button: an eye, crossed out while the
// password shows. With `strength`, four bars and a word under the field rate
// the password as it is typed: length, mixed case, a number and a symbol each
// add one. Bars take a status tone; the word stays in muted text.
// With `label`, the label sits inside the field, as on any InputGroup.

const levels = [
  { word: "Too short", tone: "bg-destructive" },
  { word: "Weak", tone: "bg-destructive" },
  { word: "Fair", tone: "bg-warning" },
  { word: "Good", tone: "bg-success" },
  { word: "Strong", tone: "bg-success" },
]

function passwordScore(password: string) {
  if (password.length < 8) return 0
  let score = 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  if (password.length >= 14 && score < 4) score++
  return Math.min(4, score)
}

function PasswordInput({
  className,
  strength = false,
  label,
  invalid,
  id,
  value,
  defaultValue,
  onChange,
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { strength?: boolean; invalid?: boolean; label?: string }) {
  const [shown, setShown] = React.useState(false)
  const [inner, setInner] = React.useState(String(defaultValue ?? ""))
  const text = value === undefined ? inner : String(value)
  const score = passwordScore(text)
  const hintId = React.useId()
  const ownId = React.useId()
  const inputId = id ?? ownId

  return (
    <div data-slot="password-input" className={cn("flex w-full flex-col gap-2", className)}>
      <InputGroup data-disabled={disabled ? "true" : undefined}>
        <InputGroupInput
          id={inputId}
          type={shown ? "text" : "password"}
          autoComplete="new-password"
          spellCheck={false}
          value={text}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={strength ? hintId : undefined}
          onChange={(event) => {
            if (value === undefined) setInner(event.target.value)
            onChange?.(event)
          }}
          {...props}
        />
        {label ? (
          // The label sits inside, on top; the eye moves up to its row, so the
          // field keeps the height of any labelled field.
          <InputGroupAddon align="block-start">
            <Label htmlFor={inputId}>{label}</Label>
            <InputGroupButton
              aria-label={shown ? "Hide password" : "Show password"}
              aria-pressed={shown}
              disabled={disabled}
              size="icon-xs"
              className="-my-0.5 ml-auto"
              onClick={() => setShown((now) => !now)}
            >
              {shown ? <EyeOffIcon /> : <EyeIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        ) : (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label={shown ? "Hide password" : "Show password"}
              aria-pressed={shown}
              disabled={disabled}
              size="icon-xs"
              onClick={() => setShown((now) => !now)}
            >
              {shown ? <EyeOffIcon /> : <EyeIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      {strength && (
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="flex flex-1 gap-1">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors duration-quick motion-reduce:transition-none",
                  text && bar <= Math.max(1, score) ? levels[score].tone : "bg-track"
                )}
              />
            ))}
          </div>
          <p id={hintId} aria-live="polite" className="w-16 text-right text-xs text-muted-foreground">
            {text ? levels[score].word : "8 or more"}
          </p>
        </div>
      )}
    </div>
  )
}

export { PasswordInput, passwordScore }

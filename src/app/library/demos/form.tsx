"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Fieldset, FieldsetLegend, Form, FormActions } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type Errors = Partial<Record<"name" | "email" | "team", string>>

function check(values: Record<string, unknown>): Errors {
  const text = (key: string) => String(values[key] ?? "").trim()
  const errors: Errors = {}
  if (!text("name")) errors.name = "A full name is needed."
  if (!text("email")) errors.email = "A work email is needed."
  else if (!/^\S+@\S+\.\S+$/.test(text("email"))) errors.email = "Use an address like name@mare.pt."
  if (!text("team")) errors.team = "A school name is needed."
  return errors
}

function FormDemo() {
  const [errors, setErrors] = React.useState<Errors>({})
  // No errors before the first submit. After it, every change rechecks, so
  // an error clears the moment its field is valid and returns if it is not.
  const [submitted, setSubmitted] = React.useState(false)
  const [sent, setSent] = React.useState<string | null>(null)
  const form = React.useRef<HTMLFormElement>(null)

  return (
    <div className="w-[420px] max-w-full">
      <Form
        ref={form}
        aria-label="Request access"
        onChange={(event) => {
          if (submitted) setErrors(check(Object.fromEntries(new FormData(event.currentTarget))))
        }}
        onSubmit={(event) => {
          event.preventDefault()
          const values = Object.fromEntries(new FormData(event.currentTarget))
          const found = check(values)
          setErrors(found)
          const first = Object.keys(found)[0]
          if (first) {
            setSubmitted(true)
            setSent(null)
            form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
            return
          }
          setSubmitted(false)
          setSent(String(values.name))
          form.current?.reset()
        }}
      >
        <Fieldset>
          <FieldsetLegend>Contact</FieldsetLegend>
          <FieldGroup>
            <Field data-invalid={!!errors.name || undefined}>
              <FieldLabel htmlFor="form-name">Full name</FieldLabel>
              <Input id="form-name" name="name" placeholder="Tomás Amaro" aria-invalid={!!errors.name || undefined} />
              <FieldError>{errors.name}</FieldError>
            </Field>
            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel htmlFor="form-email">Work email</FieldLabel>
              <Input
                id="form-email"
                name="email"
                type="email"
                placeholder="tomas@surfbaleal.pt"
                aria-invalid={!!errors.email || undefined}
                aria-describedby="form-email-help"
              />
              {errors.email ? (
                <FieldError>{errors.email}</FieldError>
              ) : (
                <FieldDescription id="form-email-help">Booking alerts go to this address.</FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </Fieldset>
        <Fieldset>
          <FieldsetLegend>School</FieldsetLegend>
          <FieldGroup>
            <Field data-invalid={!!errors.team || undefined}>
              <FieldLabel htmlFor="form-team">School name</FieldLabel>
              <Input id="form-team" name="team" placeholder="Baleal Surf School" aria-invalid={!!errors.team || undefined} />
              <FieldError>{errors.team}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="form-notes">Notes</FieldLabel>
              <Textarea id="form-notes" name="notes" mode="fixed" placeholder="Lessons, levels and beaches" />
              <FieldDescription>Optional.</FieldDescription>
            </Field>
          </FieldGroup>
        </Fieldset>
        <FormActions>
          <p aria-live="polite" className="mr-auto text-sm text-muted-foreground">
            {sent ? `Request sent for ${sent}.` : ""}
          </p>
          <Button
            type="reset"
            variant="outline"
            onClick={() => {
              setErrors({})
              setSubmitted(false)
              setSent(null)
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Request access</Button>
        </FormActions>
      </Form>
    </div>
  )
}

export { FormDemo }

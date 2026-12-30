"use client"

import * as React from "react"
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { Form as FormPrimitive } from "@base-ui/react/form"
import { cn } from "cn"

// Base UI Form and Fieldset, laid out for António's Field pieces. The caller
// reads the values in onSubmit (FormData), checks them and shows FieldError
// under each field. Base UI's onFormSubmit and errors only see Base UI Field
// controls, which António's Field does not use. A disabled Fieldset turns off
// every control inside it. FormActions holds the buttons at the end.

function Form({ className, ...props }: FormPrimitive.Props) {
  return (
    <FormPrimitive data-slot="form" noValidate className={cn("flex w-full flex-col gap-8", className)} {...props} />
  )
}

function Fieldset({ className, ...props }: FieldsetPrimitive.Root.Props) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      className={cn("flex min-w-0 flex-col gap-5 data-disabled:opacity-50", className)}
      {...props}
    />
  )
}

function FieldsetLegend({ className, ...props }: FieldsetPrimitive.Legend.Props) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      className={cn("text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium", className)}
      {...props}
    />
  )
}

function FormActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="form-actions" className={cn("flex flex-wrap items-center justify-end gap-2", className)} {...props} />
}

export { Form, Fieldset, FieldsetLegend, FormActions }

"use client"

import { createContext, useContext, useEffect, useId, useMemo, useRef } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      {...props}
    />
  )
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-4 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-[length:var(--text-section)] data-[variant=legend]:leading-(--text-section--line-height)",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full max-w-(--field-measure,none) flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className
      )}
      {...props}
    />
  )
}

const fieldVariants = cva(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal:
          "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        responsive:
          "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

// Field ties its description and error to its control: each gets an id
// (unless it has one) and every control in the field (not in a nested one)
// lists them in aria-describedby, after any ids the control set itself, so a
// screen reader reads the reason with "invalid". Kept in step as the error
// comes and goes.
const FieldIdContext = createContext<string | null>(null)

const fieldControls =
  "input:not([type=hidden]), textarea, select, [role=combobox], [role=spinbutton], [role=slider], [role=radiogroup], [role=switch], [role=checkbox]"

function useFieldDescriptions(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const field = ref.current
    if (!field) return
    // The ids Field added, per control, so they can be taken out again.
    const added = new WeakMap<Element, string[]>()
    const own = (node: Element) => node.closest("[data-slot=field]") === field
    const sync = () => {
      const ids = [...field.querySelectorAll("[data-slot=field-description], [data-slot=field-error]")]
        .filter((node) => own(node) && node.id)
        .map((node) => node.id)
      for (const control of field.querySelectorAll(fieldControls)) {
        if (!own(control)) continue
        const before = added.get(control) ?? []
        const current = (control.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean)
        const kept = current.filter((id) => !before.includes(id))
        const next = [...kept, ...ids.filter((id) => !kept.includes(id))]
        added.set(control, ids.filter((id) => !kept.includes(id)))
        const value = next.join(" ")
        if (value === current.join(" ")) continue
        if (value) control.setAttribute("aria-describedby", value)
        else control.removeAttribute("aria-describedby")
      }
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(field, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-describedby", "id"] })
    return () => observer.disconnect()
  }, [ref])
}

function Field({
  className,
  orientation = "vertical",
  ref,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  const id = useId()
  const field = useRef<HTMLDivElement>(null)
  useFieldDescriptions(field)
  return (
    <FieldIdContext.Provider value={id}>
    <div
      ref={(node) => {
        field.current = node
        if (typeof ref === "function") return ref(node)
        if (ref) ref.current = node
      }}
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
    </FieldIdContext.Provider>
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-accent has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  const field = useContext(FieldIdContext)
  return (
    <p
      id={field ? `${field}-description` : undefined}
      data-slot="field-description"
      className={cn(
        "text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-4",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      )}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-(--ground-fill,var(--background)) px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  )
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  const field = useContext(FieldIdContext)
  const content = useMemo(() => {
    if (children) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ]

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>
        )}
      </ul>
    )
  }, [children, errors])

  if (!content) {
    return null
  }

  return (
    <div
      id={field ? `${field}-error` : undefined}
      role="alert"
      data-slot="field-error"
      className={cn("text-sm font-normal text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}

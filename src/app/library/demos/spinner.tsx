import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

import { Row } from "./row"

const badgeVariants = ["default", "secondary", "destructive", "outline"] as const

function SpinnerDemo() {
  return (
    <>
    <Row label="Sizes">
      <div className="flex items-center gap-6">
        <Spinner />
        <Spinner className="size-6" />
      </div>
    </Row>
    <Row label="In buttons">
      <Button>
        <Spinner data-icon="inline-start" /> Publishing
      </Button>
      <Button disabled>
        <Spinner data-icon="inline-start" /> Saving
      </Button>
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" /> Syncing tokens
      </Button>
      <Button variant="outline" size="icon" disabled aria-label="Loading">
        <Spinner />
      </Button>
    </Row>
    <Row label="In badges">
      {badgeVariants.map((variant) => (
        <Badge key={variant} variant={variant}>
          <Spinner data-icon="inline-start" />
          Building
        </Badge>
      ))}
    </Row>
    <Row label="In an input group">
      <Field className="max-w-sm">
        <FieldLabel htmlFor="spinner-search">Search pieces</FieldLabel>
        <InputGroup>
          <InputGroupInput id="spinner-search" defaultValue="Button" />
          <InputGroupAddon>
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </Row>
    </>
  )
}

export { SpinnerDemo }

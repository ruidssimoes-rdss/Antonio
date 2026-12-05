"use client"

import { FieldError } from "@/components/ui/field"
import { NumberField } from "@/components/ui/number-field"

import { Row } from "./row"

function NumberFieldDemo() {
  return (
    <>
      <Row label="Scrub: drag the label" id="scrub">
        <NumberField label="Wave" aria-label="Wave height in metres" scrub steppers={false} suffix="m" defaultValue={1.8} min={0} max={8} step={0.1} format={{ minimumFractionDigits: 1, maximumFractionDigits: 2 }} className="w-36" />
        <NumberField label="Price" aria-label="Lesson price in euros" scrub steppers={false} prefix="€" defaultValue={45} min={0} max={500} className="w-36" />
        <NumberField label="Spots" aria-label="Spots in the lesson" scrub defaultValue={8} min={1} max={20} className="w-40" />
      </Row>
      <Row label="Steppers, 1 to 20">
        <NumberField aria-label="Students" defaultValue={5} min={1} max={20} />
        <NumberField aria-label="Students at the limit" defaultValue={20} min={1} max={20} />
      </Row>
      <Row label="Step of 5">
        <NumberField aria-label="Page size" defaultValue={25} min={5} max={100} step={5} />
      </Row>
      <Row label="Currency, locale decimals">
        <NumberField
          aria-label="Payout in euros"
          prefix="€"
          locale="pt-PT"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          defaultValue={1250}
          min={0}
          step={50}
          className="w-48"
        />
        <NumberField
          aria-label="Payout in pounds"
          prefix="£"
          locale="en-GB"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          defaultValue={1250}
          min={0}
          step={50}
          className="w-48"
        />
      </Row>
      <Row label="Percentage">
        <NumberField aria-label="Discount" suffix="%" defaultValue={15} min={0} max={100} />
      </Row>
      <Row label="Without steppers">
        <NumberField aria-label="Build number" steppers={false} defaultValue={1042} />
      </Row>
      <Row label="Disabled">
        <NumberField aria-label="Students, disabled" defaultValue={5} disabled />
      </Row>
      <Row label="Invalid">
        <div className="flex flex-col gap-2">
          <NumberField aria-label="Students, invalid" defaultValue={0} min={0} invalid />
          <FieldError>At least 1 student.</FieldError>
        </div>
      </Row>
    </>
  )
}

export { NumberFieldDemo }

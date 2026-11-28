"use client"

import { FieldError } from "@/components/ui/field"
import { PasswordInput } from "@/components/ui/password-input"

import { Row } from "./row"

function PasswordInputDemo() {
  return (
    <>
      <Row label="Show and hide">
        <PasswordInput aria-label="Password" defaultValue="baleal-swell-24" className="w-80" />
      </Row>
      <Row label="Strength hint">
        <div className="flex w-80 flex-col gap-4">
          <PasswordInput aria-label="New password" placeholder="New password" strength />
          <PasswordInput aria-label="New password, short" defaultValue="mare" strength />
          <PasswordInput aria-label="New password, fair" defaultValue="ericeira2026" strength />
          <PasswordInput aria-label="New password, strong" defaultValue="Ericeira-2026!" strength />
        </div>
      </Row>
      <Row label="Invalid">
        <div className="flex w-80 flex-col gap-2">
          <PasswordInput aria-label="Password, invalid" defaultValue="1234" invalid />
          <FieldError>Use 8 or more characters.</FieldError>
        </div>
      </Row>
      <Row label="Disabled">
        <PasswordInput aria-label="Password, disabled" defaultValue="baleal-swell-24" disabled className="w-80" />
      </Row>
    </>
  )
}

export { PasswordInputDemo }

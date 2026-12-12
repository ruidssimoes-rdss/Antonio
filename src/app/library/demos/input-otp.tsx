"use client"

import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

import { Row } from "./row"

function InputOtpDemo() {
  return (
    <>
      <Row label="Default">
        <Field className="w-fit">
          <FieldLabel htmlFor="otp-default">Sign-in code</FieldLabel>
          <InputOTP id="otp-default" maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>Sent to Tomás Amaro by email.</FieldDescription>
        </Field>
      </Row>
      <Row label="Digits only, four slots">
        <Field className="w-fit">
          <FieldLabel htmlFor="otp-pin">Check-in PIN</FieldLabel>
          <InputOTP id="otp-pin" maxLength={4} pattern={REGEXP_ONLY_DIGITS}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
      </Row>
      <Row label="Disabled">
        <Field className="w-fit" data-disabled>
          <FieldLabel htmlFor="otp-disabled">Sign-in code</FieldLabel>
          <InputOTP id="otp-disabled" maxLength={6} value="041226" disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
      </Row>
      <Row label="Invalid">
        <Field className="w-fit" data-invalid>
          <FieldLabel htmlFor="otp-invalid">Sign-in code</FieldLabel>
          <InputOTP id="otp-invalid" maxLength={6} defaultValue="000000">
            <InputOTPGroup>
              <InputOTPSlot index={0} aria-invalid />
              <InputOTPSlot index={1} aria-invalid />
              <InputOTPSlot index={2} aria-invalid />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} aria-invalid />
              <InputOTPSlot index={4} aria-invalid />
              <InputOTPSlot index={5} aria-invalid />
            </InputOTPGroup>
          </InputOTP>
          <FieldError>That code has expired. Ask for a new one.</FieldError>
        </Field>
      </Row>
    </>
  )
}

export { InputOtpDemo }

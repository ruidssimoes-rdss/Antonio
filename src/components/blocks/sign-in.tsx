"use client"

import * as React from "react"

import { WavesIcon } from "@/components/icons"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
import { PasswordInput } from "@/components/ui/password-input"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"

// Sign in: sign in, sign up and reset password on one screen, the Maré brand
// on top. Controlled by `state` when given, else it keeps its own; its links
// move between the three and tell onStateChange. A wrong password shows the
// error under the field. In the demo the right password is Ericeira2026.

type SignInState = "sign-in" | "sign-up" | "reset"

const titles: Record<SignInState, { title: string; line: string }> = {
  "sign-in": { title: "Sign in to Maré", line: "Lessons, schools and bookings in one place." },
  "sign-up": { title: "Create a Maré account", line: "One account for every school and lesson." },
  reset: { title: "Reset the password", line: "A link goes to the email on the account." },
}

function LabelInside({ id, label, ...props }: React.ComponentProps<typeof InputGroupInput> & { id: string; label: string }) {
  return (
    <InputGroup>
      <InputGroupInput id={id} {...props} />
      <InputGroupAddon align="block-start">
        <Label htmlFor={id}>{label}</Label>
      </InputGroupAddon>
    </InputGroup>
  )
}

function SignInBlock({
  state,
  onStateChange,
}: {
  state?: SignInState
  onStateChange?: (state: SignInState) => void
}) {
  const [own, setOwn] = React.useState<SignInState>("sign-in")
  const current = state ?? own
  const [wrong, setWrong] = React.useState(false)
  const [sent, setSent] = React.useState(false)

  function go(next: SignInState) {
    setOwn(next)
    setWrong(false)
    setSent(false)
    onStateChange?.(next)
  }

  const { title, line } = titles[current]

  return (
    <div className="flex min-h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <BrandMark size="lg">
            <WavesIcon />
          </BrandMark>
          <PageHeader className="items-center">
            <PageHeaderContent>
              <PageHeaderTitle>{title}</PageHeaderTitle>
              <PageHeaderDescription>{line}</PageHeaderDescription>
            </PageHeaderContent>
          </PageHeader>
        </div>

        {current === "sign-in" && (
          <form
            className="flex flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault()
              const password = new FormData(event.currentTarget).get("password")
              setWrong(password !== "Ericeira2026")
            }}
          >
            <FieldGroup>
              <Field>
                <LabelInside id="sign-in-email" label="Email" name="email" type="email" autoComplete="email" defaultValue="antonio@mare.pt" />
              </Field>
              <Field data-invalid={wrong || undefined}>
                <PasswordInput
                  id="sign-in-password"
                  label="Password"
                  name="password"
                  autoComplete="current-password"
                  invalid={wrong}
                  aria-describedby={wrong ? "sign-in-error" : undefined}
                  onChange={() => setWrong(false)}
                />
                {wrong && <FieldError id="sign-in-error">That password does not match this email.</FieldError>}
              </Field>
            </FieldGroup>
            <div className="flex flex-col gap-3">
              <Button type="submit">Sign in</Button>
              <Text className="self-center">
                <Link render={<button type="button" />} onClick={() => go("reset")}>
                  Forgot password?
                </Link>
              </Text>
            </div>
            <Separator label="or" />
            <Button type="button" variant="outline">
              Email me a sign in link
            </Button>
            <Text className="text-center">
              New to Maré?{" "}
              <Link render={<button type="button" />} onClick={() => go("sign-up")}>
                Create an account
              </Link>
            </Text>
          </form>
        )}

        {current === "sign-up" && (
          <form className="flex flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
            <FieldGroup>
              <Field>
                <LabelInside id="sign-up-name" label="Name" name="name" autoComplete="name" />
              </Field>
              <Field>
                <LabelInside id="sign-up-email" label="Email" name="email" type="email" autoComplete="email" />
              </Field>
              <Field>
                <PasswordInput id="sign-up-password" label="Password" name="password" strength />
              </Field>
            </FieldGroup>
            <Button type="submit">Create account</Button>
            <Separator label="or" />
            <Button type="button" variant="outline">
              Join with an invite code
            </Button>
            <Text className="text-center">
              Already on Maré?{" "}
              <Link render={<button type="button" />} onClick={() => go("sign-in")}>
                Sign in
              </Link>
            </Text>
          </form>
        )}

        {current === "reset" && (
          <form
            className="flex flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <Field>
              <LabelInside id="reset-email" label="Email" name="email" type="email" autoComplete="email" defaultValue="antonio@mare.pt" />
            </Field>
            <Button type="submit">Send reset link</Button>
            <Text aria-live="polite" className="text-center">
              {sent ? "If that email has an account, the link is on its way." : ""}
            </Text>
            <Text className="self-center">
              <Link render={<button type="button" />} onClick={() => go("sign-in")}>
                Back to sign in
              </Link>
            </Text>
          </form>
        )}
      </div>
    </div>
  )
}

export { SignInBlock }
export type { SignInState }

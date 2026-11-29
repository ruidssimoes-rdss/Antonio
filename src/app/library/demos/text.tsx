import { Link } from "@/components/ui/link"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

function TextDemo() {
  return (
    <>
      <Row label="A line under a form, with a Link">
        <Text>
          New to Maré?{" "}
          <Link href="#sign-up">Create an account</Link>
        </Text>
      </Row>
      <Row label="A message after an action">
        <Text aria-live="polite">If that email has an account, the link is on its way.</Text>
      </Row>
      <Row label="Strong, small and figure">
        <div className="flex flex-col gap-2">
          <Text variant="strong">Maré</Text>
          <Text variant="figure">€180</Text>
          <Text variant="small">© 2026 Maré, Lisbon</Text>
        </div>
      </Row>
    </>
  )
}

export { TextDemo }

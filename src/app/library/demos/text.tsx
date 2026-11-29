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
    </>
  )
}

export { TextDemo }

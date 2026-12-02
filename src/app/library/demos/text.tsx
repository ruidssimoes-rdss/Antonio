import { Link } from "@/components/ui/link"
import { PageHeaderTitle } from "@/components/ui/page-header"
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
      <Row label="Title and quiet, a name in a panel" id="title-and-quiet">
        <div className="flex flex-col gap-1">
          <Text variant="title">Luísa Brito</Text>
          <Text variant="quiet">luisa@maresurf.pt, since March</Text>
        </div>
      </Row>
      <Row label="Mono and tone" id="mono-and-tone">
        <div className="flex flex-col gap-2">
          <Text mono>BK-20931</Text>
          <Text variant="quiet" mono>
            3 of 14
          </Text>
          <Text tone="success">+8% on October</Text>
          <Text variant="small" mono tone="warning">
            WARN mail Reminder for BK-20934 not sent: no email on file
          </Text>
          <Text variant="small" mono tone="destructive">
            ERROR pay Card declined for BK-20934
          </Text>
          <Text>
            Marta asked for the inside group. <Text inline tone="cobalt">@Miguel</Text> can she stay near the channel?
          </Text>
        </div>
      </Row>
      <Row label="Eyebrow, above a title" id="eyebrow">
        <div className="flex flex-col gap-1">
          <Text variant="eyebrow">Lesson 3 of 8</Text>
          <PageHeaderTitle level={2} size="heading">Reading the waves</PageHeaderTitle>
        </div>
      </Row>
    </>
  )
}

export { TextDemo }

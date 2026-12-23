"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MediaSlot } from "@/components/ui/media-slot"
import { PageActions, PageRow, PageSection, PageSections } from "@/components/ui/page-column"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
import { SiteColumn } from "@/components/ui/site-column"
import { Text } from "@/components/ui/text"

const prices = [
  { name: "Group", price: "€45", line: "Two hours, six people at most. Board and wetsuit included." },
  { name: "Private", price: "€90", line: "Two hours, one instructor, at the time that suits the tide." },
  { name: "Five lessons", price: "€200", line: "A group lesson each day, Monday to Friday." },
]

const questions = [
  { q: "Do I need to know how to swim?", a: "Yes. You should be able to swim 50 metres. The first lesson stays where you can stand." },
  { q: "What happens if there are no waves?", a: "We call you the evening before and move the lesson, or give the money back." },
  { q: "Can children come?", a: "From eight years old, with an adult on the beach." },
]

function SiteScreen() {
  return (
    <main>
      <SiteColumn>
        <PageSections>
          <PageSection>
            <PageHeader>
              <PageHeaderContent>
                <PageHeaderTitle>Learn to surf in Ericeira</PageHeaderTitle>
                <PageHeaderDescription>Small groups, warm wetsuits and an instructor who has surfed this beach for twenty years.</PageHeaderDescription>
              </PageHeaderContent>
            </PageHeader>
            <PageActions>
              <Button>Book a lesson</Button>
              <Button variant="outline">See the prices</Button>
            </PageActions>
          </PageSection>

          <PageSection wide>
            <MediaSlot ratio="16:9" src="/blocks/editorial/clouds-day.webp" srcDark="/blocks/editorial/clouds-night.webp" alt="The beach at Ericeira in the morning" />
          </PageSection>

          <PageSection>
            <PageHeader size="section">
              <PageHeaderTitle>One beach, one tide at a time</PageHeaderTitle>
            </PageHeader>
            <Text>Miguel Costa opened the school in 2006 with four boards and a van. The van is gone. The groups are still small enough that he knows every name by the second wave.</Text>
          </PageSection>

          <PageSection wide>
            <PageHeader size="section">
              <PageHeaderTitle>A morning with us</PageHeaderTitle>
            </PageHeader>
            <PageRow>
              <MediaSlot ratio="4:5" alt="Warm up on the sand" caption={{ title: "Warm up", detail: "09:00" }} />
              <MediaSlot ratio="4:5" alt="The first wave" caption={{ title: "First wave", detail: "09:40" }} />
              <MediaSlot ratio="4:5" alt="Coffee after the lesson" caption={{ title: "Coffee", detail: "11:00" }} />
            </PageRow>
          </PageSection>

          <PageSection wide>
            <PageHeader size="section">
              <PageHeaderTitle>Prices</PageHeaderTitle>
            </PageHeader>
            <PageRow>
              {prices.map((each) => (
                <Card key={each.name}>
                  <CardHeader>
                    <CardTitle>{each.name}</CardTitle>
                    <CardDescription>{each.price}</CardDescription>
                  </CardHeader>
                  <CardContent>{each.line}</CardContent>
                </Card>
              ))}
            </PageRow>
          </PageSection>

          <PageSection>
            <PageHeader size="section">
              <PageHeaderTitle>Questions</PageHeaderTitle>
            </PageHeader>
            <Accordion defaultValue={[questions[0].q]}>
              {questions.map((each) => (
                <AccordionItem key={each.q} value={each.q}>
                  <AccordionTrigger>{each.q}</AccordionTrigger>
                  <AccordionContent>{each.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </PageSection>

          <PageSection>
            <PageHeader size="section">
              <PageHeaderTitle>The next group is on Saturday</PageHeaderTitle>
            </PageHeader>
            <Text>Two places left, 09:00 at the north end of the beach.</Text>
            <PageActions>
              <Button>Book a lesson</Button>
            </PageActions>
          </PageSection>
        </PageSections>
      </SiteColumn>
    </main>
  )
}

export { SiteScreen }

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { MediaSlot } from "@/components/ui/media-slot"
import { FocusedColumn, PageRow, PageSection, PageSections, ReadingColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
import { Prose } from "@/components/ui/prose"
import { StatCard } from "@/components/ui/stat-card"
import { WordList } from "@/components/ui/word-list"

import { demoColumns, Row } from "./row"

function PageColumnDemo() {
  return (
    <div className={demoColumns["2xl"]}>
      <Row label="Reading: an essay, a lesson, docs" id="reading">
        <ReadingColumn>
          <PageHeader>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>The first lesson</PageHeaderTitle>
              <PageHeaderDescription>Two hours with a group of six.</PageHeaderDescription>
            </PageHeaderContent>
          </PageHeader>
          <MediaSlot ratio="16:9" alt="The beach before a lesson" />
          <Prose>
            <p>Every lesson starts on the sand: the warm up, the parts of the board, how to carry it, and the pop up, ten times each.</p>
            <h3>The pop up</h3>
            <p>Hands flat beside the chest, push up, then the front foot between the hands. Look up, not down.</p>
          </Prose>
        </ReadingColumn>
      </Row>
      <Row label="Bare: in a frame of your own" id="bare">
        <div className="mx-auto w-full max-w-160">
          <ReadingColumn bare>
            <WordList words={[{ term: "a prancha", meaning: "the board", kind: "fem.", status: "learning" }, { term: "a onda", meaning: "the wave", kind: "fem.", status: "new" }]} />
          </ReadingColumn>
        </div>
      </Row>
      <Row label="Focused: a form, settings, a step" id="focused">
        <FocusedColumn>
          <PageHeader>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>School settings</PageHeaderTitle>
              <PageHeaderDescription>What students see.</PageHeaderDescription>
            </PageHeaderContent>
          </PageHeader>
          <Card>
            <CardHeader>
              <CardTitle>School</CardTitle>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="page-column-name">Name</FieldLabel>
                  <Input id="page-column-name" defaultValue="Maré Ericeira" />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
          <Button>Save changes</Button>
        </FocusedColumn>
      </Row>
      <Row label="Sections and rows" id="sections">
        <PageSections>
          <PageRow>
            <StatCard label="Lessons today" value="9" />
            <StatCard label="To confirm" value="2" />
            <StatCard label="Cancelled" value="1" />
          </PageRow>
          <PageSection>
            <PageHeader size="section">
              <PageHeaderTitle level={3}>Schools</PageHeaderTitle>
            </PageHeader>
            <PageRow>
              <Card>
                <CardHeader>
                  <CardTitle>Ericeira</CardTitle>
                </CardHeader>
                <CardContent>4 lessons today</CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Peniche</CardTitle>
                </CardHeader>
                <CardContent>3 lessons today</CardContent>
              </Card>
            </PageRow>
          </PageSection>
        </PageSections>
      </Row>
    </div>
  )
}

export { PageColumnDemo }

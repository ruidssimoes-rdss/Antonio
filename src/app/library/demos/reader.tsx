"use client"

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { ReadingColumn } from "@/components/ui/page-column"
import { ReaderNext, ReaderSection, ReaderTable } from "@/components/ui/reader"

import { useDemoTheme } from "./demo-theme"
import { handbook } from "./reading-sample"
import { PocketMagazineExample } from "./relatives"
import { Row } from "./row"

const popUp = handbook.find((each) => each.id === "pop-up")!

function ReaderDemo() {
  const { themeClass } = useDemoTheme()
  return (
    <>
      <Row label="A A section with its table">
        <ReadingColumn bare className={cn("brand-sample text-foreground", themeClass)}>
          <ReaderSection title={popUp.title} body={popUp.body.slice(0, 2)}>
            {popUp.table && <ReaderTable rows={popUp.table} />}
          </ReaderSection>
        </ReadingColumn>
      </Row>
      <Row label="B What comes next">
        <ReadingColumn bare className={cn("brand-sample text-foreground", themeClass)}>
          <ReaderNext
            actions={<><Button>Practise this chapter</Button><Button variant="outline">Listen again</Button></>}
            title="Next in this handbook"
            items={[
              { title: "Safety in the water", meta: "Chapter 3 · 12 min" },
              { title: "Rips and currents", meta: "Chapter 3 · 8 min" },
            ]}
          />
        </ReadingColumn>
      </Row>
      <PocketMagazineExample />
    </>
  )
}

export { ReaderDemo }

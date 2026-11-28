"use client"

import * as React from "react"

import { Banner, BannerAction, BannerText } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"

import { Row } from "./row"

function BannerDemo() {
  const [shown, setShown] = React.useState(true)
  // Dismissing removes the banner and its button, so focus moves to the
  // button that brings it back; showing it again moves focus to its action.
  const again = React.useRef<HTMLButtonElement>(null)
  const action = React.useRef<HTMLButtonElement>(null)
  const changed = React.useRef(false)
  React.useEffect(() => {
    if (!changed.current) return
    ;(shown ? action : again).current?.focus()
  }, [shown])
  const toggle = (next: boolean) => {
    changed.current = true
    setShown(next)
  }
  return (
    <div className="flex w-2xl max-w-full flex-col gap-8">
      <Row label="Info, with an action">
        <Banner tone="info">
          <BannerText>
            <strong>Maré 2.4</strong> is in review. The tag is due Fri 4 Dec.
          </BannerText>
          <BannerAction>Open release</BannerAction>
        </Banner>
      </Row>
      <Row label="Warning, with an action, dismissible">
        {shown ? (
          <Banner tone="warning" onDismiss={() => toggle(false)}>
            <BannerText>Swell over 3 m in Nazaré on Sat 5 Dec. Lessons there may go on hold.</BannerText>
            <BannerAction ref={action}>View lessons</BannerAction>
          </Banner>
        ) : (
          <Button ref={again} variant="outline" onClick={() => toggle(true)}>
            Show the banner again
          </Button>
        )}
      </Row>
      <Row label="Text only">
        <Banner tone="info">
          <BannerText>Tide times now show in Lisbon time on every lesson.</BannerText>
        </Banner>
      </Row>
    </div>
  )
}

export { BannerDemo }

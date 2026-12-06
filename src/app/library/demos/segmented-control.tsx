"use client"

import { ListViewIcon } from "@/components/icons"
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "@/components/site-icons"
import { GridViewIcon } from "@/components/icons"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { Row } from "./row"

function SegmentedControlDemo() {
  return (
    <>
      <Row label="Text">
        <SegmentedControl aria-label="Lesson" defaultValue="beginner">
          <SegmentedControlItem value="beginner">Beginner</SegmentedControlItem>
          <SegmentedControlItem value="improver">Improver</SegmentedControlItem>
          <SegmentedControlItem value="private">Private</SegmentedControlItem>
        </SegmentedControl>
      </Row>
      <Row label="Icon and text">
        <SegmentedControl aria-label="Layout" defaultValue="list">
          <SegmentedControlItem value="list">
            <ListViewIcon data-icon="inline-start" />
            List
          </SegmentedControlItem>
          <SegmentedControlItem value="grid">
            <GridViewIcon data-icon="inline-start" />
            Grid
          </SegmentedControlItem>
        </SegmentedControl>
      </Row>
      <Row label="Icon only">
        <SegmentedControl aria-label="Text alignment" defaultValue="left">
          <SegmentedControlItem value="left" aria-label="Align left">
            <AlignLeftIcon />
          </SegmentedControlItem>
          <SegmentedControlItem value="center" aria-label="Align centre">
            <AlignCenterIcon />
          </SegmentedControlItem>
          <SegmentedControlItem value="right" aria-label="Align right">
            <AlignRightIcon />
          </SegmentedControlItem>
        </SegmentedControl>
      </Row>
      <Row label="Full width">
        <div className="w-96">
          <SegmentedControl aria-label="Period" defaultValue="month" fullWidth>
            <SegmentedControlItem value="week">Week</SegmentedControlItem>
            <SegmentedControlItem value="month">Month</SegmentedControlItem>
            <SegmentedControlItem value="year">Year</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </Row>
      <Row label="Small">
        <SegmentedControl aria-label="Section" size="sm" defaultValue="payouts">
          <SegmentedControlItem value="bookings">Bookings</SegmentedControlItem>
          <SegmentedControlItem value="schools">Schools</SegmentedControlItem>
          <SegmentedControlItem value="payouts">Payouts</SegmentedControlItem>
        </SegmentedControl>
        <SegmentedControl aria-label="Layout, small" size="sm" defaultValue="grid">
          <SegmentedControlItem value="list" aria-label="List">
            <ListViewIcon />
          </SegmentedControlItem>
          <SegmentedControlItem value="grid" aria-label="Grid">
            <GridViewIcon />
          </SegmentedControlItem>
        </SegmentedControl>
      </Row>
      <Row label="Disabled">
        <SegmentedControl aria-label="Lesson, disabled" defaultValue="improver" disabled>
          <SegmentedControlItem value="beginner">Beginner</SegmentedControlItem>
          <SegmentedControlItem value="improver">Improver</SegmentedControlItem>
          <SegmentedControlItem value="private">Private</SegmentedControlItem>
        </SegmentedControl>
      </Row>
    </>
  )
}

export { SegmentedControlDemo }

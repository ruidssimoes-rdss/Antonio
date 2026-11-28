"use client"

import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, GridViewIcon, ListViewIcon } from "@/components/icons"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { Row } from "./row"

function SegmentedControlDemo() {
  return (
    <>
      <Row label="Text">
        <SegmentedControl aria-label="Theme" defaultValue="day">
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="night">Night</SegmentedControlItem>
          <SegmentedControlItem value="system">System</SegmentedControlItem>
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
        <SegmentedControl aria-label="Section" size="sm" defaultValue="library">
          <SegmentedControlItem value="overview">Overview</SegmentedControlItem>
          <SegmentedControlItem value="foundations">Foundations</SegmentedControlItem>
          <SegmentedControlItem value="library">Library</SegmentedControlItem>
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
        <SegmentedControl aria-label="Theme, disabled" defaultValue="night" disabled>
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="night">Night</SegmentedControlItem>
          <SegmentedControlItem value="system">System</SegmentedControlItem>
        </SegmentedControl>
      </Row>
    </>
  )
}

export { SegmentedControlDemo }

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { StatusDot } from "@/components/ui/status-dot"
import {
  Timeline,
  TimelineContent,
  TimelineGroup,
  TimelineItem,
  TimelineMark,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

import { DayPlannerExample } from "./relatives"
import { Row } from "./row"

function Person({ initials }: { initials: string }) {
  return (
    <TimelineMark>
      <Avatar size="sm">
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
    </TimelineMark>
  )
}

function TimelineDemo() {
  return (
    <>
      <Row label="Default">
        <Timeline className="w-112 max-w-full">
          <TimelineGroup label="Today">
            <TimelineItem>
              <Person initials="TA" />
              <TimelineContent>
                <TimelineTitle>
                  <strong>Tomás Amaro</strong> booked a Beginner lesson in Ericeira
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-28T16:40">16:40</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMark>
                <StatusDot tone="success" />
              </TimelineMark>
              <TimelineContent>
                <TimelineTitle>
                  <strong>Booking MR-4820</strong> moved from Pending to Confirmed
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-28T15:05">15:05</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMark>
                <StatusDot tone="warning" />
              </TimelineMark>
              <TimelineContent>
                <TimelineTitle>
                  <strong>Peniche</strong> lessons moved to a weather hold
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-28T11:30">11:30</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <Person initials="IC" />
              <TimelineContent>
                <TimelineTitle>
                  <strong>Inês Carvalho</strong> commented on the booking screen
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-28T09:12">09:12</TimelineTime>
              </TimelineContent>
            </TimelineItem>
          </TimelineGroup>
          <TimelineGroup label="Yesterday">
            <TimelineItem>
              <TimelineMark>
                <StatusDot tone="destructive" />
              </TimelineMark>
              <TimelineContent>
                <TimelineTitle>
                  <strong>Payout 212</strong> to Sagres failed at the bank
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-27T18:02">18:02</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineMark>
                <StatusDot tone="info" />
              </TimelineMark>
              <TimelineContent>
                <TimelineTitle>
                  <strong>Maré 2.4</strong> scheduled for Fri 4 Dec
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-27T14:45">14:45</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <Person initials="BL" />
              <TimelineContent>
                <TimelineTitle>
                  <strong>Beatriz Lopes</strong> added Sagres to the schools
                </TimelineTitle>
                <TimelineTime dateTime="2026-11-27T10:20">10:20</TimelineTime>
              </TimelineContent>
            </TimelineItem>
          </TimelineGroup>
        </Timeline>
      </Row>
      <DayPlannerExample />
    </>
  )
}

export { TimelineDemo }

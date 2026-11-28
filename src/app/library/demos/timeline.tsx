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
    <Timeline className="w-[28rem] max-w-full">
      <TimelineGroup label="Today">
        <TimelineItem>
          <Person initials="TA" />
          <TimelineContent>
            <TimelineTitle>
              <strong>Tomás Amaro</strong> added Diff to the Library
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-27T16:40">16:40</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineMark>
            <StatusDot tone="success" />
          </TimelineMark>
          <TimelineContent>
            <TimelineTitle>
              <strong>Card</strong> moved from In review to Built
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-27T15:05">15:05</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineMark>
            <StatusDot tone="warning" />
          </TimelineMark>
          <TimelineContent>
            <TimelineTitle>
              <strong>Lightbox</strong> moved from Draft to In review
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-27T11:30">11:30</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <Person initials="ID" />
          <TimelineContent>
            <TimelineTitle>
              <strong>Inês Duarte</strong> commented on Tree View
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-27T09:12">09:12</TimelineTime>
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
              <strong>Build 212</strong> failed on Night contrast
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-26T18:02">18:02</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineMark>
            <StatusDot tone="info" />
          </TimelineMark>
          <TimelineContent>
            <TimelineTitle>
              <strong>Release 1.0</strong> scheduled for Fri 4 Dec
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-26T14:45">14:45</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <Person initials="TA" />
          <TimelineContent>
            <TimelineTitle>
              <strong>Tomás Amaro</strong> renamed Stat to Stat Card
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-26T10:20">10:20</TimelineTime>
          </TimelineContent>
        </TimelineItem>
      </TimelineGroup>
    </Timeline>
  )
}

export { TimelineDemo }

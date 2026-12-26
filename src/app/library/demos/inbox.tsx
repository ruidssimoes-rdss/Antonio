"use client"

import * as React from "react"

import { ArchiveIcon } from "@/components/icons"
import { Face } from "@/components/faces"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Inbox, InboxGroup, InboxItem, InboxMessage, InboxText } from "@/components/ui/inbox"
import { PromptBox } from "@/components/ui/prompt-box"

import { Row } from "./row"

const mails = [
  { id: "leonor", group: "Needs you", from: "Leonor Santos", subject: "Friday doesn't work for me", preview: "Is there anything on Saturday?", time: "09:42", unread: true, body: "Thanks for telling me about the wind. I'm at work all Friday.\n\nIs there anything on Saturday?" },
  { id: "duarte", group: "Needs you", from: "Duarte Pereira", subject: "Paying for Tuesday", preview: "Can I do it at the beach?", time: "09:15", unread: true, body: "My card was refused again. Can I pay at the beach next time I'm there?" },
  { id: "miguel", group: "Just so you know", from: "Miguel Costa", subject: "Boards are back from repair", preview: "All four, number 14 is like new.", time: "Tue", unread: false, body: "All four boards are back from repair and in the rack at Peniche. Number 14 is like new." },
]

function InboxDemo() {
  const [openId, setOpenId] = React.useState("leonor")
  const [reading, setReading] = React.useState(false)
  const [archived, setArchived] = React.useState<string[]>([])
  const open = mails.find(({ id }) => id === openId) ?? mails[0]
  return (
    <Row label="Sorted by what each asks">
      <div className="h-120 w-224 max-w-full overflow-hidden rounded-lg border bg-background">
        <Inbox
          open={reading}
          onBack={() => setReading(false)}
          list={["Needs you", "Just so you know"].map((group) => (
            <InboxGroup key={group} label={group}>
              {mails
                .filter((mail) => mail.group === group)
                .map((mail) => (
                  <InboxItem
                    key={mail.id}
                    media={
                      <Avatar>
                        <Face name={mail.from} />
                      </Avatar>
                    }
                    done={archived.includes(mail.id) && "Archived"}
                    onUndo={() => setArchived(archived.filter((id) => id !== mail.id))}
                    from={mail.from}
                    time={mail.time}
                    subject={mail.subject}
                    preview={mail.preview}
                    unread={mail.unread && mail.id !== openId}
                    current={mail.id === openId}
                    onClick={() => {
                      setOpenId(mail.id)
                      setReading(true)
                    }}
                  />
                ))}
            </InboxGroup>
          ))}
          tools={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Archive"
              onClick={() => {
                setArchived([...archived, open.id])
                setOpenId(mails.find(({ id }) => id !== open.id && !archived.includes(id))?.id ?? open.id)
                setReading(false)
              }}
            >
              <ArchiveIcon />
            </Button>
          }
        >
          <InboxMessage subject={open.subject} from={open.from} time={open.time}>
            <InboxText>{open.body}</InboxText>
            <PromptBox placeholder="Reply" aria-label={`Reply to ${open.from}`} onSend={() => {}} />
          </InboxMessage>
        </Inbox>
      </div>
    </Row>
  )
}

export { InboxDemo }

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

import { Row } from "./row"

const messages = [
  { id: "1", role: "user", text: "Which pieces are left for Release 1.0?" },
  { id: "2", role: "assistant", text: "Card, Menubar and Message Scroller still need a Night mode check." },
  { id: "3", role: "user", text: "And the tag date?" },
  { id: "4", role: "assistant", text: "Fri 4 Dec. Foundations is already done." },
  { id: "5", role: "user", text: "What does neutral/control-hover use in Day mode?" },
  { id: "6", role: "assistant", text: "#E1E1E1. Button and Menubar both read it on hover." },
  { id: "7", role: "user", text: "Good. Put Message Scroller in the Library today." },
  { id: "8", role: "assistant", text: "Added. It has its own page next to Message." },
] as const

function MessageScrollerDemo() {
  return (
    <>
      <Row label="Chat">
        <Card className="h-80 w-full max-w-md">
          <CardHeader>
            <CardTitle>Tomás Amaro</CardTitle>
            <CardDescription>Release 1.0 check</CardDescription>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 p-0">
            <MessageScrollerProvider>
              <MessageScroller>
                <MessageScrollerViewport>
                  <MessageScrollerContent className="px-4 pt-4">
                    {messages.map((message) => (
                      <MessageScrollerItem
                        key={message.id}
                        messageId={message.id}
                        scrollAnchor={message.role === "user"}
                      >
                        <Message align={message.role === "user" ? "end" : "start"}>
                          <MessageContent>
                            <Bubble variant={message.role === "user" ? "default" : "muted"}>
                              <BubbleContent>{message.text}</BubbleContent>
                            </Bubble>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    ))}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton />
              </MessageScroller>
            </MessageScrollerProvider>
          </CardContent>
        </Card>
      </Row>
    </>
  )
}

export { MessageScrollerDemo }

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
  { id: "1", role: "user", text: "Is the Baleal lesson still on for Sun 29 Nov?" },
  { id: "2", role: "assistant", text: "It is on a weather hold. The school checks the swell at 07:00." },
  { id: "3", role: "user", text: "And if it is called off?" },
  { id: "4", role: "assistant", text: "It moves to Sat 5 Dec, or €45.00 goes back to the card." },
  { id: "5", role: "user", text: "What time is low tide at Baleal on Sat 5 Dec?" },
  { id: "6", role: "assistant", text: "11:42. The Beginner lesson starts at 10:30, so it fits." },
  { id: "7", role: "user", text: "Good. Move the booking to Sat 5 Dec, then." },
  { id: "8", role: "assistant", text: "Done. The new date shows in the Maré app now." },
] as const

function MessageScrollerDemo() {
  return (
    <>
      <Row label="Chat">
        <Card className="h-80 w-full max-w-md">
          <CardHeader>
            <CardTitle>Tomás Amaro</CardTitle>
            <CardDescription>Booking MR-2048, Peniche</CardDescription>
          </CardHeader>
          <CardContent className="-mx-(--card-spacing) min-h-0 flex-1">
            <MessageScrollerProvider>
              <MessageScroller>
                <MessageScrollerViewport>
                  <MessageScrollerContent className="px-(--card-spacing) pt-4">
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

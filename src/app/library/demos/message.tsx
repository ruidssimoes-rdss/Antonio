import { CopyIcon, RefreshCcwIcon } from "@/components/icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"

import { Row } from "./row"

function MessageDemo() {
  return (
    <>
      <Row label="Default">
        <div className="flex w-full max-w-md flex-col gap-6">
          <Message align="end">
            <MessageContent>
              <Bubble>
                <BubbleContent>What time is the Ericeira lesson on Sun 29 Nov?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>09:00 at Praia do Sul. Boards and wetsuits are included.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </div>
      </Row>
      <Row label="Avatar and group">
        <div className="flex w-full max-w-md flex-col gap-6">
          <Message align="end">
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>TA</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble>
                <BubbleContent>Is there a Private lesson free at Carcavelos?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <MessageGroup>
            <Message>
              <MessageAvatar />
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>Yes, Sat 5 Dec at 10:00 with Miguel Costa.</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message>
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>The price is €65.00, boards included.</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          </MessageGroup>
        </div>
      </Row>
      <Row label="Header and footer">
        <div className="flex w-full max-w-md flex-col gap-6">
          <Message align="end">
            <MessageContent>
              <MessageHeader>Tomás Amaro</MessageHeader>
              <Bubble>
                <BubbleContent>Move the Peniche booking to Sat 5 Dec.</BubbleContent>
              </Bubble>
              <MessageFooter>Delivered</MessageFooter>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <MessageHeader>Assistant</MessageHeader>
              <Bubble variant="ghost">
                <BubbleContent>Done. The Peniche lesson is now Sat 5 Dec at 10:30.</BubbleContent>
              </Bubble>
              <MessageFooter>
                <Button variant="ghost" size="icon-sm" aria-label="Copy">
                  <CopyIcon />
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label="Retry">
                  <RefreshCcwIcon />
                </Button>
              </MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </Row>
      <Row label="Avatar at the top" id="avatar-top">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <Message>
            <MessageAvatar align="top">
              <Avatar>
                <AvatarFallback>IC</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Inês Carvalho, 09:12</MessageHeader>
              <Bubble variant="ghost">
                <BubbleContent>
                  Marta asked for the inside group. Can she stay near the channel for the first hour?
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </div>
      </Row>
      <Row label="Error">
        <div className="flex w-full max-w-md flex-col gap-6">
          <Message>
            <MessageContent>
              <Bubble variant="destructive">
                <BubbleContent>Could not load the booking list. Try again.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </div>
      </Row>
    </>
  )
}

export { MessageDemo }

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
                <BubbleContent>What is neutral/control-hover set to?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <Bubble variant="muted">
                <BubbleContent>#E1E1E1 in Day mode. Night mode uses its own value.</BubbleContent>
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
                <BubbleContent>Is Card ready for Release 1.0?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <MessageGroup>
            <Message>
              <MessageAvatar />
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>Yes, in both Day and Night modes.</BubbleContent>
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
                  <BubbleContent>The tag is due Fri 4 Dec.</BubbleContent>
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
                <BubbleContent>Add Foundations to the Library sidebar.</BubbleContent>
              </Bubble>
              <MessageFooter>Delivered</MessageFooter>
            </MessageContent>
          </Message>
          <Message>
            <MessageContent>
              <MessageHeader>Assistant</MessageHeader>
              <Bubble variant="ghost">
                <BubbleContent>Done. Foundations now sits above the 63 pieces.</BubbleContent>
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
      <Row label="Error">
        <div className="flex w-full max-w-md flex-col gap-6">
          <Message>
            <MessageContent>
              <Bubble variant="destructive">
                <BubbleContent>Could not load the token list. Try again.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </div>
      </Row>
    </>
  )
}

export { MessageDemo }

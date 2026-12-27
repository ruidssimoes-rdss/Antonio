import { Prose } from "@/components/ui/prose"
import { Message, MessageContent } from "@/components/ui/message"

import { Row, demoColumns } from "./row"
import { RisingLinesExample } from "./relatives"

// An assistant's answer about Maré's weekend, as Markdown renders it.
function Answer() {
  return (
    <Prose>
      <h2>Saturday at Ribeira d&apos;Ilhas</h2>
      <p>
        Swell drops to <strong>1.2 m</strong> by the afternoon, so the improver group moves to the morning slot. Three
        bookings need a new time; I have drafted the messages in <a href="#">Outbox</a>.
      </p>
      <ul>
        <li>10:30 improver group, 6 of 8 places</li>
        <li>
          15:00 beginners, moved from <code>slot_7f3a92</code>
        </li>
        <li>Board hire stays open all day</li>
      </ul>
      <blockquote>Wind turns onshore after 16:00. Keep the last lesson short.</blockquote>
    </Prose>
  )
}

function ProseDemo() {
  return (
    <>
      <div className={demoColumns.lg}>
        <Row label="An answer in a message">
          <Message>
            <MessageContent>
              <Answer />
            </MessageContent>
          </Message>
        </Row>
        <Row label="A doc page, every element">
          <Prose>
            <h1>Weather holds</h1>
            <p>
              When the forecast closes a beach, Maré holds the lesson rather than cancelling it. The student keeps the
              place and the money stays on the booking.
            </p>
            <h2>How a hold works</h2>
            <ol>
              <li>The instructor marks the slot as held, before 07:00 on the day.</li>
              <li>
                Every student gets a message with two new times.
                <ul>
                  <li>They pick one in the app.</li>
                  <li>No answer in 48 hours keeps the credit.</li>
                </ul>
              </li>
              <li>The slot moves to the new time and the payout follows it.</li>
            </ol>
            <h3>Fees</h3>
            <table>
              <thead>
                <tr>
                  <th>Lesson</th>
                  <th>Held</th>
                  <th>Cancelled</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Group, 2 hours</td>
                  <td>€0</td>
                  <td>€15</td>
                </tr>
                <tr>
                  <td>Private, 1 hour</td>
                  <td>€0</td>
                  <td>€25</td>
                </tr>
              </tbody>
            </table>
            <h4>For the app</h4>
            <pre>
              <code>{`await holds.create({ slot: "slot_7f3a92", until: "2026-12-12" })`}</code>
            </pre>
            <hr />
            <p>
              Press <kbd>H</kbd> on a slot to hold it. Questions go to <a href="#">the ops channel</a>.
            </p>
          </Prose>
        </Row>
        <Row label="Small, for a comment">
          <Prose size="sm" className="max-w-sm">
            <p>
              Moved the <strong>15:00</strong> to Sunday. Ana is fine with it, Rita still has to confirm.
            </p>
            <ul>
              <li>Refund only if Sunday fails too</li>
              <li>
                See <code>hold_21c</code>
              </li>
            </ul>
          </Prose>
        </Row>
      </div>
      <RisingLinesExample />
    </>
  )
}

export { ProseDemo }

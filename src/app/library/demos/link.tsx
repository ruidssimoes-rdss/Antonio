import { Link } from "@/components/ui/link"

import { Row } from "./row"

function LinkDemo() {
  return (
    <div className="flex w-lg max-w-full flex-col gap-8">
      <Row label="Inline, in running text">
        <p className="text-sm leading-5 text-muted-foreground">
          Every lesson follows the <Link href="#">weather policy</Link>, so a hold at one beach reaches every{" "}
          <Link href="#">booked student</Link> at once.
        </p>
      </Row>
      <Row label="Standalone, with an arrow">
        <div className="flex flex-col gap-3 text-sm">
          <Link variant="standalone" href="#">
            Read the release notes
          </Link>
          <Link variant="standalone" href="#">
            See all 104 bookings
          </Link>
        </div>
      </Row>
      <Row label="Quiet, in a list of links">
        <ul className="flex flex-col gap-2 text-sm">
          <li>
            <Link variant="quiet" href="#">
              Beginner lessons
            </Link>
          </li>
          <li>
            <Link variant="quiet" href="#">
              Gift a lesson
            </Link>
          </li>
          <li>
            <Link variant="quiet" href="#">
              Instructors
            </Link>
          </li>
        </ul>
      </Row>
      <Row label="External: opens a new tab">
        <div className="flex flex-col gap-3 text-sm">
          <p className="leading-5 text-muted-foreground">
            Tide times come from{" "}
            <Link href="https://tides.mare.pt" external>
              tides.mare.pt
            </Link>
            , updated every hour.
          </p>
          <Link variant="standalone" href="https://status.mare.pt" external>
            Maré status page
          </Link>
        </div>
      </Row>
    </div>
  )
}

export { LinkDemo }

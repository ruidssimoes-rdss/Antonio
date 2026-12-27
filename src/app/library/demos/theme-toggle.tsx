import { ThemeToggle } from "@/components/ui/theme-toggle"

import { DuskToggleExample } from "./relatives"
import { Row } from "./row"

const lessons = [
  { name: "Ericeira, Beginner", time: "09:00", status: "Confirmed" },
  { name: "Baleal, Improver", time: "11:30", status: "Confirmed" },
  { name: "Carcavelos, Private", time: "15:00", status: "Pending" },
]

// The switch where an app places it, at the end of the top strip over a
// small page, so a press shows the whole page turn; then on its own.
function ThemeToggleDemo() {
  return (
    <>
      <Row label="In an app's top strip">
        <div className="w-full max-w-md overflow-hidden rounded-xl border">
          <div className="flex h-11 items-center justify-between border-b px-3">
            <span className="text-sm font-medium">Bookings</span>
            <ThemeToggle />
          </div>
          <ul aria-label="Today's lessons" className="flex flex-col gap-0.5 p-1.5">
            {lessons.map((lesson) => (
              <li key={lesson.name} className="flex h-8 items-center gap-3 rounded-md px-2.5 text-sm">
                <span className="w-11 shrink-0 text-muted-foreground tabular-nums">{lesson.time}</span>
                <span className="min-w-0 flex-1 truncate">{lesson.name}</span>
                <span className="shrink-0 text-muted-foreground">{lesson.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </Row>
      <Row label="On its own">
        <ThemeToggle />
      </Row>
      <DuskToggleExample />
    </>
  )
}

export { ThemeToggleDemo }

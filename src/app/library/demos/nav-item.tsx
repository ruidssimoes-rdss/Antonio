import { cn } from "cn"

const navItems = ["Overview", "Foundations", "Library", "Releases", "Settings"]

// The same row as the Library sidebar: 28px tall, 10px sides, 13px text.
function NavItemDemo() {
  return (
    <nav aria-label="Sections" className="flex w-60 flex-col gap-0.5">
      {navItems.map((item) => {
        const current = item === "Overview"
        return (
          <a
            key={item}
            href="#"
            aria-current={current ? "page" : undefined}
            className={cn(
              "flex h-7 items-center rounded-md px-2.5 text-sm text-foreground hover:bg-muted",
              current && "bg-selected font-medium hover:bg-selected"
            )}
          >
            {item}
          </a>
        )
      })}
    </nav>
  )
}

export { NavItemDemo }

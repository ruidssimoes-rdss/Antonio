const navItems = ["Overview", "Foundations", "Library", "Releases", "Settings"]

function NavItemDemo() {
  return (
    <>
    <nav aria-label="Sections" className="flex w-60 flex-col gap-0.5">
      {navItems.map((item) =>
        item === "Overview" ? (
          <a
            key={item}
            href="#"
            aria-current="page"
            className="flex h-7 items-center rounded-md bg-muted px-2.5 font-medium"
          >
            {item}
          </a>
        ) : (
          <a
            key={item}
            href="#"
            className="flex h-7 items-center rounded-md px-2.5 hover:bg-accent"
          >
            {item}
          </a>
        )
      )}
    </nav>
    </>
  )
}

export { NavItemDemo }

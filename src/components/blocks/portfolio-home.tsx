import { Link } from "@/components/ui/link"
import { Orb } from "@/components/ui/orb"
import { ScreenStage } from "@/components/ui/screen-stage"
import { Text } from "@/components/ui/text"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// Portfolio home: one person's front page. A 440 column in the middle of the
// window: the Orb as their mark, name and role, a short bio and their links,
// then the work, one square Screen Stage per project, each a real screen
// cropped like a window. Hover a project for its name and the open button.
// The theme switch sits in the top end corner; nothing else is on the page.

type Project = {
  title: string
  href: string
  // The screen for Day and for Night, and what it shows.
  src: string
  srcDark?: string
  alt: string
  offset?: [number, number]
}

type Person = {
  name: string
  role: string
  // The first line, in the text colour, then the rest of the bio.
  lead: string
  bio: string
  links: { label: string; href: string }[]
}

const person: Person = {
  name: "António Ferreira",
  role: "Product and operations, Lisbon",
  lead: "Front desk manager turned tool builder.",
  bio: "I design the software small teams run on: booking flows, rotas and the quiet admin nobody sees.",
  links: [
    { label: "Email", href: "#" },
    { label: "Profile", href: "#" },
    { label: "CV", href: "#" },
  ],
}

const shots = "/blocks/portfolio"

const projects: Project[] = [
  { title: "Team overview", href: "#", src: `${shots}/overview-day.webp`, srcDark: `${shots}/overview-night.webp`, alt: "An overview page with four numbers, a bar chart and the latest projects." },
  { title: "Sign in", href: "#", src: `${shots}/sign-in-day.webp`, srcDark: `${shots}/sign-in-night.webp`, alt: "A sign in form beside the app's mark.", offset: [-118, -48] },
  { title: "Project list", href: "#", src: `${shots}/list-day.webp`, srcDark: `${shots}/list-night.webp`, alt: "A list of projects with their status, owner and date." },
  { title: "Project record", href: "#", src: `${shots}/detail-day.webp`, srcDark: `${shots}/detail-night.webp`, alt: "One project's page with its details and a side panel." },
]

function PortfolioHomeBlock({
  owner = person,
  work = projects,
}: {
  owner?: Person
  work?: Project[]
}) {
  return (
    <div className="relative min-h-svh">
      <div className="absolute top-4 right-6">
        <ThemeToggle />
      </div>
      <main className="mx-auto flex w-full max-w-122 flex-col gap-24 px-6 pt-24 pb-40 md:pt-64">
        <section className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <Orb tone="dusk" size={1.1} intensity={1.5} className="size-8" />
            <div className="flex flex-col">
              <Text variant="strong">{owner.name}</Text>
              <Text>{owner.role}</Text>
            </div>
          </div>
          <Text variant="reading">
            <Text inline variant="strong">{owner.lead}</Text> {owner.bio}
          </Text>
          <nav aria-label="Links" className="flex flex-wrap gap-6">
            {owner.links.map((l) => (
              <Text key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </Text>
            ))}
          </nav>
        </section>

        <section aria-label="Work" className="flex flex-col gap-16">
          {work.map((p) => (
            <ScreenStage key={p.title} href={p.href} title={p.title} src={p.src} srcDark={p.srcDark} alt={p.alt} offset={p.offset} />
          ))}
        </section>
      </main>
    </div>
  )
}

export { PortfolioHomeBlock }
export type { Person as PortfolioPerson, Project as PortfolioProject }

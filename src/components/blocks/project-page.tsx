import { ArrowLeftIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { ScreenStage, ScreenStageBar } from "@/components/ui/screen-stage"
import { Text } from "@/components/ui/text"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// Project page: one project, told short. The same 440 column as Portfolio
// home: the name, one line, then role, client and year. One wide Screen
// Stage (920) with the real screen, the story in two short parts, two
// close-ups of the same screen side by side, what changed in numbers, and
// the next project as a resting bar. Pictures get 96 around them; the two
// parts of the story sit 48 apart, so they read as one.
// The back button and the theme switch sit in the top corners. The name
// starts 128 down on a wide screen, so the screen shows in the first view.

const shots = "/blocks/portfolio"
const screen = { src: `${shots}/overview-day.webp`, srcDark: `${shots}/overview-night.webp` }

const facts = [
  { term: "Role", details: "Product and operations" },
  { term: "For", details: "A team of 26" },
  { term: "Year", details: "2025", mono: true },
]

const story = [
  {
    heading: "The problem",
    body: ["Every morning started with the same questions: what moved, what stalled, who is waiting on whom. The answers lived in three spreadsheets and a weekly email."],
  },
  {
    heading: "What I did",
    body: [
      "I sat with the team for a week and wrote down every question asked before ten. Then I designed one page that answers them before anyone asks.",
      "Four numbers, the work done per day and the latest projects sit on one page, and it updates as people finish things.",
    ],
  },
]

const results = [
  { term: "Status questions a day", details: "−31%" },
  { term: "Time to find a project", details: "40 s, was 4 min" },
  { term: "Spreadsheets retired", details: "3" },
]

function Prose({ heading, body }: { heading: string; body: string[] }) {
  return (
    <section className="flex flex-col gap-2">
      <Text variant="strong">{heading}</Text>
      {body.map((p) => (
        <Text key={p.slice(0, 24)} variant="reading">
          {p}
        </Text>
      ))}
    </section>
  )
}

function ProjectPageBlock() {
  return (
    <div className="relative min-h-svh">
      <div className="absolute top-4 left-6">
        <Button variant="ghost" size="icon" asChild aria-label="Back to work">
          <a href="#">
            <ArrowLeftIcon />
          </a>
        </Button>
      </div>
      <div className="absolute top-4 right-6">
        <ThemeToggle />
      </div>

      <main className="mx-auto flex w-full max-w-242 flex-col items-center gap-24 px-6 pt-24 pb-40 md:pt-32">
        <header className="flex w-full max-w-110 flex-col gap-10">
          <div className="flex flex-col">
            <Text variant="strong" role="heading" aria-level={1}>
              Team overview
            </Text>
            <Text>The page a team of 26 opens every morning.</Text>
          </div>
          <DescriptionList className="flex flex-row flex-wrap gap-10">
            {facts.map((f) => (
              <DescriptionItem key={f.term} className="gap-0">
                <DescriptionTerm>
                  <Text inline variant="quiet">{f.term}</Text>
                </DescriptionTerm>
                <DescriptionDetails>
                  <Text inline mono={f.mono}>{f.details}</Text>
                </DescriptionDetails>
              </DescriptionItem>
            ))}
          </DescriptionList>
        </header>

        <ScreenStage shape="wide" scale={0.75} offset={[40, 40]} {...screen} alt="The overview page: four numbers, work done per day and the latest projects." />

        <div className="flex w-full max-w-110 flex-col gap-12">
          {story.map((s) => (
            <Prose key={s.heading} {...s} />
          ))}
        </div>

        <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2">
          <ScreenStage {...screen} scale={1.2} offset={[-306, -135]} alt="Close up of the four numbers." />
          <ScreenStage {...screen} scale={1.2} offset={[-306, -617]} alt="Close up of the latest projects table." />
        </div>

        <section className="flex w-full max-w-110 flex-col gap-2">
          <Text variant="strong">What changed</Text>
          <DescriptionList layout="half">
            {results.map((r) => (
              <DescriptionItem key={r.term}>
                <DescriptionTerm>{r.term}</DescriptionTerm>
                <DescriptionDetails numeric className="justify-end">
                  <Text inline mono>{r.details}</Text>
                </DescriptionDetails>
              </DescriptionItem>
            ))}
          </DescriptionList>
        </section>

        <nav aria-label="Next project" className="flex w-full max-w-110 flex-col gap-3">
          <Text variant="quiet">Next</Text>
          <ScreenStageBar href="#" title="Sign in" />
        </nav>
      </main>
    </div>
  )
}

export { ProjectPageBlock }

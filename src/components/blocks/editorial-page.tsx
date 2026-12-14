"use client"

import { useState, type ReactNode } from "react"

import { ArrowRightIcon, ArrowUpRightIcon, MenuIcon } from "@/components/icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { BrandSphere } from "@/components/ui/brand-sphere"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Link } from "@/components/ui/link"
import { MediaSlot } from "@/components/ui/media-slot"
import { PageHeaderTitle } from "@/components/ui/page-header"
import { PeekCard, PeekCardDescription, PeekCardIntro, PeekCardPanel, PeekCardTitle } from "@/components/ui/peek-card"
import { ScreenStage } from "@/components/ui/screen-stage"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Separator } from "@/components/ui/separator"
import { SiteColumn } from "@/components/ui/site-column"
import { Text } from "@/components/ui/text"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// Editorial page: a whole one-page site for a small business that takes
// orders by message: a studio, a maker, a small shop. One Site Column, 440
// wide, on the grammar of the portfolio: the logo and name, then FAQ and the
// one contact action on a tray (Button Group look "tray") and the theme switch; a hero (media, display heading, a line, two
// buttons and a reassurance line); a photo with its caption; the story; a
// two-up gallery; how ordering works, a Peek Card that breaks out to 680;
// an invitation tile; questions; and a one-line footer over a still
// halftone band. Headings are two-tone: the claim in the text colour, the
// rest muted. Every picture is a Media Slot, empty until the owner fills it,
// and every line describes what goes there. One data object feeds it all;
// brand is the owner's colour, carried by the spheres. Nothing moves on load.
//
// The same column also makes a small product site of more than one page
// (states "Product home" and "How it works"). Give pages and the header's
// tray holds those links before the one action, with a menu on a phone; give
// wordmark and it stands in for the mark and name, in the header and the
// footer. The home page: the hero; a screen of the product (Screen Stage,
// Day and Night); features as a two-up gallery of screen close-ups with
// captions; plans as one Peek Card that switches between them, the plan on
// the left and what is in it on the right; the invitation tile; questions.
// The How it works page: a display heading, a numbered list of the steps,
// then each step with its label, heading, words and screen. Every screen is
// an empty window until the owner adds one.

type Heading = { claim: string; rest: string }
type PageLink = { label: string; href: string }

type EditorialSite = {
  name: string
  brand: string
  logo?: ReactNode
  // A logo with the name drawn in: shown alone in place of the mark and
  // the name, in the header and the footer.
  wordmark?: ReactNode
  // The site's other pages. Given, the header's tray holds them (FAQ moves
  // to the footer's links); left out, it holds FAQ.
  pages?: PageLink[]
  // The header's own action when it differs from contact, such as Sign in
  // on a product site (contact then starts people off in the hero).
  account?: PageLink
  // The one contact action, used in the header, the hero and the tile.
  contact: { label: string; href: string }
  hero: {
    media?: { kind?: "image" | "video" | "cutout"; src?: string; alt: string }
    // The display heading: the claim, then the quiet rest, with one word in
    // italic inside it.
    claim: string
    rest: [string, string, string]
    line: string
    second: { label: string; href: string }
    reassurance: string
  }
  photo: { src?: string; alt: string; caption: string }
  story: { heading: Heading; paragraphs: string[] }
  gallery: { heading: Heading; items: { name: string; detail: string; src?: string; alt: string }[] }
  how: {
    heading: Heading
    title: string
    line: string
    panel: string
    message: string
    replyNote: string
    reply: string
  }
  invitation: { label: string; heading: Heading; line: string; src?: string }
  questions: { heading: Heading; items: { question: string; answer: string }[] }
  footer: { line: string; links: { label: string; href: string }[]; address: string }
}

const site: EditorialSite = {
  name: "Brand name",
  brand: "#3d6b45",
  contact: { label: "Get in touch", href: "#contact" },
  hero: {
    media: { alt: "A picture, a short film or a cutout of what you make." },
    claim: "Say what you make in a few words.",
    rest: ["Then ", "who", " it is for."],
    line: "One or two sentences on how you work, where you are and what makes it yours. Short enough to read at a glance.",
    second: { label: "See the work", href: "#work" },
    reassurance: "A short reassurance line: where you are, or how fast you reply.",
  },
  photo: { alt: "A photo of the place, the people or the work in progress.", caption: "A caption for the photo: what it shows, where or when." },
  story: {
    heading: { claim: "A heading for your story.", rest: "One more line in the quiet colour." },
    paragraphs: [
      "Two or three short paragraphs about the business: how it started, who is behind it and what people can expect.",
      "Write the way you talk to customers. Short sentences, plain words, one idea per paragraph.",
    ],
  },
  gallery: {
    heading: { claim: "A heading for your work.", rest: "A line on what people are looking at." },
    items: [
      { name: "Item name", detail: "One detail", alt: "A piece of work." },
      { name: "Item name", detail: "One detail", alt: "A piece of work." },
      { name: "Item name", detail: "One detail", alt: "A piece of work." },
      { name: "Item name", detail: "One detail", alt: "A piece of work." },
    ],
  },
  how: {
    heading: { claim: "How it works.", rest: "One line on how people order from you." },
    title: "Order by message",
    line: "Say how ordering works in a line or two: who to message, what to send and when to expect a reply.",
    panel: "A new order",
    message: "A first message from a customer, saying what they would like.",
    replyNote: "Replies within a day",
    reply: "Your reply: the price, what happens next and when it will be ready.",
  },
  invitation: {
    label: "Short label",
    heading: { claim: "An invitation to get in touch.", rest: "Why now is a good time." },
    line: "One line on what happens next.",
  },
  questions: {
    heading: { claim: "Questions.", rest: "Anything else, just get in touch." },
    items: [
      { question: "What does it cost?", answer: "Give a starting price or a range, and what it includes." },
      { question: "Where are you based?", answer: "Say where people find you, and whether you send or deliver." },
      { question: "How long does it take?", answer: "Give the usual wait, and what makes it longer or shorter." },
      { question: "Can I change my order?", answer: "Say until when, and how to ask." },
    ],
  },
  footer: {
    line: "A short line about the business.",
    links: [
      { label: "Message", href: "#" },
      { label: "Email", href: "#" },
      { label: "Call", href: "#" },
      { label: "Social", href: "#" },
    ],
    address: "Street and number, town. Opening days.",
  },
}

// A small product site of more than one page: the home page and How it
// works. It shares the header, hero, invitation, questions and footer with
// the one-page site; screens are Screen Stages, empty until added.
type Screen = { src?: string; srcDark?: string; alt: string }

type EditorialProduct = SiteChrome & {
  pages: PageLink[]
  hero: EditorialSite["hero"]
  screen: Screen & { heading: Heading; line: string; more: PageLink }
  // offset pans each close-up to its feature, as on Screen Stage.
  features: { heading: Heading; items: (Screen & { name: string; line: string; offset?: [number, number] })[] }
  plans: {
    heading: Heading
    // The title over what is in a plan, on the card's right.
    panel: string
    items: { label: string; title: string; line: string; points: string[]; action: PageLink }[]
  }
  invitation: EditorialSite["invitation"]
  questions: EditorialSite["questions"]
  footer: EditorialSite["footer"]
  how: {
    heading: Heading
    line: string
    steps: (Screen & { name: string; summary: string; heading: Heading; line: string })[]
  }
}

const product: EditorialProduct = {
  name: "Brand name",
  brand: "#3d6b45",
  // A stand-in wordmark: swap in the logo file.
  wordmark: (
    <svg viewBox="0 0 104 20" role="img" aria-label="Brand name" className="h-5 w-auto">
      <rect x="0" y="2" width="16" height="16" rx="4" fill="currentColor" />
      <text x="22" y="15" fontSize="15" fontWeight="500" letterSpacing="-0.5" fill="currentColor">brandname</text>
    </svg>
  ),
  contact: { label: "Get started", href: "#start" },
  account: { label: "Sign in", href: "#sign-in" },
  pages: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Plans", href: "#plans" },
  ],
  hero: {
    media: { alt: "A picture, a short film or a screen of the product." },
    claim: "Say what the product does in a few words.",
    rest: ["Then ", "who", " it is for."],
    line: "One or two sentences on how it works and what makes it yours. Short enough to read at a glance.",
    second: { label: "See how it works", href: "#how-it-works" },
    reassurance: "A short reassurance line: free to try, or no card needed.",
  },
  screen: {
    alt: "A screen of the product.",
    heading: { claim: "Show the product.", rest: "One line on what this screen is for." },
    line: "Two sentences on what people do here and what they get from it.",
    more: { label: "See how it works", href: "#how-it-works" },
  },
  features: {
    heading: { claim: "What you get.", rest: "Four things, one line each." },
    items: [
      { name: "Feature name", line: "One line on what it does and why it matters.", alt: "A close-up of this feature.", offset: [-40, -60] },
      { name: "Feature name", line: "One line on what it does and why it matters.", alt: "A close-up of this feature.", offset: [-300, -40] },
      { name: "Feature name", line: "One line on what it does and why it matters.", alt: "A close-up of this feature.", offset: [-60, -340] },
      { name: "Feature name", line: "One line on what it does and why it matters.", alt: "A close-up of this feature.", offset: [-420, -360] },
    ],
  },
  plans: {
    heading: { claim: "Plans.", rest: "Start with the first, move on when you are ready." },
    panel: "What is in it",
    items: [
      { label: "Plan one", title: "Name of the first plan", line: "Who it is for and what it gives them, in a sentence.", points: ["What is in it", "Another thing", "A third thing", "A fourth thing"], action: { label: "Start here", href: "#" } },
      { label: "Plan two", title: "Name of the second plan", line: "Who it is for and what it gives them, in a sentence.", points: ["What is in it", "Another thing", "A third thing"], action: { label: "Choose this plan", href: "#" } },
      { label: "Plan three", title: "Name of the third plan", line: "Who it is for and what it gives them, in a sentence.", points: ["What is in it", "Another thing", "A third thing"], action: { label: "Choose this plan", href: "#" } },
    ],
  },
  invitation: {
    label: "Short label",
    heading: { claim: "An invitation to start.", rest: "Why now is a good time." },
    line: "One line on what happens next.",
  },
  questions: {
    heading: { claim: "Questions.", rest: "Anything else, just get in touch." },
    items: [
      { question: "What does it cost?", answer: "Give the price, or say it is free and for how long." },
      { question: "Who is it for?", answer: "Say who gets the most out of it." },
      { question: "Do I need anything to start?", answer: "Say what people need, or that they need nothing." },
      { question: "How long does it take?", answer: "Give the usual time, and what makes it longer or shorter." },
    ],
  },
  footer: {
    line: "A short line about the product.",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Plans", href: "#plans" },
      { label: "FAQ", href: "#questions" },
      { label: "Sign in", href: "#sign-in" },
    ],
    address: "© Year Brand name. Privacy. Terms.",
  },
  how: {
    heading: { claim: "How it works.", rest: "The route people take, step by step." },
    line: "One or two sentences on the whole route, from the first step to the last.",
    steps: ["Start", "Learn", "Practise", "Check", "Finish"].map((name) => ({
      name,
      summary: "One line on this step",
      heading: { claim: "A heading for this step.", rest: "One line on what people do here." },
      line: "Two or three sentences on this part of the product: what people see, what they do and what happens next.",
      alt: "A screen of this step.",
    })),
  },
}

function TwoTone({ heading, id }: { heading: Heading; id?: string }) {
  return (
    <PageHeaderTitle level={2} size="heading" wrap id={id}>
      {heading.claim} <Text inline tone="muted">{heading.rest}</Text>
    </PageHeaderTitle>
  )
}

type SiteChrome = Pick<EditorialSite, "name" | "brand" | "logo" | "wordmark" | "pages" | "account" | "contact">

function Brand({ data }: { data: SiteChrome }) {
  if (data.wordmark) return <span className="flex items-center">{data.wordmark}</span>
  return (
    <>
      {data.logo ?? <BrandSphere color={data.brand} />}
      <Text variant="strong" className="truncate">{data.name}</Text>
    </>
  )
}

function EditorialHeader({ data = site }: { data?: SiteChrome }) {
  const pages = data.pages
  const action = data.account ?? data.contact
  return (
    <header className="flex h-16 items-center justify-between gap-4">
      <a href="#" aria-label={data.wordmark ? data.name : undefined} className="flex min-w-0 items-center gap-2.5">
        <Brand data={data} />
      </a>
      <nav aria-label="Main" className="flex shrink-0 items-center gap-1.5">
        {pages ? (
          <>
            <ButtonGroup look="tray" className="max-md:hidden">
              {pages.map((page) => (
                <Button key={page.label} variant="ghost" size="lg" asChild>
                  <a href={page.href}>{page.label}</a>
                </Button>
              ))}
              <Button variant="outline" size="lg" asChild>
                <a href={action.href}>{action.label}</a>
              </Button>
            </ButtonGroup>
            <ButtonGroup look="tray" className="md:hidden">
              <Button variant="outline" size="lg" asChild>
                <a href={action.href}>{action.label}</a>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="icon-lg" aria-label="Pages" />}>
                  <MenuIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  {pages.map((page) => (
                    <DropdownMenuItem key={page.label} asChild>
                      <a href={page.href}>{page.label}</a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </ButtonGroup>
          </>
        ) : (
          <ButtonGroup look="tray">
            <Button variant="ghost" size="lg" asChild>
              <a href="#questions">FAQ</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={data.contact.href}>{data.contact.label}</a>
            </Button>
          </ButtonGroup>
        )}
        <ThemeToggle className="size-8" />
      </nav>
    </header>
  )
}

function EditorialHero({ data = site }: { data?: Pick<EditorialSite, "contact" | "hero"> }) {
  const { hero } = data
  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-10">
      <MediaSlot ratio="16:9" kind={hero.media?.kind} src={hero.media?.src} alt={hero.media?.alt} loading="eager" />
      <div className="flex flex-col gap-6">
        <PageHeaderTitle level={1} size="display" id="hero-title">
          {hero.claim}{" "}
          <Text inline tone="muted">
            {hero.rest[0]}
            <Text inline italic>{hero.rest[1]}</Text>
            {hero.rest[2]}
          </Text>
        </PageHeaderTitle>
        <Text>{hero.line}</Text>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
          <a href={data.contact.href}>{data.contact.label}</a>
        </Button>
          <Button variant="secondary" asChild>
          <a href={hero.second.href}>
            {hero.second.label}
            <ArrowUpRightIcon data-icon="inline-end" />
          </a>
        </Button>
        </div>
        <Text variant="quiet">{hero.reassurance}</Text>
      </div>
    </section>
  )
}

function EditorialPhoto({ data = site }: { data?: EditorialSite }) {
  return (
    <section aria-label="Photo" className="flex flex-col gap-3">
      <MediaSlot ratio="square" src={data.photo.src} alt={data.photo.alt} />
      <Text variant="quiet">{data.photo.caption}</Text>
    </section>
  )
}

function EditorialStory({ data = site }: { data?: EditorialSite }) {
  return (
    <section aria-labelledby="story" className="flex flex-col gap-6">
      <TwoTone heading={data.story.heading} id="story" />
      <div className="flex flex-col gap-4">
        {data.story.paragraphs.map((p) => (
          <Text key={p}>{p}</Text>
        ))}
      </div>
    </section>
  )
}

function EditorialGallery({ data = site }: { data?: EditorialSite }) {
  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-6">
      <TwoTone heading={data.gallery.heading} id="work-title" />
      <div className="grid grid-cols-2 gap-x-2 gap-y-6">
        {data.gallery.items.map((item, i) => (
          <div key={i} className="flex flex-col gap-2">
            <MediaSlot ratio="4:5" src={item.src} alt={item.alt} />
            <Text>
              <Text inline variant="strong">{item.name}</Text> {item.detail}
            </Text>
          </div>
        ))}
      </div>
    </section>
  )
}

function EditorialHow({ data = site }: { data?: EditorialSite }) {
  const { how } = data
  return (
    <section aria-labelledby="how" className="flex flex-col gap-10">
      <TwoTone heading={how.heading} id="how" />
      <PeekCard className="md:-mx-30">
        <PeekCardIntro>
          <BrandSphere color={data.brand} />
          <div className="flex flex-col gap-2">
            <PeekCardTitle>{how.title}</PeekCardTitle>
            <PeekCardDescription>{how.line}</PeekCardDescription>
          </div>
        </PeekCardIntro>
        <PeekCardPanel title={how.panel}>
          <div className="flex gap-3">
            <BrandSphere tone="empty" size="sm" />
            <Text>{how.message}</Text>
          </div>
          <div className="flex gap-3">
            <BrandSphere size="sm" color={data.brand} />
            <div className="flex flex-col gap-2">
              <Text>
                <Text inline variant="strong">{data.name}</Text> <Text inline variant="quiet">{how.replyNote}</Text>
              </Text>
              <Text>{how.reply}</Text>
            </div>
          </div>
        </PeekCardPanel>
      </PeekCard>
    </section>
  )
}

function EditorialInvitation({ data = site }: { data?: Pick<EditorialSite, "contact" | "invitation"> }) {
  const { invitation } = data
  return (
    <section id="contact" aria-labelledby="invitation" className="relative">
      <MediaSlot ratio="square" src={invitation.src} alt="" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-8">
        <Text variant="eyebrow">{invitation.label}</Text>
        <TwoTone heading={invitation.heading} id="invitation" />
        <Text>{invitation.line}</Text>
        <div className="flex">
          <Button asChild>
          <a href={data.contact.href}>{data.contact.label}</a>
        </Button>
        </div>
      </div>
    </section>
  )
}

function EditorialQuestions({ data = site }: { data?: Pick<EditorialSite, "questions"> }) {
  const { questions } = data
  return (
    <section id="questions" aria-labelledby="questions-title" className="flex flex-col gap-6">
      <TwoTone heading={questions.heading} id="questions-title" />
      <Accordion defaultValue={[questions.items[0].question]}>
        {questions.items.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger>{question}</AccordionTrigger>
            <AccordionContent>
              <Text>{answer}</Text>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

function EditorialFooter({ data = site }: { data?: SiteChrome & Pick<EditorialSite, "footer"> }) {
  const { footer } = data
  return (
    <footer className="flex flex-col gap-4">
      <Separator />
      <div className="flex flex-col justify-between gap-2 md:flex-row">
        {data.wordmark ? (
          <div className="flex flex-col gap-2">
            <span aria-label={data.name} className="flex">{data.wordmark}</span>
            <Text>{footer.line}</Text>
          </div>
        ) : (
          <Text>
            <Text inline variant="strong">{data.name}.</Text> {footer.line}
          </Text>
        )}
        <nav aria-label={data.pages ? "Pages" : "Contact"} className="flex shrink-0 flex-wrap gap-3">
          {footer.links.map((l) => (
            <Text key={l.label}>
              <Link href={l.href}>{l.label}</Link>
            </Text>
          ))}
        </nav>
      </div>
      <Text variant="quiet">{footer.address}</Text>
      <HalftoneField seed={data.name} speed={0} className="mt-4 h-16 w-full" />
    </footer>
  )
}

// The product home's screen: a heading, a line, the screen in Day and
// Night, and a link on to How it works.
function EditorialScreen({ data = product }: { data?: Pick<EditorialProduct, "screen"> }) {
  const { screen } = data
  return (
    <section aria-labelledby="screen" className="flex flex-col gap-6">
      <TwoTone heading={screen.heading} id="screen" />
      <Text>{screen.line}</Text>
      <ScreenStage src={screen.src} srcDark={screen.srcDark} alt={screen.alt} />
      <div className="flex">
        <Button variant="secondary" asChild>
          <a href={screen.more.href}>
            {screen.more.label}
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </section>
  )
}

// Features as a two-up gallery: a close-up of the screen for each, panned
// to the feature, with its name and one line under it. Until a screen is
// added, each shows the empty window at rest.
function EditorialFeatures({ data = product }: { data?: Pick<EditorialProduct, "features"> }) {
  const { features } = data
  return (
    <section aria-labelledby="features" className="flex flex-col gap-6">
      <TwoTone heading={features.heading} id="features" />
      <div className="grid grid-cols-2 gap-x-2 gap-y-6">
        {features.items.map((item, i) => (
          <div key={i} className="flex flex-col gap-2">
            <ScreenStage src={item.src} srcDark={item.srcDark} alt={item.alt} {...(item.src ? { scale: 0.9, offset: item.offset } : {})} />
            <Text>
              <Text inline variant="strong">{item.name}</Text> {item.line}
            </Text>
          </div>
        ))}
      </div>
    </section>
  )
}

// Plans on one Peek Card: a Segmented Control picks the plan; its name,
// line and action on the left, what is in it on the right.
function EditorialPlans({ data = product }: { data?: Pick<EditorialProduct, "brand" | "plans"> }) {
  const { plans } = data
  const [chosen, setChosen] = useState("0")
  const plan = plans.items[Number(chosen)] ?? plans.items[0]
  return (
    <section id="plans" aria-labelledby="plans-title" className="flex flex-col gap-10">
      <TwoTone heading={plans.heading} id="plans-title" />
      <PeekCard className="md:-mx-30">
        <PeekCardIntro className="gap-6">
          <div className="flex">
            <SegmentedControl value={chosen} onValueChange={setChosen} aria-label="Plans">
              {plans.items.map((item, i) => (
                <SegmentedControlItem key={item.label} value={String(i)}>
                  {item.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <div className="flex flex-col gap-2">
            <PeekCardTitle>{plan.title}</PeekCardTitle>
            <PeekCardDescription>{plan.line}</PeekCardDescription>
          </div>
          <div className="flex">
            <Button asChild>
              <a href={plan.action.href}>
                {plan.action.label}
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </PeekCardIntro>
        <PeekCardPanel title={plans.panel}>
          {plan.points.map((point) => (
            <div key={point} className="flex items-center gap-3">
              <BrandSphere size="sm" color={data.brand} />
              <Text>{point}</Text>
            </div>
          ))}
        </PeekCardPanel>
      </PeekCard>
    </section>
  )
}

// How it works: a display heading and a line, the numbered steps as a list
// that jumps to each, then every step with its label, heading, words and
// screen.
function EditorialSteps({ data = product }: { data?: Pick<EditorialProduct, "how"> }) {
  const { how } = data
  const number = (i: number) => String(i + 1).padStart(2, "0")
  return (
    <>
      <section aria-labelledby="how-title" className="flex flex-col gap-6">
        <PageHeaderTitle level={1} size="display" wrap id="how-title">
          {how.heading.claim} <Text inline tone="muted">{how.heading.rest}</Text>
        </PageHeaderTitle>
        <Text>{how.line}</Text>
      </section>
      <nav aria-label="Steps" className="flex flex-col">
        {how.steps.map((step, i) => (
          <div key={i} className="flex flex-col">
            <Separator />
            <a href={`#step-${i + 1}`} className="flex items-baseline gap-4 py-3">
              <Text variant="quiet" mono className="w-6">{number(i)}</Text>
              <Text variant="strong" className="flex-1">{step.name}</Text>
              <Text variant="quiet" className="max-sm:hidden">{step.summary}</Text>
            </a>
          </div>
        ))}
        <Separator />
      </nav>
      {how.steps.map((step, i) => (
        <section key={i} id={`step-${i + 1}`} aria-labelledby={`step-${i + 1}-title`} className="flex flex-col gap-6">
          <div className="flex">
            <Badge variant="secondary">{number(i)} · {step.name}</Badge>
          </div>
          <TwoTone heading={step.heading} id={`step-${i + 1}-title`} />
          <Text>{step.line}</Text>
          <ScreenStage src={step.src} srcDark={step.srcDark} alt={step.alt} />
        </section>
      ))}
    </>
  )
}

// The product site's two pages, each a whole page in the column.
function EditorialProductHome({ data = product }: { data?: EditorialProduct }) {
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <EditorialHero data={data} />
        <EditorialScreen data={data} />
        <EditorialFeatures data={data} />
        <EditorialPlans data={data} />
        <EditorialInvitation data={data} />
        <EditorialQuestions data={data} />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

function EditorialHowPage({ data = product }: { data?: EditorialProduct }) {
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <EditorialSteps data={data} />
        <EditorialInvitation data={data} />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

type EditorialState = "one-page" | "home" | "how"

// The one-page site, or the product site's home or How it works, as the
// stage's state picks.
function EditorialPageBlock({ data = site, state = "one-page" }: { data?: EditorialSite; state?: string }) {
  const current = state as EditorialState
  if (current === "home") return <EditorialProductHome />
  if (current === "how") return <EditorialHowPage />
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <EditorialHero data={data} />
        <EditorialPhoto data={data} />
        <EditorialStory data={data} />
        <EditorialGallery data={data} />
        <EditorialHow data={data} />
        <EditorialInvitation data={data} />
        <EditorialQuestions data={data} />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

export {
  EditorialPageBlock,
  EditorialHeader,
  EditorialHero,
  EditorialPhoto,
  EditorialStory,
  EditorialGallery,
  EditorialHow,
  EditorialInvitation,
  EditorialQuestions,
  EditorialFooter,
  EditorialProductHome,
  EditorialHowPage,
  EditorialScreen,
  EditorialFeatures,
  EditorialPlans,
  EditorialSteps,
}
export type { EditorialSite, EditorialProduct }

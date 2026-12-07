import type { ReactNode } from "react"

import { ArrowUpRightIcon } from "@/components/icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { BrandSphere } from "@/components/ui/brand-sphere"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Link } from "@/components/ui/link"
import { MediaSlot } from "@/components/ui/media-slot"
import { PageHeaderTitle } from "@/components/ui/page-header"
import { PeekCard, PeekCardDescription, PeekCardIntro, PeekCardPanel, PeekCardTitle } from "@/components/ui/peek-card"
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

type Heading = { claim: string; rest: string }

type EditorialSite = {
  name: string
  brand: string
  logo?: ReactNode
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

function TwoTone({ heading, id }: { heading: Heading; id?: string }) {
  return (
    <PageHeaderTitle level={2} size="heading" wrap id={id}>
      {heading.claim} <Text inline tone="muted">{heading.rest}</Text>
    </PageHeaderTitle>
  )
}

function EditorialHeader({ data = site }: { data?: EditorialSite }) {
  return (
    <header className="flex h-16 items-center justify-between gap-4">
      <a href="#" className="flex min-w-0 items-center gap-2.5">
        {data.logo ?? <BrandSphere color={data.brand} />}
        <Text variant="strong" className="truncate">{data.name}</Text>
      </a>
      <nav aria-label="Main" className="flex shrink-0 items-center gap-1.5">
        <ButtonGroup look="tray">
          <Button variant="ghost" size="lg" asChild>
            <a href="#questions">FAQ</a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={data.contact.href}>{data.contact.label}</a>
          </Button>
        </ButtonGroup>
        <ThemeToggle className="size-8" />
      </nav>
    </header>
  )
}

function EditorialHero({ data = site }: { data?: EditorialSite }) {
  const { hero } = data
  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-10">
      <MediaSlot ratio="16:9" kind={hero.media?.kind} src={hero.media?.src} alt={hero.media?.alt} />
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

function EditorialInvitation({ data = site }: { data?: EditorialSite }) {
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

function EditorialQuestions({ data = site }: { data?: EditorialSite }) {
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

function EditorialFooter({ data = site }: { data?: EditorialSite }) {
  const { footer } = data
  return (
    <footer className="flex flex-col gap-4">
      <Separator />
      <div className="flex flex-col justify-between gap-2 md:flex-row">
        <Text>
          <Text inline variant="strong">{data.name}.</Text> {footer.line}
        </Text>
        <nav aria-label="Contact" className="flex shrink-0 flex-wrap gap-3">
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

function EditorialPageBlock({ data = site }: { data?: EditorialSite }) {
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
}
export type { EditorialSite }

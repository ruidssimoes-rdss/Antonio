"use client"

import { createContext, useContext, useId, useState, useSyncExternalStore, type ComponentType, type ReactNode } from "react"


import {
  ArrowDownRightIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronRightIcon,
  DownloadIcon,
  FileCodeIcon,
  FileTextIcon,
  LinkIcon,
  MailIcon,
  MenuIcon,
  RefreshCwIcon,
  SearchIcon,
  TagIcon,
  TerminalIcon,
  UploadIcon,
} from "@/components/icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { BrandSphere } from "@/components/ui/brand-sphere"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { CardIcon } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Input } from "@/components/ui/input"
import { Lightbox, LightboxTrigger, type LightboxItem } from "@/components/ui/lightbox"
import { Link } from "@/components/ui/link"
import { MediaSlot } from "@/components/ui/media-slot"
import { PageHeaderTitle } from "@/components/ui/page-header"
import { RadioGroup, RadioGroupCard } from "@/components/ui/radio-group"
import { PeekCard, PeekCardDescription, PeekCardIntro, PeekCardPanel, PeekCardTitle } from "@/components/ui/peek-card"
import { Progress } from "@/components/ui/progress"
import { ScreenStage } from "@/components/ui/screen-stage"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Separator } from "@/components/ui/separator"
import { SiteColumn } from "@/components/ui/site-column"
import { SiteGrid, SiteGridLink, SiteGridMain, SiteGridPicture, SiteGridRow, SiteGridRowItem, SiteGridRows, SiteGridSection } from "@/components/ui/site-grid"
import { SitePanel, SitePanelFoot, SitePanels } from "@/components/ui/site-panels"
import { StatusDot } from "@/components/ui/status-dot"
import { Text } from "@/components/ui/text"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// Editorial page: a whole one-page site for a small business that takes
// orders by message: a studio, a maker, a small shop. One Site Column, 440
// wide, on the grammar of the portfolio: the logo and name, then FAQ and the
// one contact action on a tray (Button Group look "tray") and the theme switch; a hero (media, display heading, a line and two
// buttons); a photo with its caption; the story; a two-up gallery; how
// ordering works, a Peek Card in the column; an invitation tile;
// questions; and a footer (brand and line, Contact and Find us, a still
// halftone band, the year and Back to top). Headings are two-tone: the claim in the text colour, the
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
//
// The same column also makes a services business's site of two pages
// (states "Services home" and "What we can do"): a trade, a practice, an
// installer. Home: the hero, with an open-now line from the opening hours;
// the services as a numbered index that opens in place; a customer's words
// with the figures under them; what you can do as a two-up of tiles with
// the words inside; plans for looking after it; the enquiry; questions.
// The enquiry is the one action: a few short questions on one Peek Card,
// one at a time, the request filling in on the right, then the details and
// Send. A question can change with an earlier answer. Ask about this on a
// service starts the enquiry with that service. The site sends it (onSend,
// such as a route that emails it). What we can do: a display heading, a
// filter by service and every example as a tile, then one line to ask.

type Heading = { claim: string; rest: string }
type PageLink = { label: string; href: string }

type EditorialSite = {
  name: string
  brand: string
  // Where the logo goes: the home page, such as "/".
  home?: string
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
    // bleed runs the picture the whole width of the window behind the
    // header. It fades into the page with the words under it, or with
    // fade false it stays whole and the words sit on it, in the tone that
    // reads on the picture ("dark" words by default, or "light"). With a
    // Night picture in srcDark the words follow the theme instead.
    media?: { kind?: "image" | "video" | "cutout"; src?: string; srcDark?: string; alt: string; bleed?: boolean; fade?: boolean; words?: "dark" | "light" }
    // With a full bleed picture: "center" centres the words at the hero
    // size. Left out, they stay in the column as they are.
    align?: "start" | "center"
    // The display heading: the claim, then the quiet rest, with one word in
    // it accented in the brand colour.
    claim: string
    rest: [string, string, string]
    line: string
    second: { label: string; href: string }
    // Opening hours: given, a line under the buttons carries a dot, green while
    // open. days are 0 (Sunday) to 6, times "08:00" in the site's own time
    // zone; open and closed are the line's words for each.
    hours?: { days: number[]; from: string; to: string; timeZone: string; open: string; closed: string }
    // A second way in beside the line, such as a phone number with a
    // tel: link.
    call?: { label: string; href: string }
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
  // The fuller product home's parts: the screen wide under the hero, what
  // it does with a mark for each, the ways in as rows, and plans side by
  // side. Each falls back to the placeholder words when left out.
  wide?: Screen
  tools?: { heading: Heading; items: { icon: ComponentType<{ className?: string }>; name: string; line: string; action?: PageLink }[] }
  ways?: { heading: Heading; items: { icon: ComponentType<{ className?: string }>; name: string; line: string; action: PageLink }[] }
  pricing?: {
    heading: Heading
    // The plan to look at first, by its place in the list.
    chosen?: number
    items: { name: string; price: string; per?: string; line: string; includes?: string; points: string[]; action: PageLink }[]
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
  wide: { src: "/blocks/editorial/screen-day.webp", srcDark: "/blocks/editorial/screen-night.webp", alt: "The product's main screen." },
  tools: {
    heading: { claim: "Everything it does.", rest: "One line for each thing, and a way to try it where there is one." },
    items: [
      { icon: DownloadIcon, name: "Feature name", line: "One line on what it does and where it works.", action: { label: "Download", href: "#" } },
      { icon: LinkIcon, name: "Feature name", line: "One line on what it does and where it works.", action: { label: "Add it", href: "#" } },
      { icon: RefreshCwIcon, name: "Feature name", line: "One line on what it does, kept short." },
      { icon: FileTextIcon, name: "Feature name", line: "One line on what it does, kept short." },
      { icon: MailIcon, name: "Feature name", line: "One line on what it does, kept short." },
      { icon: SearchIcon, name: "Feature name", line: "One line on what it does, kept short." },
      { icon: UploadIcon, name: "Feature name", line: "One line on what it does, kept short." },
      { icon: TagIcon, name: "Feature name", line: "One line on what it does, kept short." },
    ],
  },
  ways: {
    heading: { claim: "Use it your way.", rest: "Three ways in, from the one most people take to the one for builders." },
    items: [
      { icon: LinkIcon, name: "Way in", line: "One line on who this is for.", action: { label: "Connect", href: "#" } },
      { icon: TerminalIcon, name: "Way in", line: "One line on who this is for.", action: { label: "Install", href: "#" } },
      { icon: FileCodeIcon, name: "Way in", line: "One line on who this is for.", action: { label: "Read the docs", href: "#" } },
    ],
  },
  pricing: {
    heading: { claim: "Plans.", rest: "Start free, move up when you need more." },
    chosen: 1,
    items: [
      { name: "Plan one", price: "Free", line: "Who it is for and what it gives them, in a sentence.", points: ["What is in it", "Another thing", "A third thing", "A fourth thing"], action: { label: "Start free", href: "#" } },
      { name: "Plan two", price: "€4", per: "a month", line: "Who it is for and what it gives them, in a sentence.", includes: "Everything in Plan one, and", points: ["What is in it", "Another thing", "A third thing"], action: { label: "Choose Plan two", href: "#" } },
      { name: "Plan three", price: "€12", per: "a month", line: "Who it is for and what it gives them, in a sentence.", includes: "Everything in Plan two, and", points: ["What is in it", "Another thing", "A third thing"], action: { label: "Choose Plan three", href: "#" } },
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

// The section that opens a page leads it: its heading takes the display
// size, as a hero's does. Wrap a page's first section in EditorialLead.
const Lead = createContext(false)

function EditorialLead({ children }: { children: ReactNode }) {
  return <Lead.Provider value={true}>{children}</Lead.Provider>
}

// field names the heading's place in the section's data ("tools.heading"),
// so a tool that edits a page in place knows which words these are.
function TwoTone({ heading, id, field }: { heading: Heading; id?: string; field?: string }) {
  const lead = useContext(Lead)
  return (
    <PageHeaderTitle level={2} size={lead ? "display" : "heading"} wrap id={id}>
      <span data-field={field && `${field}.claim`}>{heading.claim}</span>{" "}
      <Text inline tone="muted" data-field={field && `${field}.rest`}>{heading.rest}</Text>
    </PageHeaderTitle>
  )
}

type SiteChrome = Pick<EditorialSite, "name" | "brand" | "home" | "logo" | "wordmark" | "pages" | "account" | "contact">

function Brand({ data }: { data: SiteChrome }) {
  if (data.wordmark) return <span className="flex items-center">{data.wordmark}</span>
  return (
    <>
      {data.logo ?? <BrandSphere color={data.brand} />}
      <Text variant="strong" className="truncate">{data.name}</Text>
    </>
  )
}

// The tone a full bleed picture asks of the words set on it: the Day
// tokens for dark words, the Night tokens for light ones, whatever the
// theme. A whole picture takes dark words unless told; a fading one
// follows the theme unless told.
function pictureTone(hero: EditorialSite["hero"]) {
  if (!hero.media?.bleed) return ""
  if (hero.media.words) return hero.media.words === "light" ? "dark text-foreground" : "light text-foreground"
  return hero.media.fade === false && !hero.media.srcDark ? "light text-foreground" : ""
}

function EditorialHeader({ data = site, tone = "" }: { data?: SiteChrome; tone?: string }) {
  const pages = data.pages
  const action = data.account ?? data.contact
  return (
    <header className={`flex h-16 items-center justify-between gap-4 ${tone}`}>
      <a href={data.home ?? "#"} aria-label={data.wordmark ? data.name : undefined} className="flex min-w-0 items-center gap-2.5">
        <Brand data={data} />
      </a>
      <nav aria-label="Main" className="flex shrink-0 items-center gap-2">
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

type HeroMedia = NonNullable<EditorialSite["hero"]["media"]>

// media and align lay over the data's own: a page can take the full bleed
// hero by handing it a picture, with the words left as they are. mark puts
// the brand's sphere over the words in place of the picture, for a page
// that shows its product right under the hero.
function EditorialHero({ data = site, media, align, mark = false }: { data?: Pick<EditorialSite, "contact" | "hero"> & { brand?: string }; media?: Partial<HeroMedia>; align?: "start" | "center"; mark?: boolean }) {
  const hero = media || align ? { ...data.hero, align: align ?? data.hero.align, media: { alt: "", ...data.hero.media, ...media } } : data.hero
  const plain = hero.media?.bleed === true && hero.media.fade === false
  const title = (
    <>
      <span data-field="hero.claim">{hero.claim}</span>{" "}
      <Text inline tone={plain ? undefined : "muted"}>
        {hero.rest[0]}
        <Text inline accent={data.brand}>{hero.rest[1]}</Text>
        {hero.rest[2]}
      </Text>
    </>
  )
  const actions = (
    <>
      <Button asChild>
        <a href={data.contact.href}>{data.contact.label}</a>
      </Button>
      <Button variant={plain ? "surface" : "secondary"} asChild>
        <a href={hero.second.href}>
          {hero.second.label}
          <ArrowUpRightIcon data-icon="inline-end" />
        </a>
      </Button>
    </>
  )
  const call = hero.call ? (
    <Text variant="quiet">
      <Link href={hero.call.href}>{hero.call.label}</Link>
    </Text>
  ) : null

  // Full bleed: the picture runs the window's width behind the header. The
  // words stay in the column, or centre at the hero size in the 680
  // measure; with no fade they sit on the picture in its own tone.
  if (hero.media?.bleed) {
    const centre = hero.align === "center"
    const tone = plain ? pictureTone(hero) : ""
    return (
      <section
        aria-labelledby="hero-title"
        className={`flex flex-col gap-10 ${centre ? "items-center text-center md:-mx-30" : ""} ${plain ? "min-h-148 md:min-h-160" : ""}`}
      >
        <MediaSlot bleed fade={!plain} kind={hero.media.kind} src={hero.media.src} srcDark={hero.media.srcDark} alt={hero.media.alt} loading="eager" />
        {plain ? <div aria-hidden className="md:h-6" /> : <div aria-hidden className="h-52 md:h-88" />}
        <div className={`flex flex-col gap-6 ${centre ? "items-center" : ""} ${tone}`}>
          <PageHeaderTitle level={1} size={centre ? "hero" : "display"} id="hero-title">{title}</PageHeaderTitle>
          <div className="max-w-110">
            <Text variant={plain ? "strong" : undefined} data-field="hero.line">{hero.line}</Text>
          </div>
          <div className={`flex flex-wrap gap-2 ${centre ? "justify-center" : ""}`}>{actions}</div>
          {hero.hours || call ? (
            <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${centre ? "justify-center" : ""}`}>
              {hero.hours ? <OpenLine hours={hero.hours} /> : null}
              {call}
            </div>
          ) : null}
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-10">
      {mark ? (
        <div className="flex">
          <BrandSphere color={data.brand} />
        </div>
      ) : (
      <MediaSlot ratio="16:9" kind={hero.media?.kind} src={hero.media?.src} srcDark={hero.media?.srcDark} alt={hero.media?.alt} loading="eager" />
      )}
      <div className="flex flex-col gap-6">
        <PageHeaderTitle level={1} size="display" id="hero-title">{title}</PageHeaderTitle>
        <Text data-field="hero.line">{hero.line}</Text>
        <div className="flex flex-wrap gap-2">{actions}</div>
        {hero.hours || call ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {hero.hours ? <OpenLine hours={hero.hours} /> : null}
            {call}
          </div>
        ) : null}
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
    <section aria-labelledby="how" className="flex flex-col gap-6">
      <TwoTone heading={how.heading} id="how" />
      <PeekCard>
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

// The footer: the brand and its line, then two hung columns (how to reach
// the business, and where it is), the halftone band as a sign-off and a
// last quiet row with the year and a way back to the top.
function EditorialFooter({ data = site }: { data?: SiteChrome & Pick<EditorialSite, "footer"> }) {
  const { footer } = data
  return (
    <footer className="flex flex-col gap-10">
      <Separator />
      <div className="flex flex-col gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Brand data={data} />
        </div>
        <Text variant="muted">{footer.line}</Text>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <nav aria-label={data.pages ? "Pages" : "Contact"} className="flex flex-col gap-3">
          <Text variant="eyebrow">{data.pages ? "Pages" : "Contact"}</Text>
          <div className="flex flex-col gap-2">
            {footer.links.map((l) => (
              <Text key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </Text>
            ))}
          </div>
        </nav>
        <div className="flex flex-col gap-3">
          <Text variant="eyebrow">Find us</Text>
          <Text>{footer.address}</Text>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <HalftoneField seed={data.name} speed={0} className="h-16 w-full" />
        <div className="flex items-center justify-between gap-4">
          <Text variant="quiet">
            © {new Date().getFullYear()} {data.name}
          </Text>
          <Text variant="quiet">
            <Link href="#">Back to top</Link>
          </Text>
        </div>
      </div>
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
    <section id="plans" aria-labelledby="plans-title" className="flex flex-col gap-6">
      <TwoTone heading={plans.heading} id="plans-title" />
      <PeekCard>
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

// The fuller product home's parts, on the measures of a narrow product
// site: the screen right under the hero, wider than the column; what the
// product does two up, each with its mark on a small tile; the ways in as
// rows in one frame, each with its action at the end; plans side by side
// between two hairlines. The screen and the plans break out to 680 from
// 768px; the rest stays in the column.
// look "stage" sets the screen on a stage, as a case study shows work.
function EditorialWideScreen({ data = product, look = "window" }: { data?: Pick<EditorialProduct, "wide">; look?: "window" | "stage" }) {
  const wide = data.wide ?? product.wide ?? { alt: "" }
  return (
    <section aria-label="The product" className="md:-mx-30" data-field="wide.src">
      {look === "stage" ? (
        <ScreenStage shape="wide" src={wide.src} srcDark={wide.srcDark} alt={wide.alt} />
      ) : (
        <ScreenStage look="window" src={wide.src} srcDark={wide.srcDark} alt={wide.alt} />
      )}
    </section>
  )
}

// look "plain" sets each mark bare, with no tile; "three" runs three up and
// breaks out to 680 from 768px (two up under it).
function EditorialTools({ data = product, look = "tiles" }: { data?: Pick<EditorialProduct, "tools">; look?: "tiles" | "plain" | "three" }) {
  const tools = data.tools ?? product.tools
  if (!tools) return null
  const wide = look === "three"
  return (
    <section aria-labelledby="tools" className="flex flex-col gap-10">
      <TwoTone heading={tools.heading} id="tools" field="tools.heading" />
      <div className={wide ? "grid grid-cols-2 gap-x-6 gap-y-10 md:-mx-30 md:grid-cols-3" : "grid grid-cols-2 gap-x-6 gap-y-10"}>
        {tools.items.map(({ icon: Icon, name, line, action }, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="flex">
              {look === "tiles" ? (
                <CardIcon>
                  <Icon />
                </CardIcon>
              ) : (
                <Text className="flex h-6 items-center">
                  <Icon className="size-5" />
                </Text>
              )}
            </div>
            <div className="flex flex-col">
              <Text variant="strong" data-field={`tools.items.${i}.name`}>{name}</Text>
              <Text variant="muted" data-field={`tools.items.${i}.line`}>{line}</Text>
            </div>
            {action ? (
              <div className="flex">
                <Button variant="outline" size="sm" asChild>
                  <a href={action.href}>
                    {action.label}
                    <ChevronRightIcon data-icon="inline-end" />
                  </a>
                </Button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}

// look "split" sets the ways side by side in one frame, out to 680 from
// 768px, each with its action at its foot (rows under it).
function EditorialWays({ data = product, look = "rows" }: { data?: Pick<EditorialProduct, "ways">; look?: "rows" | "split" }) {
  const ways = data.ways ?? product.ways
  if (!ways) return null
  const split = look === "split"
  return (
    <section aria-labelledby="ways" className="flex flex-col gap-10">
      <TwoTone heading={ways.heading} id="ways" field="ways.heading" />
      <div className={split ? "md:-mx-30" : undefined}>
        <SitePanels columns={split ? 3 : 1}>
          {ways.items.map(({ icon: Icon, name, line, action }, i) => (
            <SitePanel key={i} className={split ? "flex-row items-center md:flex-col md:items-stretch" : "flex-row items-center"}>
              <Text className="flex h-6 items-center">
                <Icon className="size-5" />
              </Text>
              <div className="flex min-w-0 flex-1 flex-col">
                <Text variant="strong" data-field={`ways.items.${i}.name`}>{name}</Text>
                <Text variant="muted" data-field={`ways.items.${i}.line`}>{line}</Text>
              </div>
              <div className={split ? "flex md:mt-auto md:pt-2" : "flex"}>
                <Button variant="outline" asChild>
                  <a href={action.href}>{action.label}</a>
                </Button>
              </div>
            </SitePanel>
          ))}
        </SitePanels>
      </div>
    </section>
  )
}

// look "frame" sets the plans in one frame on the card surface.
function EditorialPricing({ data = product, look = "open" }: { data?: Pick<EditorialProduct, "brand" | "pricing">; look?: "open" | "frame" }) {
  const pricing = data.pricing ?? product.pricing
  if (!pricing) return null
  return (
    <section id="plans" aria-labelledby="pricing" className="flex flex-col gap-10">
      <TwoTone heading={pricing.heading} id="pricing" field="pricing.heading" />
      <div className="md:-mx-30">
        <SitePanels look={look === "frame" ? "frame" : "rules"}>
          {pricing.items.map((plan, i) => {
            const chosen = i === pricing.chosen
            return (
              <SitePanel key={plan.name} chosen={chosen} className="gap-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <BrandSphere size="sm" tone={chosen ? undefined : "empty"} color={data.brand} />
                    <Text variant="strong" data-field={`pricing.items.${i}.name`}>{plan.name}</Text>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <Text variant="figure" size="display" data-field={`pricing.items.${i}.price`}>{plan.price}</Text>
                    {plan.per ? <Text variant="muted">{plan.per}</Text> : null}
                  </div>
                </div>
                <Text data-field={`pricing.items.${i}.line`}>{plan.line}</Text>
                <div className="flex flex-col gap-2">
                  {plan.includes ? <Text variant="muted">{plan.includes}</Text> : null}
                  {plan.points.map((point) => (
                    <div key={point} className="flex gap-2">
                      <Text variant="muted" className="flex h-6 items-center">
                        <CheckIcon />
                      </Text>
                      <Text>{point}</Text>
                    </div>
                  ))}
                </div>
                <SitePanelFoot>
                  <Button variant={chosen ? "default" : "outline"} asChild>
                    <a href={plan.action.href}>{plan.action.label}</a>
                  </Button>
                </SitePanelFoot>
              </SitePanel>
            )
          })}
        </SitePanels>
      </div>
    </section>
  )
}

// The fuller product home: the hero opening on the brand's sphere with the
// screen wide under it, what it does, the ways in, plans side by side,
// questions.
function EditorialProductFuller({ data = product }: { data?: EditorialProduct }) {
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <div className="flex flex-col gap-16">
          <EditorialHero data={data} mark />
          <EditorialWideScreen data={data} />
        </div>
        <EditorialTools data={data} />
        <EditorialWays data={data} />
        <EditorialPricing data={data} />
        <EditorialQuestions data={data} />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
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

// Whether the business is open now, from its hours in its own time zone.
// On the server and before the page wakes it is not known, so the line
// shows without a dot; it reads the clock again each minute.
type Hours = NonNullable<EditorialSite["hero"]["hours"]>

function isOpen(hours: Hours, now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: hours.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now)
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part("weekday"))
  const time = `${part("hour")}:${part("minute")}`
  return hours.days.includes(day) && time >= hours.from && time < hours.to
}

const minute = (notify: () => void) => {
  const timer = window.setInterval(notify, 60_000)
  return () => window.clearInterval(timer)
}

function OpenLine({ hours }: { hours: Hours }) {
  const open = useSyncExternalStore(minute, () => isOpen(hours, new Date()), () => null)
  if (open === null) return <Text variant="quiet">{hours.closed}</Text>
  return (
    <div className="flex items-center gap-2">
      <StatusDot tone={open ? "success" : "neutral"} aria-label={open ? "Open" : "Closed"} />
      <Text variant="quiet">{open ? hours.open : hours.closed}</Text>
    </div>
  )
}

// A services business's site: the home page and What we can do.
type ServiceItem = { name: string; line: string; text: string; src?: string; alt: string; included: string[] }
type Example = { name: string; detail: string; service: string; src?: string; alt: string }
type EnquiryChoices = { question: string; line?: string; choices: string[] }
type EnquiryStep = EnquiryChoices & {
  // Its name in the request on the right, such as Service or Place.
  label: string
  // The question changes with an earlier answer: the step's label, then
  // the words and choices for each answer. Answers not named keep the
  // step's own.
  after?: { step: string; answers: Record<string, EnquiryChoices> }
}
type Enquiry = {
  heading: Heading
  // The title over the request on the right.
  panel: string
  steps: EnquiryStep[]
  details: { label: string; question: string; line: string; name: string; reach: string; reachHint: string; note: string; noteHint: string; send: string }
  // Under the request while it is being filled in.
  note: string
  sent: { title: string; line: string; again: string }
  back: string
  next: string
}

type EditorialServices = SiteChrome & {
  pages: PageLink[]
  hero: EditorialSite["hero"]
  services: { heading: Heading; ask: string; items: ServiceItem[] }
  proof: { label: string; quote: Heading; name: string; place: string; figures: { label: string; value: string }[] }
  examples: {
    heading: Heading
    more: PageLink
    // The What we can do page: its display heading (one italic word in the
    // rest), the line under it and the word for every service in the filter.
    page: { claim: string; rest: [string, string, string]; line: string; all: string; ask: Heading }
    items: Example[]
  }
  plans: EditorialProduct["plans"]
  enquiry: Enquiry
  questions: EditorialSite["questions"]
  footer: EditorialSite["footer"]
}

const services: EditorialServices = {
  name: "Brand name",
  brand: "#3d6b45",
  contact: { label: "Get a quote", href: "#quote" },
  pages: [{ label: "What we can do", href: "#what-we-can-do" }],
  hero: {
    media: { alt: "A picture or a short film of the work, done well." },
    claim: "Say what you do in a few words.",
    rest: ["Then ", "where", " you do it."],
    line: "One or two sentences on the work you take on, who it is for and why people trust you with it. Short enough to read at a glance.",
    second: { label: "See what we can do", href: "#what-we-can-do" },
    hours: {
      days: [1, 2, 3, 4, 5],
      from: "08:00",
      to: "17:00",
      timeZone: "Europe/Lisbon",
      open: "Open now. Replies within two hours.",
      closed: "Closed now. We reply first thing on the next working day.",
    },
    call: { label: "Or call 000 000 0000", href: "tel:+0000000000" },
  },
  services: {
    heading: { claim: "What we do.", rest: "Every service on one list, open one to see more." },
    ask: "Ask about this",
    items: ["one", "two", "three", "four", "five", "six"].map((n) => ({
      name: `Service ${n}`,
      line: "One line on what it covers",
      text: "Two sentences on this service: what you install or fix, the kind of place it suits and what people end up with.",
      alt: "A picture of this service at work.",
      included: ["What is included, one", "What is included, two", "What is included, three", "What is included, four"],
    })),
  },
  proof: {
    label: "What customers say",
    quote: { claim: "“A customer’s words about the work,", rest: "in one or two sentences, the part that says it best.”" },
    name: "Customer name",
    place: "Their place or business",
    figures: [
      { label: "A figure people trust", value: "15 years" },
      { label: "Another figure", value: "1,200 sites" },
      { label: "A promise you keep", value: "4 hours" },
    ],
  },
  examples: {
    heading: { claim: "What we can do.", rest: "A look at the kind of jobs we take on." },
    more: { label: "See all we can do", href: "#what-we-can-do" },
    page: {
      claim: "What we can do.",
      rest: ["The kind of jobs we take on, ", "big", " and small."],
      line: "One or two sentences on the range of work: the places you look after and how far you travel. Pick a service to see only that.",
      all: "All",
      ask: { claim: "Need something like this?", rest: "Tell us about yours, it takes a minute." },
    },
    items: [
      ["one", "a home"],
      ["two", "a business"],
      ["three", "an estate"],
      ["four", "a farm"],
      ["one", "a business"],
      ["two", "a home"],
      ["three", "a farm"],
      ["four", "an estate"],
    ].map(([n, place]) => ({ name: "Example name", detail: `Service ${n}, ${place}`, service: `Service ${n}`, alt: "A picture of this example." })),
  },
  plans: {
    heading: { claim: "Looking after it.", rest: "Plans that keep everything working after the job." },
    panel: "What is in it",
    items: [
      { label: "Basic", title: "Plan name", line: "One line on who this plan suits and how often you visit.", points: ["What is in it, one", "What is in it, two", "What is in it, three"], action: { label: "Ask about this plan", href: "#quote" } },
      { label: "Standard", title: "Plan name", line: "One line on who this plan suits and how often you visit.", points: ["Everything in Basic", "What is in it, four", "What is in it, five"], action: { label: "Ask about this plan", href: "#quote" } },
      { label: "Full", title: "Plan name", line: "One line on who this plan suits and how often you visit.", points: ["Everything in Standard", "What is in it, six", "What is in it, seven"], action: { label: "Ask about this plan", href: "#quote" } },
    ],
  },
  enquiry: {
    heading: { claim: "Tell us what you need.", rest: "Four short questions, then it is on its way." },
    panel: "Your request",
    steps: [
      { label: "Service", question: "What do you need?", line: "Pick the closest. You can add more in a note.", choices: ["Service one", "Service two", "Service three", "Service four", "Something else"] },
      { label: "Place", question: "Where is it?", line: "The next question changes with your answer.", choices: ["A home", "A business", "An estate or complex", "A farm or plot"] },
      {
        label: "Size",
        question: "How big is the job?",
        line: "A rough idea is enough.",
        choices: ["Small", "Medium", "Large", "Not sure yet"],
        after: {
          step: "Service",
          answers: {
            "Service two": { question: "How many points to cover?", line: "For Service two: count the places you want covered.", choices: ["Up to 4 points", "5 to 8 points", "More than 8", "Not sure yet"] },
          },
        },
      },
    ],
    details: {
      label: "Your details",
      question: "How do we reach you?",
      line: "Only to answer this request.",
      name: "Name",
      reach: "Phone or email",
      reachHint: "Whichever you prefer",
      note: "Anything else",
      noteHint: "Optional: the address, a good time to call, a photo link",
      send: "Send request",
    },
    note: "Sent to our inbox when you finish. We reply within a working day.",
    sent: { title: "Sent. Thank you.", line: "It is in our inbox now. We reply within a working day.", again: "Send another" },
    back: "Back",
    next: "Next",
  },
  questions: {
    heading: { claim: "Questions.", rest: "Anything else, ask in the form." },
    items: [
      { question: "Which areas do you cover?", answer: "Name the towns or the distance you travel, and whether call-outs cost more further out." },
      { question: "Do you work on things you did not put in?", answer: "Say yes or no, and what you check first." },
      { question: "How fast can you come out?", answer: "Give the usual wait, and what counts as urgent." },
      { question: "Is there a guarantee?", answer: "Say how long, and what it covers." },
    ],
  },
  footer: {
    line: "A short line about the business.",
    links: [
      { label: "What we can do", href: "#what-we-can-do" },
      { label: "Questions", href: "#questions" },
      { label: "Get a quote", href: "#quote" },
    ],
    address: "Street and number, town. Areas covered. Registration number.",
  },
}

const number = (i: number) => String(i + 1).padStart(2, "0")

// The services as a numbered index: each row opens in place to its
// picture, words and what is included, with Ask about this, which starts
// the enquiry with that service.
function EditorialServiceList({ data = services, onAsk }: { data?: Pick<EditorialServices, "services"> & Partial<Pick<EditorialServices, "contact">>; onAsk?: (service: string) => void }) {
  const { services: list } = data
  // Ask about this goes where the contact action goes: the enquiry.
  const ask = data.contact?.href ?? "#quote"
  const id = useId()
  return (
    <section id="services" aria-labelledby={`${id}-title`} className="flex flex-col gap-6">
      <TwoTone heading={list.heading} id={`${id}-title`} />
      <div className="flex flex-col">
        <Separator />
        <Accordion defaultValue={[list.items[0]?.name]}>
          {list.items.map((item, i) => (
            <AccordionItem key={item.name} value={item.name}>
              <AccordionTrigger>
                <span className="flex flex-1 items-baseline gap-4">
                  <Text inline variant="quiet" mono className="w-6">{number(i)}</Text>
                  <Text inline variant="strong" className="flex-1">{item.name}</Text>
                  <Text inline variant="quiet" className="max-sm:hidden">{item.line}</Text>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-4 pb-2 sm:pl-10">
                  <MediaSlot ratio="16:9" src={item.src} alt={item.alt} />
                  <Text>{item.text}</Text>
                  <div className="flex flex-wrap gap-2">
                    {item.included.map((point) => (
                      <Badge key={point} variant="outline">{point}</Badge>
                    ))}
                  </div>
                  <div className="flex">
                    <Button variant="secondary" asChild>
                      <a href={ask} onClick={() => onAsk?.(item.name)}>
                        {list.ask}
                        <ArrowRightIcon data-icon="inline-end" />
                      </a>
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Separator />
      </div>
    </section>
  )
}

// A customer's words at the display size, two-tone, who said them, then
// the figures as rows.
function EditorialProof({ data = services }: { data?: Pick<EditorialServices, "proof"> }) {
  const { proof } = data
  return (
    <section aria-label={proof.label} className="flex flex-col gap-6">
      <Text variant="eyebrow">{proof.label}</Text>
      <figure className="flex flex-col gap-6">
        <blockquote>
          <PageHeaderTitle level={2} size="display" wrap>
            {proof.quote.claim} <Text inline tone="muted">{proof.quote.rest}</Text>
          </PageHeaderTitle>
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <BrandSphere tone="empty" />
          <span className="flex flex-col">
            <Text variant="strong">{proof.name}</Text>
            <Text variant="quiet">{proof.place}</Text>
          </span>
        </figcaption>
      </figure>
      <dl className="flex flex-col">
        {proof.figures.map((figure) => (
          <div key={figure.label} className="flex flex-col">
            <Separator />
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt><Text>{figure.label}</Text></dt>
              <dd><Text variant="strong" mono>{figure.value}</Text></dd>
            </div>
          </div>
        ))}
        <Separator />
      </dl>
    </section>
  )
}

// A tile with its words inside: Media Slot's caption.
function ExampleTile({ item }: { item: Example }) {
  return <MediaSlot ratio="4:5" src={item.src} alt={item.alt} caption={{ title: item.name, detail: item.detail }} />
}

// What we can do on the home page: the first four examples, two up, and a
// link on to the whole page.
function EditorialExamples({ data = services }: { data?: Pick<EditorialServices, "examples"> }) {
  const { examples } = data
  return (
    <section aria-labelledby="examples" className="flex flex-col gap-6">
      <TwoTone heading={examples.heading} id="examples" />
      <div className="grid grid-cols-2 gap-2">
        {examples.items.slice(0, 4).map((item, i) => (
          <ExampleTile key={i} item={item} />
        ))}
      </div>
      <div className="flex">
        <Button variant="secondary" asChild>
          <a href={examples.more.href}>
            {examples.more.label}
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </section>
  )
}

// The enquiry: one question at a time on a Peek Card, the request filling
// in on the right; then the details and Send; then a thank-you. A step's
// question can change with an earlier answer (after). start begins it
// with a first answer already picked, from Ask about this. onSend gets the
// answers by label and the details; the site sends them on (an email from
// its own route). Until onSend settles the button waits; if it throws,
// the request stays and the button asks again.
// website is a trap field hidden from people: a request that fills it
// came from a bot, and the site can drop it.
type EnquiryRequest = { answers: Record<string, string>; name: string; reach: string; note: string; website: string }

function EditorialEnquiry({
  data = services,
  start,
  onSend,
}: {
  data?: Pick<EditorialServices, "brand" | "enquiry"> & Partial<Pick<EditorialServices, "contact">>
  start?: string
  onSend?: (request: EnquiryRequest) => Promise<void> | void
}) {
  const { enquiry } = data
  const steps = enquiry.steps
  const id = useId()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [details, setDetails] = useState({ name: "", reach: "", note: "", website: "" })
  const [state, setState] = useState<"filling" | "sending" | "sent" | "failed">("filling")
  const [seen, setSeen] = useState<string | undefined>(undefined)

  // A new start from Ask about this: begin again with it picked.
  if (start !== seen) {
    setSeen(start)
    if (start) {
      setAnswers({ [steps[0].label]: start })
      setStep(1)
      setState("filling")
    }
  }

  const total = steps.length + 1
  const asking = state !== "sent" && step < steps.length
  const current = asking ? steps[step] : undefined
  const shown: EnquiryChoices | undefined = current && current.after ? (current.after.answers[answers[current.after.step]] ?? current) : current
  const picked = current ? answers[current.label] : undefined
  const ready = details.name.trim() !== "" && details.reach.trim() !== ""

  const pick = (choice: string) => {
    if (!current) return
    // Later answers may no longer fit: drop them.
    const kept: Record<string, string> = {}
    for (const s of steps.slice(0, step)) if (answers[s.label]) kept[s.label] = answers[s.label]
    setAnswers({ ...kept, [current.label]: choice })
  }
  const send = async () => {
    setState("sending")
    try {
      await onSend?.({ answers, ...details })
      setState("sent")
    } catch {
      setState("failed")
    }
  }
  const restart = () => {
    setAnswers({})
    setDetails({ name: "", reach: "", note: "", website: "" })
    setStep(0)
    setState("filling")
  }

  return (
    <section id={data.contact?.href.startsWith("#") ? data.contact.href.slice(1) : "quote"} aria-labelledby={`${id}-title`} className="flex flex-col gap-6">
      <TwoTone heading={enquiry.heading} id={`${id}-title`} />
      <PeekCard>
        <PeekCardIntro className="gap-6" aria-live="polite">
          {state === "sent" ? (
            <>
              <BrandSphere color={data.brand} />
              <div className="flex flex-col gap-2">
                <PeekCardTitle>{enquiry.sent.title}</PeekCardTitle>
                <PeekCardDescription>{enquiry.sent.line}</PeekCardDescription>
              </div>
              <div className="flex">
                <Button variant="secondary" onClick={restart}>{enquiry.sent.again}</Button>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                <Text variant="quiet" mono>{step + 1} of {total}</Text>
                <Progress value={((step + 1) / total) * 100} aria-label={`Question ${step + 1} of ${total}`} />
              </div>
              {shown && current ? (
                <>
                  <div className="flex flex-col gap-2">
                    <PeekCardTitle id={`${id}-q`}>{shown.question}</PeekCardTitle>
                    {shown.line ? <PeekCardDescription>{shown.line}</PeekCardDescription> : null}
                  </div>
                  <RadioGroup aria-labelledby={`${id}-q`} value={picked ?? null} onValueChange={(value) => pick(String(value))}>
                    {shown.choices.map((choice) => (
                      <RadioGroupCard key={choice} value={choice} title={choice} />
                    ))}
                  </RadioGroup>
                </>
              ) : (
                <>
                  <div className="flex flex-col gap-2">
                    <PeekCardTitle>{enquiry.details.question}</PeekCardTitle>
                    <PeekCardDescription>{enquiry.details.line}</PeekCardDescription>
                  </div>
                  <FieldGroup className="gap-4">
                    <Field>
                      <FieldLabel htmlFor={`${id}-name`}>{enquiry.details.name}</FieldLabel>
                      <Input id={`${id}-name`} autoComplete="name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor={`${id}-reach`}>{enquiry.details.reach}</FieldLabel>
                      <Input id={`${id}-reach`} placeholder={enquiry.details.reachHint} value={details.reach} onChange={(e) => setDetails({ ...details, reach: e.target.value })} />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor={`${id}-note`}>{enquiry.details.note}</FieldLabel>
                      <Textarea id={`${id}-note`} rows={3} placeholder={enquiry.details.noteHint} value={details.note} onChange={(e) => setDetails({ ...details, note: e.target.value })} />
                    </Field>
                    <input type="text" name="website" hidden aria-hidden="true" tabIndex={-1} autoComplete="off" value={details.website} onChange={(e) => setDetails({ ...details, website: e.target.value })} />
                  </FieldGroup>
                </>
              )}
              <div className="flex gap-2">
                {step > 0 ? (
                  <Button variant="secondary" onClick={() => setStep(step - 1)}>{enquiry.back}</Button>
                ) : null}
                {current ? (
                  <Button disabled={!picked} onClick={() => setStep(step + 1)}>
                    {enquiry.next}
                    <ArrowRightIcon data-icon="inline-end" />
                  </Button>
                ) : (
                  <Button disabled={!ready || state === "sending"} onClick={send}>
                    {enquiry.details.send}
                    <ArrowRightIcon data-icon="inline-end" />
                  </Button>
                )}
              </div>
            </>
          )}
        </PeekCardIntro>
        <PeekCardPanel title={enquiry.panel}>
          {[...steps.map((s) => s.label), enquiry.details.label].map((label, i) => {
            const value = i < steps.length ? answers[label] : state === "sent" ? details.name : undefined
            return (
              <div key={label} className="flex items-center gap-3">
                <BrandSphere size="sm" {...(value ? { color: data.brand } : { tone: "empty" as const })} />
                <Text className="flex-1">{label}</Text>
                <Text variant={value ? "strong" : "quiet"}>{value ?? (i === step && state !== "sent" ? "Now" : "")}</Text>
              </div>
            )
          })}
          <Text variant="quiet">{state === "failed" ? "It did not send. Try again in a moment." : enquiry.note}</Text>
        </PeekCardPanel>
      </PeekCard>
    </section>
  )
}

// The services site's two pages, each a whole page in the column.
function EditorialServicesHome({ data = services, onSend }: { data?: EditorialServices; onSend?: (request: EnquiryRequest) => Promise<void> | void }) {
  const [asked, setAsked] = useState<string | undefined>(undefined)
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <EditorialHero data={data} />
        <EditorialServiceList data={data} onAsk={setAsked} />
        <EditorialProof data={data} />
        <EditorialExamples data={data} />
        <EditorialPlans data={data} />
        <EditorialEnquiry data={data} start={asked} onSend={onSend} />
        <EditorialQuestions data={data} />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

// What we can do: a display heading and a line, a filter by service (the
// services that have examples, as a row of options that wraps), every example as a tile at 680, and one
// line on to the enquiry.
function EditorialExamplesPage({ data = services }: { data?: EditorialServices }) {
  const { examples } = data
  const { page } = examples
  const [filter, setFilter] = useState("all")
  const names = data.services.items.map((s) => s.name).filter((name) => examples.items.some((e) => e.service === name))
  const shown = filter === "all" ? examples.items : examples.items.filter((e) => e.service === filter)
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-16 pt-16 pb-24 md:pt-24">
        <section aria-labelledby="examples-title" className="flex flex-col gap-6">
          <PageHeaderTitle level={1} size="display" wrap id="examples-title">
            {page.claim}{" "}
            <Text inline tone="muted">
              {page.rest[0]}
              <Text inline accent={data.brand}>{page.rest[1]}</Text>
              {page.rest[2]}
            </Text>
          </PageHeaderTitle>
          <Text>{page.line}</Text>
          <ToggleGroup
            variant="outline"
            spacing={1}
            value={[filter]}
            onValueChange={(next: string[]) => next[0] && setFilter(next[0])}
            aria-label="Services"
            className="flex-wrap"
          >
            <ToggleGroupItem value="all">{page.all}</ToggleGroupItem>
            {names.map((name) => (
              <ToggleGroupItem key={name} value={name}>{name}</ToggleGroupItem>
            ))}
          </ToggleGroup>
        </section>
        <div className="grid grid-cols-2 gap-2 md:-mx-30">
          {shown.map((item, i) => (
            <ExampleTile key={i} item={item} />
          ))}
        </div>
        <section aria-labelledby="examples-ask" className="flex flex-col gap-6">
          <TwoTone heading={page.ask} id="examples-ask" />
          <div className="flex">
            <Button asChild>
              <a href={data.contact.href}>
                {data.contact.label}
                <ArrowRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

// More sections for any of the sites above, each on the column's own
// measures: a heading, 24, then the content; rows 16 above and below with
// a hairline between them only, none closing the list; the column in four,
// labels in the first and content from the second. Take the ones a site needs. A statement at the
// display size; figures two up; names as words or logos; people as a small
// portrait beside a name, a role and a line; a journal with the newest
// post as a tile and the rest as rows; a history by year; a price list in
// groups; where to find the place and when, on a Peek Card in the column; and one
// field to sign up.
type EditorialMore = {
  statement: { label: string; claim: string; rest: string; more: PageLink }
  figures: { heading: Heading; items: { value: string; label: string }[] }
  names: { heading: Heading; items: { name: string; src?: string }[]; line: string }
  people: { heading: Heading; items: { name: string; role: string; line: string; src?: string; alt: string }[] }
  journal: { heading: Heading; lead: { src?: string; alt: string }; posts: { date: string; title: string; href: string }[]; more: PageLink }
  history: { heading: Heading; items: { year: string; title: string; line: string }[] }
  prices: { heading: Heading; groups: { name: string; items: { name: string; detail: string; price: string }[] }[]; note: string }
  visit: { heading: Heading; title: string; line: string; panel: string; rows: { label: string; value: string; href?: string }[]; more: PageLink }
  signup: { heading: Heading; field: string; placeholder: string; action: string; note: string; sent: string }
}

const more: EditorialMore = {
  statement: {
    label: "Short label",
    claim: "One sentence you would stand behind in front of any customer.",
    rest: "Then the half that says why it matters to them.",
    more: { label: "Read the story", href: "#story" },
  },
  figures: {
    heading: { claim: "In numbers.", rest: "Four figures, each with what it counts." },
    items: [
      { value: "00", label: "What this number counts" },
      { value: "00", label: "What this number counts" },
      { value: "00%", label: "What this share is of" },
      { value: "0.0", label: "What this score measures" },
    ],
  },
  names: {
    heading: { claim: "Who you work with.", rest: "Eight names people will know." },
    items: Array.from({ length: 8 }, () => ({ name: "Customer name" })),
    line: "One line on the kind of customer these are.",
  },
  people: {
    heading: { claim: "The people.", rest: "Who a customer will meet." },
    items: [
      { name: "Full name", role: "Role", line: "One line on what they do here and what to ask them about.", alt: "A portrait." },
      { name: "Full name", role: "Role", line: "One line on what they do here and what to ask them about.", alt: "A portrait." },
      { name: "Full name", role: "Role", line: "One line on what they do here and what to ask them about.", alt: "A portrait." },
    ],
  },
  journal: {
    heading: { claim: "Journal.", rest: "News, notes and work in progress." },
    lead: { alt: "The picture of the newest post." },
    posts: [
      { date: "00 Mon", title: "The title of the newest post", href: "#" },
      { date: "00 Mon", title: "The title of an earlier post", href: "#" },
      { date: "00 Mon", title: "The title of an earlier post", href: "#" },
      { date: "00 Mon", title: "The title of an earlier post", href: "#" },
    ],
    more: { label: "All posts", href: "#" },
  },
  history: {
    heading: { claim: "So far.", rest: "The few moments that made the business." },
    items: [
      { year: "0000", title: "What happened", line: "One line on why it mattered." },
      { year: "0000", title: "What happened", line: "One line on why it mattered." },
      { year: "0000", title: "What happened", line: "One line on why it mattered." },
      { year: "0000", title: "What happened", line: "One line on why it mattered." },
    ],
  },
  prices: {
    heading: { claim: "Prices.", rest: "What things cost, said plainly." },
    groups: [
      {
        name: "Group name",
        items: [
          { name: "Item name", detail: "What it includes", price: "00" },
          { name: "Item name", detail: "What it includes", price: "00" },
          { name: "Item name", detail: "What it includes", price: "00" },
        ],
      },
      {
        name: "Group name",
        items: [
          { name: "Item name", detail: "What it includes", price: "00" },
          { name: "Item name", detail: "What it includes", price: "00" },
        ],
      },
    ],
    note: "A line on what a price leaves out, or when it changes.",
  },
  visit: {
    heading: { claim: "Find us.", rest: "Where to come and when." },
    title: "Street and number, town",
    line: "One line on how to find the door, where to park or which bell to ring.",
    panel: "Open",
    rows: [
      { label: "Days", value: "00:00 to 00:00" },
      { label: "Days", value: "00:00 to 00:00" },
      { label: "A day", value: "Closed" },
      { label: "Call", value: "000 000 000", href: "#" },
    ],
    more: { label: "Get directions", href: "#" },
  },
  signup: {
    heading: { claim: "Hear from us.", rest: "How often, and what about." },
    field: "Email",
    placeholder: "name@example.com",
    action: "Sign up",
    note: "A promise about what you will not do with it.",
    sent: "A line that says it worked, and when the first one arrives.",
  },
}

// A way on from a section: the quiet button with an arrow, as on the
// rest of the page.
function More({ link }: { link: PageLink }) {
  return (
    <div className="flex">
      <Button variant="secondary" asChild>
        <a href={link.href}>
          {link.label}
          <ArrowRightIcon data-icon="inline-end" />
        </a>
      </Button>
    </div>
  )
}

// One sentence at the display size under a small label, with a way on.
function EditorialStatement({ data = more }: { data?: Pick<EditorialMore, "statement"> }) {
  const { statement } = data
  return (
    <section aria-label={statement.label} className="flex flex-col gap-6">
      <Text variant="eyebrow">{statement.label}</Text>
      <PageHeaderTitle level={2} size="display" wrap>
        {statement.claim} <Text inline tone="muted">{statement.rest}</Text>
      </PageHeaderTitle>
      <More link={statement.more} />
    </section>
  )
}

// Figures two up: a number at the display size with what it counts under
// it, and nothing else.
function EditorialFigures({ data = more }: { data?: Pick<EditorialMore, "figures"> }) {
  const { figures } = data
  return (
    <section aria-labelledby="figures" className="flex flex-col gap-6">
      <TwoTone heading={figures.heading} id="figures" />
      <dl className="grid grid-cols-2 gap-x-2 gap-y-10">
        {figures.items.map((item, i) => (
          <div key={i} className="flex flex-col-reverse gap-2">
            <dt><Text variant="quiet">{item.label}</Text></dt>
            <dd><Text variant="figure" size="display">{item.value}</Text></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

// Names two up, as words; a name with a logo shows the logo, a cutout,
// four up. One quiet line under them.
function EditorialNames({ data = more }: { data?: Pick<EditorialMore, "names"> }) {
  const { names } = data
  const logos = names.items.every((item) => item.src)
  return (
    <section aria-labelledby="names" className="flex flex-col gap-6">
      <TwoTone heading={names.heading} id="names" />
      {logos ? (
        <div className="grid grid-cols-4 gap-2">
          {names.items.map((item, i) => (
            <MediaSlot key={i} ratio="square" kind="cutout" src={item.src} alt={item.name} />
          ))}
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-2 gap-y-4">
          {names.items.map((item, i) => (
            <li key={i}><Text variant="strong">{item.name}</Text></li>
          ))}
        </ul>
      )}
      <Text variant="quiet">{names.line}</Text>
    </section>
  )
}

// People: a small portrait in the first of four columns, the name, role
// and a line beside it.
function EditorialPeople({ data = more }: { data?: Pick<EditorialMore, "people"> }) {
  const { people } = data
  return (
    <section aria-labelledby="people" className="flex flex-col gap-6">
      <TwoTone heading={people.heading} id="people" />
      <div className="flex flex-col gap-6">
        {people.items.map((item, i) => (
          <div key={i} className="grid grid-cols-4 gap-2">
            <MediaSlot ratio="4:5" src={item.src} alt={item.alt} />
            <div className="col-span-3 flex flex-col justify-between pl-4">
              <div className="flex flex-col">
                <Text variant="strong">{item.name}</Text>
                <Text variant="quiet">{item.role}</Text>
              </div>
              <Text>{item.line}</Text>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Journal: the newest post as a square tile with its title and date
// inside, then the earlier posts as rows, the date at the end, and a link
// to the rest.
function EditorialJournal({ data = more }: { data?: Pick<EditorialMore, "journal"> }) {
  const { journal } = data
  return (
    <section aria-labelledby="journal" className="flex flex-col gap-6">
      <TwoTone heading={journal.heading} id="journal" />
      {journal.posts[0] ? (
        <a href={journal.posts[0].href}>
          <MediaSlot ratio="square" src={journal.lead.src} alt={journal.lead.alt} caption={{ title: journal.posts[0].title, detail: journal.posts[0].date }} />
        </a>
      ) : null}
      <div className="flex flex-col">
        {journal.posts.slice(1).map((post, i) => (
          <div key={i} className="flex flex-col">
            {i > 0 ? <Separator /> : null}
            <a href={post.href} className="flex items-baseline justify-between gap-4 py-4">
              <Text variant="strong">{post.title}</Text>
              <Text variant="quiet" mono className="shrink-0">{post.date}</Text>
            </a>
          </div>
        ))}
      </div>
      <More link={journal.more} />
    </section>
  )
}

// A history by year: the year in the first of four columns, what happened
// and one line beside it.
function EditorialHistory({ data = more }: { data?: Pick<EditorialMore, "history"> }) {
  const { history } = data
  return (
    <section aria-labelledby="history" className="flex flex-col gap-6">
      <TwoTone heading={history.heading} id="history" />
      <div className="flex flex-col">
        {history.items.map((item, i) => (
          <div key={i} className="flex flex-col">
            {i > 0 ? <Separator /> : null}
            <div className="grid grid-cols-4 items-baseline gap-2 py-4">
              <Text variant="quiet" mono>{item.year}</Text>
              <div className="col-span-3 flex flex-col gap-1 pl-4">
                <Text variant="strong">{item.title}</Text>
                <Text>{item.line}</Text>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// A price list in groups: the group's name in the first of four columns,
// then each name with what it includes and the price at the end of the
// row. A note under the last group.
function EditorialPrices({ data = more }: { data?: Pick<EditorialMore, "prices"> }) {
  const { prices } = data
  return (
    <section id="prices" aria-labelledby="prices-title" className="flex flex-col gap-6">
      <TwoTone heading={prices.heading} id="prices-title" />
      <div className="flex flex-col">
        {prices.groups.map((group, g) => (
          <div key={g} className="flex flex-col">
            {g > 0 ? <Separator /> : null}
            <div className="grid grid-cols-4 gap-2 py-4">
              <Text variant="quiet">{group.name}</Text>
              <div className="col-span-3 flex flex-col gap-4 pl-4">
                {group.items.map((item, i) => (
                  <div key={i} className="flex items-baseline justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <Text variant="strong">{item.name}</Text>
                      <Text>{item.detail}</Text>
                    </div>
                    <Text variant="strong" mono>{item.price}</Text>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Text variant="quiet">{prices.note}</Text>
    </section>
  )
}

// Where to find the place, on a Peek Card at the column's width: the
// address, a line and the way there, then the opening hours and how to
// reach you on the panel under them.
function EditorialVisit({ data = more, brand = site.brand }: { data?: Pick<EditorialMore, "visit">; brand?: string }) {
  const { visit } = data
  return (
    <section id="visit" aria-labelledby="visit-title" className="flex flex-col gap-6">
      <TwoTone heading={visit.heading} id="visit-title" />
      <PeekCard className="md:grid-cols-1">
        <PeekCardIntro className="gap-6">
          <BrandSphere color={brand} />
          <div className="flex flex-col gap-2">
            <PeekCardTitle>{visit.title}</PeekCardTitle>
            <PeekCardDescription>{visit.line}</PeekCardDescription>
          </div>
          <div className="flex">
            <Button variant="secondary" asChild>
              <a href={visit.more.href}>
                {visit.more.label}
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </PeekCardIntro>
        <PeekCardPanel className="md:pt-0" title={visit.panel}>
          {visit.rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4">
              <Text>{row.label}</Text>
              <Text variant="strong" mono>{row.href ? <Link variant="quiet" href={row.href}>{row.value}</Link> : row.value}</Text>
            </div>
          ))}
        </PeekCardPanel>
      </PeekCard>
    </section>
  )
}

// One field to sign up: the address and the button on one row, and a
// promise under it. Once sent, a line with a green dot takes the form's
// place. onSignup gets the address; the site sends it on.
function EditorialSignup({ data = more, onSignup }: { data?: Pick<EditorialMore, "signup">; onSignup?: (email: string) => void }) {
  const { signup } = data
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  return (
    <section id="signup" aria-labelledby="signup-title" className="flex flex-col gap-6">
      <TwoTone heading={signup.heading} id="signup-title" />
      {sent ? (
        <div role="status" className="flex items-center gap-2">
          <StatusDot tone="success" />
          <Text variant="strong">{signup.sent}</Text>
        </div>
      ) : (
        <>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              onSignup?.(email)
              setSent(true)
            }}
          >
            <Input type="email" required aria-label={signup.field} placeholder={signup.placeholder} value={email} onChange={(event) => setEmail(event.target.value)} className="flex-1" />
            <Button type="submit" variant="secondary">{signup.action}</Button>
          </form>
          <Text variant="quiet">{signup.note}</Text>
        </>
      )}
    </section>
  )
}

// A feed in the same column: a page of entries, newest first, for
// anything that comes in a stream: listings, posts, openings, events. A
// display heading and a line, a filter by kind, then the newest entry
// whole: its picture, kind and date, the title at the display size, a few
// facts on one quiet row, a line or two, who posted it and one way on.
// The rest are compact rows on hairlines, each one link: a small square
// picture in the first of four columns, the kind, date, title and facts
// beside it. Then a way to follow the feed on a Peek Card at the column's
// width, and a link to older entries.
type FeedEntry = {
  kind: string
  when: string
  title: string
  facts: string[]
  src?: string
  alt?: string
  text: string
  by: { name: string; detail: string }
  more: PageLink
}
type EditorialFeedData = {
  claim: string
  rest: [string, string, string]
  line: string
  all: string
  entries: FeedEntry[]
  follow: { heading: Heading; title: string; line: string; field: string; placeholder: string; action: string; panel: string; points: string[]; sent: string }
  older: PageLink
}

const entry = (kind: string, picture: boolean): FeedEntry => ({
  kind,
  when: "00 Mon",
  title: "The entry's title, or its headline figure",
  facts: ["One fact", "One fact", "One fact", "Where"],
  ...(picture ? { alt: "The entry's picture." } : {}),
  text: "Two or three lines on the entry: what it is, what makes it worth a look and what to do about it. The rest is behind the link.",
  by: { name: "Full name", detail: "Role or company" },
  more: { label: "Open this entry", href: "#" },
})

const feed: EditorialFeedData = {
  claim: "Latest.",
  rest: ["Everything ", "new", ", newest first."],
  line: "One line on what turns up here and how often.",
  all: "All",
  entries: [entry("First kind", true), entry("Second kind", true), entry("First kind", true), entry("Second kind", true), entry("First kind", true)],
  follow: {
    heading: { claim: "Never miss one.", rest: "New entries, sent as they land." },
    title: "Get them by email",
    line: "One line on how often you write and how to stop.",
    field: "Email",
    placeholder: "name@example.com",
    action: "Sign up",
    panel: "What you get",
    points: ["The first thing people get.", "The second thing people get.", "A promise about what you will not send."],
    sent: "A line that says it worked.",
  },
  older: { label: "Older entries", href: "#" },
}

function FeedBy({ item }: { item: FeedEntry }) {
  return (
    <div className="flex items-center gap-3">
      <BrandSphere tone="empty" size="sm" />
      <Text>
        <Text inline variant="strong">{item.by.name}</Text> {item.by.detail}
      </Text>
    </div>
  )
}

function FeedFacts({ item }: { item: FeedEntry }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      {item.facts.map((fact, f) => (
        <Text key={f} variant="quiet">{fact}</Text>
      ))}
    </div>
  )
}

function EditorialFeed({ data = feed, brand = site.brand, onSignup }: { data?: EditorialFeedData; brand?: string; onSignup?: (email: string) => void }) {
  const [filter, setFilter] = useState("all")
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const kinds = [...new Set(data.entries.map((item) => item.kind))]
  const shown = filter === "all" ? data.entries : data.entries.filter((item) => item.kind === filter)
  const [lead, ...rest] = shown
  return (
    <>
      <section aria-labelledby="feed-title" className="flex flex-col gap-6">
        <PageHeaderTitle level={1} size="display" wrap id="feed-title">
          {data.claim}{" "}
          <Text inline tone="muted">
            {data.rest[0]}
            <Text inline accent={brand}>{data.rest[1]}</Text>
            {data.rest[2]}
          </Text>
        </PageHeaderTitle>
        <Text>{data.line}</Text>
        <ToggleGroup
          variant="outline"
          spacing={1}
          value={[filter]}
          onValueChange={(next: string[]) => next[0] && setFilter(next[0])}
          aria-label="Kinds"
          className="flex-wrap"
        >
          <ToggleGroupItem value="all">{data.all}</ToggleGroupItem>
          {kinds.map((kind) => (
            <ToggleGroupItem key={kind} value={kind}>{kind}</ToggleGroupItem>
          ))}
        </ToggleGroup>
      </section>
      {lead ? (
        <article className="flex flex-col gap-6">
          <MediaSlot ratio="4:3" src={lead.src} alt={lead.alt ?? ""} loading="eager" />
          <div className="flex items-baseline justify-between gap-4">
            <Text variant="eyebrow">{lead.kind}</Text>
            <Text variant="quiet" mono>{lead.when}</Text>
          </div>
          <div className="flex flex-col gap-2">
            <PageHeaderTitle level={2} size="display" wrap>{lead.title}</PageHeaderTitle>
            <FeedFacts item={lead} />
          </div>
          <Text>{lead.text}</Text>
          <div className="flex items-center justify-between gap-4">
            <FeedBy item={lead} />
            <More link={lead.more} />
          </div>
        </article>
      ) : null}
      <div className="flex flex-col">
        {rest.map((item, i) => (
          <article key={i} className="flex flex-col">
            <Separator />
            <a href={item.more.href} className="grid grid-cols-4 gap-2 py-6">
              <MediaSlot ratio="square" src={item.src} alt={item.alt ?? ""} />
              <div className="col-span-3 flex flex-col justify-between gap-2 pl-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <Text variant="eyebrow">{item.kind}</Text>
                    <Text variant="quiet" mono>{item.when}</Text>
                  </div>
                  <Text variant="title">{item.title}</Text>
                </div>
                <FeedFacts item={item} />
              </div>
            </a>
          </article>
        ))}
        <Separator />
      </div>
      <section aria-labelledby="feed-follow" className="flex flex-col gap-6">
        <TwoTone heading={data.follow.heading} id="feed-follow" />
        <PeekCard className="md:grid-cols-1">
          <PeekCardIntro className="gap-6">
            <BrandSphere color={brand} />
            <div className="flex flex-col gap-2">
              <PeekCardTitle>{data.follow.title}</PeekCardTitle>
              <PeekCardDescription>{data.follow.line}</PeekCardDescription>
            </div>
{sent ? (
              <div role="status" className="flex items-center gap-2">
                <StatusDot tone="success" />
                <Text variant="strong">{data.follow.sent}</Text>
              </div>
            ) : (
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault()
                onSignup?.(email)
                setSent(true)
              }}
            >
              <Input type="email" required aria-label={data.follow.field} placeholder={data.follow.placeholder} value={email} onChange={(event) => setEmail(event.target.value)} className="flex-1" />
              <Button type="submit">{data.follow.action}</Button>
            </form>
            )}
          </PeekCardIntro>
          <PeekCardPanel className="md:pt-0" title={data.follow.panel}>
            {data.follow.points.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <BrandSphere size="sm" color={brand} />
                <Text>{point}</Text>
              </div>
            ))}
          </PeekCardPanel>
        </PeekCard>
      </section>
      <More link={data.older} />
    </>
  )
}

function EditorialFeedPage({ data = site }: { data?: EditorialSite }) {
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-16 pt-16 pb-24 md:pt-24">
        <EditorialFeed brand={data.brand} />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

// One entry of the feed as its own page, in the order of the home page's
// hero: the way back with its kind and date; the lead picture with the
// rest four up under it, the last one saying how many more, each opening
// the Lightbox on the whole set; the title at
// the display size and one line; the four figures that decide it, four up;
// the other facts as rows with the label in the first of four columns; the
// words; who to ask, the page's one filled action, on a Peek Card at the
// column's width with what happens next on the panel under it; and more
// entries as tiles with their words inside.
type EditorialEntryData = {
  back: PageLink
  kind: string
  when: string
  claim: string
  rest: string
  line: string
  lead: { src?: string; alt: string }
  pictures: { src?: string; alt: string }[]
  // How many pictures the small row leaves out, shown on its last tile.
  more?: string
  figures: { value: string; label: string }[]
  facts: { label: string; value: string }[]
  about: { heading: Heading; paragraphs: string[] }
  ask: { heading: Heading; name: string; detail: string; line: string; action: PageLink; panel: string; steps: string[] }
  next: { heading: Heading; items: { title: string; detail: string; src?: string; alt: string }[] }
}

const entryPage: EditorialEntryData = {
  back: { label: "All entries", href: "#" },
  kind: "First kind",
  when: "00 Mon",
  claim: "The entry's title.",
  rest: "One more line that places it.",
  line: "One or two sentences that say why this one is worth a look. Short enough to read at a glance.",
  lead: { alt: "The entry's main picture." },
  pictures: [{ alt: "A second picture." }, { alt: "A third picture." }, { alt: "A fourth picture." }, { alt: "More pictures." }],
  more: "00 more",
  figures: [
    { value: "00", label: "Key figure" },
    { value: "00", label: "Key figure" },
    { value: "00", label: "Key figure" },
    { value: "00", label: "Key figure" },
  ],
  facts: [
    { label: "Fact name", value: "Its value" },
    { label: "Fact name", value: "Its value" },
    { label: "Fact name", value: "Its value" },
    { label: "Where", value: "Street, town or area" },
  ],
  about: {
    heading: { claim: "About this.", rest: "The part the facts cannot say." },
    paragraphs: [
      "Two or three short paragraphs on the entry: what it is, what makes it worth a look and who it suits.",
      "Write it the way you would say it to someone standing in front of it. Short sentences, plain words, one idea per paragraph.",
    ],
  },
  ask: {
    heading: { claim: "Ask about this.", rest: "One person, one reply." },
    name: "Full name",
    detail: "Role or company",
    line: "One line on who answers and how soon.",
    action: { label: "Ask about this", href: "#contact" },
    panel: "What happens next",
    steps: ["The first thing that happens after someone asks.", "The second thing, and when.", "How it ends: a visit, a call or a price."],
  },
  next: {
    heading: { claim: "More like this.", rest: "Two more, newest first." },
    items: [
      { title: "Another entry", detail: "Its headline fact", alt: "The entry's picture." },
      { title: "Another entry", detail: "Its headline fact", alt: "The entry's picture." },
    ],
  },
}

function EditorialEntry({ data = entryPage, brand = site.brand }: { data?: EditorialEntryData; brand?: string }) {
  // Every picture opens at full size, the lead first; the arrows step
  // through them all, the ones the small row leaves out included.
  const all = [data.lead, ...data.pictures]
  const items: LightboxItem[] = all.map((picture, i) => ({
    id: String(i),
    title: picture.alt,
    content: (
      <div className="w-full max-w-3xl">
        <MediaSlot ratio="4:3" src={picture.src} alt={picture.alt} loading="eager" />
      </div>
    ),
  }))
  return (
    <>
      <section aria-labelledby="entry-title" className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex items-baseline justify-between gap-4">
            <Text variant="quiet">
              <Link variant="quiet" href={data.back.href}>{data.back.label}</Link> / {data.kind}
            </Text>
            <Text variant="quiet" mono>{data.when}</Text>
          </div>
          <Lightbox items={items}>
            <div className="flex flex-col gap-2">
              <LightboxTrigger index={0} aria-label={data.lead.alt} className="block w-full">
                <MediaSlot ratio="4:3" src={data.lead.src} alt="" loading="eager" />
              </LightboxTrigger>
              <div className="grid grid-cols-4 gap-2">
                {data.pictures.slice(0, 4).map((picture, i) => (
                  <LightboxTrigger key={i} index={i + 1} aria-label={picture.alt} className="block w-full">
                    <MediaSlot
                      ratio="square"
                      src={picture.src}
                      alt=""
                      caption={i === 3 && data.more ? { title: data.more } : undefined}
                    />
                  </LightboxTrigger>
                ))}
              </div>
            </div>
          </Lightbox>
        </div>
        <div className="flex flex-col gap-6">
          <PageHeaderTitle level={1} size="display" wrap id="entry-title">
            {data.claim} <Text inline tone="muted">{data.rest}</Text>
          </PageHeaderTitle>
          <Text>{data.line}</Text>
        </div>
        <dl className="grid grid-cols-4 gap-2">
          {data.figures.map((figure, i) => (
            <div key={i} className="flex flex-col-reverse gap-1">
              <dt><Text variant="quiet">{figure.label}</Text></dt>
              <dd><Text variant="figure" size="display">{figure.value}</Text></dd>
            </div>
          ))}
        </dl>
        <dl className="flex flex-col">
          {data.facts.map((fact, i) => (
            <div key={i} className="flex flex-col">
              <Separator />
              <div className="grid grid-cols-4 items-baseline gap-2 py-4">
                <dt><Text variant="quiet">{fact.label}</Text></dt>
                <dd className="col-span-3 pl-4"><Text variant="strong">{fact.value}</Text></dd>
              </div>
            </div>
          ))}
        </dl>
      </section>
      <section aria-labelledby="entry-about" className="flex flex-col gap-6">
        <TwoTone heading={data.about.heading} id="entry-about" />
        <div className="flex flex-col gap-4">
          {data.about.paragraphs.map((paragraph) => (
            <Text key={paragraph}>{paragraph}</Text>
          ))}
        </div>
      </section>
      <section id="contact" aria-labelledby="entry-ask" className="flex flex-col gap-6">
        <TwoTone heading={data.ask.heading} id="entry-ask" />
        <PeekCard className="md:grid-cols-1">
          <PeekCardIntro className="gap-6">
            <div className="flex items-center gap-3">
              <BrandSphere color={brand} />
              <span className="flex flex-col">
                <Text variant="strong">{data.ask.name}</Text>
                <Text variant="quiet">{data.ask.detail}</Text>
              </span>
            </div>
            <PeekCardDescription>{data.ask.line}</PeekCardDescription>
            <div className="flex">
              <Button asChild>
                <a href={data.ask.action.href}>
                  {data.ask.action.label}
                  <ArrowUpRightIcon data-icon="inline-end" />
                </a>
              </Button>
            </div>
          </PeekCardIntro>
          <PeekCardPanel className="md:pt-0" title={data.ask.panel}>
            {data.ask.steps.map((step, i) => (
              <div key={i} className="flex items-baseline gap-3">
                <Text variant="quiet" mono>{number(i)}</Text>
                <Text>{step}</Text>
              </div>
            ))}
          </PeekCardPanel>
        </PeekCard>
      </section>
      <section aria-labelledby="entry-next" className="flex flex-col gap-6">
        <TwoTone heading={data.next.heading} id="entry-next" />
        <div className="grid grid-cols-2 gap-2">
          {data.next.items.map((item, i) => (
            <MediaSlot key={i} ratio="4:5" src={item.src} alt={item.alt} caption={{ title: item.title, detail: item.detail }} />
          ))}
        </div>
        <More link={data.back} />
      </section>
    </>
  )
}

function EditorialEntryPage({ data = site }: { data?: EditorialSite }) {
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <EditorialEntry />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

// A fuller page: the hero, then every extra section in the column.
function EditorialSectionsPage({ data = site }: { data?: EditorialSite }) {
  return (
    <SiteColumn>
      <EditorialHeader data={data} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        <EditorialHero data={data} />
        <EditorialStatement />
        <EditorialFigures />
        <EditorialPrices />
        <EditorialPeople />
        <EditorialNames />
        <EditorialHistory />
        <EditorialJournal />
        <EditorialVisit brand={data.brand} />
        <EditorialInvitation data={data} />
        <EditorialSignup />
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

// Every section by name, so a page can be put together from any of them
// in any order: the header and footer hold it, the list says what goes
// between. group sorts them in a picker; shape is what a section is made
// of, which is what must not repeat back to back; Section draws one with
// its own placeholder words. Each is exported under its own name too.
type EditorialShape = "lead" | "picture" | "tiles" | "list" | "words" | "figures" | "people" | "card" | "form"
type EditorialSection = { id: string; shape: EditorialShape; name: string; group: "Open" | "Show" | "Tell" | "Prove" | "Act"; export: string; Section: () => ReactNode }

const editorialSections: EditorialSection[] = [
  { id: "hero", shape: "lead", name: "Hero", group: "Open", export: "EditorialHero", Section: () => <EditorialHero /> },
  { id: "statement", shape: "lead", name: "Statement", group: "Open", export: "EditorialStatement", Section: () => <EditorialStatement /> },
  { id: "photo", shape: "picture", name: "Photo", group: "Show", export: "EditorialPhoto", Section: () => <EditorialPhoto /> },
  { id: "gallery", shape: "tiles", name: "Gallery", group: "Show", export: "EditorialGallery", Section: () => <EditorialGallery /> },
  { id: "examples", shape: "tiles", name: "Examples", group: "Show", export: "EditorialExamples", Section: () => <EditorialExamples /> },
  { id: "screen", shape: "picture", name: "Product screen", group: "Show", export: "EditorialScreen", Section: () => <EditorialScreen /> },
  { id: "features", shape: "tiles", name: "Features", group: "Show", export: "EditorialFeatures", Section: () => <EditorialFeatures /> },
  { id: "story", shape: "words", name: "Story", group: "Tell", export: "EditorialStory", Section: () => <EditorialStory /> },
  { id: "services", shape: "list", name: "Services", group: "Tell", export: "EditorialServiceList", Section: () => <EditorialServiceList /> },
  { id: "how", shape: "card", name: "How it works", group: "Tell", export: "EditorialHow", Section: () => <EditorialHow /> },
  { id: "people", shape: "people", name: "People", group: "Tell", export: "EditorialPeople", Section: () => <EditorialPeople /> },
  { id: "history", shape: "list", name: "History", group: "Tell", export: "EditorialHistory", Section: () => <EditorialHistory /> },
  { id: "journal", shape: "picture", name: "Journal", group: "Tell", export: "EditorialJournal", Section: () => <EditorialJournal /> },
  { id: "figures", shape: "figures", name: "Figures", group: "Prove", export: "EditorialFigures", Section: () => <EditorialFigures /> },
  { id: "proof", shape: "words", name: "Customer words", group: "Prove", export: "EditorialProof", Section: () => <EditorialProof /> },
  { id: "names", shape: "words", name: "Names", group: "Prove", export: "EditorialNames", Section: () => <EditorialNames /> },
  { id: "prices", shape: "list", name: "Prices", group: "Act", export: "EditorialPrices", Section: () => <EditorialPrices /> },
  { id: "plans", shape: "card", name: "Plans", group: "Act", export: "EditorialPlans", Section: () => <EditorialPlans /> },
  { id: "enquiry", shape: "card", name: "Enquiry", group: "Act", export: "EditorialEnquiry", Section: () => <EditorialEnquiry /> },
  { id: "visit", shape: "card", name: "Find us", group: "Act", export: "EditorialVisit", Section: () => <EditorialVisit /> },
  { id: "invitation", shape: "picture", name: "Invitation", group: "Act", export: "EditorialInvitation", Section: () => <EditorialInvitation /> },
  { id: "signup", shape: "form", name: "Sign up", group: "Act", export: "EditorialSignup", Section: () => <EditorialSignup /> },
  { id: "questions", shape: "list", name: "Questions", group: "Act", export: "EditorialQuestions", Section: () => <EditorialQuestions /> },
]

// How a page reads when its sections stand in this order: one note for
// each section that is out of place or repeats the one above it.
const repeats: Partial<Record<EditorialShape, string>> = {
  picture: "Two pictures back to back",
  tiles: "Two picture grids back to back",
  list: "Two lists back to back",
  words: "Two blocks of words back to back",
}
const closers = ["signup", "questions"]

function editorialNotes(ids: string[]) {
  const chosen = ids.map((id) => editorialSections.find((section) => section.id === id)).filter((section) => section !== undefined)
  const notes: { id: string; note: string }[] = []
  chosen.forEach((section, i) => {
    const above = chosen[i - 1]
    if (section.shape === "lead" && above && above.shape !== "lead") notes.push({ id: section.id, note: "Opens a page, so it reads oddly lower down" })
    else if (above && above.shape === section.shape && repeats[section.shape]) notes.push({ id: section.id, note: repeats[section.shape] ?? "" })
    else if (closers.includes(section.id) && chosen.slice(i + 1).some((later) => !closers.includes(later.id))) notes.push({ id: section.id, note: "Closes a page, so it reads oddly higher up" })
  })
  return notes
}

// The same sections in the order that reads best: openers first, closers
// last, the rest in the order a visitor asks (show, tell, prove, act) with
// no two of one shape back to back where another order avoids it.
function arrangeEditorial(ids: string[]) {
  const rank = (id: string) => editorialSections.findIndex((section) => section.id === id)
  const chosen = [...new Set(ids)].filter((id) => rank(id) >= 0).sort((a, b) => rank(a) - rank(b))
  const shape = (id: string) => editorialSections[rank(id)].shape
  const open = chosen.filter((id) => shape(id) === "lead")
  const close = chosen.filter((id) => closers.includes(id))
  const rest = chosen.filter((id) => !open.includes(id) && !close.includes(id))
  const middle: string[] = []
  while (rest.length) {
    const above = middle.at(-1) ?? open.at(-1)
    const next = rest.findIndex((id) => !above || shape(id) !== shape(above))
    middle.push(...rest.splice(Math.max(next, 0), 1))
  }
  return [...open, ...middle, ...close]
}

// A section added to a page, in the place where it reads best, leaving the
// order already there as it is.
function placeEditorial(ids: string[], id: string) {
  const ideal = arrangeEditorial([...ids, id]).indexOf(id)
  let best = [...ids, id]
  let score = Infinity
  for (let at = 0; at <= ids.length; at++) {
    const tried = [...ids.slice(0, at), id, ...ids.slice(at)]
    const cost = editorialNotes(tried).length * 100 + Math.abs(at - ideal)
    if (cost < score) [best, score] = [tried, cost]
  }
  return best
}

// The product site's placeholder words, for a tool that fills a page in.
const editorialProduct = product

// A page put together from a list of section ids, in that order. The
// first section leads the page.
// hero names a full bleed look for a page that opens on the hero ("bleed",
// "bleed-centre", "bleed-plain", "bleed-plain-centre"); picture fills it.
function EditorialComposed({ sections, data = site, hero, picture }: { sections: string[]; data?: EditorialSite; hero?: string; picture?: { src: string; srcDark?: string } }) {
  const chosen = sections.map((id) => editorialSections.find((section) => section.id === id)).filter((section) => section !== undefined)
  const bleeds = hero?.startsWith("bleed") && chosen[0]?.id === "hero"
  const media = bleeds ? { ...picture, bleed: true, fade: !hero?.includes("plain") } : undefined
  const align = bleeds && hero?.includes("centre") ? ("center" as const) : undefined
  const tone = media ? pictureTone({ ...data.hero, media: { alt: "", ...data.hero.media, ...media } }) : ""
  return (
    <SiteColumn>
      <EditorialHeader data={data} tone={tone} />
      <main className="flex flex-col gap-32 pt-16 pb-24 md:pt-24">
        {chosen.map(({ id, Section }, i) => (i === 0 ? <EditorialLead key={id}>{media ? <EditorialHero data={data} media={media} align={align} /> : <Section />}</EditorialLead> : <Section key={id} />))}
      </main>
      <div className="pb-10">
        <EditorialFooter data={data} />
      </div>
    </SiteColumn>
  )
}

// The wide product site (state "Product, wide"): the page runs the whole
// window on Site Grid instead of the column. Each section opens with a
// sentence in the rail, its first words in the text colour, and a one-tone
// heading in the content; the hero keeps the one accented word. A ruled
// line for what is new, the product's screen in glass on a picture band,
// what it does as rows two up, the ways in, plans side by side, questions
// and a footer on the same lines. The rail's sentence stays in view while
// its section scrolls past.
type EditorialWide = SiteChrome & {
  pages: PageLink[]
  hero: { claim: string; rest: [string, string, string]; line: string; second: PageLink; usedBy: { label: string; names: string[] } }
  news?: { label: string; title: string; date: string; href: string }
  picture: { src: string; srcDark?: string }
  screen: { src?: string; srcDark?: string; alt: string }
  tools: { lead: string; rail: string; heading: string; items: { name: string; line: string; href?: string }[]; more?: PageLink }
  ways: { lead: string; rail: string; heading: string; items: { icon: ComponentType<{ className?: string }>; name: string; line: string; count: string; href: string }[] }
  pricing: EditorialProduct["pricing"] & { lead: string; rail: string; title: string }
  questions: { lead: string; rail: string; heading: string; items: { question: string; answer: string }[]; more?: PageLink }
  footer: { line: string; groups: { label: string; links: PageLink[] }[]; address: string }
}

const wide: EditorialWide = {
  name: "Maré",
  brand: "#2f6f8f",
  contact: { label: "Start free", href: "#start" },
  account: { label: "Sign in", href: "#sign-in" },
  pages: [
    { label: "Features", href: "#features" },
    { label: "Plans", href: "#plans" },
    { label: "Questions", href: "#questions" },
  ],
  hero: {
    claim: "Your lessons booked.",
    rest: ["Your ", "mornings", " back."],
    line: "Bookings, boards and payments for surf schools, in one calm place. Pupils book in a minute, you see the day at a glance.",
    second: { label: "See a school's week", href: "#screen" },
    usedBy: { label: "Used by schools in", names: ["Ericeira", "Peniche", "Costa da Caparica"] },
  },
  news: { label: "New in Maré", title: "Swap a lesson when the swell drops", date: "18 Dec 2026", href: "#new" },
  picture: { src: "/blocks/editorial/clouds-day.webp", srcDark: "/blocks/editorial/clouds-night.webp" },
  screen: { src: "/blocks/editorial/screen-day.webp", srcDark: "/blocks/editorial/screen-night.webp", alt: "A school's messages, sorted by what each needs, with a reply ready to send." },
  tools: {
    lead: "Every plan does everything.",
    rail: "Only the number of pupils changes, and there is no top tier to be talked into.",
    heading: "Nobody likes finding what they need on the plan above",
    items: [
      { name: "Bookings", line: "Pupils pick a lesson and pay in a minute, on any phone.", href: "#bookings" },
      { name: "Today", line: "Every lesson, coach and board for the day on one screen.", href: "#today" },
      { name: "Swell swaps", line: "Move a whole morning when the sea says no, with one message.", href: "#swaps" },
      { name: "Boards and suits", line: "Know what is out, what is wet and what needs a repair.", href: "#gear" },
      { name: "Coaches", line: "Rotas, hours and who teaches which level.", href: "#coaches" },
      { name: "Payments", line: "Cards, deposits and refunds, settled every morning.", href: "#payments" },
      { name: "Packs and passes", line: "Five lessons, ten lessons, a summer pass.", href: "#packs" },
      { name: "Reports", line: "The season so far, in figures you can hand to your accountant.", href: "#reports" },
    ],
    more: { label: "See every feature", href: "#features" },
  },
  ways: {
    lead: "Set up in an afternoon.",
    rail: "Bring your bookings over and keep teaching while you do.",
    heading: "The hardest part of switching is deciding to",
    items: [
      { icon: UploadIcon, name: "Bring your bookings", line: "Your diary and your pupils come with you.", count: "12 tools", href: "#import" },
      { icon: LinkIcon, name: "Add it to your site", line: "One line, and your site takes bookings.", count: "20 site builders", href: "#site" },
      { icon: TagIcon, name: "Take payments", line: "Cards, wallets and transfers, paid out daily.", count: "6 providers", href: "#payments" },
    ],
  },
  pricing: {
    lead: "Plans.",
    rail: "Move up in a busy summer, back down in the winter.",
    title: "Pay more only in the months you teach more",
    heading: { claim: "Plans.", rest: "" },
    chosen: 0,
    items: [
      { name: "By the season", price: "€19", per: "a month", line: "For up to 300 lessons a month. Every feature, no card to start.", points: ["Bookings and payments", "Up to 8 coaches", "Swell swaps"], action: { label: "Start free for 15 days", href: "#start" } },
      { name: "For clubs", price: "€0", per: "a month", line: "For a club that teaches for free, as long as it stays one.", points: ["Up to 100 lessons a month", "Every feature", "Reviewed by hand"], action: { label: "Apply for a club plan", href: "#clubs" } },
    ],
  },
  questions: {
    lead: "Questions,",
    rail: "and the short answers, before you switch.",
    heading: "What schools ask before they switch",
    items: [
      { question: "Will it work with my site?", answer: "If your site can take one line of code, yes. There are guides for the common site builders." },
      { question: "Can I bring my bookings over?", answer: "Yes. Your diary, pupils and packs come with you, and nothing already booked moves." },
      { question: "Do I need a card to start?", answer: "No. Try it free for 15 days and add a card when you are ready to stay." },
      { question: "What happens in a quiet month?", answer: "Move down a plan, or pause until the season starts again. Your data stays." },
    ],
    more: { label: "Ask us anything else", href: "#contact" },
  },
  footer: {
    line: "Bookings for surf schools, made in Lisbon.",
    groups: [
      { label: "Product", links: [{ label: "Features", href: "#features" }, { label: "Plans", href: "#plans" }, { label: "What is new", href: "#new" }] },
      { label: "Help", links: [{ label: "Get started", href: "#start" }, { label: "Bring your bookings", href: "#import" }, { label: "Contact", href: "#contact" }] },
      { label: "Legal", links: [{ label: "Privacy", href: "#privacy" }, { label: "Terms", href: "#terms" }] },
    ],
    address: "Rua da Praia 12, Lisboa",
  },
}

function EditorialWideHeader({ data = wide }: { data?: EditorialWide }) {
  const action = data.account ?? data.contact
  return (
    <SiteGridRow
      bar
      className="h-16"
      start={
        <a href={data.home ?? "#"} className="flex min-w-0 items-center gap-2.5">
          <Brand data={data} />
        </a>
      }
    >
      <div className="flex items-center justify-end gap-2 md:justify-between">
        <nav aria-label="Main" className="flex items-center gap-1 max-md:hidden">
          {data.pages.map((page) => (
            <Button key={page.label} variant="ghost" size="lg" asChild>
              <a href={page.href}>{page.label}</a>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="lg" className="max-md:hidden" asChild>
            <a href={action.href}>{action.label}</a>
          </Button>
          <Button size="lg" asChild>
            <a href={data.contact.href}>{data.contact.label}</a>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-lg" aria-label="Pages" className="md:hidden" />}>
              <MenuIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {[...data.pages, action].map((page) => (
                <DropdownMenuItem key={page.label} asChild>
                  <a href={page.href}>{page.label}</a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <ThemeToggle className="size-8" />
        </div>
      </div>
    </SiteGridRow>
  )
}

function EditorialWideHero({ data = wide }: { data?: EditorialWide }) {
  const { hero } = data
  const usedBy = (
    <div className="flex flex-col gap-3">
      <Text variant="strong">{hero.usedBy.label}</Text>
      <div className="flex flex-wrap gap-x-4 gap-y-1 md:flex-col">
        {hero.usedBy.names.map((name) => (
          <Text key={name} variant="muted">{name}</Text>
        ))}
      </div>
    </div>
  )
  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-12">
      <SiteGridRow start={<div className="max-md:hidden">{usedBy}</div>}>
        <div className="flex flex-col gap-8">
          <PageHeaderTitle level={1} size="display" id="hero-title">
            {hero.claim}
            <br className="max-md:hidden" />{" "}
            {hero.rest[0]}
            <Text inline accent={data.brand}>{hero.rest[1]}</Text>
            {hero.rest[2]}
          </PageHeaderTitle>
          <div className="max-w-110">
            <Text variant="muted">{hero.line}</Text>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="lg" asChild>
              <a href={data.contact.href}>{data.contact.label}</a>
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <a href={hero.second.href}>
                {hero.second.label}
                <ArrowDownRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
          <div className="md:hidden">{usedBy}</div>
        </div>
      </SiteGridRow>
      {data.news ? (
        <SiteGridRow rule href={data.news.href} start={<Text variant="strong">{data.news.label}</Text>}>
          <span className="flex flex-col gap-x-8 md:flex-row">
            <Text inline>{data.news.title}</Text>
            <Text inline tone="muted">{data.news.date}</Text>
          </span>
        </SiteGridRow>
      ) : null}
    </section>
  )
}

function EditorialWideScreenBand({ data = wide }: { data?: EditorialWide }) {
  return (
    <SiteGridSection id="screen" aria-label="The product" full>
      <SiteGridPicture cut src={data.picture.src} srcDark={data.picture.srcDark}>
        <ScreenStage look="glass" screenHeight={800} src={data.screen.src} srcDark={data.screen.srcDark} alt={data.screen.alt} />
      </SiteGridPicture>
    </SiteGridSection>
  )
}

function EditorialWideTools({ data = wide }: { data?: EditorialWide }) {
  const { tools } = data
  return (
    <SiteGridSection id="features" aria-labelledby="tools-title" lead={tools.lead} rail={tools.rail}>
      <PageHeaderTitle level={2} size="heading" wrap id="tools-title">{tools.heading}</PageHeaderTitle>
      <div className="flex flex-col gap-8">
        <SiteGridRows>
          {tools.items.map((item) => (
            <SiteGridRowItem key={item.name} name={item.name} line={item.line} href={item.href} />
          ))}
        </SiteGridRows>
        {tools.more ? (
          <div className="flex">
            <Button variant="ghost" size="lg" className="-ms-3" asChild>
              <a href={tools.more.href}>
                {tools.more.label}
                <ArrowDownRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ) : null}
      </div>
    </SiteGridSection>
  )
}

function EditorialWideWays({ data = wide }: { data?: EditorialWide }) {
  const { ways } = data
  return (
    <SiteGridSection aria-labelledby="ways-title" lead={ways.lead} rail={ways.rail}>
      <PageHeaderTitle level={2} size="heading" wrap id="ways-title">{ways.heading}</PageHeaderTitle>
      <SitePanels columns={3}>
        {ways.items.map(({ icon: Icon, name, line, count, href }) => (
          <SitePanel key={name} className="gap-6">
            <CardIcon>
              <Icon />
            </CardIcon>
            <div className="flex flex-col gap-1">
              <Text variant="strong">{name}</Text>
              <Text variant="muted">{line}</Text>
            </div>
            <SitePanelFoot className="pt-6">
              <SiteGridLink href={href}>{count}</SiteGridLink>
            </SitePanelFoot>
          </SitePanel>
        ))}
      </SitePanels>
    </SiteGridSection>
  )
}

function EditorialWidePricing({ data = wide }: { data?: EditorialWide }) {
  const { pricing } = data
  return (
    <SiteGridSection id="plans" aria-labelledby="pricing-title" lead={pricing.lead} rail={pricing.rail}>
      <PageHeaderTitle level={2} size="heading" wrap id="pricing-title">{pricing.title}</PageHeaderTitle>
      <SitePanels columns={2}>
        {pricing.items.map((plan, i) => {
          const chosen = i === pricing.chosen
          return (
            <SitePanel key={plan.name} className="gap-8 md:p-8">
              <div className="flex flex-col gap-4">
                <Text variant="strong">{plan.name}</Text>
                <div className="flex items-baseline gap-2">
                  <Text variant="figure" size="display">{plan.price}</Text>
                  {plan.per ? <Text variant="muted">{plan.per}</Text> : null}
                </div>
                <Text variant="muted">{plan.line}</Text>
              </div>
              <div className="flex flex-col gap-2">
                {plan.points.map((point) => (
                  <div key={point} className="flex gap-2">
                    <Text variant="muted" className="flex h-6 items-center">
                      <CheckIcon />
                    </Text>
                    <Text>{point}</Text>
                  </div>
                ))}
              </div>
              <SitePanelFoot>
                <Button variant={chosen ? "default" : "outline"} size="lg" asChild>
                  <a href={plan.action.href}>
                    {plan.action.label}
                    <ArrowDownRightIcon data-icon="inline-end" />
                  </a>
                </Button>
              </SitePanelFoot>
            </SitePanel>
          )
        })}
      </SitePanels>
    </SiteGridSection>
  )
}

function EditorialWideQuestions({ data = wide }: { data?: EditorialWide }) {
  const { questions } = data
  return (
    <SiteGridSection id="questions" aria-labelledby="questions-title" lead={questions.lead} rail={questions.rail}>
      <PageHeaderTitle level={2} size="heading" wrap id="questions-title">{questions.heading}</PageHeaderTitle>
      <div className="flex flex-col gap-8">
        <Accordion>
          {questions.items.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                <Text>{answer}</Text>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {questions.more ? (
          <div className="flex">
            <Button variant="ghost" size="lg" className="-ms-3" asChild>
              <a href={questions.more.href}>
                {questions.more.label}
                <ArrowDownRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        ) : null}
      </div>
    </SiteGridSection>
  )
}

function EditorialWideFooter({ data = wide }: { data?: EditorialWide }) {
  const { footer } = data
  return (
    <footer className="flex flex-col gap-16">
      <SiteGridRow
        rule
        start={
          <div className="flex flex-col gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Brand data={data} />
            </div>
            <Text variant="muted" className="max-w-60">{footer.line}</Text>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {footer.groups.map((group) => (
            <nav key={group.label} aria-label={group.label} className="flex flex-col gap-3">
              <Text variant="strong" trim>{group.label}</Text>
              <div className="flex flex-col gap-2">
                {group.links.map((l) => (
                  <Text key={l.label}>
                    <Link variant="quiet" href={l.href}>{l.label}</Link>
                  </Text>
                ))}
              </div>
            </nav>
          ))}
          <div className="flex flex-col gap-3">
            <Text variant="strong" trim>Find us</Text>
            <Text variant="muted">{footer.address}</Text>
          </div>
        </div>
      </SiteGridRow>
      <div className="flex flex-col gap-4">
        <HalftoneField seed={data.name} speed={0} className="h-24 w-full" />
        <div className="flex items-center justify-between gap-4">
          <Text variant="quiet">
            © {new Date().getFullYear()} {data.name}
          </Text>
          <Text variant="quiet">
            <Link href="#">Back to top</Link>
          </Text>
        </div>
      </div>
    </footer>
  )
}

function EditorialProductWide({ data = wide }: { data?: EditorialWide }) {
  return (
    <SiteGrid>
      <EditorialWideHeader data={data} />
      <SiteGridMain>
        <div className="flex flex-col gap-16">
          <EditorialWideHero data={data} />
          <EditorialWideScreenBand data={data} />
        </div>
        <EditorialWideTools data={data} />
        <EditorialWideWays data={data} />
        <EditorialWidePricing data={data} />
        <EditorialWideQuestions data={data} />
      </SiteGridMain>
      <div className="pb-10">
        <EditorialWideFooter data={data} />
      </div>
    </SiteGrid>
  )
}

type EditorialState = "one-page" | "home" | "fuller" | "wide" | "how" | "services" | "can-do" | "sections" | "feed" | "entry"

// The one-page site, the product site's home or How it works, or the
// services site's home or What we can do, as the stage's state picks.
// picture fills the full bleed states' hero, with its Night version if given.
function EditorialPageBlock({ data = site, state = "one-page", picture }: { data?: EditorialSite; state?: string; picture?: { src: string; srcDark?: string } }) {
  const current = state as EditorialState
  if (current === "home") return <EditorialProductHome />
  if (current === "fuller") return <EditorialProductFuller />
  if (current === "wide") return <EditorialProductWide />
  if (current === "how") return <EditorialHowPage />
  if (current === "services") return <EditorialServicesHome />
  if (current === "can-do") return <EditorialExamplesPage />
  if (state.startsWith("bleed")) {
    const media = { alt: data.hero.media?.alt ?? "", ...data.hero.media, ...picture, bleed: true, fade: !state.includes("plain") }
    const align = state.includes("centre") ? ("center" as const) : undefined
    return <EditorialPageBlock data={{ ...data, hero: { ...data.hero, align, media } }} />
  }
  if (state.startsWith("compose:")) {
    const [ids, hero] = state.slice(8).split("|")
    return <EditorialComposed sections={ids.split(",").filter(Boolean)} data={data} hero={hero} picture={picture} />
  }
  if (current === "entry") return <EditorialEntryPage data={data} />
  if (current === "feed") return <EditorialFeedPage data={data} />
  if (current === "sections") return <EditorialSectionsPage data={data} />
  return (
    <SiteColumn>
      <EditorialHeader data={data} tone={pictureTone(data.hero)} />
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
  EditorialProductWide,
  EditorialHowPage,
  EditorialScreen,
  EditorialFeatures,
  EditorialPlans,
  EditorialSteps,
  EditorialProductFuller,
  EditorialWideScreen,
  EditorialTools,
  EditorialWays,
  EditorialPricing,
  EditorialServicesHome,
  EditorialExamplesPage,
  EditorialServiceList,
  EditorialProof,
  EditorialExamples,
  EditorialEnquiry,
  EditorialStatement,
  EditorialFigures,
  EditorialNames,
  EditorialPeople,
  EditorialJournal,
  EditorialHistory,
  EditorialPrices,
  EditorialVisit,
  EditorialSignup,
  EditorialFeed,
  EditorialEntry,
  EditorialComposed,
  EditorialLead,
  editorialSections,
  editorialProduct,
  editorialNotes,
  arrangeEditorial,
  placeEditorial,
}
export type { EditorialSection, EditorialSite, EditorialProduct, EditorialWide, EditorialServices, EditorialMore, EnquiryRequest }

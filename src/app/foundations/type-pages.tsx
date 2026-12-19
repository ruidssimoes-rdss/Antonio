import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Text } from "@/components/ui/text"

import { SpecItem, SpecList, SpecPage, SpecRules, SpecSection } from "./spec-list"
import { faces, styleRows } from "./type-values"

// The Type pages (8 Dec): Faces, Text, Headings, Figures and Code, each a
// few specimen lists. Sizes come from globals.css, faces from layout.tsx,
// at build time.

const line = "Book a surf lesson at Carcavelos before the tide turns"

function row(key: string) {
  const found = styleRows().find((style) => style.key === key)
  return found ? `${found.px}px/${found.line}px` : ""
}

function FacesPage() {
  const [inter, mono] = faces()
  return (
    <SpecPage title="Faces" intro="Inter for text, Geist Mono for code. Weights 400 and 500.">
      <SpecSection title={inter?.name ?? "Inter"}>
        <SpecList>
          <SpecItem chips={["font-normal", { value: "400", copy: false }]}>
            <p className="truncate text-heading">{line}</p>
          </SpecItem>
          <SpecItem chips={["font-medium", { value: "500", copy: false }]}>
            <p className="truncate text-heading font-medium">{line}</p>
          </SpecItem>
          <SpecItem chips={[{ value: "italic, one word", copy: false }]}>
            <p className="truncate text-heading">
              Book a <em>surf</em> lesson at Carcavelos
            </p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title={mono?.name ?? "Geist Mono"}>
        <SpecList>
          <SpecItem chips={["font-mono", { value: "400", copy: false }]}>
            <p className="truncate font-mono text-heading">{line}</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Glyphs">
        <SpecList>
          <SpecItem chips={[{ value: "Latin, Latin extended", copy: false }]}>
            <p className="truncate text-heading">Aa Bb Cc ã ç é õ ü ß ø € £ %</p>
          </SpecItem>
          <SpecItem chips={[{ value: "{ } [ ] < > = /", copy: false }]}>
            <p className="truncate font-mono text-heading">0123456789 {"{ } [ ] < > = /"}</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
    </SpecPage>
  )
}

function TextPage() {
  return (
    <SpecPage title="Text" intro="Body 13px. Secondary text changes colour, never size.">
      <SpecSection title="Sizes">
        <SpecList>
          <SpecItem chips={["text-sm", { value: row("body"), copy: false }]}>
            <p className="truncate text-sm">Body text</p>
          </SpecItem>
          <SpecItem chips={['variant="reading"', { value: row("reading"), copy: false }]}>
            <Text variant="reading" className="max-w-100 text-foreground">
              Reading text, for two lines or more. Meet at the blue tower at 8:45.
            </Text>
          </SpecItem>
          <SpecItem chips={["text-xs", { value: row("small"), copy: false }]}>
            <p className="truncate text-xs">Small text</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Weights">
        <SpecList>
          <SpecItem chips={["font-normal", { value: "400", copy: false }]}>
            <p className="text-sm">Regular</p>
          </SpecItem>
          <SpecItem chips={["font-medium", { value: "500", copy: false }]}>
            <p className="text-sm font-medium">Medium</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Colours">
        <SpecList>
          <SpecItem chips={["text-foreground"]}>
            <p className="text-sm text-foreground">Primary text</p>
          </SpecItem>
          <SpecItem chips={["text-muted-foreground"]}>
            <p className="text-sm text-muted-foreground">Secondary text</p>
          </SpecItem>
          <SpecItem chips={['variant="quiet"', "text-xs text-muted-foreground"]}>
            <p className="text-xs text-muted-foreground">Quiet text, 12px</p>
          </SpecItem>
          <SpecItem chips={['tone="success"']}>
            <Text tone="success">Paid</Text>
          </SpecItem>
          <SpecItem chips={['tone="warning"']}>
            <Text tone="warning">Due tomorrow</Text>
          </SpecItem>
          <SpecItem chips={['tone="destructive"']}>
            <Text tone="destructive">Card declined</Text>
          </SpecItem>
          <SpecItem chips={['tone="cobalt"']}>
            <Text tone="cobalt">Today</Text>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules
        items={[
          "13px for body, 12px for meta. Larger styles only for figures, titles and heroes.",
          "Reading (13px on 20px) for text of two lines or more.",
          "Two weights. 500 for what you act on or scan for, 400 for everything else.",
          "Secondary text is muted-foreground, never a smaller size.",
        ]}
      />
    </SpecPage>
  )
}

function HeadingsPage() {
  const display = "truncate text-display weight-display"
  const heading = "truncate text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium"
  const section = "truncate text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium"
  const lead = "text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing)"
  return (
    <SpecPage title="Headings" intro="One ladder, two registers. Display at 400, heads at 500, one big jump at the top.">
      <SpecSection title="In an app">
        <SpecList>
          <SpecItem chips={["text-display", { value: row("display"), copy: false }]}>
            <p className={display}>Surf season</p>
          </SpecItem>
          <SpecItem chips={["text-page-title", { value: row("page-title"), copy: false }]}>
            <p className={heading}>Surf season</p>
          </SpecItem>
          <SpecItem chips={['variant="title"', { value: row("title"), copy: false }]}>
            <p className="truncate text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium">Surf season</p>
          </SpecItem>
          <SpecItem chips={["text-section", { value: row("section"), copy: false }]}>
            <p className={section}>Surf season</p>
          </SpecItem>
          <SpecItem chips={["text-lead", { value: row("lead"), copy: false }]}>
            <p className={lead}>Lessons for every level, from your first wave.</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="On a site">
        <div data-register="site">
          <SpecList>
            <SpecItem chips={["text-display", { value: "36px/40px", copy: false }]}>
              <p className={display}>Surf season</p>
            </SpecItem>
            <SpecItem chips={["text-section", { value: "24px/32px", copy: false }]}>
              <p className={section}>Surf season</p>
            </SpecItem>
            <SpecItem chips={["text-lead", { value: "20px/28px", copy: false }]}>
              <p className={lead}>Lessons for every level, from your first wave.</p>
            </SpecItem>
            <SpecItem chips={['variant="reading"', { value: "15px/24px", copy: false }]}>
              <Text variant="reading">Small groups, a coach in the water with you, and boards for every size. Book a morning, we bring the rest.</Text>
            </SpecItem>
          </SpecList>
        </div>
      </SpecSection>
      <SpecSection title="Above a heading">
        <SpecList>
          <SpecItem chips={['variant="eyebrow"', { value: row("small-medium"), copy: false }]}>
            <Text variant="eyebrow">December</Text>
          </SpecItem>
          <SpecItem chips={['tone="muted"']}>
            <p className={heading}>
              Bookings <Text inline tone="muted">for all schools</Text>
            </p>
          </SpecItem>
        </SpecList>
      </SpecSection>
    </SpecPage>
  )
}

function FiguresPage() {
  return (
    <SpecPage title="Figures" intro="Counted, priced or compared values use tabular figures.">
      <SpecSection title="Sizes">
        <SpecList>
          <SpecItem chips={['variant="figure"', 'size="display"', { value: row("display"), copy: false }]}>
            <Text variant="figure" size="display">
              €12,480
            </Text>
          </SpecItem>
          <SpecItem chips={['variant="figure"', { value: row("figure"), copy: false }]}>
            <Text variant="figure">€12,480</Text>
          </SpecItem>
          <SpecItem chips={["text-sm tabular-nums", { value: row("body"), copy: false }]}>
            <p className="text-sm tabular-nums">€12,480.00</p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Columns">
        <SpecList>
          <SpecItem chips={["tabular-nums"]}>
            <p className="flex flex-col items-start text-sm tabular-nums">
              <span>€1,111.11</span>
              <span>€888.80</span>
            </p>
          </SpecItem>
          <SpecItem chips={["proportional-nums"]}>
            <p className="flex flex-col items-start text-sm text-muted-foreground proportional-nums">
              <span>€1,111.11</span>
              <span>€888.80</span>
            </p>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecRules items={["Tabular figures for columns and live values."]} />
    </SpecPage>
  )
}

function CodePage() {
  return (
    <SpecPage title="Code" intro="Geist Mono for code, tokens, keys and counts.">
      <SpecSection title="Sizes">
        <SpecList>
          <SpecItem chips={["font-mono text-sm", { value: row("body"), copy: false }]}>
            <code className="font-mono text-sm">BookingProvider</code>
          </SpecItem>
          <SpecItem chips={["font-mono text-xs", { value: row("small"), copy: false }]}>
            <code className="font-mono text-xs">BookingProvider</code>
          </SpecItem>
          <SpecItem chips={['Text mono']}>
            <Text mono>08:45 · 3 lessons</Text>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Inline">
        <SpecList>
          <SpecItem chips={["<code>"]}>
            <p className="text-sm">
              Wrap the app in{" "}
              <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-xs">BookingProvider</code>.
            </p>
          </SpecItem>
          <SpecItem chips={["Kbd"]}>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </SpecItem>
        </SpecList>
      </SpecSection>
      <SpecSection title="Colours">
        <SpecList>
          <SpecItem chips={["text-foreground"]}>
            <code className="font-mono text-sm">BookingProvider</code>
          </SpecItem>
          <SpecItem chips={["text-muted-foreground"]}>
            <code className="font-mono text-sm text-muted-foreground">BookingProvider</code>
          </SpecItem>
          <SpecItem chips={["text-cobalt"]}>
            <code className="font-mono text-sm text-cobalt">BookingProvider</code>
          </SpecItem>
          <SpecItem chips={["text-destructive-ink"]}>
            <code className="font-mono text-sm text-destructive-ink">BookingProvider</code>
          </SpecItem>
        </SpecList>
      </SpecSection>
    </SpecPage>
  )
}

export { CodePage, FacesPage, FiguresPage, HeadingsPage, TextPage }

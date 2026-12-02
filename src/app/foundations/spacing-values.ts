import { readFileSync } from "node:fs"
import { join } from "node:path"

import { countUses, sources } from "./uses"

// The Spacing page's facts, read at build time: the base step from
// Tailwind's theme (--spacing), each step's px as the class number times
// the base, its uses in src/components, the pieces that use it most, and
// whether each vertical rhythm claim is still true in the file it names.

// The scale and each step's job: the page's own list (Rui's frame). The
// code has no list of allowed steps; any multiple of 0.5 is a step.
const scale = [
  { step: "0.5", job: "Label to hint" },
  { step: "1", job: "Title to text" },
  { step: "1.5", job: "Icon to label" },
  { step: "2", job: "Label to control" },
  { step: "2.5", job: "Inside controls" },
  { step: "3", job: "Field to field" },
  { step: "4", job: "Inside a set" },
  { step: "5", job: "Card padding" },
  { step: "6", job: "Group to group" },
  { step: "8", job: "Form part to part" },
  { step: "10", job: "Section to section" },
  { step: "12", job: "Column to column" },
  { step: "16", job: "Around sections" },
]

function base() {
  const tailwind = readFileSync(join(process.cwd(), "node_modules/tailwindcss/theme.css"), "utf8")
  const value = /--spacing:\s*([\d.]+)(rem|px);/.exec(tailwind)
  if (!value) return NaN
  return value[2] === "rem" ? Number(value[1]) * 16 : Number(value[1])
}

const escape = (step: string) => step.replace(".", "\\.")

// Gap, padding, margin and space classes at the step, with any variant or
// minus prefix (gap-2, md:px-2, -mt-2, space-y-2), and --spacing(2).
// Not gap-2.5 when counting 2.
const stepPattern = (step: string) =>
  new RegExp(
    `(?:(?<![\\w-])(?:p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy])-${escape(step)}(?![\\w.])|--spacing\\(${escape(step)}\\))`,
    "g",
  )

// "page-header.tsx" reads "Page header".
const pieceName = (path: string) => {
  const name =
    path
      .split("/")
      .at(-1)
      ?.replace(/\.tsx?$/, "")
      .replace(/-/g, " ") ?? ""
  return name.charAt(0).toUpperCase() + name.slice(1)
}

function spacingSteps() {
  const px = base()
  const files = sources()
  return scale.map(({ step, job }) => {
    const pattern = stepPattern(step)
    let uses = 0
    const pieces: { name: string; count: number }[] = []
    for (const { path, text } of files) {
      if (!path.startsWith("src/components")) continue
      const count = text.match(pattern)?.length ?? 0
      uses += count
      if (count > 0 && path.startsWith("src/components/ui/")) pieces.push({ name: pieceName(path), count })
    }
    pieces.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    return {
      step,
      job,
      px: Number(step) * px,
      uses,
      pieces: pieces.slice(0, 4).map(({ name }) => name),
    }
  })
}

// Uses of a step anywhere in src/components and src/app (Foundations left
// out), for a step that is not on the scale.
function offScaleUses(step: string) {
  return countUses(stepPattern(step))
}

// The scale as code, for Copy prompt.
function spacingCode() {
  const px = base()
  return [
    `/* Steps of ${px}px: the class number times ${px}. */`,
    ...scale.map(({ step, job }) => `${step.padEnd(5)}${String(Number(step) * px).padStart(3)}px  ${job}`),
  ].join("\n")
}

// Vertical rhythm: each level's class and the places that use it. A place
// is listed only while its file still carries the class.
const rhythm = [
  {
    step: "10",
    job: "Section to section",
    places: [
      ["Pricing", "src/components/blocks/pricing.tsx"],
      ["Steps", "src/components/blocks/steps.tsx"],
      ["Footer", "src/components/blocks/footer.tsx"],
    ],
  },
  {
    step: "6",
    job: "Group to group",
    places: [["App Shell content", "src/components/ui/app-shell.tsx"]],
  },
  // Legend to its fields: read separately (legendRow), since FieldSet's
  // gap does not reach the legend.
  {
    step: "3",
    job: "Field to field",
    places: [["the Settings block", "src/components/blocks/settings.tsx"]],
  },
  {
    step: "2",
    job: "Label to control",
    places: [["Field", "src/components/ui/field.tsx"]],
  },
]

// A legend is not a flex item of its fieldset, so FieldSet's gap-4 never
// reaches it: the space under a legend is FieldLegend's own bottom margin.
function legendRow() {
  const field = sources().find(({ path }) => path === "src/components/ui/field.tsx")?.text ?? ""
  const step = /function FieldLegend[\s\S]*?(?<![\w-])mb-([\d.]+)/.exec(field)?.[1] ?? ""
  return { step, job: "Legend to its fields", px: Number(step) * base(), where: step ? `mb-${step} on FieldLegend` : "" }
}

function rhythmRows() {
  const px = base()
  const files = sources()
  const rows = rhythm.map(({ step, job, places }) => {
    const gap = new RegExp(`(?<![\\w-])gap-${escape(step)}(?![\\w.])`)
    const found = places.filter(([, file]) => gap.test(files.find(({ path }) => path === file)?.text ?? "")).map(([name]) => name)
    return {
      step,
      job,
      px: Number(step) * px,
      where: found.length ? `gap-${step} in ${found.join(", ")}` : "",
    }
  })
  // In the frame's order: after group to group.
  return [...rows.slice(0, 2), legendRow(), ...rows.slice(2)]
}

export { base as spacingBase, offScaleUses, rhythmRows, spacingCode, spacingSteps }

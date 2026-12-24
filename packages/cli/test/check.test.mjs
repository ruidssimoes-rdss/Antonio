// The check command against a small app with drift on purpose
// (fixtures/drift-app): every rule it can read fires once or more, an
// ignore comment keeps its line, António's own files are left out of the
// theme rules, and a run with breaks exits 1. Run: node --test packages/cli/test
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { test } from "node:test"

const cli = join(import.meta.dirname, "..", "bin", "antonio-ui.mjs")
const app = join(import.meta.dirname, "fixtures", "drift-app")
const check = (...args) => spawnSync(process.execPath, [cli, "check", ...args], { cwd: app, encoding: "utf8" })

test("check finds every kind of drift and exits 1", () => {
  const run = check("--json")
  assert.equal(run.status, 1)
  const report = JSON.parse(run.stdout)
  const rules = new Set(report.findings.map((f) => f.rule))
  for (const rule of ["colour", "value", "size", "spacing", "motion", "weight", "icons", "dashes", "theme", "edited", "app-colours", "boxes", "by-hand", "actions", "metrics", "columns", "edit-in-rows", "empty-cells", "top-row", "panel-title", "display", "ladder", "display-weight", "muted-name", "two-signals", "side-stripe", "button-words", "two-filled", "window-in-window", "jumps"]) {
    assert.ok(rules.has(rule), `no ${rule} finding`)
  }
  assert.ok(report.composition, "the composition rules did not run")
})

test("a plain card in a card passes where Card answers its surface, a kept box does not", () => {
  const copy = mkdtempSync(join(tmpdir(), "antonio-check-"))
  cpSync(app, copy, { recursive: true })
  const card = join(copy, "src/components/ui/card.tsx")
  writeFileSync(card, `// --box-fill\n${readFileSync(card, "utf8")}`)
  const page = join(copy, "src/app/page.tsx")
  const boxes = () => JSON.parse(spawnSync(process.execPath, [cli, "check", "--json"], { cwd: copy, encoding: "utf8" }).stdout)
  symlinkSync(join(import.meta.dirname, "../../../node_modules"), join(copy, "node_modules"))
  const plain = boxes()
  assert.ok(plain.composition)
  assert.ok(!plain.findings.some((f) => f.rule === "boxes"))
  writeFileSync(page, readFileSync(page, "utf8").replace("<Card>Next", '<Card look="box">Next'))
  assert.ok(boxes().findings.some((f) => f.rule === "boxes"))
  rmSync(copy, { recursive: true })
})

test("an ignore comment keeps its line", () => {
  const { findings } = JSON.parse(check("--json").stdout)
  assert.ok(!findings.some((f) => f.file === "src/app/sign-in/page.tsx" && f.rule === "colour"))
})

test("António's own files are left out of the theme rules", () => {
  const { findings } = JSON.parse(check("--json").stdout)
  const themeRules = new Set(["colour", "value", "size", "spacing", "motion", "weight", "icons", "dashes"])
  assert.ok(!findings.some((f) => themeRules.has(f.rule) && (f.file.startsWith("src/components/ui/") || f.file.endsWith("antonio.css"))))
})

test("a path narrows the check", () => {
  const { findings } = JSON.parse(check("src/app/lessons", "--json").stdout)
  assert.deepEqual([...new Set(findings.map((f) => f.rule))], ["top-row"])
})

// One page of the small app, and what the words and behaviour rules say of it.
const spoken = new Set(["side-stripe", "button-words", "two-filled", "window-in-window", "jumps"])
const pageSays = (files) => {
  const copy = mkdtempSync(join(tmpdir(), "antonio-check-"))
  cpSync(app, copy, { recursive: true })
  symlinkSync(join(import.meta.dirname, "../../../node_modules"), join(copy, "node_modules"))
  mkdirSync(join(copy, "src/screens"), { recursive: true })
  for (const [name, text] of Object.entries(files)) writeFileSync(join(copy, "src/screens", name), text)
  const run = spawnSync(process.execPath, [cli, "check", "src/screens", "--json"], { cwd: copy, encoding: "utf8", maxBuffer: 1 << 26 })
  rmSync(copy, { recursive: true })
  const report = JSON.parse(run.stdout)
  assert.ok(report.composition)
  return report.findings.filter((f) => spoken.has(f.rule)).map((f) => `${f.file.split("/").pop()}:${f.line} ${f.rule} ${f.found}`)
}
const screen = (body) => ({
  "a.tsx": `import { Button } from "@/components/ui/button"\nimport { Dialog, DialogContent } from "@/components/ui/dialog"\nimport { AlertDialog } from "@/components/ui/alert-dialog"\n${body}`,
})

test("filled buttons are counted a view at a time", () => {
  // Through a constant of the file's own.
  assert.equal(pageSays(screen("const lead = <Button>Book a lesson</Button>\nexport const A = () => <div>{lead}<Button>Add surfer</Button></div>")).length, 1)
  // Only one of them shows at once.
  const passes = [
    '<div><Button className="max-sm:hidden">Hand in part</Button><Button className="sm:hidden">Hand in Reading</Button></div>',
    "<div>{done ? <Button>Next lesson</Button> : <Button>Save answers</Button>}</div>",
    '<div><Button>Book a lesson</Button><Button variant="outline">Export</Button></div>',
    "<div><Button>Book a lesson</Button><Dialog><DialogContent><Button>Save booking</Button></DialogContent></Dialog></div>",
  ]
  for (const body of passes) assert.deepEqual(pageSays(screen(`export const A = ({ done }) => ${body}`)), [], body)
})

test("what the words and behaviour rules allow passes", () => {
  const passes = [
    "<Button>Cancel</Button>",
    "<Dialog><DialogContent><AlertDialog /></DialogContent></Dialog>",
    '<p className="border border-transparent hover:border-primary text-sm">Tides</p>',
    '<p className="border-l-2 border-primary pl-3 text-sm">Reading the waves</p>',
  ]
  for (const body of passes) assert.deepEqual(pageSays(screen(`export const A = () => ${body}`)), [], body)
})

test("António's own ready screens pass the words and behaviour rules", () => {
  const blocks = join(import.meta.dirname, "../../../src/components/blocks")
  assert.deepEqual(pageSays(Object.fromEntries(readdirSync(blocks).map((name) => [name, readFileSync(join(blocks, name), "utf8")]))), [])
})

// A small lesson app in a frame of its own, as files.
const lessonApp = (files) => {
  const copy = mkdtempSync(join(tmpdir(), "antonio-check-"))
  cpSync(app, copy, { recursive: true })
  symlinkSync(join(import.meta.dirname, "../../../node_modules"), join(copy, "node_modules"))
  const all = {
    "src/components/ui/word-list.tsx": 'export function WordList() { return <p className="text-[length:var(--text-body)]" /> }',
    "src/components/ui/page-column.tsx": 'export function ReadingColumn(props) { return <div data-register="reading" {...props} /> }',
    "src/components/word-screen.tsx": 'import { WordList } from "@/components/ui/word-list"\nimport { Screen } from "./screen"\nexport function WordScreen() { return <Screen><WordList /></Screen> }',
    "src/components/screen.tsx": 'import { Frame } from "./frame"\nexport function Screen({ children }) { return <Frame>{children}</Frame> }',
    "src/components/frame.tsx": "export function Frame({ children }) { return <main>{children}</main> }",
    "src/app/word/page.tsx": 'import { WordScreen } from "@/components/word-screen"\nexport default function Page() { return <WordScreen /> }',
    ...files,
  }
  for (const [path, text] of Object.entries(all)) {
    mkdirSync(dirname(join(copy, path)), { recursive: true })
    writeFileSync(join(copy, path), text)
  }
  const run = spawnSync(process.execPath, [cli, "check", "--json"], { cwd: copy, encoding: "utf8" })
  rmSync(copy, { recursive: true })
  return JSON.parse(run.stdout).findings.filter((f) => f.rule === "no-mood").map((f) => `${f.file}:${f.line}`)
}

test("a reading piece in a frame that names no mood is worth a look", () => {
  assert.deepEqual(lessonApp({}), ["src/components/word-screen.tsx:3"])
})

test("a reading piece passes wherever the page says it is a reading page", () => {
  const column = 'import { ReadingColumn } from "@/components/ui/page-column"\n'
  // Two components up, in the app's own frame.
  assert.deepEqual(lessonApp({ "src/components/frame.tsx": `${column}export function Frame({ children }) { return <main><ReadingColumn bare>{children}</ReadingColumn></main> }` }), [])
  // In the page that shows the component.
  assert.deepEqual(lessonApp({ "src/app/word/page.tsx": `${column}import { WordScreen } from "@/components/word-screen"\nexport default function Page() { return <ReadingColumn bare><WordScreen /></ReadingColumn> }` }), [])
  // In a layout above it.
  assert.deepEqual(lessonApp({ "src/app/word/layout.tsx": 'export default function Layout({ children }) { return <main data-register="reading">{children}</main> }' }), [])
  // The piece as it was before it read the page's register.
  assert.deepEqual(lessonApp({ "src/components/ui/word-list.tsx": 'export function WordList() { return <p className="text-[length:var(--text-book)]" /> }' }), [])
})

test("one page without the register is enough, a note about it is not one", () => {
  const files = {
    "src/app/other/page.tsx": '// data-register="reading" goes here\nimport { WordScreen } from "@/components/word-screen"\nexport default function Page() { return <WordScreen /> }',
    "src/app/word/layout.tsx": 'export default function Layout({ children }) { return <main data-register="reading">{children}</main> }',
  }
  assert.deepEqual(lessonApp(files), ["src/components/word-screen.tsx:3"])
})

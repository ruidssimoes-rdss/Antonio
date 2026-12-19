// The check command against a small app with drift on purpose
// (fixtures/drift-app): every rule it can read fires once or more, an
// ignore comment keeps its line, António's own files are left out of the
// theme rules, and a run with breaks exits 1. Run: node --test packages/cli/test
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { join } from "node:path"
import { test } from "node:test"

const cli = join(import.meta.dirname, "..", "bin", "antonio-ui.mjs")
const app = join(import.meta.dirname, "fixtures", "drift-app")
const check = (...args) => spawnSync(process.execPath, [cli, "check", ...args], { cwd: app, encoding: "utf8" })

test("check finds every kind of drift and exits 1", () => {
  const run = check("--json")
  assert.equal(run.status, 1)
  const report = JSON.parse(run.stdout)
  const rules = new Set(report.findings.map((f) => f.rule))
  for (const rule of ["colour", "value", "size", "spacing", "motion", "weight", "icons", "dashes", "theme", "edited", "app-colours", "boxes", "actions", "metrics", "columns", "edit-in-rows", "empty-cells", "top-row", "panel-title", "display", "ladder", "display-weight", "muted-name", "two-signals"]) {
    assert.ok(rules.has(rule), `no ${rule} finding`)
  }
  assert.ok(report.composition, "the composition rules did not run")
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

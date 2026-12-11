// The suggest command against the drift app and the site's own catalogue:
// it reads which pieces the app has and uses, and never suggests one the
// app already has, or one that was added before the app last took any.
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { join } from "node:path"
import { test } from "node:test"

const cli = join(import.meta.dirname, "..", "bin", "antonio-ui.mjs")
const app = join(import.meta.dirname, "fixtures", "drift-app")
const catalogueFile = join(import.meta.dirname, "../../../src/catalogue/catalogue.json")
const run = () => spawnSync(process.execPath, [cli, "suggest", "--json"], { cwd: app, encoding: "utf8", env: { ...process.env, ANTONIO_CATALOGUE_FILE: catalogueFile } })

test("suggest reads what the app has", () => {
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  const { uses } = JSON.parse(result.stdout)
  for (const slug of ["button", "table", "app-shell"]) assert.ok(uses.includes(slug), `${slug} not seen`)
})

test("suggest never offers what the app already has", () => {
  const { uses, fresh, pairs } = JSON.parse(run().stdout)
  for (const { slug } of [...fresh, ...pairs]) assert.ok(!uses.includes(slug), `${slug} is already in the app`)
})

test("new means added after the app last took António's pieces", () => {
  const { lastTaken, fresh } = JSON.parse(run().stdout)
  for (const { added, slug } of fresh) assert.ok(!lastTaken || added > lastTaken, `${slug} was added ${added}`)
})

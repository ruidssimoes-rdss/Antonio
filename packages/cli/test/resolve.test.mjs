// The resolver against the site's catalogue: asks people and agents really
// type, and the piece each must get. A change to an intent, a pick rule or
// the resolver that moves one of these answers fails here.
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

import { resolve } from "../bin/resolve.mjs"

const catalogue = JSON.parse(readFileSync(join(import.meta.dirname, "../../../src/catalogue/catalogue.json"), "utf8"))

const asks = {
  "pick a date range": "date-picker",
  "pick a month for a report": "period-picker",
  "confirm a destructive action": "alert-dialog",
  "delete account confirmation": "alert-dialog",
  "let users choose a country from 200 options": "combobox",
  "choose one of three shipping options": "radio-group",
  "choose a plan size small medium large": "segmented-control",
  modal: "dialog",
  "show loading state for a list": "skeleton",
  "toggle dark mode": "theme-toggle",
  "sortable table": "data-table",
  "login page": "sign-in",
  "show a success message after saving": "toast",
  "bottom sheet on mobile": "drawer",
  "storage quota": "meter",
  "enter a password": "password-input",
}

for (const [ask, slug] of Object.entries(asks)) {
  test(`"${ask}" resolves to ${slug}`, () => {
    assert.equal(resolve(catalogue, ask)?.piece.slug, slug)
  })
}

test("the same ask always gets the same answer", () => {
  for (const ask of Object.keys(asks)) assert.deepEqual(resolve(catalogue, ask), resolve(catalogue, ask))
})

test("a pick rule names the piece it was picked over", () => {
  const answer = resolve(catalogue, "pick one option from a list of hundreds")
  assert.equal(answer.piece.slug, "combobox")
  assert.equal(answer.runnerUp.slug, "select")
  assert.match(answer.reason, /^Combobox over Select/)
})

test("nothing fits: no answer, not a guess", () => {
  assert.equal(resolve(catalogue, "xyzzy frobnicate"), null)
})

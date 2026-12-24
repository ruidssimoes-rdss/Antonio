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
  // What it looks like, by someone who does not know its name.
  "nav top bar": "top-bar",
  "toolbar style navbar": "top-bar",
  "website header": "site-nav",
  "menu on the left": "app-shell",
  "box that slides in from the right": "sheet",
  "three dots menu": "menu",
  "grey boxes while it loads": "skeleton",
  "table with edit and delete": "row-actions",
  "pill switch between list and grid": "segmented-control",
  "save bar at the bottom": "unsaved-changes",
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

test("things that look alike come back together, each with when to use it", () => {
  const { options } = resolve(catalogue, "toolbar style navbar")
  assert.deepEqual(options.map(({ slug }) => slug), ["top-bar", "toolbar", "app-shell"])
  for (const { when } of options) assert.ok(when.length > 10)
})

test("a combination is added with one command", () => {
  const { piece } = resolve(catalogue, "nav top bar")
  assert.equal(piece.kind, "combination")
  assert.equal(piece.install, "npx antonio-ui add navigation-menu toolbar avatar dropdown-menu")
})

test("nothing in the catalogue does it: no answer", () => {
  for (const ask of ["video player", "kanban board"]) assert.equal(resolve(catalogue, ask), null)
})

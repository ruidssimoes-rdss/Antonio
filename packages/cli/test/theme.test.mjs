// The theme generator (bin/theme.mjs): no inputs give António's own theme,
// every accent, base and contrast gives a theme whose pairs all pass, and
// the installer writes and checks a brand file with it.
// Run: node --test packages/cli/test
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"

import { brandCss, changed, checkTheme, contrastRatio, defaults, generateTheme, parseColour, readTheme } from "../bin/theme.mjs"

const cli = join(import.meta.dirname, "..", "bin", "antonio-ui.mjs")
const fixture = join(import.meta.dirname, "fixtures", "drift-app")
const accents = ["#2f6af5", "#b4532a", "#0f766e", "#facc15", "#111111", "#f4f4f4"]

test("no inputs give António's own theme", () => {
  const theme = generateTheme()
  assert.deepEqual({ day: theme.day, night: theme.night }, defaults())
  assert.deepEqual(changed(theme), { day: {}, night: {}, scale: {} })
  assert.ok(theme.checks.every((check) => check.ok))
})

test("every accent, base and contrast passes every check", () => {
  let count = 0
  for (const accent of accents) {
    for (const base of ["neutral", "warm", "cool"]) {
      for (const contrast of ["soft", "standard", "high"]) {
        const theme = generateTheme({ accent, base, contrast })
        const failed = theme.checks.filter((check) => !check.ok)
        assert.deepEqual(failed, [], `${accent} ${base} ${contrast}`)
        for (const name of ["background", "card", "sheet", "popover", "sidebar"]) assert.notEqual(theme.night[name], "#000000", `${name} is pure black`)
        count++
      }
    }
  }
  assert.equal(count, 54)
})

test("an accent reaches Primary, ring, range, selection, the current row and marks, and nothing else", () => {
  const own = defaults()
  const theme = generateTheme({ accent: "#2f6af5" })
  for (const side of ["day", "night"]) {
    for (const name of ["primary", "ring", "range", "selection", "selected", "sidebar-accent", "quiet-foreground", "mark", "chart-1"]) assert.notEqual(theme[side][name], own[side][name], `${side} ${name} did not move`)
    for (const name of ["background", "card", "foreground", "muted-foreground", "border", "destructive", "success", "warning", "info", "logo-1", "swatch-1"]) {
      const lookup = (from) => (token) => from[token.slice(2)]
      assert.deepEqual(parseColour(theme[side][name], lookup(theme[side])), parseColour(own[side][name], lookup(own[side])), `${side} ${name} moved`)
    }
  }
  assert.equal(theme.day.primary, "#2f6af5")
})

test("a light accent is deepened for Day and its words stay readable", () => {
  const theme = generateTheme({ accent: "#facc15" })
  assert.notEqual(theme.day.primary, "#facc15")
  for (const side of ["day", "night"]) {
    assert.ok(contrastRatio(parseColour(theme[side]["primary-foreground"]), parseColour(theme[side].primary)) >= 4.5)
    assert.ok(contrastRatio(parseColour(theme[side].primary), parseColour(theme[side].background)) >= 4.5)
  }
  assert.equal(theme.night["primary-foreground"], "#111111")
})

test("a grey accent is António's ink", () => {
  assert.deepEqual(changed(generateTheme({ accent: "#111111" })), { day: {}, night: {}, scale: {} })
})

test("a base tints the greys and leaves white and lightness alone", () => {
  const theme = generateTheme({ base: "warm" })
  assert.equal(theme.day.background, "#ffffff")
  assert.notEqual(theme.night.background, defaults().night.background)
  assert.notEqual(theme.scale["antonio-150"], "#f5f5f5")
  assert.equal(theme.day.destructive, defaults().day.destructive)
})

test("wrong inputs are refused", () => {
  assert.throws(() => generateTheme({ accent: "blue" }))
  assert.throws(() => generateTheme({ base: "pink" }))
  assert.throws(() => generateTheme({ contrast: "max" }))
})

test("a brand file reads back as the theme that made it", () => {
  const theme = generateTheme({ accent: "#b4532a", base: "cool", contrast: "high" })
  const back = readTheme(brandCss(theme))
  assert.ok(checkTheme(back).every((check) => check.ok))
  assert.equal(back.day.primary, theme.day.primary)
  assert.equal(back.night.primary, theme.night.primary)
})

test("a value the check cannot read is not a pass", () => {
  const checks = checkTheme(readTheme(":root { --primary: color-mix(in srgb, red, blue); }"))
  const day = checks.find((check) => check.side === "Day" && check.pair === "--primary on --background")
  assert.equal(day.ok, false)
  assert.equal(day.ratio, null)
})

const app = () => {
  const dir = mkdtempSync(join(tmpdir(), "antonio-brand-"))
  cpSync(fixture, dir, { recursive: true })
  return dir
}
const run = (dir, ...args) => spawnSync(process.execPath, [cli, ...args], { cwd: dir, encoding: "utf8", env: { ...process.env, ANTONIO_REGISTRY_URL: "http://127.0.0.1:9" } })
const brandFindings = (dir) => JSON.parse(run(dir, "check", "--json").stdout).findings.filter((f) => f.rule.startsWith("brand-"))

test("add brand --accent writes a file that check passes", () => {
  const dir = app()
  const added = run(dir, "add", "brand", "--accent", "#0f766e", "--base", "warm")
  assert.equal(added.status, 0, added.stdout + added.stderr)
  const css = readFileSync(join(dir, "src/app/brand.css"), "utf8")
  assert.match(css, /^\/\* Made by: antonio-ui add brand --accent "#0f766e" --base warm/)
  assert.match(readFileSync(join(dir, "src/app/globals.css"), "utf8"), /@import "\.\/brand\.css";/)
  assert.deepEqual(brandFindings(dir), [])
})

test("add brand --accent never replaces a hand written file without --yes", () => {
  const dir = app()
  writeFileSync(join(dir, "src/app/brand.css"), ":root { --brand: #0f766e; }\n")
  assert.equal(run(dir, "add", "brand", "--accent", "#2f6af5").status, 1)
  assert.equal(readFileSync(join(dir, "src/app/brand.css"), "utf8"), ":root { --brand: #0f766e; }\n")
  assert.equal(run(dir, "add", "brand", "--accent", "#2f6af5", "--yes").status, 0)
})

test("check fails a brand file with pale words on a pale brand, and names the pair", () => {
  const dir = app()
  writeFileSync(join(dir, "src/app/brand.css"), ":root {\n  --primary: #9fd8cf;\n  --primary-foreground: #ffffff;\n}\n")
  const found = brandFindings(dir)
  const words = found.find((f) => f.rule === "brand-contrast" && f.found.includes("--primary-foreground on --primary"))
  assert.ok(words, JSON.stringify(found))
  assert.equal(words.kind, "break")
  // :root is as strong as .dark, so the same pair fails in Night too.
  assert.ok(found.some((f) => f.found.startsWith("Night")))
})

test("the three options only go with add brand", () => {
  const dir = app()
  assert.equal(run(dir, "add", "button", "--accent", "#2f6af5").status, 1)
  assert.equal(run(dir, "add", "brand", "--accent", "teal").status, 1)
  assert.equal(run(dir, "add", "brand", "--base", "pink").status, 1)
})

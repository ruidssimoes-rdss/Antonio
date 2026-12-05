import { readFileSync } from "node:fs"
import { join } from "node:path"

import { contrast, lightest, resolved, shownValue, stepOfRole } from "./colour-values"
import { theme } from "./theme"
import { sources } from "./uses"

// The Day and Night page's facts, read at build time: how the switch is made
// (theme-toggle.tsx, layout.tsx, globals.css), the Night ceiling and how many
// Night roles sit on each step, the lightest Night values by OKLCH lightness,
// and the classes the Images and marks cards describe.

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")

// OKLCH lightness of a hex, or the L written in an OKLCH value.
function lightnessOf(value: string) {
  const oklch = /^oklch\(([\d.]+) /.exec(value)
  if (oklch) return Number(oklch[1])
  const hex = /^#([0-9a-f]{6})$/i.exec(value)
  if (!hex) return NaN
  const n = parseInt(hex[1], 16)
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((channel) => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const l = Math.cbrt(0.4122214708 * r + 0.5363015162 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
}

function dayAndNightValues(roles: string[]) {
  const { scale, night, day } = theme()
  const css = read("src/app/globals.css")
  const toggle = read("src/components/ui/theme-toggle.tsx")
  const layout = read("src/app/layout.tsx")
  const avatar = read("src/components/ui/avatar.tsx")
  const checkbox = read("src/components/ui/checkbox.tsx")
  const switchPiece = read("src/components/ui/switch.tsx")
  const icons = read("src/components/icons.tsx")
  const brandMark = read("src/components/ui/brand-mark.tsx")

  // The switch.
  const themeClass = /const themeClass = (\{[^}]*\})/.exec(toggle)?.[1] ?? ""
  const onHtml = /attribute="class"/.test(layout)
  const themeMs = Number(/--duration-theme:\s*([\d.]+)ms/.exec(css)?.[1])
  const darkVariant = /@custom-variant dark \(([^;]+)\);/.exec(css)?.[1] ?? ""
  const circle =
    toggle.includes("document.startViewTransition(") &&
    /clipPath:\s*\[`circle\(/.test(toggle) &&
    toggle.includes('"--duration-theme"') &&
    toggle.includes('"--ease-even"')
  const atOnce = toggle.includes("!document.startViewTransition || reduce")
  const heldOneFrame = toggle.includes("requestAnimationFrame(() => hold.remove())")

  // Pieces that ask for the theme: in script (next-themes) and in classes.
  const ui = sources().filter(({ path }) => path.startsWith(join("src", "components", "ui")))
  const scriptTests = ui.filter(({ text }) => /useTheme|resolvedTheme/.test(text)).length
  const darkPattern = /(?<![\w-])dark:[\w[(-]/g
  const darkFiles = ui.filter(({ text }) => (text.match(darkPattern)?.length ?? 0) > 0).length
  const darkClasses = ui.reduce((sum, { text }) => sum + (text.match(darkPattern)?.length ?? 0), 0)

  // The ceiling: the lightest Night role, and the Night roles on each step.
  const ceiling = lightest(roles, "night")
  const ceilingIndex = scale.findIndex(({ step }) => step === ceiling?.step)
  const steps = scale.map(({ step, hex }, index) => ({
    step,
    hex,
    count: roles.filter((role) => stepOfRole(role, "night") === step).length,
    above: index < ceilingIndex,
  }))
  const unused = steps.filter(({ above }) => above)
  const lowest = [...steps].reverse().find(({ count }) => count > 0)

  // The lightest Night values by OKLCH L, roles with one value together.
  const groups = new Map<string, { roles: string[]; value: string; l: number }>()
  for (const role of roles) {
    // The value as written (an oklch keeps its own L), shown as hex.
    const l = lightnessOf(resolved(role, "night") ?? "")
    const value = shownValue(role, "night")
    if (Number.isNaN(l)) continue
    const group = groups.get(value) ?? { roles: [], value, l }
    group.roles.push(role)
    groups.set(value, group)
  }
  const lightestValues = [...groups.values()].sort((a, b) => b.l - a.l).slice(0, 4)
  const statusInks = roles.filter((role) => role.endsWith("-ink"))
  const lightestInk = statusInks.sort((a, b) => lightnessOf(resolved(b, "night") ?? "") - lightnessOf(resolved(a, "night") ?? ""))[0]

  // Images and marks.
  const avatarEdge =
    avatar.includes("after:border-border") && avatar.includes("after:mix-blend-darken") && avatar.includes("dark:after:mix-blend-lighten")
  const iconsCurrent = icons.includes('stroke="currentColor"')
  const plainMark = /look === "tile" \?[^:]+:\s*"text-foreground/.test(brandMark)
  const checkboxPrimary = checkbox.includes("data-checked:bg-primary") && checkbox.includes("data-checked:text-primary-foreground")
  const thumbMuted = switchPiece.includes("dark:data-unchecked:bg-muted-foreground")
  const brand = {
    day: /\.brand-sample \{[^}]*--brand:\s*(#[0-9a-f]{6})/i.exec(css)?.[1],
    night: /\.brand-sample\.dark \{[^}]*--brand:\s*(#[0-9a-f]{6})/i.exec(css)?.[1],
    toPrimary: /\.brand-sample \{[^}]*--primary:\s*var\(--brand\)[^}]*--ring:\s*var\(--brand\)/.test(css),
  }

  // Do: the Night page, text and Primary steps, and the lower of the card's
  // text pairs in Night.
  const doText = Math.min(
    contrast("foreground", "card", "night"),
    contrast("muted-foreground", "card", "night"),
    contrast("primary-foreground", "primary", "night")
  )

  return {
    themeClass,
    onHtml,
    themeMs,
    darkVariant,
    circle,
    atOnce,
    heldOneFrame,
    scriptTests,
    darkFiles,
    darkClasses,
    ceiling,
    steps,
    unused,
    lowest,
    lightestValues,
    lightestInk,
    avatarEdge,
    iconsCurrent,
    plainMark,
    checkboxPrimary,
    thumbMuted,
    brand,
    nightBackground: night.background,
    dayBackground: day.background,
    stepOf: (role: string) => stepOfRole(role, "night"),
    doText,
  }
}

export { dayAndNightValues }

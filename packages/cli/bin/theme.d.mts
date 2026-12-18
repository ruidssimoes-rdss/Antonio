// Types for theme.mjs, for the site's TypeScript.
type Side = Record<string, string>
type ThemeInputs = { accent?: string | null; base?: "neutral" | "warm" | "cool"; contrast?: "soft" | "standard" | "high" }
type ThemeCheck = { side: "Day" | "Night"; name: string; pair: string; ratio: number | null; min: number; ok: boolean }
type Theme = { day: Side; night: Side; scale: Side; checks: ThemeCheck[]; inputs: { accent: string | null; base: string; contrast: string } }

export function generateTheme(inputs?: ThemeInputs): Theme
export function brandCss(theme: Theme): string
export function checkTheme(theme: { day: Side; night: Side }): ThemeCheck[]
export function changed(theme: Theme): { day: Side; night: Side; scale: Side }
export function readTheme(css: string, under?: { day: Side; night: Side }): { day: Side; night: Side }
export function defaults(): { day: Side; night: Side }
export const bases: Record<string, number | null>
export const contrasts: string[]
export type { Theme, ThemeInputs, ThemeCheck }

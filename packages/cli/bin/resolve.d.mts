// Types for resolve.mjs, for the site's TypeScript.
type ResolveItem = {
  kind: string
  slug: string
  name: string
  line: string
  path: string
  status: string
  layer?: string
  synonyms?: string[]
  intents?: string[]
  notFor?: { when: string; signals: string[]; use: string }[]
}

type Resolved = {
  kind: string
  slug: string
  name: string
  line: string
  status: string
  install: string
  page: string
  example: string
}

type Answer = { ask: string; piece: Resolved; reason: string; runnerUp: Resolved | null }

export function resolve(catalogue: { items: ResolveItem[] }, ask: string, options?: { site?: string }): Answer | null
export function ranked(catalogue: { items: ResolveItem[] }, ask: string): { item: ResolveItem; total: number; because: string }[]
export function words(text: string): string[]
export type { Answer, ResolveItem, Resolved }

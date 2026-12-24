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
  files?: string[]
  notFor?: { when: string; signals: string[]; use: string }[]
}

type Resolved = {
  kind: string
  slug: string
  name: string
  line: string
  status: string
  parts?: string[]
  install: string
  page: string
  example: string
}

type Answer = { ask: string; piece: Resolved; reason: string; runnerUp: Resolved | null; options: (Resolved & { when: string })[] }

// combinations and alike: src/catalogue/combinations.ts and alike.ts.
type Catalogue = {
  items: ResolveItem[]
  combinations?: { slug: string; name: string; line: string; parts: string[]; intents: string[] }[]
  alike?: { name: string; words: string[]; members: { use: string; when: string; signals?: string[] }[] }[]
}

export function resolve(catalogue: Catalogue, ask: string, options?: { site?: string }): Answer | null
export function ranked(catalogue: Catalogue, ask: string): { item: ResolveItem; total: number; because: string }[]
export function addName(item: { slug: string; files?: string[] }): string
export function words(text: string): string[]
export type { Answer, Catalogue, ResolveItem, Resolved }

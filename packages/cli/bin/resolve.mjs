// Which António piece answers an ask, worked out the same way everywhere:
// the site's Search and /resolve, /llms.txt, and the installer's resolve and
// MCP tools. Given the same ask and the same catalogue it always gives the
// same answer: no randomness, no model, nothing remembered between calls.
//
// Each live piece and block is scored on the ask's words: its intents most
// (the asks it answers, from src/catalogue/intents.ts), then the other
// words people use for it, its name and its line. Ties go to core, then
// stable, then by name. Then the winner's pick rules are read: when the ask
// has one of a rule's signals, the piece the rule names answers instead,
// for the rule's reason, and the first winner becomes the runner-up.

const stop = new Set("a an the to for of with and or i we want need some my our on in it its that this be is are as at by from into me show let make can should how what which way user users people someone".split(" "))

// Words that mean the same ask, folded to one.
const same = { choose: "pick", select: "pick", selection: "pick", login: "sign", signin: "sign", log: "sign", popup: "modal" }

// Lower case, words only, a light stem, the small words dropped.
function words(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !stop.has(word))
    // A count of ten or more is a long list.
    .map((word) => (/^\d+$/.test(word) ? (Number(word) >= 10 ? "many" : word) : same[word] ?? word))
    .map(stem)
}

function trim(word) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3)
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`
  if (word.length > 4 && word.endsWith("es") && /(ch|sh|x|s)es$/.test(word)) return word.slice(0, -2)
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1)
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2)
  return word
}

// "delete", "deleting" and "deleted" all end as "delet".
function stem(word) {
  const cut = trim(word)
  return cut.length > 3 && cut.endsWith("e") ? cut.slice(0, -1) : cut
}

// The ask contains a phrase: every word of it, in order, side by side.
function has(askWords, phrase) {
  const p = words(phrase)
  if (!p.length) return false
  for (let i = 0; i + p.length <= askWords.length; i++) if (p.every((w, j) => askWords[i + j] === w)) return true
  return false
}

const rank = { core: 0, stable: 1, experimental: 2 }
const tier = (item) => (item.layer === "core" ? rank.core : rank[item.status] ?? 3)

function score(item, ask, raw) {
  const set = new Set(ask)
  const overlap = (text) => {
    const w = [...new Set(words(text))]
    if (!w.length) return 0
    const hit = w.filter((x) => set.has(x)).length
    return hit / Math.sqrt(w.length)
  }
  let best = 0
  let because = ""
  for (const intent of item.intents ?? []) {
    const value = (has(ask, intent) ? 4 : 0) + overlap(intent) * 3
    if (value > best) {
      best = value
      because = intent
    }
  }
  let total = best
  for (const synonym of item.synonyms ?? []) if (has(ask, synonym)) total += 3
  // The name as written: "Select" is a piece, not the verb folded to "pick".
  if (new RegExp(`\\b${item.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(raw)) total += 3
  total += overlap(item.line ?? "") * 0.6
  return { total, because }
}

// The live pieces and blocks, ranked for an ask.
function ranked(catalogue, ask) {
  const askWords = words(ask)
  return catalogue.items
    .filter((item) => (item.kind === "piece" || item.kind === "block") && (item.status === "stable" || item.status === "experimental"))
    .map((item) => ({ item, ...score(item, askWords, String(ask).toLowerCase()) }))
    .filter(({ total }) => total > 0.5)
    .sort((x, y) => y.total - x.total || tier(x.item) - tier(y.item) || x.item.slug.localeCompare(y.item.slug))
}

// The answer to one ask: the piece, why, the runner-up, and how to add it.
// null when nothing in António fits; that is a gap worth logging.
function resolve(catalogue, ask, { site = "https://www.antonio-ui.com" } = {}) {
  const list = ranked(catalogue, ask)
  if (!list.length) return null
  const askWords = words(ask)
  const bySlug = (slug) => catalogue.items.find((i) => (i.kind === "piece" || i.kind === "block") && i.slug === slug)
  let winner = list[0].item
  let reason = list[0].because ? `It answers "${list[0].because}".` : `Its name and line match the ask.`
  let runnerUp = list.find(({ item }) => item.slug !== winner.slug)?.item
  for (const rule of winner.notFor ?? []) {
    if (!rule.signals.some((signal) => has(askWords, signal))) continue
    const next = bySlug(rule.use)
    if (!next) continue
    runnerUp = winner
    winner = next
    reason = `${next.name} over ${runnerUp.name}: ${rule.when}.`
    break
  }
  const shape = (item) =>
    item && {
      kind: item.kind,
      slug: item.slug,
      name: item.name,
      line: item.line,
      status: item.status,
      install: `npx antonio-ui add ${item.slug}`,
      page: `${site}${item.path}`,
      example: `${site}${item.path}.md`,
    }
  return { ask, piece: shape(winner), reason, runnerUp: shape(runnerUp) ?? null }
}

export { ranked, resolve, words }

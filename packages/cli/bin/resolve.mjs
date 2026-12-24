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
//
// A word that few items use says more than one that many do, so "nav" counts
// for more than "bar". An ask that describes a thing ("a bar across the top")
// is met by the things that look alike (src/catalogue/alike.ts): the answer
// comes with up to two others, each with when to use it. Combinations of
// pieces (src/catalogue/combinations.ts) are answers as pieces are.

const stop = new Set("a an the to for of with and or i we want need some my our on in it its that this be is are as at by from into me show let make can should how what which way user users people someone".split(" "))

// Words that mean the same ask, folded to one.
const same = { choose: "pick", select: "pick", selection: "pick", login: "sign", signin: "sign", log: "sign", popup: "modal", navigation: "nav", graph: "chart", photo: "picture", image: "picture", color: "colour", picker: "pick" }

// One written word for two.
const split = { menubar: "nav bar", navbar: "nav bar", topbar: "top bar", topnav: "top nav", sidenav: "side nav", appbar: "app bar", searchbar: "search bar", dropdown: "drop down", datepicker: "date picker", checkboxes: "checkbox", textbox: "text box", textfield: "text field" }

// Lower case, words only, a light stem, the small words dropped.
function words(text) {
  return String(text)
    .toLowerCase()
    .replace(/['\u2019]s?\b/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .flatMap((word) => split[word]?.split(" ") ?? word)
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
const keyOf = (item) => `${item.kind}/${item.slug}`

// The name the installer adds an item by: the name of the file it brings,
// which for Menu is dropdown-menu.
const addName = (item) => item.files?.[0]?.split("/").pop().replace(/\.tsx?$/, "") ?? item.slug

// What can answer: the live pieces and blocks, and the combinations.
function answers(catalogue) {
  return [
    ...catalogue.items.filter((item) => (item.kind === "piece" || item.kind === "block") && (item.status === "stable" || item.status === "experimental")),
    ...(catalogue.combinations ?? []).map((item) => ({ ...item, kind: "combination", status: "stable", path: `/combinations/${item.slug}` })),
  ]
}

// How much each word says: 1 for one that a single item uses, less for each
// other item that uses it. Worked out once for a catalogue.
const weighed = new WeakMap()
function weights(catalogue) {
  const known = weighed.get(catalogue)
  if (known) return known
  const list = answers(catalogue)
  const uses = new Map()
  const count = (texts) => {
    for (const word of new Set(texts.flatMap(words))) uses.set(word, (uses.get(word) ?? 0) + 1)
  }
  for (const item of list) count([item.name, ...(item.intents ?? []), ...(item.synonyms ?? [])])
  for (const group of catalogue.alike ?? []) count(group.words)
  const most = Math.log(1 + list.length)
  const weigh = (word) => (uses.has(word) ? Math.log(1 + list.length / uses.get(word)) / most : 1)
  const value = { list, weigh, uses }
  weighed.set(catalogue, value)
  return value
}

function score(item, ask, raw, weigh) {
  const set = new Set(ask)
  const overlap = (text) => {
    const w = [...new Set(words(text))]
    if (!w.length) return 0
    const hit = w.filter((x) => set.has(x)).reduce((sum, x) => sum + weigh(x), 0)
    return hit / Math.sqrt(w.length)
  }
  let best = 0
  let because = ""
  for (const intent of item.intents ?? []) {
    // The whole ask, word for word, comes before a part of it.
    const value = (has(ask, intent) ? (words(intent).length === ask.length ? 8 : 4) : 0) + overlap(intent) * 3
    if (value > best) {
      best = value
      because = intent
    }
  }
  let total = best
  // A name or a synonym counts by how much its words say.
  const said = (text) => Math.max(...words(text).map(weigh), 0)
  for (const synonym of item.synonyms ?? []) if (has(ask, synonym)) total += 3 * said(synonym)
  // The name as written: "Select" is a piece, not the verb folded to "pick".
  if (new RegExp(`\\b${item.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(raw)) total += words(item.name).length === ask.length ? 6 : 3 * said(item.name)
  total += overlap(item.line ?? "") * 0.6
  return { total, because }
}

// The groups of things that look alike whose words are in the ask, the one
// with the longest words first.
function groupsFor(catalogue, askWords) {
  const { weigh } = weights(catalogue)
  return (catalogue.alike ?? [])
    .map((group) => ({ group, said: Math.max(0, ...group.words.filter((phrase) => has(askWords, phrase)).map((phrase) => words(phrase).reduce((sum, word) => sum + weigh(word), 0))) }))
    .filter(({ said }) => said > 0)
    .sort((x, y) => y.said - x.said)
    .map(({ group, said }) => ({ ...group, said }))
}

// Everything that could answer, ranked for an ask.
function ranked(catalogue, ask) {
  const askWords = words(ask)
  const { list, weigh } = weights(catalogue)
  const lifted = new Map()
  for (const { members, said } of groupsFor(catalogue, askWords))
    members.forEach(({ use, signals = [] }, at) => {
      const lift = 0.8 + 0.9 * said + (at === 0 ? 0.6 : 0) + (signals.some((signal) => has(askWords, signal)) ? 1.6 : 0)
      lifted.set(use, Math.max(lifted.get(use) ?? 0, lift))
    })
  return list
    .map((item) => {
      const { total, because } = score(item, askWords, String(ask).toLowerCase(), weigh)
      const lift = lifted.get(keyOf(item)) ?? 0
      return { item, total: total + lift, because, own: total }
    })
    .filter(({ total }) => total > 1.5)
    .sort((x, y) => y.total - x.total || tier(x.item) - tier(y.item) || x.item.slug.localeCompare(y.item.slug))
}

// The answer to one ask: the piece, why, the runner-up, and how to add it,
// and as options the piece with up to two others it is easily taken for.
// null when nothing in António fits; that is a gap worth logging.
function resolve(catalogue, ask, { site = "https://www.antonio-ui.com" } = {}) {
  const list = ranked(catalogue, ask)
  if (!list.length) return null
  const askWords = words(ask)
  const groups = groupsFor(catalogue, askWords)
  const byKey = (key) => weights(catalogue).list.find((item) => keyOf(item) === key)
  const bySlug = (slug) => byKey(`piece/${slug}`) ?? byKey(`block/${slug}`)
  const whenOf = (item) => [...groups, ...(catalogue.alike ?? [])].flatMap(({ members }) => members).find(({ use }) => use === keyOf(item))?.when
  let winner = list[0].item
  const told = groups.some(({ members }) => members.some(({ use }) => use === keyOf(winner))) && list[0].own < 3
  let reason = told ? whenOf(winner) : list[0].because ? `It answers "${list[0].because}".` : `Its name and line match the ask.`
  let runnerUp = list.find(({ item }) => item !== winner)?.item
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
      ...(item.parts && { parts: item.parts }),
      install: `npx antonio-ui add ${(item.parts ?? [item.slug]).map((part) => addName(catalogue.items.find((each) => each.slug === part && each.kind === (item.parts ? "piece" : item.kind)) ?? { slug: part })).join(" ")}`,
      page: `${site}${item.path}`,
      example: `${site}${item.path}.md`,
    }
  // The others: what the winner is easily taken for, the best ranked first.
  const group = groups.find(({ members }) => members.some(({ use }) => use === keyOf(winner))) ?? (catalogue.alike ?? []).find(({ members }) => members.some(({ use }) => use === keyOf(winner)))
  const place = (item) => {
    const at = list.findIndex((each) => each.item === item)
    return at < 0 ? list.length : at
  }
  // With no group, the ones that came close.
  const near = group ? group.members.map(({ use }) => byKey(use)) : [runnerUp, ...list.filter(({ total }) => total > list[0].total * 0.75).map(({ item }) => item)]
  const others = [...new Set(near)].filter((item) => item && item !== winner && (group || place(item) < list.length)).sort((x, y) => place(x) - place(y))
  const options = [winner, ...others].slice(0, 3).map((item) => ({ ...shape(item), when: whenOf(item) ?? item.line }))
  return { ask, piece: shape(winner), reason, runnerUp: shape(runnerUp) ?? null, options }
}

export { addName, ranked, resolve, words }

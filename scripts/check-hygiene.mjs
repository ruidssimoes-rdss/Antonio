// Git hygiene check: runs as `npm run check:hygiene` and in CI. It fails when
// the repository carries something that should never be public:
//   identity     a commit author's name or a personal email address in a
//                tracked file (names and addresses come from the git history,
//                so the script itself names nobody)
//   path         local machine paths (/Users/..., /Volumes/...)
//   attribution  AI co-author trailers, "generated with" footers, session
//                links and "requested by" lines
//   process      internal process notes: brief and batch numbers, option
//                letters
//   file         scratch files that should stay local: handovers, drafts,
//                briefs, env files, local Claude settings
//   commit       on the commits of this branch: a conventional subject
//                (feat, fix, refactor, chore), a no-reply author email, and
//                the attribution and process rules on the message
//   branch       feat/, fix/, refactor/ or chore/ plus a short name; no
//                claude/ or cursor/ branches, no numbers up front
//
// Usage:
//   node scripts/check-hygiene.mjs                  files, branch, commits
//                                                   not yet on origin/main
//   node scripts/check-hygiene.mjs --msg <file>     one commit message (for a
//                                                   commit-msg hook)
//   node scripts/check-hygiene.mjs --commits a..b   the commits in a range
//
// The allowlist below names the few places a rule is broken on purpose, each
// with its reason.

import { existsSync, readFileSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(fileURLToPath(import.meta.url), "..", "..")
const self = "scripts/check-hygiene.mjs"

// { file, text, rule, why }: a break of `rule` in `file` on a line that
// contains `text` is allowed. `text` may be omitted to allow the whole file.
const allow = [
  { file: "LICENSE", rule: "identity", why: "The copyright holder's name belongs in a licence." },
  { file: "packages/cli/LICENSE", rule: "identity", why: "The copyright holder's name belongs in a licence." },
  { file: "README.md", rule: "identity", why: "Product credit: who makes António." },
]

const conventional = /^(feat|fix|refactor|chore)(\([a-z0-9./-]+\))?!?: \S/
const branchName = /^(feat|fix|refactor|chore)\/[a-z][a-z0-9-]*$/
const mainBranches = new Set(["main", "master"])
const personalDomains =
  /@(gmail|googlemail|outlook|hotmail|live|msn|icloud|me|mac|yahoo|ymail|aol|proton|protonmail|pm|gmx|hey)\.[a-z.]+\b/i

const attribution = [
  /co-authored-by:/i,
  /generated with \[?(claude|cursor|copilot|chatgpt)/i,
  /claude-session:/i,
  /claude\.ai\/code\/session_/i,
  /requested by \*\*/i,
  /claude-projects-attribution/i,
]
const processNotes = [
  /\bbrief\s*#?\s*\d+/i,
  /\bbatch\s*#?\s*\d+/i,
  /\b[Oo]ption [A-D]\b/,
  /\b[Pp]ick [A-D]\b/,
]
const paths = [/\/Users\/[A-Za-z0-9._-]+/, /\/Volumes\/[A-Za-z0-9._-]+/]
const scratchFiles = [
  /(^|\/)[^/]*handover[^/]*\.md$/i,
  /(^|\/)[^/]*-draft\.md$/i,
  /(^|\/)brief[^/]*\.md$/i,
  /(^|\/)pre-launch\.md$/i,
  /(^|\/)notes?\.md$/i,
  /(^|\/)\.env(?!\.example$)[^/]*$/,
  /(^|\/)\.claude\/(?!settings\.json$|skills\/|rules\/|agents\/|commands\/|CLAUDE\.md$)/,
]

const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 })
const tryGit = (...args) => {
  try {
    return git(...args)
  } catch {
    return null
  }
}

const problems = []
const report = (rule, where, detail) => problems.push({ rule, where, detail })
const allowed = (file, line, rule) =>
  allow.some((a) => a.file === file && a.rule === rule && (a.text === undefined || line.includes(a.text)))

// Who has committed here, from the history: their names and any address that
// is not a no-reply one. Nothing personal is written in this file.
function identities() {
  const out = tryGit("log", "--all", "--format=%an%n%ae%n%cn%n%ce") ?? ""
  const names = new Set()
  const emails = new Set()
  for (const raw of out.split("\n")) {
    const v = raw.trim()
    if (!v) continue
    if (v.includes("@")) {
      if (!/noreply|example\.(com|org|net)$/i.test(v)) emails.add(v.toLowerCase())
    } else if (/\s/.test(v) && v.length >= 5 && !/^github$|\bbot\b/i.test(v)) {
      names.add(v)
    }
  }
  const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "")
  const nameRes = [...names].map((n) => new RegExp(`\\b${fold(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"))
  return { emails: [...emails], nameRes, fold }
}

function checkText(text, where, file, who, rules) {
  const lines = text.split("\n")
  lines.forEach((line, i) => {
    const at = `${where}:${i + 1}`
    const hit = (rule, detail) => {
      if (!file || !allowed(file, line, rule)) report(rule, at, detail)
    }
    if (rules.includes("identity")) {
      const lower = line.toLowerCase()
      for (const e of who.emails) if (lower.includes(e)) hit("identity", "a committer's email address")
      if (personalDomains.test(line)) hit("identity", "a personal email address")
      const folded = who.fold(line)
      for (const re of who.nameRes) if (re.test(folded)) hit("identity", "a committer's name")
    }
    if (rules.includes("path")) for (const re of paths) if (re.test(line)) hit("path", line.match(re)[0])
    if (rules.includes("attribution")) for (const re of attribution) if (re.test(line)) hit("attribution", line.match(re)[0])
    if (rules.includes("process")) for (const re of processNotes) if (re.test(line)) hit("process", line.match(re)[0])
  })
}

function checkFiles(who) {
  const files = git("ls-files", "-z").split("\0").filter(Boolean)
  for (const file of files) {
    if (scratchFiles.some((re) => re.test(file)) && !allowed(file, "", "file")) report("file", file, "should stay local, not tracked")
    if (file === self) continue
    const full = join(root, file)
    if (!existsSync(full)) continue
    const buf = readFileSync(full)
    if (buf.subarray(0, 8000).includes(0)) continue
    checkText(buf.toString("utf8"), file, file, who, ["identity", "path", "attribution", "process"])
  }
}

function checkMessage(msg, where, who) {
  const subject = msg.split("\n")[0]
  if (!/^(Merge|Revert) /.test(subject) && !conventional.test(subject))
    report("commit", where, `subject is not conventional: "${subject}"`)
  checkText(msg, where, null, who, ["identity", "path", "attribution", "process"])
}

function checkCommits(range, who) {
  const out = tryGit("log", "--no-merges", "--format=%H%x00%ae%x00%B%x01", range)
  if (out === null) return
  for (const rec of out.split("\x01")) {
    const [hash, email, body] = rec.replace(/^\n/, "").split("\0")
    if (!hash) continue
    const where = `commit ${hash.slice(0, 8)}`
    if (!/noreply\.github\.com$/i.test(email)) report("commit", where, "author email is not the GitHub no-reply address")
    checkMessage(body.trim(), where, who)
  }
}

function checkBranch(name) {
  if (!name || mainBranches.has(name)) return
  if (/^(claude|cursor)\//.test(name)) report("branch", name, "tool-made branch name")
  else if (!branchName.test(name)) report("branch", name, "use feat/, fix/, refactor/ or chore/ and a short lowercase name, no numbers up front")
}

const args = process.argv.slice(2)
const who = identities()
const msgAt = args.indexOf("--msg")
const rangeAt = args.indexOf("--commits")

if (msgAt !== -1) {
  checkMessage(readFileSync(args[msgAt + 1], "utf8").replace(/^#.*$/gm, "").trim(), "commit message", who)
} else if (rangeAt !== -1) {
  checkCommits(args[rangeAt + 1], who)
} else {
  checkFiles(who)
  const branch = process.env.GITHUB_HEAD_REF || (tryGit("branch", "--show-current") ?? "").trim()
  checkBranch(branch)
  const base = process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : "origin/main"
  if (tryGit("rev-parse", "--verify", "--quiet", base) !== null) checkCommits(`${base}..HEAD`, who)
}

if (problems.length) {
  for (const p of problems) console.error(`${p.rule.padEnd(12)}${p.where}  ${p.detail}`)
  console.error(`\nHygiene check: ${problems.length} problem${problems.length === 1 ? "" : "s"}.`)
  process.exit(1)
}
console.log("Hygiene check: clean.")

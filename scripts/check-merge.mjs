// Before a merge, in one command: npm run check:merge (or with a port,
// npm run check:merge -- 3290). Runs the lint (ESLint and the rules check),
// the installer's tests (its check command against its test app, and
// the resolver against the catalogue's asks),
// the production build (which writes the API snapshot and stops on a removed
// prop, and writes the route types the type check reads, so it works on a
// cleared .next), the type check, then starts the built site, runs the
// blocks' visual check, the moods' check (every piece in every mood, every
// state of every ready screen), the click-through check (what happens when
// someone uses the screens) and the site's check (every page against the layout
// rules; the pictures where this system has a set) and stops the site again. Exits non-zero
// on the first step that fails, and says which; exits 0 after "all clean".
import { spawn, spawnSync } from "node:child_process"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const port = process.argv.slice(2).find((arg) => /^\d+$/.test(arg)) ?? "3290"

function step(name, command, args) {
  console.log(`\ncheck:merge: ${name}`)
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit" })
  if (result.status !== 0) {
    console.error(`\ncheck:merge: ${name} failed. Nothing after it ran.`)
    process.exit(result.status ?? 1)
  }
}

step("lint and rules", "npm", ["run", "lint"])
step("installer tests", "node", ["--test", "packages/cli/test/check.test.mjs", "packages/cli/test/resolve.test.mjs", "packages/cli/test/suggest.test.mjs"])
step("build", "npm", ["run", "build"])
step("type check", "npx", ["tsc", "--noEmit"])

console.log(`\ncheck:merge: starting the site on port ${port}`)
// Its own process group, so stopping it stops next start's child too.
const server = spawn("npx", ["next", "start", "-p", port], { cwd: root, stdio: "ignore", detached: true })
const stop = () => {
  try {
    process.kill(-server.pid, "SIGTERM")
  } catch {}
}
process.on("exit", stop)

let up = false
for (let i = 0; i < 600 && !up; i++) {
  await new Promise((done) => setTimeout(done, 500))
  try {
    up = (await fetch(`http://localhost:${port}/`, { method: "HEAD" })).ok
  } catch {}
}
if (!up) {
  console.error(`check:merge: the site did not answer on port ${port}.`)
  process.exit(1)
}

step("blocks visual check", "node", ["scripts/check-blocks.mjs", port])
step("moods check", "node", ["scripts/check-moods.mjs", port])
step("click-through check", "node", ["scripts/check-use.mjs", port])
step("site check", "node", ["scripts/check-site.mjs", port])
console.log("\ncheck:merge: all clean")
process.exit(0)

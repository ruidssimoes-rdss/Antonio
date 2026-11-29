// Before a merge, in one command: npm run check:merge (or with a port,
// npm run check:merge -- 3290). Runs the lint (ESLint and the rules check),
// the type check and the production build (which writes the API snapshot
// and stops on a removed prop), then starts the built site, runs the blocks'
// visual check against it and stops the site again. Exits non-zero on the
// first step that fails, and says which.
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
step("type check", "npx", ["tsc", "--noEmit"])
step("build", "npm", ["run", "build"])

console.log(`\ncheck:merge: starting the site on port ${port}`)
const server = spawn("npx", ["next", "start", "-p", port], { cwd: root, stdio: "ignore" })
const stop = () => server.kill("SIGTERM")
process.on("exit", stop)

let up = false
for (let i = 0; i < 60 && !up; i++) {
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
console.log("\ncheck:merge: all clean")

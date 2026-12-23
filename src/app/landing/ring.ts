import { shadowFragment, shadowVertex, tileFragment, tileVertex } from "@/app/landing/shader"

// The landing's ring: fourteen tiles standing on edge round a hub, like the
// cards of a card index. It turns slowly on its own. A drag spins it and it
// coasts; a mouse over it, a tap or a key settles the nearest tile, which
// swings out to face the viewer. shader.ts holds the drawing, this file the
// positions, the motion and the hands.
//
// One WebGL2 context for as long as the page is open, no libraries. It stops
// in a hidden tab, lowers its own resolution on a slow machine, and stands
// still with reduced motion or without a graphics card: then it is drawn
// only when someone turns it.

// What a tile is made of, as its edge is drawn (tileFragment).
const edges = { paper: 0, glass: 1, casing: 2, cloth: 3, mineral: 4, wool: 5, glaze: 6, acrylic: 7, mirror: 8 }

type Tile = {
  name: string // its picture, public/landing/<name>.jpg
  edge: keyof typeof edges
  crop?: number // the share of the picture the tile shows
  gloss?: number // 0 matte, 1 polished
  thick: number // times THICK
  ragged?: [depth: number, detail: number] // how uneven its outline is
}

// In the order they stand; the shader's materials follow the same order.
const tiles: Tile[] = [
  { name: "sketch", edge: "paper", thick: 0.62 },
  { name: "gold-leaf", edge: "glass", crop: 0.92, gloss: 1, thick: 0.8 },
  { name: "risograph", edge: "paper", thick: 0.5 },
  { name: "television", edge: "casing", crop: 0.985, gloss: 0.9, thick: 1.5 },
  { name: "embossed", edge: "paper", thick: 0.9, ragged: [0.0016, 26] },
  { name: "stitched", edge: "cloth", thick: 1.05, ragged: [0.0012, 60] },
  { name: "ceramic", edge: "glaze", gloss: 1, thick: 1.25, ragged: [0.0012, 5] },
  { name: "clouds", edge: "acrylic", crop: 0.9, gloss: 0.55, thick: 1.1 },
  { name: "wool", edge: "wool", thick: 1.55, ragged: [0.006, 46] },
  { name: "light", edge: "mineral", thick: 1.35, ragged: [0.0024, 16] },
  { name: "ink", edge: "paper", thick: 0.55, ragged: [0.005, 15] },
  { name: "street", edge: "mineral", gloss: 0.12, thick: 1.6, ragged: [0.007, 22] },
  { name: "frosted", edge: "glass", gloss: 0.28, thick: 0.9 },
  { name: "mirror", edge: "mirror", gloss: 1, thick: 0.8 },
]

const COUNT = tiles.length
const TURN = 2 * Math.PI
const STEP = TURN / COUNT
const HUB = 1.12 // from the axis to the middle of a tile, in tile sides
const FRONT = 1.8 // and to the one that faces the viewer
const NEAR = 3.7 // from there to the eye
const THICK = 0.046
const ROUND = 0.125
const BEVEL = 0.009
const CRUISE = -0.14 // radians a second: about three seconds a tile
const DETAIL = 256 // the letter's distance field, a side

const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x))
const ease = (x: number) => x * x * (3 - 2 * x)
const wrap = (angle: number) => angle - TURN * Math.round(angle / TURN)
const nearest = (angle: number) => STEP * Math.round(angle / STEP)
const toward = (rate: number, dt: number) => 1 - Math.exp(-dt * rate)

// A rounded square with real thickness and a rounded edge: place, normal, and
// whether the point is on the edge, seven numbers a corner.
function slab() {
  const outline: number[][] = [] // x, y and the way out, all the way round
  const sides = [[1, 1, -1, 0], [-1, 1, 0, -1], [-1, -1, 1, 0], [1, -1, 0, 1]]
  sides.forEach(([sx, sy, dx, dy], corner) => {
    for (let i = 0; i <= 12; i++) {
      const angle = ((corner + i / 12) * Math.PI) / 2
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
      outline.push([sx * (0.5 - ROUND) + cos * ROUND, sy * (0.5 - ROUND) + sin * ROUND, cos, sin])
    }
    // Points along the straight sides too, so an outline can be ragged.
    const [x, y, nx, ny] = outline[outline.length - 1]
    for (let i = 1; i < 22; i++) {
      const along = ((1 - 2 * ROUND) * i) / 22
      outline.push([x + dx * along, y + dy * along, nx, ny])
    }
  })

  const half = THICK / 2
  const profile: number[][] = [] // how far in, how deep, and how much it faces front
  for (const face of [1, -1]) {
    for (let i = 0; i <= 5; i++) {
      const angle = (((face > 0 ? 5 - i : i) / 5) * Math.PI) / 2
      profile.push([BEVEL * (1 - Math.cos(angle)), face * (half - BEVEL + BEVEL * Math.sin(angle)), face * Math.sin(angle)])
    }
  }

  const points: number[] = []
  const flat = ([x, y, nx, ny]: number[], face: number) => points.push(x - nx * BEVEL, y - ny * BEVEL, face * half, 0, 0, face, 0)
  const edge = ([x, y, nx, ny]: number[], [inset, z, nz]: number[]) => {
    const across = Math.sqrt(1 - nz * nz)
    points.push(x - nx * inset, y - ny * inset, z, nx * across, ny * across, nz, 1)
  }
  outline.forEach((a, i) => {
    const b = outline[(i + 1) % outline.length]
    for (const face of [1, -1]) {
      points.push(0, 0, face * half, 0, 0, face, 0)
      flat(face > 0 ? a : b, face)
      flat(face > 0 ? b : a, face)
    }
    for (let j = 0; j < profile.length - 1; j++) {
      const [over, under] = [profile[j], profile[j + 1]]
      edge(a, over)
      edge(a, under)
      edge(b, over)
      edge(b, over)
      edge(a, under)
      edge(b, under)
    }
  })
  return new Float32Array(points)
}

const tileUniforms = ["uPose", "uCam", "uLens", "uB", "uE", "T", "uS", "uK", "uZ", "uOn", "uM", "tA", "tD", "tG", "tW"] as const
const shadowUniforms = ["uPose", "uCam", "uLens", "uA", "uK"] as const

function build<Name extends string>(gl: WebGL2RenderingContext, vertex: string, fragment: string, names: readonly Name[]) {
  const program = gl.createProgram()
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  return { program, at: Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<Name, WebGLUniformLocation | null> }
}

const context = (canvas: HTMLCanvasElement, caveat: boolean) => canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: caveat })

// Sets the ring up on its canvas, or returns null where it cannot be drawn.
// The canvas carries data-front, the tile at the front, and data-held while
// that tile faces the viewer.
function createRing(canvas: HTMLCanvasElement, reduced: boolean) {
  const fast = context(canvas, true)
  const gl = fast ?? context(canvas, false)
  if (!gl) return null
  const still = reduced || !fast

  let tile: NonNullable<ReturnType<typeof build<(typeof tileUniforms)[number]>>>
  let shadow: NonNullable<ReturnType<typeof build<(typeof shadowUniforms)[number]>>>
  let body: WebGLVertexArrayObject
  let ground: WebGLVertexArrayObject
  let corners = 0
  let pictures: WebGLTexture[] = []
  let gone = false

  // Each tile: how far its picture has come up, how long it has been near the
  // front (the sketch draws itself, the television tunes in), and whether it is.
  const shown = tiles.map(() => 0)
  const age = tiles.map(() => (still ? 99 : 0))
  const close = tiles.map(() => false)

  let turn = still ? 0 : STEP / 2
  let speed = 0
  let goal: number | null = null
  let held = still ? 1 : 0 // 1 while the front tile faces the viewer
  let arrived = still ? 1 : 0 // the ring opens from its hub once
  let hovered = false
  let kept = false // a tap or a key holds it, until the next
  let drag: { x: number; from: number; at: number; speed: number; moved: boolean } | null = null
  let time = 10
  let last = 0
  let frame = 0
  let sharp = 2
  let pace = 16

  const texture = (unit: number) => {
    const made = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, made)
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR)
    return made
  }
  const get = async (name: string) => {
    const answer = await fetch(`/landing/${name}`)
    if (!answer.ok) throw new Error(`landing: ${name} answered ${answer.status}`)
    return answer
  }
  const picture = async (name: string) => createImageBitmap(await (await get(name)).blob())
  const fill = (image: ImageBitmap) => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    image.close()
  }

  // The three small helpers first, then the pictures, the front ones first and
  // three at a time. A picture that does not come leaves its tile blank.
  const load = async () => {
    const [letter, haze, paper] = await Promise.all([get("letter.bin").then((answer) => answer.arrayBuffer()), picture("haze.png"), picture("paper.png")])
    if (gone) return
    texture(1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, DETAIL, DETAIL, 0, gl.RED, gl.FLOAT, Float32Array.from(new Int16Array(letter), (value) => value / 200))
    texture(2)
    fill(haze)
    texture(3)
    fill(paper)
    const sides = gl.getExtension("EXT_texture_filter_anisotropic")
    const queue = tiles.map((_, i) => i).sort((a, b) => Math.abs(wrap(a * STEP + turn)) - Math.abs(wrap(b * STEP + turn)))
    const next = async (): Promise<void> => {
      const i = queue.shift()
      if (i === undefined) return
      const image = await picture(`${tiles[i].name}.jpg`).catch(() => null)
      if (gone) return
      if (image) {
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, pictures[i])
        fill(image)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        if (sides) gl.texParameteri(gl.TEXTURE_2D, sides.TEXTURE_MAX_ANISOTROPY_EXT, 4)
        shown[i] = still ? 1 : 0.001
      }
      return next()
    }
    await Promise.all([next(), next(), next()])
    if (gone) return
    canvas.dataset.ready = ""
    if (still) draw()
  }

  const setup = () => {
    const [made, cast] = [build(gl, tileVertex, tileFragment, tileUniforms), build(gl, shadowVertex, shadowFragment, shadowUniforms)]
    if (!made || !cast) return false
    tile = made
    shadow = cast

    const points = slab()
    corners = points.length / 7
    body = gl.createVertexArray()
    gl.bindVertexArray(body)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
    for (const [place, size, offset] of [[0, 3, 0], [1, 3, 12], [2, 1, 24]]) {
      gl.enableVertexAttribArray(place)
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 28, offset)
    }
    ground = gl.createVertexArray()
    gl.bindVertexArray(ground)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    pictures = tiles.map(() => {
      const blank = texture(0)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200, 255]))
      return blank
    })
    gl.useProgram(tile.program)
    for (const [unit, name] of (["tA", "tD", "tG", "tW"] as const).entries()) gl.uniform1i(tile.at[name], unit)
    shown.fill(0)
    load().catch(() => {})
    return true
  }

  // The lens, from a little above so the far tiles show over the near ones.
  // `focal` is a tile's side in px at a distance of one side.
  const lens = () => {
    const [width, height] = [canvas.clientWidth, canvas.clientHeight]
    const tall = clamp((height / width - 0.7) / 1.1, 0, 1)
    const tilt = 0.36 + 0.05 * tall
    const focal = Math.min(height * 0.49, width * (0.32 + 0.26 * tall), 560) * NEAR
    const middle = height / 2 - (((FRONT * tilt) / NEAR - (0.95 * tilt) / 6.4 + 0.057) / 2) * focal
    return { width, height, tilt, focal, middle, eye: FRONT + NEAR }
  }
  type Lens = ReturnType<typeof lens>

  // Where a tile stands. They all point at the hub; only the one that is held
  // swings out, and its neighbours give it room.
  const pose = (i: number) => {
    const angle = wrap(i * STEP + turn)
    const away = Math.abs(angle)
    const facing = ease(1 - clamp(away / STEP, 0, 1)) * held
    const out = (HUB + (FRONT - HUB) * facing) * (0.6 + 0.4 * arrived)
    const room = Math.sign(angle) * 0.16 * held * ease(clamp(away / STEP, 0, 1)) * Math.max(0, 1 - away / Math.PI)
    const at = angle + room
    return { i, turned: (at + Math.PI / 2) * (1 - facing), size: 1 + 0.04 * facing, x: Math.sin(at) * out, z: Math.cos(at) * out }
  }

  const front = () => ((Math.round(-turn / STEP) % COUNT) + COUNT) % COUNT

  // The tile under a point, or null. The front of the ring answers as a whole,
  // since the tile there may be edge on.
  const under = (x: number, y: number): number | null => {
    const { width, tilt, focal, middle, eye } = lens()
    let found: { i: number; far: number } | null = null
    for (let i = 0; i < COUNT; i++) {
      const place = pose(i)
      const far = eye - place.z
      const half = (place.size * focal) / far / 2
      const seen = Math.max(0.16, Math.abs(Math.cos(place.turned - Math.atan2(-place.x, far))))
      if (Math.abs(x - width / 2 - (place.x / far) * focal) > half * seen + 4) continue
      if (Math.abs(y - middle - ((place.z * tilt) / far) * focal) > half + 4) continue
      if (!found || far < found.far) found = { i, far }
    }
    const far = eye - HUB
    const half = focal / far / 2
    const ahead = Math.abs(x - width / 2) < half * 1.1 && Math.abs(y - middle - ((HUB * tilt) / far) * focal) < half * 1.25
    if (ahead && (!found || found.far > eye - HUB / 2)) return front()
    return found?.i ?? null
  }

  function draw() {
    if (!gl || gl.isContextLost()) return
    const view: Lens = lens()
    const ratio = Math.min(window.devicePixelRatio || 1, sharp)
    const [width, height] = [Math.round(view.width * ratio), Math.round(view.height * ratio)]
    if (!width || !height) return
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    gl.viewport(0, 0, width, height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const glass = [(2 * view.focal) / view.width, (2 * view.focal) / view.height, 1 - (2 * view.middle) / view.height, 0]
    const places = tiles.map((_, i) => pose(i)).sort((a, b) => b.z - a.z)

    gl.disable(gl.DEPTH_TEST)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.useProgram(shadow.program)
    gl.bindVertexArray(ground)
    gl.uniform2f(shadow.at.uCam, view.tilt, view.eye)
    gl.uniform4fv(shadow.at.uLens, glass)
    gl.uniform1f(shadow.at.uA, (canvas.closest(".dark") ? 0.46 : 0.25) * arrived)
    for (const touching of [0, 1]) {
      gl.uniform1f(shadow.at.uK, touching)
      for (const { turned, size, x, z } of places) {
        gl.uniform4f(shadow.at.uPose, turned, size, x, z)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
    }

    // Front to back, so what is hidden is never drawn.
    gl.enable(gl.DEPTH_TEST)
    gl.disable(gl.BLEND)
    gl.useProgram(tile.program)
    gl.bindVertexArray(body)
    gl.uniform2f(tile.at.uCam, view.tilt, view.eye)
    gl.uniform4fv(tile.at.uLens, glass)
    gl.uniform1f(tile.at.T, time)
    gl.uniform1f(tile.at.uK, ROUND)
    gl.activeTexture(gl.TEXTURE0)
    for (const { i, turned, size, x, z } of places) {
      const { edge, crop = 0.84, gloss = 0, thick, ragged = [0, 1] } = tiles[i]
      gl.bindTexture(gl.TEXTURE_2D, pictures[i])
      gl.uniform4f(tile.at.uPose, turned, size, x, z)
      gl.uniform4f(tile.at.uB, thick, ragged[0], ragged[1], i * 3.7 + 1)
      gl.uniform2f(tile.at.uE, edges[edge], gloss)
      gl.uniform1i(tile.at.uM, i)
      gl.uniform1f(tile.at.uZ, crop)
      gl.uniform1f(tile.at.uS, age[i])
      gl.uniform1f(tile.at.uOn, shown[i])
      gl.drawArrays(gl.TRIANGLES, 0, corners)
    }
    canvas.dataset.front = tiles[front()].name
    canvas.toggleAttribute("data-held", held > 0.9)
  }

  const step = (dt: number) => {
    time += dt
    const quiet = (hovered || kept) && !drag
    if (!drag) {
      if (goal === null && quiet && Math.abs(speed) < 1.1) goal = nearest(turn + speed * 0.35)
      if (goal !== null) {
        // A spring with no overshoot.
        const pull = 46
        speed += (-(turn - goal) * pull - speed * 2 * Math.sqrt(pull)) * dt
        turn += speed * dt
        if (!quiet && Math.abs(turn - goal) < 0.002) goal = null
      } else {
        speed += ((quiet ? 0 : CRUISE) - speed) * toward(quiet ? 2.6 : 1.15, dt)
        turn += speed * dt
      }
    }
    held += ((quiet && goal !== null ? 1 : 0) - held) * toward(5.5, dt)
    if (arrived < 1) arrived = Math.min(1, arrived + (1 - arrived) * toward(3.2, dt) + dt * 0.02)
    tiles.forEach((_, i) => {
      if (!shown[i]) return
      shown[i] = Math.min(1, shown[i] + dt * 2.4)
      const near = Math.abs(wrap(i * STEP + turn)) < STEP * 0.8
      if (near && !close[i]) age[i] = 0
      close[i] = near
      age[i] += dt
    })
  }

  const tick = (stamp: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(60, stamp - (last || stamp))
    last = stamp
    pace += (dt - pace) * 0.04
    if (pace > 27 && sharp > 1) {
      sharp = Math.max(1, sharp - 0.25)
      pace = 16
    }
    step(dt / 1000)
    draw()
  }

  // Still: the ring is drawn as it is asked for, already where it is going.
  const settle = () => {
    if (!still) return
    if (goal !== null) turn = goal
    goal = null
    speed = 0
    held = drag ? 0 : 1
    draw()
  }

  const start = () => {
    cancelAnimationFrame(frame)
    last = 0
    pace = 16
    if (still) draw()
    else if (!document.hidden) frame = requestAnimationFrame(tick)
  }

  const letGo = () => {
    kept = false
    goal = null
  }
  const place = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    return under(event.clientX - box.left, event.clientY - box.top)
  }
  const onDown = (event: PointerEvent) => {
    if (event.button) return
    canvas.setPointerCapture(event.pointerId)
    drag = { x: event.clientX, from: event.clientX, at: event.timeStamp, speed: 0, moved: false }
    goal = null
  }
  const onMove = (event: PointerEvent) => {
    if (drag) {
      if (Math.abs(event.clientX - drag.from) > 6) drag.moved = true
      if (drag.moved) {
        const by = ((event.clientX - drag.x) * NEAR) / (lens().focal * FRONT)
        turn += by
        drag.speed += (by / (Math.max(4, event.timeStamp - drag.at) / 1000) - drag.speed) * 0.35
        speed = 0
        canvas.style.cursor = "grabbing"
        settle()
      }
      drag.x = event.clientX
      drag.at = event.timeStamp
    } else if (event.pointerType === "mouse") {
      const over = place(event) !== null
      if (hovered && !over) goal = null
      hovered = over
      canvas.style.cursor = over ? "grab" : ""
    }
  }
  const onUp = (event: PointerEvent) => {
    if (!drag) return
    const { moved, at, speed: thrown } = drag
    drag = null
    canvas.style.cursor = hovered ? "grab" : ""
    const mouse = event.pointerType === "mouse"
    if (moved) {
      speed = event.timeStamp - at > 90 ? 0 : clamp(thrown, -9, 9)
      if (!mouse) kept = false
      if (still) goal = nearest(turn)
      return settle()
    }
    const hit = event.type === "pointerup" ? place(event) : null
    if (hit === null || (!mouse && kept && hit === front())) letGo()
    else {
      kept = !mouse
      goal = nearest(turn - wrap(hit * STEP + turn))
    }
    settle()
  }
  const onLeave = () => {
    if (drag) return
    if (hovered) goal = null
    hovered = false
  }
  const onWheel = (event: WheelEvent) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
    event.preventDefault()
    goal = null
    speed = 0
    turn -= event.deltaX * 0.0016
    if (still) draw()
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      kept = true
      goal = nearest(goal ?? turn) + (event.key === "ArrowLeft" ? STEP : -STEP)
    } else if (event.key === " " || event.key === "Enter") {
      if (kept) letGo()
      else kept = true
    } else if (event.key === "Escape") letGo()
    else return
    event.preventDefault()
    settle()
  }
  const onBlur = () => {
    if (kept) letGo()
  }
  const onLost = (event: Event) => event.preventDefault()
  const onRestored = () => {
    if (!gone && setup()) start()
  }

  if (!setup()) return null
  const listening = new AbortController()
  const { signal } = listening
  canvas.addEventListener("pointerdown", onDown, { signal })
  canvas.addEventListener("pointermove", onMove, { signal })
  canvas.addEventListener("pointerup", onUp, { signal })
  canvas.addEventListener("pointercancel", onUp, { signal })
  canvas.addEventListener("pointerleave", onLeave, { signal })
  canvas.addEventListener("wheel", onWheel, { signal, passive: false })
  canvas.addEventListener("keydown", onKey, { signal })
  canvas.addEventListener("blur", onBlur, { signal })
  canvas.addEventListener("webglcontextlost", onLost, { signal })
  canvas.addEventListener("webglcontextrestored", onRestored, { signal })
  document.addEventListener("visibilitychange", start, { signal })
  const size = new ResizeObserver(() => draw())
  size.observe(canvas)
  const theme = new MutationObserver(() => still && draw())
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  start()

  return {
    remove() {
      gone = true
      cancelAnimationFrame(frame)
      listening.abort()
      size.disconnect()
      theme.disconnect()
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    },
  }
}

export { createRing }

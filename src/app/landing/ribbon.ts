import { aboutX, aboutY, aboutZ, band, clamp, degrees, ease, EYE, mix, TILT, times, turned } from "@/app/landing/band"
import type { Matrix, Vector } from "@/app/landing/band"
import { plainFragment, programFor, tileVertex } from "@/app/landing/shader"
import { recipes, sheetMain } from "@/app/landing/sheets"
import { edges, tiles } from "@/app/landing/tiles"
import type { Four, Tile } from "@/app/landing/tiles"

// The landing's ribbon: thirty-one tiles on an endless band that twists past.
// A drag, a wheel or the arrow keys move it, a mouse over a tile holds it out,
// and a click brings a tile to the front, where it comes apart into its
// layers. band.ts places the tiles, sheets.ts says what each comes apart into,
// shader.ts holds the drawing, and this file the motion and the hands.
//
// One WebGL2 context for as long as the page is open, no libraries. It stops
// in a hidden tab and lowers its own resolution on a slow machine. With
// reduced motion or without a graphics card it stands still, and is drawn only
// when someone moves it.

const COUNT = tiles.length
const CRUISE = -0.42 // tiles a second
const DRAG = 0.62 // tile sides to a tile
const THICK = 0.046 // how the slab is built, and the share of that a tile keeps
const BODY = 0.58
const ROUND = 0.125
const BEVEL = 0.009
const DETAIL = 256 // the letter's map, a side
const NET = 5226 // points in the net a raised letter is made of

// An opened tile: how it is turned, how large it is, how far its neighbours
// move over, and how many opened tiles stay in memory.
const OPEN = { yaw: 33, pitch: 13, size: 1.62, part: 4.4, kept: 5 }

const nothing: Four = [0, 0, 0, 0]
const level: Four = [0, 1, 0, 1] // no relief
const wrap = (u: number) => u - COUNT * Math.round(u / COUNT)
const index = (u: number) => ((u % COUNT) + COUNT) % COUNT

type Program = { made: WebGLProgram; at: (name: string) => WebGLUniformLocation | null }
type Place = { i: number; u: number; turn: Matrix; at: Vector; size: number; open: boolean }
type Point = [x: number, y: number]

// The outline of a tile, all the way round: x, y and the way out. It has
// points along the straight sides too, so an outline can be ragged.
function outline() {
  const points: Four[] = []
  const sides = [[1, 1, -1, 0], [-1, 1, 0, -1], [-1, -1, 1, 0], [1, -1, 0, 1]]
  sides.forEach(([sx, sy, dx, dy], corner) => {
    for (let i = 0; i <= 12; i++) {
      const angle = ((corner + i / 12) * Math.PI) / 2
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
      points.push([sx * (0.5 - ROUND) + cos * ROUND, sy * (0.5 - ROUND) + sin * ROUND, cos, sin])
    }
    const [x, y, nx, ny] = points[points.length - 1]
    for (let i = 1; i < 22; i++) {
      const along = ((1 - 2 * ROUND) * i) / 22
      points.push([x + dx * along, y + dy * along, nx, ny])
    }
  })
  return points
}

// The rounded edge of the slab: place, normal, and a 1, seven numbers a corner.
function rim(around: Four[]) {
  const half = THICK / 2
  const profile: Vector[] = [] // how far in, how deep, and how much it faces front
  for (const face of [1, -1]) {
    for (let i = 0; i <= 5; i++) {
      const angle = (((face > 0 ? 5 - i : i) / 5) * Math.PI) / 2
      profile.push([BEVEL * (1 - Math.cos(angle)), face * (half - BEVEL + BEVEL * Math.sin(angle)), face * Math.sin(angle)])
    }
  }
  const points: number[] = []
  const put = ([x, y, nx, ny]: Four, [inset, z, nz]: Vector) => {
    const across = Math.sqrt(1 - nz * nz)
    points.push(x - nx * inset, y - ny * inset, z, nx * across, ny * across, nz, 1)
  }
  around.forEach((a, i) => {
    const b = around[(i + 1) % around.length]
    for (let j = 0; j < profile.length - 1; j++) {
      const [over, under] = [profile[j], profile[j + 1]]
      put(a, over)
      put(a, under)
      put(b, over)
      put(b, over)
      put(a, under)
      put(b, under)
    }
  })
  return new Float32Array(points)
}

// The flat face, as a fan from its middle.
function fan(around: Four[]) {
  const points = around.map(([x, y, nx, ny]) => [x - nx * BEVEL, y - ny * BEVEL])
  return new Float32Array([0, 0, ...points.flat(), ...points[0]])
}

// A file of 16-bit values, low bytes first, deflated.
async function values16(packed: Blob) {
  const bytes = new Uint8Array(await new Response(packed.stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())
  const length = bytes.length / 2
  return Int16Array.from({ length }, (_, i) => bytes[i] | (bytes[i + length] << 8))
}

// Rows of values, each kept as its step from the one before.
const added = (steps: Int16Array, width: number) => {
  let value = 0
  return steps.map((by, i) => (value = i % width ? value + by : by))
}

// The shape of what floats free of an opened tile, SOLID a side: half its
// thickness squared, and the height of its middle.
const SOLID = 192
async function unpackSolid(packed: Blob) {
  const values = added(await values16(packed), SOLID)
  const area = SOLID * SOLID
  return Float32Array.from({ length: area * 2 }, (_, i) => (i % 2 ? values[area + (i >> 1)] / 1.5e5 : values[i >> 1] / 4e6))
}

// letter.bin: the letter's distance and cushion, each value as its step from
// the one before; then the net's points and its triangles. All 16-bit.
// The map gains the way out of the letter, x and y.
async function unpack(packed: Blob) {
  const values = await values16(packed)
  const area = DETAIL * DETAIL
  const map = new Float32Array(area * 4)
  for (const [part, scale] of [200, 32000].entries()) {
    added(values.subarray(part * area, (part + 1) * area), DETAIL).forEach((value, i) => {
      map[i * 4 + part] = value / scale
    })
  }
  for (let y = 0; y < DETAIL; y++) {
    for (let x = 0; x < DETAIL; x++) {
      const i = (y * DETAIL + x) * 4
      if (x > 0 && x < DETAIL - 1) map[i + 2] = (map[i + 4] - map[i - 4]) / 2
      if (y > 0 && y < DETAIL - 1) map[i + 3] = (map[i + DETAIL * 4] - map[i - DETAIL * 4]) / 2
    }
  }

  const net = Float32Array.from(values.subarray(2 * area, 2 * area + NET * 2), (value) => value / 60000)
  const steps = values.subarray(2 * area + NET * 2)
  const corners = new Uint16Array(steps.length)
  let corner = 0
  steps.forEach((by, i) => {
    corner = (corner + by) & 65535
    corners[i] = corner
  })
  return { map, net, corners }
}

const context = (canvas: HTMLCanvasElement, caveat: boolean) => canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: caveat })

// Sets the ribbon up on its canvas, or returns null where it cannot be drawn.
// `lost` is called when the drawing goes for good: the graphics card let go of
// it, or the letter did not come. The canvas carries data-ready once every
// picture is in, data-front, the tile in the middle, and data-open, the tile
// that has come apart.
function createRibbon(canvas: HTMLCanvasElement, reduced: boolean, lost: () => void) {
  const fast = context(canvas, true)
  const gl = fast ?? context(canvas, false)
  if (!gl) return null
  const still = reduced || !fast
  const patient = gl.getExtension("KHR_parallel_shader_compile")
  const sides = gl.getExtension("EXT_texture_filter_anisotropic")

  // The drawing: one plain program for any tile, and in time one for each.
  let plain: Program
  let edge: WebGLVertexArrayObject
  let face: WebGLVertexArrayObject
  let net: WebGLVertexArrayObject
  let [edgeCount, faceCount, netCount] = [0, 0, 0]
  const own: (Program | undefined)[] = []
  const asked: (Promise<void> | undefined)[] = []

  // Each tile's pictures: the one it shows and what lies behind it. The small
  // one is kept while a large one stands in for it.
  const pictures: (WebGLTexture | undefined)[] = []
  const behind: (WebGLTexture | undefined)[] = []
  const small: (WebGLTexture | undefined)[] = []
  const large: ("coming" | "in" | undefined)[] = []
  const sharp = tiles.map(() => false)
  let closest: number[] = []

  // Each opened tile's program for its sheets, and its extra picture and
  // the shape of what floats free of it.
  const layered: Record<string, Program | undefined> = {}
  const extra: Record<string, WebGLTexture | undefined> = {}
  const volumes: Record<string, WebGLTexture | undefined> = {}
  const coming: Record<string, Promise<void> | undefined> = {}
  const failed = new Set<string>()
  let recent: string[] = []

  // How far each letter has risen, how long since its tile came to the middle
  // (the sketch draws itself, the television tunes in), and how far it is held.
  const risen = tiles.map(() => 0)
  const age = tiles.map(() => 99)
  const near = tiles.map(() => false)
  const held = tiles.map(() => 0)
  const holding = tiles.map(() => 0)

  let along = 0 // how far the ribbon has run, in tiles
  let speed = 0
  let goal: number | null = null
  let parked = false // a key or a click holds it, until the next drag
  let swipe = 0
  let drag: { x: number; y: number; from: Point; at: number; speed: number; moved: boolean } | null = null
  let mouse: Point | null = null
  let over = -1
  const opened = { i: -1, by: 0, speed: 0, want: false, next: -1, yaw: 0, pitch: 0, toYaw: 0, toPitch: 0 }

  let time = 10
  let last = 0
  let frame = 0
  let finest = 2
  let pace = 16
  let waited = 0
  let ready = false
  let gone = false

  // Loading.

  const compile = (fragment: string): Program => {
    const made = gl.createProgram()
    for (const [kind, source] of [[gl.VERTEX_SHADER, tileVertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(kind)
      if (!shader) continue
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(made, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(made)
    const known = new Map<string, WebGLUniformLocation | null>()
    return {
      made,
      at(name) {
        if (!known.has(name)) known.set(name, gl.getUniformLocation(made, name))
        return known.get(name) ?? null
      },
    }
  }
  // A program takes a moment to build; where the browser can say so, the page
  // goes on in the meantime.
  const built = async (program: Program) => {
    while (patient && !gone && !gl.isContextLost() && !gl.getProgramParameter(program.made, patient.COMPLETION_STATUS_KHR)) await new Promise((resolve) => setTimeout(resolve, 30))
    if (gone || !gl.getProgramParameter(program.made, gl.LINK_STATUS)) throw new Error("landing: a tile's program did not build")
    gl.useProgram(program.made)
    for (const [unit, name] of ["tA", "tD", "tG", "tW", "tB", "tV"].entries()) gl.uniform1i(program.at(name), unit)
    return program
  }

  const get = async (file: string, soon = true) => {
    const answer = await fetch(`/landing/${file}`, { priority: soon ? "high" : "low" })
    if (!answer.ok) throw new Error(`landing: ${file} answered ${answer.status}`)
    return answer.blob()
  }
  const picture = async (name: string, soon = true) => {
    const image = await createImageBitmap(await get(`${name}.webp`, soon))
    if (gone) throw new Error("landing: left")
    return image
  }
  const texture = (unit: number) => {
    const made = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, made)
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR)
    return made
  }
  const fill = (unit: number, image: ImageBitmap) => {
    const made = texture(unit)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    image.close()
    if (!unit) {
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      if (sides) gl.texParameteri(gl.TEXTURE_2D, sides.TEXTURE_MAX_ANISOTROPY_EXT, 4)
    }
    gl.activeTexture(gl.TEXTURE0)
    return made
  }

  const volume = async (file: string) => {
    if (file.endsWith(".webp")) return fill(0, await picture(file.slice(0, -5)))
    const values = await get(file).then(unpackSolid)
    if (gone) throw new Error("landing: left")
    const made = texture(0)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, SOLID, SOLID, 0, gl.RG, gl.FLOAT, values)
    return made
  }

  const mesh = (points: Float32Array, layout: Vector[], stride: number, corners?: Uint16Array) => {
    const made = gl.createVertexArray()
    gl.bindVertexArray(made)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
    for (const [place, size, offset] of layout) {
      gl.enableVertexAttribArray(place)
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, stride, offset)
    }
    if (corners) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, corners, gl.STATIC_DRAW)
    }
    gl.bindVertexArray(null)
    return made
  }

  // A tile's own program, asked for once. Until it is there, or if it never
  // comes, the tile shows its picture flat.
  const ask = (i: number) => {
    const { face: motion, edge: kind, relief = level, light = nothing, special = -1 } = tiles[i]
    const constants = `const int uM=${special},EDGE=${edges[kind]};const float KIND=${relief[3]}.;const bool HIGH=${relief[0] !== 0},ROUGH=${light[0] !== 0};`
    asked[i] ??= built(compile(programFor(motion, constants)))
      .then((program) => {
        own[i] = program
        if (still && ready) draw()
      })
      .catch(() => {})
    return asked[i]
  }
  // The tiles on screen first, then the rest one at a time.
  const prepare = (most: number) => {
    const { side, width } = lens()
    const reach = (width / 2 / side - 0.4) / 0.33 + 1.5
    const waiting = tiles.map((_, i) => i).filter((i) => !asked[i]).sort((a, b) => Math.abs(wrap(a + along)) - Math.abs(wrap(b + along)))
    const seen = waiting.filter((i) => Math.abs(wrap(i + along)) < reach).slice(0, most)
    if (!seen.length && waiting.length && ready && (still || ++waited % 45 === 0)) ask(waiting[0])
    return seen.map(ask)
  }

  const load = async () => {
    const { map, net: points, corners } = await get("letter.bin").then(unpack)
    if (gone) return
    texture(1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, DETAIL, DETAIL, 0, gl.RGBA, gl.FLOAT, map)
    gl.activeTexture(gl.TEXTURE0)
    const around = outline()
    const [slab, front] = [rim(around), fan(around)]
    edgeCount = slab.length / 7
    faceCount = front.length / 2
    netCount = corners.length
    edge = mesh(slab, [[0, 3, 0], [1, 3, 12], [2, 1, 24]], 28)
    face = mesh(front, [[0, 2, 0]], 0)
    net = mesh(points, [[0, 2, 0]], 0, corners)
    plain = await built(compile(plainFragment))
    start()

    // First a small picture of every tile, all in one file; then the real
    // ones, those on screen first. One that does not come stays small.
    const early = picture("previews").then(async (sheet) => {
      const cut = await Promise.all(tiles.map((_, i) => createImageBitmap(sheet, (i % 8) * 64, Math.floor(i / 8) * 64, 64, 64)))
      if (gone) return
      cut.forEach((image, i) => {
        behind[i] = pictures[i] = fill(0, image)
      })
      if (still) draw()
    })
    const haze = picture("haze").then((image) => fill(2, image))
    const paper = picture("paper").then((image) => fill(3, image))
    const bring = async (i: number) => {
      const { name, behind: back } = tiles[i]
      const soon = Math.abs(wrap(i + along)) < 5
      const needs = name === "frosted" ? haze : name === "sketch" ? paper : null
      const [image, rear] = await Promise.all([picture(name, soon), back ? picture(`${name}-b`, soon) : null, needs, early.catch(() => {})])
      const old = pictures[i]
      behind[i] = pictures[i] = fill(0, image)
      if (old) gl.deleteTexture(old)
      if (rear) behind[i] = fill(0, rear)
      sharp[i] = true
    }
    await Promise.allSettled([haze, paper, early.then(() => Promise.all(prepare(COUNT))), ...tiles.map((_, i) => bring(i))])
    if (gone) return
    ready = true
    if (still) draw()
    canvas.dataset.ready = ""
  }

  // The large picture of a tile that comes to the front.
  const enlarge = async (i: number) => {
    closest = [i, ...closest.filter((other) => other !== i)]
    for (const other of closest.splice(OPEN.kept)) {
      const [big, before] = [pictures[other], small[other]]
      if (large[other] !== "in" || !big || !before) continue
      if (behind[other] === big) behind[other] = before
      pictures[other] = before
      small[other] = large[other] = undefined
      gl.deleteTexture(big)
    }
    if (large[i] || !sharp[i]) return
    large[i] = "coming"
    try {
      const made = fill(0, await picture(`${tiles[i].name}-l`))
      small[i] = pictures[i]
      if (behind[i] === pictures[i]) behind[i] = made
      pictures[i] = made
      large[i] = "in"
      if (still) draw()
    } catch {
      large[i] = undefined
    }
  }

  // What a tile needs to come apart. If it does not come, it opens whole.
  const layer = (i: number) => {
    const { name, face: motion } = tiles[i]
    const recipe = recipes[name]
    if (!recipe) return undefined
    recent = [name, ...recent.filter((other) => other !== name)]
    for (const other of recent.splice(OPEN.kept)) {
      const program = layered[other]
      if (program) gl.deleteProgram(program.made)
      for (const picture of [extra[other], volumes[other]]) if (picture) gl.deleteTexture(picture)
      layered[other] = extra[other] = volumes[other] = coming[other] = undefined
    }
    const prepareSheets = async () => {
      const kind = recipe.sheets.find(({ lift }) => lift)?.lift?.[3] ?? 1
      const constants = `const int uM=0;const float KIND=${kind}.;uniform int uL;uniform float uO;uniform vec4 uQ;`
      const [program, under, solid] = await Promise.all([built(compile(programFor(motion, constants, sheetMain(recipe.sheets)))), recipe.under ? picture(recipe.under) : null, recipe.volume ? volume(recipe.volume) : undefined])
      volumes[name] = solid
      if (under) extra[name] = fill(0, under)
      layered[name] = program
    }
    coming[name] ??= prepareSheets().catch(() => void failed.add(name))
    return coming[name]
  }

  // Where things are.

  const lens = () => {
    const [width, height] = [canvas.clientWidth, canvas.clientHeight]
    const side = Math.min(height * 0.27, width * 0.39)
    return { width, height, side, focal: side * EYE }
  }
  type Lens = ReturnType<typeof lens>

  // A tile that is held, or has come apart, asks its neighbours to move over.
  const spread = (u: number) => {
    let place = u
    if (opened.by > 0) {
      const away = wrap(u - (opened.i + along))
      if (Math.abs(away) > 0.3) place += Math.sign(away) * ease(opened.by) * OPEN.part
    }
    held.forEach((by, i) => {
      if (by <= 0.0005) return
      const away = wrap(u - (i + along))
      const room = 0.1 + 0.26 * (1 - Math.exp(-((i + along) ** 2) / 9))
      place += Math.sign(away) * by * room * Math.min(1, Math.abs(away)) * Math.exp(-Math.max(0, Math.abs(away) - 1) / 2.2) * 2
    })
    return place
  }

  const tilted = aboutZ(TILT)
  const places = (view: Lens, resting = false) =>
    tiles.map((_, i): Place => {
      const u = wrap(i + along)
      const { at, yaw, lean } = band(resting ? u : spread(u), resting ? 0 : held[i])
      if (i !== opened.i || resting) return { i, u, turn: times(tilted, times(aboutX(lean), aboutY(yaw))), at: turned(tilted, at), size: 1, open: false }
      const by = ease(opened.by)
      const turn = times(aboutX(mix(lean, (OPEN.pitch + opened.pitch) * degrees, by)), aboutY(mix(yaw, (OPEN.yaw + opened.yaw) * degrees, by)))
      const [x, y, z] = turned(tilted, at)
      return {
        i,
        u,
        turn: times(aboutZ(TILT * (1 - by)), turn),
        at: [mix(x, 0, by), mix(y, 0.02, by), mix(z, 0.7, by)],
        size: mix(1, Math.min(OPEN.size, (view.width * 0.86) / (view.side * 1.35)), by),
        open: true,
      }
    })

  // Where each sheet of the opened tile lies; the front one leaves first.
  const sheetsOf = (place: Place): { depth: number; at: Vector }[] => {
    const recipe = recipes[tiles[place.i].name]
    if (!recipe) return [{ depth: 0, at: place.at }]
    const { sheets, gaps } = recipe
    const whole = sheets.reduce((sum, { thick }) => sum + thick, 0)
    const apart = [0]
    for (const gap of gaps) apart.push(apart[apart.length - 1] - gap)
    const middle = apart[apart.length - 1] / 2
    let front = whole / 2
    return sheets.map(({ thick }, j) => {
      const closed = front - thick / 2
      front -= thick
      const depth = mix(closed, apart[j] - middle, ease(opened.by * 1.36 - (0.36 / sheets.length) * j))
      const [x, y, z] = turned(place.turn, [0, 0, depth * place.size])
      return { depth, at: [place.at[0] + x, place.at[1] + y, place.at[2] + z] }
    })
  }

  const cornersOf = ({ turn, size }: Place, at: Vector, { width, height, focal }: Lens) =>
    [[-0.5, 0.5], [0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]].map(([a, b]): Point => {
      const [x, y, z] = turned(turn, [a * size, b * size, 0])
      const away = Math.max(0.1, EYE - at[2] - z)
      return [width / 2 + ((at[0] + x) * focal) / away, height / 2 - ((at[1] + y) * focal) / away]
    })
  // Whether a point is inside four corners, grown by a share of their size.
  const inside = (corners: Point[], [x, y]: Point, grown = 0) => {
    const [cx, cy] = [0, 1].map((k) => corners.reduce((sum, corner) => sum + corner[k], 0) / 4)
    const wide = corners.map(([a, b]): Point => [a + (a - cx) * grown, b + (b - cy) * grown])
    const turns = wide.map(([ax, ay], k) => {
      const [bx, by] = wide[(k + 1) % 4]
      return Math.sign((bx - ax) * (y - ay) - (by - ay) * (x - ax))
    })
    return !(turns.includes(1) && turns.includes(-1))
  }
  const distance = ({ at: [x, y, z] }: Place) => x * x + y * y + (EYE - z) ** 2

  // The nearest tile under a point, or -1.
  const under = (point: Point, resting = false) => {
    const view = lens()
    const [found] = places(view, resting).filter((place) => inside(cornersOf(place, place.at, view), point)).sort((a, b) => distance(a) - distance(b))
    return found?.i ?? -1
  }
  // The tile the mouse holds. It is read against the ribbon at rest, so a
  // neighbour that moves over cannot take the hold away.
  const pointed = (point: Point) => {
    if (over >= 0) {
      const view = lens()
      const place = places(view)[over]
      if (inside(cornersOf(place, place.at, view), point, 0.04) && under(point) === over) return over
    }
    const resting = under(point, true)
    return resting >= 0 ? resting : under(point)
  }
  const onOpened = (point: Point) => {
    const view = lens()
    const place = places(view).find(({ open }) => open)
    return !!place && sheetsOf(place).some(({ at }) => inside(cornersOf(place, at, view), point))
  }
  const front = () => index(-Math.round(goal ?? along))

  // Drawing.

  const bind = (program: Program, i: number, view: Lens) => {
    const { edge: kind, crop = 0.84, gloss = 0, ragged = [0, 1], relief = level, light = nothing }: Tile = tiles[i]
    const at = program.at
    gl.useProgram(program.made)
    gl.activeTexture(gl.TEXTURE4)
    gl.bindTexture(gl.TEXTURE_2D, behind[i] ?? null)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, pictures[i] ?? null)
    gl.uniform3f(at("uLens"), (2 * view.focal) / view.width, (2 * view.focal) / view.height, EYE)
    gl.uniform1f(at("T"), time)
    gl.uniform1f(at("uK"), ROUND)
    gl.uniform1f(at("uZ"), crop)
    gl.uniform2f(at("uE"), edges[kind], gloss)
    gl.uniform4f(at("uB"), BODY, ragged[0], ragged[1], i * 3.7 + 1)
    gl.uniform4f(at("uH"), program === plain ? 0 : relief[0] * ease(risen[i]), relief[1], relief[2], relief[3])
    gl.uniform4fv(at("uN"), light)
  }

  const drawFace = (raised: boolean) => {
    gl.bindVertexArray(raised ? net : face)
    if (raised) gl.drawElements(gl.TRIANGLES, netCount, gl.UNSIGNED_SHORT, 0)
    else gl.drawArrays(gl.TRIANGLE_FAN, 0, faceCount)
  }

  const drawWhole = (place: Place, view: Lens, strength = 1) => {
    const { i, u, at, turn, size } = place
    const program = (sharp[i] && own[i]) || plain
    bind(program, i, view)
    gl.uniformMatrix3fv(program.at("uR"), false, turn)
    gl.uniform4f(program.at("uPos"), ...at, size)
    // The sketch is drawn by how far it has come, not by the clock.
    const drawn = clamp((1 - u / (view.width < 700 ? 2.6 : 6)) * 5.6, 0, 99)
    gl.uniform1f(program.at("uS"), tiles[i].name === "sketch" ? drawn : age[i])
    gl.uniform1f(program.at("uF"), strength)
    gl.uniform1f(program.at("uFace"), 0)
    gl.bindVertexArray(edge)
    gl.drawArrays(gl.TRIANGLES, 0, edgeCount)
    gl.uniform1f(program.at("uFace"), 1)
    drawFace(program !== plain && !!tiles[i].relief)
  }

  // The opened tile: its sheets from back to front, and for the first moment
  // the whole tile over them. All of it keeps to the depth of the ribbon, so a
  // tile that closes slides back in between its neighbours.
  const drawOpened = (place: Place, view: Lens) => {
    const { name } = tiles[place.i]
    const [recipe, program] = [recipes[name], layered[name]]
    if (!recipe || !program || opened.by <= 0) return drawWhole(place, view)
    const lying = sheetsOf(place)
    const whole = 1 - ease(opened.by / 0.22)
    gl.enable(gl.BLEND)
    bind(program, place.i, view)
    for (const [unit, picture] of [[gl.TEXTURE4, extra[name]], [gl.TEXTURE5, volumes[name]]] as const) {
      if (!picture) continue
      gl.activeTexture(unit)
      gl.bindTexture(gl.TEXTURE_2D, picture)
    }
    gl.activeTexture(gl.TEXTURE0)
    gl.uniformMatrix3fv(program.at("uR"), false, place.turn)
    gl.uniform1f(program.at("uO"), ease(opened.by))
    gl.uniform1f(program.at("uF"), 1)
    gl.depthMask(false)
    for (let j = recipe.sheets.length - 1; j >= 0; j--) {
      const { thick, shade, film, lift } = recipe.sheets[j]
      const [from, amount, shape] = shade ?? [j - 1, 0, 0]
      gl.uniform1i(program.at("uL"), j)
      gl.uniform4f(program.at("uQ"), from < 0 ? 0 : lying[from].depth - lying[j].depth, amount, shape, film ? 1 : 0)
      gl.uniform4f(program.at("uB"), thick / THICK, 0, 1, 0)
      gl.uniform4f(program.at("uPos"), ...lying[j].at, place.size)
      gl.uniform4fv(program.at("uH"), lift ?? level)
      if (!film) {
        gl.uniform1f(program.at("uFace"), 0)
        gl.bindVertexArray(edge)
        gl.enable(gl.CULL_FACE)
        for (const side of [gl.FRONT, gl.BACK]) {
          gl.cullFace(side)
          gl.drawArrays(gl.TRIANGLES, 0, edgeCount)
        }
        gl.disable(gl.CULL_FACE)
      }
      gl.uniform1f(program.at("uFace"), 1)
      if (lift) gl.depthMask(whole <= 0) // a raised letter hides its own far walls
      drawFace(!!lift)
      gl.depthMask(false)
    }
    gl.depthMask(true)
    if (whole > 0) drawWhole({ ...place, at: lying[0].at }, view, whole)
    gl.disable(gl.BLEND)
  }

  function draw() {
    if (!gl || !plain || gl.isContextLost()) return
    const view = lens()
    const ratio = Math.min(window.devicePixelRatio || 1, finest)
    const [width, height] = [Math.round(view.width * ratio), Math.round(view.height * ratio)]
    if (!width || !height) return
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    if (still) {
      prepare(1)
      sharp.forEach((is, i) => is && (risen[i] = 1))
    }
    gl.viewport(0, 0, width, height)
    gl.clearColor(0, 0, 0, 0)
    gl.depthMask(true)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.enable(gl.DEPTH_TEST)

    // Near to far, so what is hidden is never drawn; the opened tile last.
    const all = places(view).filter(({ i }) => pictures[i]).sort((a, b) => distance(a) - distance(b))
    for (const place of all) {
      if (place.open) continue
      const across = cornersOf(place, place.at, view).map(([x]) => x)
      if (Math.max(...across) > -40 && Math.min(...across) < view.width + 40) drawWhole(place, view)
    }
    const open = all.find((place) => place.open)
    if (open) drawOpened(open, view)
    canvas.dataset.front = tiles[front()].name
    if (opened.want && opened.by > 0.9) canvas.dataset.open = tiles[opened.i].name
    else delete canvas.dataset.open
  }

  // Motion.

  const openStep = (dt: number) => {
    const name = opened.i >= 0 ? tiles[opened.i].name : ""
    const able = !recipes[name] || failed.has(name) || (!!layered[name] && !!own[opened.i] && sharp[opened.i])
    const go = opened.want && able && (goal === null || Math.abs(along - goal) < 0.2)
    opened.speed += (((go ? 1 : 0) - opened.by) * 42 - opened.speed * 12.6) * dt
    opened.by = clamp(opened.by + opened.speed * dt, 0, 1)
    const { width, height } = lens()
    const [x, y] = mouse && !drag ? [(mouse[0] / width - 0.5) * 10, (mouse[1] / height - 0.5) * 8] : [0, 0]
    const follow = 1 - Math.exp(-dt * 9)
    opened.yaw += (opened.toYaw + x - opened.yaw) * follow
    opened.pitch += (opened.toPitch + y - opened.pitch) * follow
    if (opened.want || opened.by >= 0.002) return
    const { next } = opened
    Object.assign(opened, { i: -1, by: 0, speed: 0, next: -1 })
    if (next >= 0) bringForward(next)
  }

  const step = (dt: number) => {
    time += dt
    openStep(dt)
    const holds = over >= 0
    if (!drag) over = mouse ? pointed(mouse) : -1
    if (opened.i >= 0 && (over === opened.i || opened.want)) over = -1
    if (over >= 0 && ready) layer(over)
    held.forEach((by, i) => {
      holding[i] += (((i === over ? 1 : 0) - by) * 90 - holding[i] * 19) * dt
      held[i] = by + holding[i] * dt
      if (held[i] < 0.0005 && i !== over) held[i] = holding[i] = 0
    })
    canvas.style.cursor = drag ? "grabbing" : over >= 0 ? "pointer" : "grab"

    if (drag) speed = 0
    else if (swipe) {
      const by = Math.abs(swipe) < 0.001 ? swipe : swipe * (1 - Math.exp(-dt * 20))
      swipe -= by
      along += by
      speed = 0
    } else if (goal !== null) {
      // A spring with no overshoot.
      const pull = 26
      speed += (-(along - goal) * pull - speed * 2 * Math.sqrt(pull)) * dt
      along += speed * dt
      if (Math.abs(along - goal) < 0.002 && Math.abs(speed) < 0.01) {
        along = goal
        goal = null
        speed = 0
      }
    } else {
      const rests = holds || parked || opened.i >= 0
      speed += ((rests ? 0 : CRUISE) - speed) * (1 - Math.exp(-dt * (rests ? 5 : 1.3)))
      along += speed * dt
    }

    tiles.forEach((_, i) => {
      if (own[i] && sharp[i]) risen[i] = Math.min(1, risen[i] + dt * 2)
      const close = Math.abs(wrap(i + along)) < 0.85
      if (close && !near[i]) age[i] = 0
      near[i] = close
      age[i] += dt
    })
  }

  const tick = (stamp: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(60, stamp - (last || stamp))
    last = stamp
    if (ready && dt < 50) {
      pace += (dt - pace) * 0.02
      if (pace > 24 && finest > 1.5) {
        finest = 1.5
        pace = 16
      }
    }
    prepare(1)
    step(dt / 1000)
    draw()
  }

  function start() {
    cancelAnimationFrame(frame)
    last = 0
    if (gone || !plain) return
    if (still) draw()
    else if (!document.hidden) frame = requestAnimationFrame(tick)
  }

  // Hands.

  // Still: everything is already where it is going.
  const settle = () => {
    if (!still) return
    if (goal !== null) along = goal
    goal = null
    speed = 0
    opened.yaw = opened.toYaw
    opened.pitch = opened.toPitch
    opened.by = opened.want ? 1 : 0
    if (!opened.want) {
      const { next } = opened
      opened.i = opened.next = -1
      if (next >= 0) return bringForward(next)
    }
    draw()
  }

  const shut = () => {
    opened.want = false
    opened.next = -1
  }

  function bringForward(i: number) {
    enlarge(i)
    goal = Math.round(along) - wrap(i + Math.round(along))
    speed = 0
    swipe = 0
    parked = true
    Object.assign(opened, { i, want: true, next: -1, toYaw: 0, toPitch: 0 })
    const prepared = layer(i)
    if (still) Promise.resolve(prepared).then(() => !gone && settle())
  }

  const point = (event: PointerEvent): Point => {
    const box = canvas.getBoundingClientRect()
    return [event.clientX - box.left, event.clientY - box.top]
  }
  const onDown = (event: PointerEvent) => {
    if (event.button || !event.isPrimary) return
    canvas.setPointerCapture(event.pointerId)
    const from = point(event)
    drag = { x: from[0], y: from[1], from, at: event.timeStamp, speed: 0, moved: false }
    goal = null
  }
  const onMove = (event: PointerEvent) => {
    if (!event.isPrimary) return
    const [x, y] = point(event)
    if (event.pointerType === "mouse") mouse = [x, y]
    if (!drag) return
    if (Math.hypot(x - drag.from[0], y - drag.from[1]) > 6) drag.moved = true
    if (drag.moved && opened.want) {
      opened.toYaw = clamp(opened.toYaw + (x - drag.x) * 0.32, -105, 14)
      opened.toPitch = clamp(opened.toPitch + (y - drag.y) * 0.25, -40, 26)
      settle()
    } else if (drag.moved) {
      const by = (x - drag.x) / (lens().side * DRAG)
      parked = false
      along += by
      speed = 0
      drag.speed += (by / (Math.max(4, event.timeStamp - drag.at) / 1000) - drag.speed) * 0.35
      settle()
    }
    Object.assign(drag, { x, y, at: event.timeStamp })
  }
  const onUp = (event: PointerEvent) => {
    if (!drag || !event.isPrimary) return
    const { moved, at, speed: thrown } = drag
    drag = null
    if (moved) {
      if (opened.want) return
      speed = event.timeStamp - at > 90 ? 0 : clamp(thrown, -16, 16)
      if (still) goal = Math.round(along)
      return settle()
    }
    if (event.type !== "pointerup") return
    const where = point(event)
    if (!opened.want) {
      const i = under(where)
      if (i >= 0) bringForward(i)
      else parked = false
      return
    }
    const same = onOpened(where)
    const other = same ? -1 : under(where)
    shut()
    if (other >= 0 && other !== opened.i) opened.next = other
    else if (!same) parked = false
    settle()
  }
  const onLeave = () => {
    mouse = null
  }
  // Two fingers on a trackpad, or a mouse wheel.
  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey) return
    event.preventDefault()
    const by = -((Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY) * (event.deltaMode ? 16 : 1)) / (lens().side * DRAG)
    shut()
    parked = false
    goal = null
    if (still) along += by
    else swipe = clamp(swipe + by, -6, 6)
    settle()
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const by = { ArrowRight: -1, ArrowDown: -1, ArrowLeft: 1, ArrowUp: 1 }[event.key]
    if (by) {
      shut()
      goal = Math.round(goal ?? along) + by
      swipe = 0
      parked = true
      settle()
    } else if (event.key === "Enter" || event.key === " ") {
      if (opened.want) {
        shut()
        settle()
      } else bringForward(front())
    } else if (event.key === "Escape") {
      if (!opened.want) parked = false
      shut()
      settle()
    } else return
    event.preventDefault()
  }

  const listening = new AbortController()
  const { signal } = listening
  canvas.addEventListener("pointerdown", onDown, { signal })
  canvas.addEventListener("pointermove", onMove, { signal })
  canvas.addEventListener("pointerup", onUp, { signal })
  canvas.addEventListener("pointercancel", onUp, { signal })
  canvas.addEventListener("pointerleave", onLeave, { signal })
  canvas.addEventListener("wheel", onWheel, { signal, passive: false })
  canvas.addEventListener("keydown", onKey, { signal })
  canvas.addEventListener("webglcontextlost", lost, { signal })
  document.addEventListener("visibilitychange", start, { signal })
  const size = new ResizeObserver(() => draw())
  size.observe(canvas)
  load().catch(() => !gone && lost())

  return {
    remove() {
      gone = true
      cancelAnimationFrame(frame)
      listening.abort()
      size.disconnect()
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    },
  }
}

export { createRibbon }

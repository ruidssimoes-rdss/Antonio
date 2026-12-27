import { isReady } from "@/components/ui/use-motion"

// A sheet of points with a picture on it, lit from the upper left, drawn in
// WebGL in the canvas's own px: x to the right, y down, z toward the eye. The
// pieces that bend a picture (a turning page, cloth, a ribbon) move the
// points in at and call draw. paint is the last step of the fragment shader:
// it gets the picture as a, the place on it as uv and the surface's normal as
// nn, and sets o. Gives null where WebGL is not to be had.

type LitMesh = {
  at: Float32Array
  // Sets a number, or two or three, that paint reads by name.
  put: (name: string, ...values: number[]) => void
  // Lays a picture on the sheet; key says when it is another one.
  lay: (key: string, picture: HTMLImageElement | HTMLCanvasElement) => void
  draw: (width: number, height: number) => void
  end: () => void
}

const vertex = `#version 300 es
in vec3 p;in vec3 n;in vec2 u;out vec2 uv;out vec3 nn;uniform vec2 size;
void main(){uv=u;nn=n;float k=900./(900.-p.z);vec2 q=(p.xy-size*.5)*k;gl_Position=vec4(q/(size*.5)*vec2(1,-1),-p.z/1000.,1);}`

function litMesh(canvas: HTMLCanvasElement, columns: number, rows: number, paint: string, softEdges = false): LitMesh | null {
  const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true })
  const program = gl?.createProgram()
  if (!gl || !program) return null
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, `#version 300 es\nprecision highp float;in vec2 uv;in vec3 nn;out vec4 o;uniform sampler2D a;${paint}`],
  ] as const) {
    const shader = gl.createShader(kind)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  if (softEdges) gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE)

  const count = columns * rows
  const at = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const places = new Float32Array(count * 2)
  const faces: number[] = []
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const k = j * columns + i
      places[k * 2] = i / (columns - 1)
      places[k * 2 + 1] = j / (rows - 1)
      if (i < columns - 1 && j < rows - 1) faces.push(k, k + 1, k + columns, k + 1, k + columns + 1, k + columns)
    }
  }
  const buffers: (WebGLBuffer | null)[] = []
  const fill = (name: string, size: number, data: Float32Array) => {
    const buffer = gl.createBuffer()
    buffers.push(buffer)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
    const place = gl.getAttribLocation(program, name)
    if (place >= 0) {
      gl.enableVertexAttribArray(place)
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 0, 0)
    }
    return buffer
  }
  const points = fill("p", 3, at)
  const lights = fill("n", 3, normals)
  fill("u", 2, places)
  const order = gl.createBuffer()
  buffers.push(order)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, order)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([190, 190, 188, 255]))

  const names = new Map<string, WebGLUniformLocation | null>()
  const put = (name: string, ...values: number[]) => {
    if (!names.has(name)) names.set(name, gl.getUniformLocation(program, name))
    const place = names.get(name) ?? null
    if (values.length === 1) gl.uniform1f(place, values[0])
    else if (values.length === 2) gl.uniform2f(place, values[0], values[1])
    else gl.uniform3f(place, values[0], values[1], values[2])
  }

  let laid = ""
  return {
    at,
    put,
    lay(key, picture) {
      if (laid === key || (picture instanceof HTMLImageElement && !isReady(picture))) return
      laid = key
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    },
    draw(width, height) {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)]
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      // Each point faces across its neighbours.
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < columns; i++) {
          const left = (j * columns + Math.max(0, i - 1)) * 3
          const right = (j * columns + Math.min(columns - 1, i + 1)) * 3
          const over = (Math.max(0, j - 1) * columns + i) * 3
          const under = (Math.min(rows - 1, j + 1) * columns + i) * 3
          const [ux, uy, uz] = [at[right] - at[left], at[right + 1] - at[left + 1], at[right + 2] - at[left + 2]]
          const [vx, vy, vz] = [at[under] - at[over], at[under + 1] - at[over + 1], at[under + 2] - at[over + 2]]
          const [x, y, z] = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]
          const length = Math.hypot(x, y, z) || 1
          normals.set([x / length, y / length, z / length], (j * columns + i) * 3)
        }
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      put("size", width, height)
      gl.bindBuffer(gl.ARRAY_BUFFER, points)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, at)
      gl.bindBuffer(gl.ARRAY_BUFFER, lights)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, normals)
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0)
    },
    // The context is kept: a canvas hands back the same one.
    end() {
      buffers.forEach((buffer) => gl.deleteBuffer(buffer))
      gl.deleteTexture(texture)
      gl.deleteProgram(program)
    },
  }
}

export { litMesh }
export type { LitMesh }

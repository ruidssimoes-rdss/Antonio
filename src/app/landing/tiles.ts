// The forty tiles, in the order they come past. A tile is its own
// material, edge included, so each one says what it is made of, how its light
// behaves and what stands up from its face or sinks into it.

// What the cut edge of a tile is drawn as (tileFragment in shader.ts).
const edges = { paper: 0, glass: 1, casing: 2, cloth: 3, mineral: 4, wool: 5, glaze: 6, acrylic: 7, mirror: 8, metal: 9 }

type Four = [number, number, number, number]

type Tile = {
  name: string // its pictures: public/landing/<name>.webp, and <name>-l.webp for close up
  face: string // the GLSL that sets the picture in motion
  edge: keyof typeof edges
  crop?: number // the share of the picture the tile shows
  gloss?: number // 0 matte, 1 polished
  ragged?: [depth: number, detail: number] // how uneven its outline is
  relief?: Four // height, width of the slope, where it starts outside the letter, and 0 a cushion, 1 a cut edge, 2 a hill
  light?: Four // how much of the picture's own texture catches light, gloss of the letter, shading, depth of its shadow
  behind?: boolean // it has a picture of what lies behind the letter, <name>-b.webp
  special?: number // a case of its own in tileFragment
}

const tiles: Tile[] = [
  { name: "blown", face: "return blown(u);", edge: "glass", gloss: 0.8, relief: [0.042, 0, 0, 0], light: [0, 1, 0.55, 0.25], special: 23 },
  { name: "mirror", face: "return mirror3(u);", edge: "mirror", gloss: 1, behind: true },
  { name: "flipdots", face: "return flipdots3(u);", edge: "casing", crop: 0.857, gloss: 0.1 },
  { name: "scratch", face: "return scratch(u);", edge: "paper", gloss: 0.1, relief: [-0.005, 0.004, 0.002, 1], light: [1.8, 0, 0.8, 0.3] },
  { name: "lava", face: "return lava(deep(u,.014));", edge: "glass", gloss: 0.9 },
  { name: "embossed", face: "return emboss(u);", edge: "paper", ragged: [0.0014, 26], relief: [-0.011, 0.011, 0.006, 2], light: [1.2, 0, 0.9, 0.35] },
  { name: "hologram", face: "return holo(u);", edge: "metal", gloss: 0.1, relief: [-0.005, 0.006, 0.002, 1], light: [0, 0.55, 0.6, 0.2] },
  { name: "street", face: "return street(u);", edge: "mineral", gloss: 0.12, ragged: [0.0014, 22], relief: [0.006, 0.004, 0.001, 1], light: [2.2, 0.1, 0.8, 0.35] },
  { name: "petri", face: "return petri(u);", edge: "acrylic", gloss: 0.7, relief: [0.031, 0.03, 0.02, 1], light: [2, 0, 0.8, 0.4] },
  { name: "stars", face: "return stars(deep(u,.03));", edge: "acrylic", gloss: 0.6 },
  { name: "ink", face: "return ink(u);", edge: "paper", ragged: [0.0014, 15], light: [0.8, 0, 0.7, 0] },
  { name: "lenticular", face: "return lenticular3(u);", edge: "acrylic", gloss: 0.45, behind: true, special: 18 },
  { name: "glow", face: "return max(glow(deep(u,-.012)),glow(deep(u,.009))*.55);", edge: "acrylic", gloss: 0.9, relief: [0.032, 0, 0, 0], light: [0, 1, 0, 0] },
  { name: "wool", face: "return wool(u);", edge: "wool", ragged: [0.0014, 46], relief: [0.026, 0.026, 0.004, 1], light: [1.6, 0, 0.9, 0.38] },
  { name: "laser", face: "return laser(u);", edge: "casing", gloss: 0.25 },
  { name: "television", face: "return tv3(u);", edge: "casing", crop: 0.985, gloss: 0.9, special: 3 },
  { name: "prism", face: "return prism3(u);", edge: "mineral", ragged: [0.0014, 16], relief: [0.038, 0.005, 0.0012, 1], light: [0, 1, 0.25, 0], behind: true, special: 16 },
  { name: "gold-leaf", face: "return leaf3(u);", edge: "glass", crop: 0.92, gloss: 1, behind: true },
  { name: "goo", face: "return goo(u);", edge: "mineral", ragged: [0.0014, 18], light: [1.6, 0, 0.8, 0] },
  { name: "ceramic", face: "return ceramic(u);", edge: "glaze", gloss: 1, ragged: [0.0012, 5], relief: [0.028, 0, 0, 0], light: [0.5, 1, 0.5, 0.35] },
  { name: "xray", face: "return xray(u);", edge: "acrylic", gloss: 0.6 },
  { name: "relief", face: "return reliefmap(u);", edge: "mineral", ragged: [0.0014, 16], relief: [0.044, 0.085, 0.05, 2], light: [1.4, 0, 0.45, 0.25] },
  { name: "binary", face: "return binary(deep(u,.010));", edge: "casing", gloss: 0.7 },
  { name: "light", face: "return beam(u);", edge: "mineral", ragged: [0.0014, 16], light: [1.6, 0, 0.8, 0] },
  { name: "instant", face: "return instant(u);", edge: "paper", crop: 0.86, gloss: 0.55 },
  { name: "graffiti", face: "return graffiti(u);", edge: "mineral", ragged: [0.0014, 20], light: [2.2, 0, 0.8, 0] },
  { name: "sketch", face: "return sketch(u);", edge: "paper", light: [0.8, 0, 0.6, 0] },
  { name: "heat", face: "return heat(u);", edge: "metal", gloss: 0.12, light: [0.4, 0, 0.5, 0] },
  { name: "moire", face: "return moire3(u);", edge: "acrylic", gloss: 0.5 },
  { name: "dust", face: "return dust(deep(u,.02));", edge: "acrylic", gloss: 0.7 },
  { name: "frosted", face: "return frosted3(u);", edge: "glass", gloss: 0.28 },
  { name: "flowers", face: "return flowers(deep(u,.010));", edge: "glass", gloss: 0.5, light: [1.6, 0, 0.7, 0] },
  { name: "fur", face: "return fur(u);", edge: "wool", ragged: [0.003, 60], relief: [0.02, 0.022, 0.006, 1], light: [1.2, 0, 0.8, 0.3] },
  { name: "stitched", face: "return stitch(u);", edge: "cloth", ragged: [0.0012, 60], relief: [0.021, 0.02, 0.002, 1], light: [2.2, 0, 0.9, 0.4] },
  { name: "epaper", face: "return epaper(deep(u,.012))*(1.-.05*A(u+vec2(-.004,-.007),.01));", edge: "casing", gloss: 0.14 },
  { name: "lichen", face: "return lichen(u);", edge: "mineral", ragged: [0.0014, 22], relief: [0.013, 0.012, 0.003, 1], light: [2.4, 0, 0.9, 0.4] },
  { name: "vacuum", face: "return vacuum(u);", edge: "acrylic", gloss: 0.7, relief: [0.026, 0.007, 0.001, 1], light: [0, 0.8, 0.5, 0] },
  { name: "risograph", face: "return riso(u);", edge: "paper", light: [0.5, 0, 0.6, 0] },
  { name: "butterfly", face: "return butterfly(u);", edge: "wool", ragged: [0.0014, 40], relief: [0.009, 0.01, 0.001, 1], light: [2.2, 0.12, 0.8, 0.3] },
  { name: "clouds", face: "return clouds3(u);", edge: "acrylic", crop: 0.9, gloss: 0.55, behind: true },
]

export { edges, tiles }
export type { Four, Tile }

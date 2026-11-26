import truchet from "./01-truchet"
import interference from "./02-interference"
import halftone from "./03-halftone"
import eroded from "./04-eroded"
import weave from "./05-weave"
import caves from "./06-caves"
import flow from "./07-flow"
import life from "./08-life"
import hilbert from "./09-hilbert"
import contours from "./10-contours"
import harmonograph from "./11-harmonograph"
import circuit from "./12-circuit"
import thorns from "./13-thorns"
import maze from "./14-maze"
import river from "./15-river"
import percolation from "./16-percolation"
import dunes from "./17-dunes"
import pixelTruchet from "./18-pixel-truchet"
import burst from "./19-burst"
import triangles from "./20-triangles"
import labyrinth from "./21-labyrinth"
import zigzag from "./22-zigzag"
import cells from "./23-voronoi"
import dendrites from "./24-dendrites"
import marble from "./25-marble"
import cracks from "./26-cracks"
import arcs from "./27-arcs"
import foam from "./28-foam"
import delaunay from "./29-delaunay"
import stipple from "./30-stipple"
import type { Create } from "./lib"

// In Rui's order: left to right, top to bottom.
export const programs: Create[] = [
  truchet,
  interference,
  halftone,
  eroded,
  weave,
  caves,
  flow,
  life,
  hilbert,
  contours,
  harmonograph,
  circuit,
  thorns,
  maze,
  river,
  percolation,
  dunes,
  pixelTruchet,
  burst,
  triangles,
  labyrinth,
  zigzag,
  cells,
  dendrites,
  marble,
  cracks,
  arcs,
  foam,
  delaunay,
  stipple,
]

import truchet from "./01-truchet"
import circles from "./02-circles"
import pills from "./03-pills"
import eroded from "./04-eroded"
import weave from "./05-weave"
import caves from "./06-caves"
import flow from "./07-flow"
import life from "./08-life"
import hatching from "./09-hatching"
import contours from "./10-contours"
import rain from "./11-rain"
import tangle from "./12-tangle"
import thorns from "./13-thorns"
import maze from "./14-maze"
import river from "./15-river"
import percolation from "./16-percolation"
import brush from "./17-brush"
import pixelTruchet from "./18-pixel-truchet"
import quadtree from "./19-quadtree"
import triangles from "./20-triangles"
import labyrinth from "./21-labyrinth"
import zigzag from "./22-zigzag"
import cells from "./23-voronoi"
import dendrites from "./24-dendrites"
import marble from "./25-marble"
import cracks from "./26-cracks"
import worms from "./27-worms"
import foam from "./28-foam"
import streaks from "./29-streaks"
import stipple from "./30-stipple"
import type { Create } from "./lib"

// In Rui's order: left to right, top to bottom.
export const programs: Create[] = [
  truchet,
  circles,
  pills,
  eroded,
  weave,
  caves,
  flow,
  life,
  hatching,
  contours,
  rain,
  tangle,
  thorns,
  maze,
  river,
  percolation,
  brush,
  pixelTruchet,
  quadtree,
  triangles,
  labyrinth,
  zigzag,
  cells,
  dendrites,
  marble,
  cracks,
  worms,
  foam,
  streaks,
  stipple,
]

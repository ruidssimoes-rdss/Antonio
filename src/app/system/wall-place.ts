// Where the wall was scrolled to when it was left, so "All" puts you back on
// the same spot.
let left = 0
let returning = false

const leaveWall = (top: number) => {
  left = top
}

const returnToWall = () => {
  returning = true
}

// The spot to go back to, once.
function wallSpot() {
  const spot = returning ? left : null
  returning = false
  return spot
}

export { leaveWall, returnToWall, wallSpot }

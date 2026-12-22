// The seven rules every Motion page follows.
const principles = [
  { name: "Nothing moves without intent", text: "Motion answers the person. Nothing is staged on load, and an update from code never sets off a spring or a wave." },
  { name: "Interruptible", text: "Highlights and springs turn round from where they are. Nothing queues, and nothing blocks a click while it runs." },
  { name: "Exits are quicker", text: "In at 150ms, out at 100ms. Once dismissed, it gets out of the way." },
  { name: "Hover warms up", text: "The first hover waits 300ms. Its neighbours, within 400ms, open at once." },
  { name: "Parked when still", text: "Every loop scales by frame time and stops when it settles, leaves the window or its tab is hidden." },
  { name: "From where it lives", text: "Popups grow from their trigger, the theme from its toggle, toasts from their corner. Nothing grows from the middle of the screen." },
  { name: "Cheap properties", text: "Transform, opacity and clip path. Never top, left or margin, and never everything at once." },
]

// The words are a board (src/app/foundations/boards.tsx): no stage to play.
function PrinciplesStage() {
  return null
}

export { principles, PrinciplesStage }

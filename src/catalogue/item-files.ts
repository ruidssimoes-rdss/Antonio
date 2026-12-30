// Every file in src/components/ui is an item of its own, named after it, but
// for these: pieces made of several files that are added together. Read by the
// registry, the install commands and the catalogue. The first file is the
// item's own.
const itemFiles: Record<string, string[]> = {
  sounds: ["sounds", "use-sounds", "sound-toggle"],
  invoice: ["invoice", "invoice-rules"],
  narrator: ["narrator", "narrator-shaders"],
  "invoice-lines": ["invoice-lines", "amount-input"],
}

const owners = new Map(Object.entries(itemFiles).flatMap(([item, files]) => files.map((file) => [file, item] as const)))

// The item a file ships in.
const itemOf = (file: string) => owners.get(file) ?? file

// Pieces that do the same job as another in their own way, and are shown on its
// page instead of one of their own. Each is still an item of its own, so an app
// that adds Avatar does not get Face Ring with it.
const relatives: Record<string, string[]> = {
  spinner: ["working-line"],
  "prompt-box": ["ask-screen"],
  toast: ["notice-pile"],
  rating: ["rating-bar"],
  toggle: ["like-button"],
  "copy-button": ["copy-menu"],
  kbd: ["keycap"],
  sounds: ["sound-wheel"],
  narrator: ["sky-orb"],
  "listen-player": ["record-player"],
  calendar: ["month-cards"],
  timeline: ["day-planner"],
  command: ["shelf-search"],
  stepper: ["short-steps"],
  "context-menu": ["preview-menu"],
  sidebar: ["account-card"],
  avatar: ["face-ring"],
  chart: ["people-chart", "return-chart"],
  empty: ["mail-envelope"],
  "media-slot": ["open-shelf"],
  "navigation-menu": ["shop-bar"],
  lightbox: ["picture-zoom"],
  "image-compare": ["bending-compare"],
  "corner-fold": ["page-fold"],
  "stat-row": ["opening-columns"],
  prose: ["rising-lines"],
  "halftone-field": ["flip-dots"],
  "glass-mark": ["mark-on-chain"],
  carousel: ["spring-wheel"],
  reader: ["pocket-magazine"],
}

const homes = new Map(Object.entries(relatives).flatMap(([page, files]) => files.map((file) => [file, page] as const)))

// The piece whose page a file is on.
const pageOf = (file: string) => homes.get(file) ?? itemOf(file)

export { itemFiles, itemOf, pageOf, relatives }

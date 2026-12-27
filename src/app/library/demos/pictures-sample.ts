import type { Picture } from "@/components/ui/use-motion"

// The pictures the examples show: the mark in one material each.
const named = {
  clouds: "Cloud",
  ceramic: "Ceramic",
  flowers: "Flowers",
  lenticular: "Blinds",
  "gold-leaf": "Gold leaf",
  lava: "Lava",
  xray: "Shell",
  graffiti: "Spray",
  stars: "Stars",
  risograph: "Risograph",
  wool: "Moss",
  blown: "Glass",
  hologram: "Hologram",
  butterfly: "Wing",
  instant: "Smoke",
  light: "Lamp",
  sketch: "Pencil",
  laser: "Laser",
  petri: "Coral",
  television: "Screen",
  goo: "Ink",
  prism: "Prism",
  scratch: "Scratch",
  relief: "Relief",
} as const

type Name = keyof typeof named
const picture = (name: Name) => `/landing/${name}.webp`
const large = (name: Name) => `/landing/${name}-l.webp`
const pictures: Picture[] = Object.entries(named).map(([name, title]) => ({ src: picture(name as Name), name: title }))
const some = (...names: Name[]): Picture[] => names.map((name) => ({ src: large(name), name: named[name] }))

export { large, picture, pictures, some }

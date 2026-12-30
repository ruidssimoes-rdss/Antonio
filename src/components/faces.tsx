import * as React from "react"
import { cn } from "cn"

// The people of the example screens, one face each, drawn for António in flat
// shapes with no eyes or mouth, so they stay clear at 24 and never pull a
// look. The same person has the same face on every screen. A Face fills the
// Avatar it stands in (<Avatar><Face name="Leonor Santos" /></Avatar>), on a
// 64 grid, and is a picture beside a name, so a screen reader skips it.
// Someone with no drawing shows their initials. An app brings its own
// pictures.

// A round shape: its middle and its radius.
const round = (dots: [number, number, number][]) => dots.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`).join("")

const head = "M21 27C21 17.5 43 17.5 43 27V33.5C43 41 37.6 46.5 32 46.5S21 41 21 33.5Z"
const ears = "M21 29.5c-3-1.2-4 1-3.3 3.2c.6 2 2 2.8 3.5 2.3ZM43 29.5c3-1.2 4 1 3.3 3.2c-.6 2-2 2.8-3.5 2.3Z"
const neck = "M27 41H37V51.5C35 55 29 55 27 51.5Z"
const shoulders = "M8 68C8 56.5 17 53.5 26.5 51.5C29 54.5 35 54.5 37.5 51.5C47 53.5 56 56.5 56 68Z"
const beard = "M20.6 30C21.4 35 23.5 37.5 26.5 37C29.5 35.2 34.5 35.2 37.5 37C40.5 37.5 42.6 35 43.4 30C45.5 43 39.5 50 32 50S18.5 43 20.6 30Z"
const moustache = "M26 39.5C27 36.3 30.5 36.3 32 37.2C33.5 36.3 37 36.3 38 39.5C35.5 40.3 33.5 39.8 32 38.9C30.5 39.8 28.5 40.3 26 39.5Z"
const glasses = "M22.5 30h7.8v2.5a3.9 3.9 0 0 1-7.8 0ZM33.7 30h7.8v2.5a3.9 3.9 0 0 1-7.8 0ZM30.3 31h3.4"
const earrings = round([[20.5, 39, 1.9], [43.5, 39, 1.9]])
const temples = "M20 31V25H22.8C22.6 28 21.8 30 20 31ZM44 31V25H41.2C41.4 28 42.2 30 44 31Z"

// Hair, in what falls behind the head and what lies on it.
const hairs = {
  long: {
    back: "M16.5 31C14 9 50 9 47.5 31C47.5 39 52 44 50 55C46 59 41 57 39 52H25C23 57 18 59 14 55C12 44 16.5 39 16.5 31Z",
    front: "M34 13.5C24 12.5 18.5 20 19.5 34C24.5 31 32 25.5 34.5 19C36 24 40 29 44.5 33.5C46 20 42 13.5 34 13.5Z",
  },
  straight: {
    back: "M17 30C15 9 49 9 47 30L49 56H15Z",
    front: "M32 13C21 13 18 21 19.3 37C22.5 34 24 27 32 20C40 27 41.5 34 44.7 37C46 21 43 13 32 13Z",
  },
  bob: { back: "M17 42C12 7 52 7 47 42C46.5 45.5 42 46 39 44H25C22 46 17.5 45.5 17 42Z", front: "M19.5 29.5C17 14 28 12 32 12S47 14 44.5 29.5C37 26.8 27 26.8 19.5 29.5Z" },
  bun: { back: round([[33, 11, 7]]), front: "M20.2 31C17 13.5 47 13.5 43.8 31C42.5 24.5 38 20.5 32 20.5S21.5 24.5 20.2 31Z" },
  buns: { back: round([[20.5, 15.5, 6], [43.5, 15.5, 6]]), front: "M20.2 31C17 13.5 47 13.5 43.8 31C42 25 37 23.5 32 19.5C27 23.5 22 25 20.2 31Z" },
  braids: {
    back: round([[18, 37, 4], [17, 43, 4], [16, 49, 3.8], [15.5, 55, 3.2], [46, 37, 4], [47, 43, 4], [48, 49, 3.8], [48.5, 55, 3.2]]),
    front: "M32 13.5C21 13 17.5 21 19 36C22 33 23 28 24.5 25C28 24 31 22.5 32 20.8C33 22.5 36 24 39.5 25C41 28 42 33 45 36C46.5 21 43 13 32 13.5Z",
  },
  ponytail: { back: "M42 17C51 14 56 23 53 32C52 39 55 43 57 46C49 48 44.5 41 45 32Z", front: "M19.8 31.5C16 13 32 11 37 13C45 14.5 46.5 22 44.2 31C43 26 40 22.5 36 20.5C31 25.5 24 26 21.5 26.5C20.8 28 20.5 30 19.8 31.5Z" },
  waves: {
    back: round([[19, 24, 7], [45, 24, 7], [17, 34, 6.5], [47, 34, 6.5], [18, 44, 6.5], [46, 44, 6.5], [32, 17, 9]]),
    front: "M31 13C22 13 18.5 21 19.6 33C23 31 27 26 28.5 20.5C32 26 39 28 44.3 32C46 20 42 13 31 13Z",
  },
  afro: { back: round([[32, 21, 17], [21, 29, 8], [43, 29, 8]]), front: "M20.4 30C19 17 45 17 43.6 30C41 24 37 22.5 32 22.5S23 24 20.4 30Z" },
  short: { back: "", front: "M19.8 30C16 14 27 10.5 35 11.5C46 11 47.5 20 44.2 30C43 27 42.8 25 41 22.5C35 24.5 28 24 23.5 21.5C21.5 24 21 27 19.8 30Z" },
  swept: { back: "", front: "M19.8 30.5C17.5 21 21 13 30 11C39 8.5 48.5 13 44.2 30.5C43.4 27 42.5 24.5 40.5 22.5C33 23.5 26 20.5 24 17.5C24 22 21 26 19.8 30.5Z" },
  crop: { back: "", front: "M20.2 29C18 14.5 46 14.5 43.8 29C42.6 26 42 24 41.5 22.3C35 21 29 21 22.5 22.3C22 24 21.4 26 20.2 29Z" },
  curls: { back: "", front: round([[22, 22, 5], [25, 16.5, 5.5], [32, 14, 6], [39, 16.5, 5.5], [42.5, 22, 5], [29, 20, 5], [36, 20, 5], [20.5, 26.5, 2.8], [43.7, 26.5, 2.8]]) },
  shaggy: {
    back: "M18 28C14 10 50 10 46 28C46.5 36 49 40 46.5 47C43 48 40 46 39.5 42H24.5C24 46 21 48 17.5 47C15 40 17.5 36 18 28Z",
    front: "M29 12.5C20 14 17.8 22 19.5 36C22.5 32 23 27 28 19.5C33 25 40 26 42 28C42.8 31 43 33 44.5 36C46.5 21 42 11 29 12.5Z",
  },
  thin: { back: "", front: "M20 32.5V24.5C21.5 23.5 22.6 24 22.8 25C22.6 28.5 21.8 31 20 32.5ZM44 32.5V24.5C42.5 23.5 41.4 24 41.2 25C41.4 28.5 42.2 31 44 32.5Z" },
}

const hats = {
  cap: ["M19.5 25.5C18.5 9.5 45.5 9.5 44.5 25.5C36 22.8 28 22.8 19.5 25.5Z", "M18.5 24.5C26 20.5 41 20.5 51.5 26C53 28.5 50 29.5 47 28.7C38 26 28 25.8 20 27.6C17.5 27.8 16.8 25.6 18.5 24.5Z"],
  beanie: ["M19.8 21C19 7 45 7 44.2 21Z", "M18.6 20.5C18.6 19 19.6 18.3 21 18.3H43C44.4 18.3 45.4 19 45.4 20.5V24.5C45.4 26 44.4 26.6 43 26.6H21C19.6 26.6 18.6 26 18.6 24.5Z"],
}

type Person = {
  skin: 1 | 2 | 3 | 4
  tilt: number
  hair: keyof typeof hairs
  // dark unless set.
  tone?: "brown" | "sand" | "grey"
  hat?: keyof typeof hats
  // What they wear: black, dark grey, grey, white, or stripes.
  wears: "black" | "dark" | "grey" | "white" | "stripes"
  face?: "beard" | "moustache"
  extra?: "glasses" | "earrings"
}

const people: Record<string, Person> = {
  "Leonor Santos": { skin: 2, tilt: -4, hair: "long", wears: "white" },
  "Duarte Pereira": { skin: 3, tilt: 3, hair: "short", wears: "grey", face: "beard" },
  "Carolina Rocha": { skin: 1, tilt: 4, hair: "bob", wears: "stripes" },
  "Francisco Almeida": { skin: 2, tilt: -5, hair: "crop", hat: "cap", wears: "dark", face: "moustache" },
  "Marta Silva": { skin: 4, tilt: 3, hair: "bun", wears: "black", extra: "earrings" },
  "Miguel Costa": { skin: 4, tilt: -3, hair: "curls", wears: "black" },
  "Sofia Nunes": { skin: 1, tilt: -5, hair: "ponytail", wears: "white", extra: "glasses" },
  "Ana Vieira": { skin: 3, tilt: 4, hair: "braids", wears: "black" },
  "Vasco Reis": { skin: 2, tilt: -4, hair: "shaggy", tone: "sand", wears: "grey" },
  "António Ferreira": { skin: 2, tilt: 2, hair: "crop", hat: "beanie", wears: "dark" },
  "Tomás Amaro": { skin: 1, tilt: 3, hair: "swept", tone: "brown", wears: "white" },
  "Pedro Matos": { skin: 2, tilt: -3, hair: "thin", wears: "dark", face: "beard" },
  "Luísa Brito": { skin: 3, tilt: -4, hair: "waves", wears: "white" },
  "João Freitas": { skin: 3, tilt: -3, hair: "crop", wears: "stripes" },
  "Henrique Gomes": { skin: 1, tilt: 4, hair: "short", tone: "grey", wears: "dark", extra: "glasses" },
  "Mariana Cardoso": { skin: 2, tilt: 4, hair: "straight", tone: "brown", wears: "grey" },
  "Matilde Teixeira": { skin: 1, tilt: -3, hair: "buns", tone: "brown", wears: "black" },
  "Inês Carvalho": { skin: 4, tilt: -4, hair: "afro", wears: "white" },
  "Beatriz Carvalho": { skin: 1, tilt: 3, hair: "waves", tone: "sand", wears: "dark" },
  "Rita Fonseca": { skin: 2, tilt: -4, hair: "bob", tone: "grey", wears: "black", extra: "glasses" },
  "Inês Lopes": { skin: 2, tilt: 5, hair: "ponytail", tone: "brown", wears: "stripes" },
  "Duarte Nunes": { skin: 2, tilt: 4, hair: "curls", tone: "brown", wears: "white", extra: "glasses" },
  "Catarina Correia": { skin: 3, tilt: 4, hair: "straight", wears: "black", extra: "earrings" },
  "Afonso Moreira": { skin: 1, tilt: -4, hair: "swept", tone: "sand", wears: "black" },
  "Rodrigo Pinto": { skin: 3, tilt: 3, hair: "crop", hat: "beanie", wears: "white", face: "beard" },
  "Gonçalo Martins": { skin: 4, tilt: 3, hair: "crop", wears: "grey", face: "beard" },
  "Diogo Ribeiro": { skin: 2, tilt: 3, hair: "swept", wears: "stripes", face: "moustache" },
  "Rita Gomes": { skin: 4, tilt: -3, hair: "long", wears: "grey" },
  "Tiago Neves": { skin: 1, tilt: -3, hair: "curls", tone: "sand", wears: "dark" },
  "João Silva": { skin: 2, tilt: 4, hair: "crop", hat: "cap", wears: "white" },
  "Joana Reis": { skin: 1, tilt: -4, hair: "long", tone: "sand", wears: "stripes" },
  "Joana Barros": { skin: 3, tilt: 3, hair: "bun", tone: "brown", wears: "white" },
}

const skins = {
  1: ["fill-[#f3e9e1]", "fill-[#dfd1c6]"],
  2: ["fill-[#e3cdbd]", "fill-[#cdb4a2]"],
  3: ["fill-[#c9a68d]", "fill-[#b08d74]"],
  4: ["fill-[#8f6a55]", "fill-[#785643]"],
}
const tones = { dark: "fill-[#262626] dark:fill-[#161616]", brown: "fill-[#6b5044] dark:fill-[#4a362d]", sand: "fill-[#c9b698]", grey: "fill-[#a9a9a6] dark:fill-[#bdbdba]" }
const clothes = {
  black: "fill-[#2f2f31] dark:fill-[#1b1b1c]",
  dark: "fill-[#6f6f70] dark:fill-[#7b7b7b]",
  grey: "fill-[#a3a3a2]",
  white: "fill-[#fbfbfa] dark:fill-[#e4e4e2]",
  stripes: "fill-[#a3a3a2]",
}

// bare leaves out the round ground, for a face that fills a box of its own.
function Face({ name, bare = false, className }: { name: string; bare?: boolean; className?: string }) {
  const person = people[name]
  if (!person)
    return (
      <span aria-hidden="true" data-slot="face" className={cn("flex size-full items-center justify-center rounded-full bg-muted text-xs text-muted-foreground", className)}>
        {name
          .split(" ")
          .map((word) => word[0])
          .slice(0, 2)
          .join("")}
      </span>
    )
  const [skin, shade] = skins[person.skin]
  const hair = hairs[person.hair]
  const tone = tones[person.tone ?? "dark"]
  const hat = person.hat && hats[person.hat]
  const lean = `rotate(${person.tilt} 32 46)`
  return (
    <svg aria-hidden="true" data-slot="face" viewBox={bare ? "0 1 63 63" : "0 0 64 64"} className={cn("size-full", !bare && "rounded-full bg-[#e9e9e6] dark:bg-[#6e6e6c]", className)}>
      <g transform="translate(32 37) scale(1.17) translate(-32 -34.5)">
        {hair.back && !hat && <path d={hair.back} transform={lean} className={tone} />}
        <path d={shoulders} className={clothes[person.wears]} />
        {person.wears === "stripes" && <path d="M10 60C22 55.5 42 55.5 54 60" fill="none" strokeWidth="2.6" className="stroke-[#fbfbfa] dark:stroke-[#e4e4e2]" />}
        <path d={neck} className={shade} />
        <g transform={lean}>
          <path d={ears} className={shade} />
          <path d={head} className={skin} />
          {person.face && <path d={person.face === "beard" ? beard : moustache} className={tone} />}
          <path d={hat ? temples : hair.front} className={tone} />
          {hat && (
            <>
              <path d={hat[0]} className={clothes[person.hat === "cap" ? "dark" : "grey"]} />
              <path d={hat[1]} className={clothes[person.hat === "cap" ? "black" : "dark"]} />
            </>
          )}
          {person.extra === "glasses" && <path d={glasses} fill="none" strokeWidth="1.5" className="stroke-[#262626]" />}
          {person.extra === "earrings" && <path d={earrings} className={clothes.white} />}
        </g>
      </g>
    </svg>
  )
}

export { Face, people as faces }

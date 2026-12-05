// Maré's bookings from September to December 2026, made the same way on
// every load (a seeded sequence), for the demos that filter a long list:
// Filter Bar's typed filters and the Density Strip. Busier at weekends and
// in early autumn, quieter as the water cools.

type SampleBooking = {
  id: string
  student: string
  school: string
  lesson: "Beginner" | "Improver" | "Private"
  date: Date
  instructor: string
  status: "Confirmed" | "Pending" | "Weather hold" | "Refunded"
  amount: number
}

const students = [
  "Marta Silva", "Duarte Pereira", "Leonor Santos", "Gonçalo Martins", "Carolina Rocha", "Francisco Almeida",
  "Sofia Nunes", "Henrique Gomes", "Matilde Teixeira", "Rodrigo Pinto", "Mariana Cardoso", "Afonso Moreira",
  "Catarina Correia", "Tomás Amaro", "Rita Fonseca", "Inês Lopes", "Diogo Ramos", "Beatriz Sousa",
]
const schools = ["Ericeira", "Peniche", "Carcavelos", "Costa da Caparica", "Nazaré", "Sagres"]
const instructors = ["Miguel Costa", "Pedro Matos", "Ana Vieira", "João Freitas", "Vasco Reis", "Luísa Brito"]
const lessons = ["Beginner", "Improver", "Private"] as const
const prices = { Beginner: 45, Improver: 55, Private: 90 }

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

function makeBookings() {
  const random = seeded(2026)
  const list: SampleBooking[] = []
  let n = 3100
  for (let day = new Date(2026, 8, 1); day <= new Date(2026, 11, 31); day.setDate(day.getDate() + 1)) {
    const weekend = day.getDay() === 0 || day.getDay() === 6
    const season = 1 - (day.getMonth() - 8) * 0.2
    // A week of storms in mid October: almost nothing booked.
    const storm = day.getMonth() === 9 && day.getDate() >= 12 && day.getDate() <= 17
    const count = storm ? Math.floor(random() * 2) : Math.round((weekend ? 6 : 2.5) * season * (0.5 + random()))
    for (let i = 0; i < count; i++) {
      const lesson = lessons[Math.floor(random() * 10) % 3]
      const roll = random()
      const status = roll < 0.66 ? "Confirmed" : roll < 0.82 ? "Pending" : roll < 0.93 ? "Weather hold" : "Refunded"
      list.push({
        id: `MR-${n++}`,
        student: students[Math.floor(random() * students.length)],
        school: schools[Math.floor(random() * schools.length)],
        lesson,
        date: new Date(day.getFullYear(), day.getMonth(), day.getDate(), 8 + Math.floor(random() * 9)),
        instructor: instructors[Math.floor(random() * instructors.length)],
        status,
        amount: prices[lesson] * (random() < 0.2 ? 2 : 1),
      })
    }
  }
  return list
}

const sampleBookings = makeBookings()

export { sampleBookings }
export type { SampleBooking }

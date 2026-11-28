// New and Updated tags. A page, piece or behaviour carries the date it was
// added or last visibly changed (yyyy-mm-dd, Lisbon); its tag shows for 30
// days after that date. New wins while it lasts.

type Dated = { added?: string; updated?: string }

type Change = "new" | "updated"

const span = 30 * 24 * 60 * 60 * 1000

function fresh(date: string | undefined, now: number) {
  return date !== undefined && now < Date.parse(`${date}T00:00:00Z`) + span
}

function changeOf({ added, updated }: Dated, now: number): Change | undefined {
  if (fresh(added, now)) return "new"
  if (fresh(updated, now)) return "updated"
  return undefined
}

export { changeOf }
export type { Change, Dated }

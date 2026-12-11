import catalogue from "@/catalogue/catalogue.json"

// /catalogue.json: the whole catalogue as data, for agents and the
// installer: every item with its job, pack, status, what it is made of, what
// uses it, its old addresses and what to use instead.
export function GET() {
  return Response.json(catalogue)
}

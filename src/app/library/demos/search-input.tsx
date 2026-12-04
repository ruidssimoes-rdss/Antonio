"use client"

import * as React from "react"

import { SearchInput } from "@/components/ui/search-input"

import { Row } from "./row"

const names = ["Beginner, Ericeira", "Beginner, Carcavelos", "Beginner, Costa da Caparica", "Improver, Ericeira", "Improver, Peniche", "Improver, Sagres", "Private, Nazaré", "Private, Ericeira", "Private, Carcavelos"]

// Results arrive 600ms after the last key, so the spinner shows while typing.
function LiveSearch() {
  const [query, setQuery] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<number | null>(null)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <div className="flex w-80 flex-col gap-2">
      <SearchInput
        aria-label="Search lessons"
        placeholder="Search lessons"
        value={query}
        loading={loading}
        onValueChange={(next) => {
          setQuery(next)
          window.clearTimeout(timer.current)
          if (!next) {
            setLoading(false)
            setResults(null)
            return
          }
          setLoading(true)
          timer.current = window.setTimeout(() => {
            setLoading(false)
            setResults(names.filter((name) => name.toLowerCase().includes(next.toLowerCase())).length)
          }, 600)
        }}
        className="w-full"
      />
      <p aria-live="polite" className="h-4 text-xs text-muted-foreground">
        {results === null || loading ? "" : results === 1 ? "1 lesson" : `${results} lessons`}
      </p>
    </div>
  )
}

function SearchInputDemo() {
  return (
    <>
      <Row label="Empty, with a shortcut">
        <SearchInput aria-label="Search bookings" placeholder="Search bookings" shortcut="⌘K" />
      </Row>
      <Row label="Filled, with clear">
        <SearchInput aria-label="Search instructors" placeholder="Search instructors" defaultValue="Miguel Costa" />
      </Row>
      <Row label="With a match count" id="match-count">
        <SearchInput aria-label="Search bookings" placeholder="Search bookings" defaultValue="Ericeira" matches={12} total={146} />
      </Row>
      <Row label="Loading">
        <SearchInput aria-label="Search releases" defaultValue="Maré 2.4" loading />
      </Row>
      <Row label="Expands on click or Tab">
        <div className="flex h-7 w-80 items-center">
          <SearchInput expandable grow="end" aria-label="Search lessons" placeholder="Search lessons" />
        </div>
      </Row>
      <Row label="Live">
        <LiveSearch />
      </Row>
      <Row label="Disabled">
        <SearchInput aria-label="Search, disabled" placeholder="Search bookings" disabled />
      </Row>
    </>
  )
}

export { SearchInputDemo }

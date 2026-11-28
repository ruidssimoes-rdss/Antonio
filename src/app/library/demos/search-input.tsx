"use client"

import * as React from "react"

import { SearchInput } from "@/components/ui/search-input"

import { Row } from "./row"

const names = ["Autocomplete", "Date Picker", "File Upload", "Number Field", "Password Input", "Rating", "Search Input", "Tags Input", "Time Picker"]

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
        aria-label="Search new pieces"
        placeholder="Search new pieces"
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
        {results === null || loading ? "" : results === 1 ? "1 piece" : `${results} pieces`}
      </p>
    </div>
  )
}

function SearchInputDemo() {
  return (
    <>
      <Row label="Empty, with a shortcut">
        <SearchInput aria-label="Search the Library" placeholder="Search the Library" shortcut="⌘K" />
      </Row>
      <Row label="Filled, with clear">
        <SearchInput aria-label="Search tokens" placeholder="Search tokens" defaultValue="control-hover" />
      </Row>
      <Row label="Loading">
        <SearchInput aria-label="Search releases" defaultValue="Release 1.0" loading />
      </Row>
      <Row label="Live">
        <LiveSearch />
      </Row>
      <Row label="Disabled">
        <SearchInput aria-label="Search, disabled" placeholder="Search the Library" disabled />
      </Row>
    </>
  )
}

export { SearchInputDemo }

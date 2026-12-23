"use client"

import * as React from "react"

import { DataTable } from "@/components/ui/data-table"

// The rows fail to come; Try again works for a moment, then they fail again,
// so it can be tried more than once.
function BookingsRetry<TData extends object>({ columns }: { columns: React.ComponentProps<typeof DataTable<TData>>["columns"] }) {
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <DataTable
      columns={columns}
      data={[]}
      toolbar="none"
      pagination={false}
      error
      loading={loading}
      onRetry={() => {
        setLoading(true)
        timer.current = window.setTimeout(() => setLoading(false), 1600)
      }}
      labels={{ failed: "Bookings did not load" }}
      className="w-240 max-w-full"
    />
  )
}

export { BookingsRetry }

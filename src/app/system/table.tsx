import type { ReactNode } from "react"
import { cn } from "cn"

// The one table of the site: a grey head, a line above every row, and the
// first column naming the row. It scrolls sideways where it has no room; with
// stack, for words, a row stands its cells one under another instead.

const under =
  "max-md:block max-md:[&_tbody]:block max-md:[&_tr]:block max-md:[&_tr]:px-4 max-md:[&_tr]:py-3 max-md:[&_tr+tr]:border-t max-md:[&_tr+tr]:border-border max-md:[&_thead]:hidden max-md:[&_:is(td,th)]:block max-md:[&_:is(td,th)]:border-0 max-md:[&_:is(td,th)]:p-0 max-md:[&_:is(td,th)]:py-1"

type TableRow = { key: string; id?: string; cells: ReactNode[] }

function Table({ head, widths, rows, stack = false, className }: { head: string[]; widths?: number[]; rows: TableRow[]; stack?: boolean; className?: string }) {
  return (
    <div tabIndex={0} role="group" aria-label={head[0]} className={cn("site-strip rounded-xl bg-background shadow-xs inset-ring inset-ring-border outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid", className)}>
      <table className={cn("w-full table-fixed border-collapse text-left site-sm", head.length > 2 && (stack ? "md:min-w-200" : "min-w-200"), stack && under)}>
        {widths && (
          <colgroup>
            {widths.map((width, index) => (
              <col key={index} style={{ width: `${width}%` }} />
            ))}
          </colgroup>
        )}
        <thead className="bg-muted">
          <tr>
            {head.map((name) => (
              <th key={name} scope="col" className="site-xs px-4 py-2 font-strong text-muted-foreground">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, id, cells: [name, ...cells] }) => (
            <tr key={key} id={id} className="scroll-mt-24">
              <th scope="row" className="border-t border-border px-4 py-3 align-top font-strong wrap-anywhere">
                {name}
              </th>
              {cells.map((cell, index) => (
                <td key={index} className="border-t border-border px-4 py-3 align-top wrap-break-word text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { Table }
export type { TableRow }

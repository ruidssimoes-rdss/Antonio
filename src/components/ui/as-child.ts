import * as React from "react"

// asChild, the older way of handing a piece's behaviour to its one child,
// next to render, the way the pieces' own parts do it. These two are the
// same:
//   <DialogTrigger asChild><Button>New instructor</Button></DialogTrigger>
//   <DialogTrigger render={<Button />}>New instructor</DialogTrigger>
// So code written the asChild way, and the habits that come with it, work on
// António as they are. asChild with anything but one element changes
// nothing.

type AsChild<P> = P & { asChild?: boolean }

type Renderable = { children?: React.ReactNode; render?: unknown }

// A piece's props with asChild turned into render.
function asChild<P extends Renderable & { asChild?: boolean }>(props: P): Omit<P, "asChild"> {
  const { asChild: on, ...rest } = props
  if (!on || !React.isValidElement(rest.children)) return rest
  const { children, ...others } = rest
  return { ...others, render: children } as Omit<P, "asChild">
}

export { asChild }
export type { AsChild }

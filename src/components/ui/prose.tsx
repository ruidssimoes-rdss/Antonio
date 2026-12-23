import * as React from "react"
import { cn } from "cn"

// Prose: formatted text from Markdown or a rich text field (an assistant's
// answer, a doc page, a comment) on António's type. It styles the plain
// elements inside it, so an app renders its Markdown to HTML or React with
// whatever it already uses and puts the result in Prose; Prose itself parses
// nothing.
// Body text is the reading step, 13 on 20, in the text colour. Headings stay
// small, as befits a panel: h1 16, h2 13 weight 500, h3 and h4 13 weight 500
// in the muted grey; 20 above a heading, 8 under it. Paragraphs and lists 12
// apart. Lists indent 20, markers in the quiet grey. Inline code in Geist
// Mono on the muted fill, corners 4. A code block (pre) on the muted fill,
// corners 6, padding 12, scrolling sideways in its own box. A blockquote is
// a 2px rule on the left in the control edge, its text muted. A table keeps
// the Table piece's look: 12 quiet head, rows on thin rules, scrolling in its
// own box. hr is a thin rule with 20 above and below. Links are the inline
// Link look (a quiet underline that turns to ink on hover). Images fill the
// width with corners 6. Nothing is bold above 500.
// size "sm" is for comments and notes in a narrow panel: 12 on 16, the
// gaps one step smaller. size "book" is for reading at length (a lesson, a
// long read): the book step, 17 on 28, paragraphs and lists 20 apart, h1 at
// 32, h2 at 24, h3 at 20, tables at 16 with rows 48 tall.
// The first and last children lose their outer margins, so Prose sits in a
// Message or a Card with that box's own padding only.

const prose = [
  "min-w-0 text-foreground wrap-break-word",
  "*:first:mt-0 *:last:mb-0",
  // Blocks
  "[&_p]:my-(--prose-gap,--spacing(3))",
  "[&_h1]:mt-5 [&_h1]:mb-2 [&_h1]:text-base [&_h1]:leading-6 [&_h1]:font-medium",
  "[&_h2]:mt-(--prose-part,--spacing(5)) [&_h2]:mb-(--prose-head,--spacing(2)) [&_h2]:text-[length:var(--prose-h2,1em)] [&_h2]:leading-(--prose-h2-line,1lh) [&_h2]:font-medium",
  "[&_h3]:mt-(--prose-part,--spacing(5)) [&_h3]:mb-(--prose-head,--spacing(2)) [&_h3]:text-[length:var(--prose-h3,1em)] [&_h3]:leading-(--prose-h3-line,1lh) [&_h3]:font-medium [&_h3]:text-(--prose-h3-ink,var(--muted-foreground))",
  "[&_h4]:mt-4 [&_h4]:mb-1 [&_h4]:font-medium [&_h4]:text-muted-foreground",
  // Lists
  "[&_ul]:my-(--prose-gap,--spacing(3)) [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:my-(--prose-gap,--spacing(3)) [&_ol]:list-decimal [&_ol]:ps-5",
  "[&_li]:my-1 [&_li]:ps-1 [&_li::marker]:text-muted-foreground [&_ol>li::marker]:tabular-nums",
  "[&_li>ul]:my-1 [&_li>ol]:my-1 [&_li>p]:my-1",
  // Inline
  "[&_strong]:font-medium [&_b]:font-medium",
  "[&_a]:underline [&_a]:decoration-control-edge [&_a]:underline-offset-4 [&_a]:transition-[text-decoration-color] [&_a]:duration-quick [&_a:hover]:decoration-foreground",
  "[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-xs",
  "[&_kbd]:rounded-sm [&_kbd]:bg-muted [&_kbd]:px-1 [&_kbd]:font-sans [&_kbd]:text-xs [&_kbd]:text-muted-foreground",
  "[&_mark]:rounded-xs [&_mark]:bg-selected [&_mark]:px-0.5 [&_mark]:text-foreground",
  // Code blocks
  "[&_pre]:my-(--prose-gap,--spacing(3)) [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-xs [&_pre]:leading-5",
  // Quotes and rules
  "[&_blockquote]:my-(--prose-gap,--spacing(3)) [&_blockquote]:border-s-2 [&_blockquote]:border-control-edge [&_blockquote]:ps-3 [&_blockquote]:text-muted-foreground",
  "[&_hr]:my-5 [&_hr]:border-border",
  // Tables: in their own scrolling box when wrapped in a div, else they shrink to fit.
  "[&_table]:my-(--prose-gap,--spacing(3)) [&_table]:mx-(--prose-out,0px) [&_table]:w-(--prose-wide,100%) [&_table]:border-collapse [&_table]:rounded-(--prose-frame-radius,0px) [&_table]:ring-1 [&_table]:ring-(--prose-frame,transparent) [&_table]:text-[length:var(--prose-table,var(--text-sm))] [&_table]:tabular-nums",
  "[&_th]:h-(--prose-head-row,--spacing(7)) [&_th]:border-b [&_th]:border-border [&_th]:px-(--prose-cell,--spacing(2)) [&_th]:text-start [&_th]:text-xs [&_th]:font-normal [&_th]:text-muted-foreground [&_th:first-child]:ps-(--prose-cell,0px)",
  "[&_td]:h-(--prose-row,--spacing(8)) [&_td]:border-b [&_td]:border-border [&_td]:px-(--prose-cell,--spacing(2)) [&_td:first-child]:ps-(--prose-cell,0px) [&_tr:last-child>td]:border-b-0",
  "[&_img]:my-(--prose-gap,--spacing(3)) [&_img]:mx-(--prose-out,0px) [&_img]:w-(--prose-wide,100%) [&_img]:max-w-none [&_img]:rounded-md",
].join(" ")

const reading = "text-[length:var(--text-reading)] leading-(--text-reading--line-height)"

const small = [
  "text-xs leading-4",
  "[&_p]:my-2 [&_ul]:my-2 [&_ol]:my-2 [&_pre]:my-2 [&_blockquote]:my-2 [&_table]:my-2",
  "[&_h1]:mt-4 [&_h1]:text-sm [&_h1]:leading-4 [&_h2]:mt-4 [&_h3]:mt-4 [&_h4]:mt-3",
  "[&_li]:my-0.5 [&_hr]:my-4 [&_table]:text-xs [&_pre]:p-2.5",
].join(" ")

const book = [
  "text-[length:var(--text-book)] leading-(--text-book--line-height)",
  "[&_p]:my-5 [&_ul]:my-5 [&_ol]:my-5 [&_blockquote]:my-5 [&_pre]:my-5 [&_table]:my-5 [&_img]:my-5 [&_li]:my-2",
  "[&_h1]:mt-12 [&_h1]:mb-4 [&_h1]:text-book-title-sm",
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-book-section",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:leading-7 [&_h3]:text-foreground",
  "[&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:text-foreground",
  "[&_blockquote]:ps-4 [&_blockquote]:text-foreground [&_code]:text-sm [&_pre]:text-sm [&_pre]:leading-6 [&_pre]:p-4",
  "[&_table]:text-base [&_th]:h-10 [&_th]:text-sm [&_td]:h-12 [&_hr]:my-10",
].join(" ")

function Prose({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" | "book" }) {
  return (
    <div
      data-slot="prose"
      data-size={size}
      className={cn(prose, size === "sm" ? small : size === "book" ? book : reading, className)}
      {...props}
    />
  )
}

export { Prose }

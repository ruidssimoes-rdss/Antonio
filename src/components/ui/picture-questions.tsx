"use client"

import * as React from "react"
import { cn } from "cn"

// Picture Questions: the questions people ask before they book, each with a
// picture that comes into focus with its answer. One is always open, so the
// picture always has something to say. For six or more questions, or none
// with a picture of its own, use Accordion.
// Reduced motion: pictures cross over with no blur.

type PictureQuestion = { question: string; answer: React.ReactNode; picture: string; alt?: string }

function PictureQuestions({ questions, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { questions: PictureQuestion[] }) {
  const [open, setOpen] = React.useState(0)
  const id = React.useId()
  return (
    <div data-slot="picture-questions" className={cn("@container/questions w-full", className)} {...props}>
      <div className="flex flex-col-reverse gap-6 @2xl/questions:grid @2xl/questions:grid-cols-2 @2xl/questions:gap-10">
        <div className="flex flex-col justify-center">
          {questions.map(({ question, answer }, i) => (
            <div key={question}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`${id}${i}`}
                  onClick={() => setOpen(i)}
                  className={cn("min-h-11 w-full rounded-sm text-left text-[length:var(--text-lead)] leading-(--text-lead--line-height) outline-none transition-colors duration-move focus-visible:ring-3 focus-visible:ring-ring/50", open !== i && "text-muted-foreground hover:text-foreground")}
                >
                  {question}
                </button>
              </h3>
              <div id={`${id}${i}`} inert={open !== i} className={cn("grid transition-[grid-template-rows,opacity] duration-move ease-drum motion-reduce:transition-none", open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
                <div className="min-h-0 overflow-hidden">
                  <div className="pb-4 text-body text-muted-foreground">{answer}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="relative aspect-3/2 overflow-hidden rounded-xl bg-muted @2xl/questions:aspect-4/5">
          {questions.map(({ picture, alt = "" }, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={picture}
              src={picture}
              alt={open === i ? alt : ""}
              className={cn("absolute inset-0 size-full object-cover transition-[opacity,filter,scale] duration-1000 ease-drum motion-reduce:scale-100 motion-reduce:blur-none motion-reduce:duration-quick", open !== i && "scale-110 opacity-0 blur-xl")}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export { PictureQuestions }
export type { PictureQuestion }

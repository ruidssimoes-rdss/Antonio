import type { ReactNode } from "react"

// Code in ink, its strings in the accent, comments and imports a step back.
const marks = /(\/\*[\s\S]*?\*\/|(?<![:"'`\w])\/\/[^\n]*)|("[^"\n]*"|`[^`]*`)|\b(import|from|export|const|let|function|return|type|satisfies)\b/g

function painted(code: string) {
  const out: ReactNode[] = []
  let at = 0
  for (const match of code.matchAll(marks)) {
    const [text, comment, string] = match
    out.push(
      code.slice(at, match.index),
      <span key={match.index} className={string && !comment ? "text-cobalt" : "text-muted-foreground"}>
        {text}
      </span>
    )
    at = match.index + text.length
  }
  out.push(code.slice(at))
  return out
}

export { painted }

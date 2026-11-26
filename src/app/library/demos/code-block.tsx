"use client"

import { FileCodeIcon, TerminalIcon } from "@/components/icons"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

import { Row } from "./row"

const install = "npx shadcn@latest add button"

const source = `import { Button } from "@/components/ui/button"

export function ReleaseBanner() {
  return (
    <Button variant="secondary" size="sm">
      Tag Release 1.0
    </Button>
  )
}`

const diff = [
  { variant: "default", text: ":root {" },
  { variant: "removed", text: "  --control-hover: #EBEBEB;" },
  { variant: "added", text: "  --control-hover: #E1E1E1;" },
  { variant: "default", text: "}" },
] as const

const error = `Type error: "primary" is not a variant of Button.
Use default, secondary, ghost, outline or destructive.`

function CodeBlockDemo() {
  const lines = useHighlightedCode(source, "tsx")
  const diffLines = useHighlightedCode(
    diff.map((line) => line.text).join("\n"),
    "css"
  )

  return (
    <>
    <Row label="Plain">
      <CodeBlock className="max-w-xl">
        <CodeBlockContent>{install}</CodeBlockContent>
      </CodeBlock>
    </Row>
    <Row label="Header, copy and highlighting">
      <CodeBlock className="max-w-xl">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon />
            components/release-banner.tsx
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={source} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Row>
    <Row label="Diff">
      <CodeBlock className="max-w-xl">
        <CodeBlockHeader>
          <CodeBlockTitle>app/globals.css</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {diffLines.map((line, index) => (
            <CodeBlockLine key={index} variant={diff[index]?.variant}>
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Row>
    <Row label="Small">
      <CodeBlock size="sm" className="max-w-xl">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <TerminalIcon />
            Terminal
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={install} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{install}</CodeBlockContent>
      </CodeBlock>
    </Row>
    <Row label="Destructive">
      <CodeBlock variant="destructive" className="max-w-xl">
        <CodeBlockHeader>
          <CodeBlockTitle>Error</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={error} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent wrap>{error}</CodeBlockContent>
      </CodeBlock>
    </Row>
    </>
  )
}

export { CodeBlockDemo }
